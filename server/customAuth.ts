import express from 'express';
import session from 'express-session';
import connectPg from 'connect-pg-simple';
import { storage } from './storage';

// Custom OAuth implementation that bypasses Replit Auth completely
export function getCustomSession() {
  const sessionTtl = 7 * 24 * 60 * 60 * 1000; // 1 week
  const pgStore = connectPg(session);
  const sessionStore = new pgStore({
    conString: process.env.DATABASE_URL,
    createTableIfMissing: false,
    ttl: sessionTtl,
    tableName: 'sessions',
  });
  
  return session({
    secret: process.env.SESSION_SECRET || 'fallback-secret-for-dev',
    store: sessionStore,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: sessionTtl,
    },
  });
}

export async function setupCustomAuth(app: express.Express) {
  app.set('trust proxy', 1);
  app.use(getCustomSession());

  // Custom Google OAuth endpoint
  app.get('/api/custom-login/google', (req, res) => {
    console.log('Google OAuth - Client ID:', process.env.GOOGLE_CLIENT_ID?.substring(0, 20) + '...');
    
    // Use the current request's domain to build redirect URI dynamically
    const protocol = req.headers['x-forwarded-proto'] || 'https';
    const host = req.headers.host;
    const dynamicRedirectUri = `${protocol}://${host}/api/auth/google/callback`;
    
    console.log('Google OAuth - Redirect URI:', dynamicRedirectUri);
    console.log('Google OAuth - Using dynamic domain:', host);
    
    const googleAuthUrl = `https://accounts.google.com/oauth/authorize?` +
      `client_id=${process.env.GOOGLE_CLIENT_ID}&` +
      `redirect_uri=${encodeURIComponent(dynamicRedirectUri)}&` +
      `response_type=code&` +
      `scope=openid email profile&` +
      `access_type=offline&` +
      `prompt=select_account`;
    
    console.log('Redirecting to:', googleAuthUrl);
    res.redirect(googleAuthUrl);
  });

  // Microsoft OAuth endpoint (redirects to Google for now - can be expanded later)
  app.get('/api/custom-login/microsoft', (req, res) => {
    // For now, redirect to Google OAuth - can be expanded to support Microsoft later
    const googleAuthUrl = `https://accounts.google.com/oauth/authorize?` +
      `client_id=${process.env.GOOGLE_CLIENT_ID}&` +
      `redirect_uri=${encodeURIComponent(process.env.GOOGLE_REDIRECT_URI!)}&` +
      `response_type=code&` +
      `scope=openid email profile&` +
      `access_type=offline`;
    
    res.redirect(googleAuthUrl);
  });

  // Google OAuth callback
  app.get('/api/auth/google/callback', async (req, res) => {
    const { code, error, error_description } = req.query;
    
    console.log('OAuth callback received:', { 
      code: code ? 'present' : 'missing', 
      error, 
      error_description 
    });
    
    if (error) {
      console.error('Google OAuth error:', error, error_description);
      return res.redirect('/?auth=error&message=' + encodeURIComponent(error as string));
    }

    if (!code) {
      console.error('No authorization code received');
      return res.redirect('/?auth=error&message=no_code');
    }

    try {
      // Exchange code for access token
      const tokenResponse = await fetch('https://oauth2.googleapis.com/token', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
          client_id: process.env.GOOGLE_CLIENT_ID!,
          client_secret: process.env.GOOGLE_CLIENT_SECRET!,
          code: code as string,
          grant_type: 'authorization_code',
          redirect_uri: `${req.headers['x-forwarded-proto'] || 'https'}://${req.headers.host}/api/auth/google/callback`,
        }),
      });

      const tokens = await tokenResponse.json();
      
      if (!tokens.access_token) {
        throw new Error('Failed to get access token');
      }

      // Get user info from Google
      const userResponse = await fetch(
        `https://www.googleapis.com/oauth2/v2/userinfo?access_token=${tokens.access_token}`
      );
      const userInfo = await userResponse.json();

      // Store user in database
      const user = await storage.upsertUser({
        id: userInfo.id,
        email: userInfo.email,
        firstName: userInfo.given_name,
        lastName: userInfo.family_name,
        profileImageUrl: userInfo.picture,
      });

      // Create session
      (req.session as any).user = {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        profileImageUrl: user.profileImageUrl,
      };

      // Save the session before redirecting
      req.session.save((err) => {
        if (err) {
          console.error('Session save error:', err);
        }
      });

      res.redirect('/');
    } catch (error) {
      console.error('Google OAuth error:', error);
      res.status(500).json({ message: 'Authentication failed' });
    }
  });
}

export const isCustomAuthenticated: express.RequestHandler = (req, res, next) => {
  if (req.session && (req.session as any).user) {
    return next();
  }
  res.status(401).json({ message: 'Unauthorized' });
};
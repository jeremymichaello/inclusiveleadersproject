import express from "express";
import session from "express-session";
import { storage } from "./storage";

function getCustomSession() {
  return session({
    secret: process.env.SESSION_SECRET || 'temp-dev-secret-key',
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: false, // Set to true in production with HTTPS
      httpOnly: true,
      maxAge: 24 * 60 * 60 * 1000 // 24 hours
    }
  });
}

export async function setupTempAuth(app: express.Express) {
  app.set('trust proxy', 1);
  app.use(getCustomSession());

  // Temporary demo authentication endpoint
  app.get('/api/temp-auth/demo', async (req, res) => {
    try {
      console.log('Creating demo user for authentication...');
      
      // Create a demo user
      const demoUser = await storage.upsertUser({
        id: 'demo-user-' + Date.now(),
        email: 'demo@inclusive-leaders.edu',
        firstName: 'Demo',
        lastName: 'User',
        profileImageUrl: 'https://ui-avatars.com/api/?name=Demo+User&background=8B4513&color=fff',
      });

      console.log('Demo user created:', demoUser);

      // Store user in session
      (req.session as any).user = demoUser;
      
      console.log('Session created, redirecting to app...');
      res.redirect('/?auth=success');
    } catch (error) {
      console.error('Demo auth error:', error);
      res.redirect('/?auth=error&message=demo_failed');
    }
  });

  // Logout endpoint
  app.post('/api/logout', (req, res) => {
    req.session?.destroy((err) => {
      if (err) {
        console.error('Logout error:', err);
        return res.status(500).json({ message: "Could not log out" });
      }
      res.json({ message: "Logged out successfully" });
    });
  });
}

export const isTempAuthenticated: express.RequestHandler = (req, res, next) => {
  if (req.session && (req.session as any).user) {
    return next();
  }
  res.status(401).json({ message: 'Unauthorized' });
};
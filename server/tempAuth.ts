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
      // Processing demo authentication
      
      // Always use the same demo user ID for consistency
      const demoUserId = 'demo-user-001';
      const demoEmail = `demo-${Date.now()}@inclusive-leaders.edu`;
      
      // Create or update demo user
      const demoUser = await storage.upsertUser({
        id: demoUserId,
        email: demoEmail,
        username: `demo_${Date.now()}`,
        password: 'demo_password_hash', // This should be properly hashed in production
        firstName: 'Demo',
        lastName: 'User',
        profileImageUrl: 'https://ui-avatars.com/api/?name=Demo+User&background=8B4513&color=fff',
      });

      // Demo user ready

      // Store user in session
      (req.session as any).user = demoUser;
      
      // Session created, redirecting to app
      res.redirect('/?auth=success');
    } catch (error) {
      // Demo auth error
      res.redirect('/?auth=error&message=demo_failed');
    }
  });

  // Logout endpoint
  app.post('/api/logout', (req, res) => {
    req.session?.destroy((err) => {
      if (err) {
        // Logout error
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
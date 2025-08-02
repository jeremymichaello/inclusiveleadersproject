import { Request, Response, NextFunction } from 'express';
import crypto from 'crypto';

declare module 'express-session' {
  interface SessionData {
    csrfToken?: string;
  }
}

export interface CSRFRequest extends Request {
  csrfToken?: () => string;
}

export function generateCSRFToken(): string {
  return crypto.randomBytes(32).toString('hex');
}

export function csrfProtection() {
  return (req: CSRFRequest, res: Response, next: NextFunction) => {
    // Generate CSRF token for session if it doesn't exist
    if (!req.session.csrfToken) {
      req.session.csrfToken = generateCSRFToken();
    }

    // Add method to request object to get CSRF token
    req.csrfToken = () => req.session.csrfToken!;

    // For GET requests, just attach the token
    if (req.method === 'GET' || req.method === 'HEAD' || req.method === 'OPTIONS') {
      return next();
    }

    // For other methods, validate the CSRF token
    const token = req.body._csrf || req.headers['x-csrf-token'] || req.headers['csrf-token'];
    
    if (!token || token !== req.session.csrfToken) {
      return res.status(403).json({ 
        error: 'Invalid CSRF token',
        code: 'CSRF_TOKEN_MISMATCH'
      });
    }

    next();
  };
}

export function attachCSRFToken() {
  return (req: CSRFRequest, res: Response, next: NextFunction) => {
    // Attach CSRF token to response locals for templates
    res.locals.csrfToken = req.session.csrfToken;
    
    // Set CSRF token in response header for client-side access
    res.set('X-CSRF-Token', req.session.csrfToken!);
    
    next();
  };
}
import { Express, Request, Response } from 'express';
import { storage } from './storage';
import { 
  insertUserSchema,
  insertTeamSchema,
  insertTeamMemberSchema,
  insertUserProgressSchema,
  insertNoteSchema,
} from '@shared/schema';
import { z } from 'zod';
import passport from 'passport';
import { db } from './db';
import { 
  users, 
  teams, 
  teamMembers, 
  units, 
  modules, 
  userProgress, 
  teamProgress,
  notes 
} from '@shared/schema';
import { eq, and, desc, sql } from 'drizzle-orm';

// Helper function to check if user is authenticated
function isAuthenticated(req: Request, res: Response, next: Function) {
  if (req.isAuthenticated()) {
    return next();
  }
  res.status(401).json({ error: 'Not authenticated' });
}

import http from 'http';

export async function registerRoutes(app: Express) {
  // Import authentication setup
  const { setupAuth } = await import('./auth');
  await setupAuth(app);
  
  setupApiRoutes(app);
  
  return http.createServer(app);
}

function setupApiRoutes(app: Express) {
  // Authentication routes
  app.post('/api/register', async (req, res) => {
    try {
      const data = insertUserSchema.parse(req.body);
      
      // Check if user already exists
      const existingEmail = await storage.getUserByEmail(data.email);
      if (existingEmail) {
        return res.status(400).json({ error: 'Email already exists' });
      }
      
      const existingUsername = await storage.getUserByUsername(data.username);
      if (existingUsername) {
        return res.status(400).json({ error: 'Username already exists' });
      }
      
      const user = await storage.createUser(data);
      
      // Log the user in after registration
      req.login(user, (err) => {
        if (err) {
          return res.status(500).json({ error: 'Failed to log in after registration' });
        }
        const { password, ...userWithoutPassword } = user;
        res.json(userWithoutPassword);
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: error.errors });
      } else {
        console.error('Registration error:', error);
        res.status(500).json({ error: 'Failed to register user' });
      }
    }
  });

  app.post('/api/login', (req, res, next) => {
    passport.authenticate('local', (err: any, user: any, info: any) => {
      if (err) {
        return res.status(500).json({ error: 'Authentication error' });
      }
      if (!user) {
        return res.status(401).json({ error: info?.message || 'Invalid credentials' });
      }
      req.login(user, (err) => {
        if (err) {
          return res.status(500).json({ error: 'Login failed' });
        }
        const { password, ...userWithoutPassword } = user;
        res.json(userWithoutPassword);
      });
    })(req, res, next);
  });

  app.post('/api/logout', (req, res) => {
    req.logout((err) => {
      if (err) {
        return res.status(500).json({ error: 'Logout failed' });
      }
      req.session.destroy((err) => {
        if (err) {
          return res.status(500).json({ error: 'Session destruction failed' });
        }
        res.clearCookie('connect.sid');
        res.json({ message: 'Logged out successfully' });
      });
    });
  });

  app.get('/api/user', isAuthenticated, async (req, res) => {
    try {
      const user = await storage.getUserById(req.user!.id);
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }
      const { password, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);
    } catch (error) {
      console.error('Error fetching user:', error);
      res.status(500).json({ error: 'Failed to fetch user' });
    }
  });

  app.post('/api/forgot-password', async (req, res) => {
    try {
      const { email } = req.body;
      const user = await storage.getUserByEmail(email);
      
      if (!user) {
        // Don't reveal if email exists
        return res.json({ message: 'If the email exists, a reset link has been sent' });
      }
      
      const token = await storage.createPasswordResetToken(user.id);
      // In production, send email with reset link
      // For now, just return success
      res.json({ message: 'Password reset link sent', token }); // Remove token in production
    } catch (error) {
      console.error('Password reset error:', error);
      res.status(500).json({ error: 'Failed to process password reset' });
    }
  });

  app.post('/api/reset-password', async (req, res) => {
    try {
      const { token, newPassword } = req.body;
      const user = await storage.getUserByResetToken(token);
      
      if (!user) {
        return res.status(400).json({ error: 'Invalid or expired token' });
      }
      
      await storage.updateUserPassword(user.id, newPassword);
      await storage.clearPasswordResetToken(user.id);
      
      res.json({ message: 'Password reset successfully' });
    } catch (error) {
      console.error('Password reset error:', error);
      res.status(500).json({ error: 'Failed to reset password' });
    }
  });

  // Team routes
  app.post('/api/teams/create', isAuthenticated, async (req, res) => {
    try {
      const data = insertTeamSchema.parse({
        ...req.body,
        createdBy: req.user!.id,
      });
      
      // Generate unique team code
      const code = Math.random().toString(36).substring(2, 8).toUpperCase();
      const team = await storage.createTeam({ ...data, code });
      
      // Add creator as team member
      await storage.addTeamMember({
        teamId: team.id,
        userId: req.user!.id,
        role: 'admin',
      });
      
      res.json(team);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: error.errors });
      } else {
        console.error('Team creation error:', error);
        res.status(500).json({ error: 'Failed to create team' });
      }
    }
  });

  app.post('/api/teams/join', isAuthenticated, async (req, res) => {
    try {
      const { code } = req.body;
      const team = await storage.getTeamByCode(code);
      
      if (!team) {
        return res.status(404).json({ error: 'Team not found' });
      }
      
      // Check if already a member
      const members = await storage.getTeamMembers(team.id);
      if (members.some(m => m.id === req.user!.id)) {
        return res.status(400).json({ error: 'Already a member of this team' });
      }
      
      await storage.addTeamMember({
        teamId: team.id,
        userId: req.user!.id,
        role: 'member',
      });
      
      res.json(team);
    } catch (error) {
      console.error('Team join error:', error);
      res.status(500).json({ error: 'Failed to join team' });
    }
  });

  app.get('/api/teams/my', isAuthenticated, async (req, res) => {
    try {
      const teams = await storage.getUserTeams(req.user!.id);
      res.json(teams);
    } catch (error) {
      console.error('Error fetching teams:', error);
      res.status(500).json({ error: 'Failed to fetch teams' });
    }
  });

  app.get('/api/teams/:teamId/members', isAuthenticated, async (req, res) => {
    try {
      const members = await storage.getTeamMembers(req.params.teamId);
      res.json(members);
    } catch (error) {
      console.error('Error fetching team members:', error);
      res.status(500).json({ error: 'Failed to fetch team members' });
    }
  });

  app.post('/api/teams/:teamId/leave', isAuthenticated, async (req, res) => {
    try {
      await storage.removeTeamMember(req.params.teamId, req.user!.id);
      res.json({ message: 'Left team successfully' });
    } catch (error) {
      console.error('Error leaving team:', error);
      res.status(500).json({ error: 'Failed to leave team' });
    }
  });

  // Unit and Module routes
  app.get('/api/units', async (req, res) => {
    try {
      const units = await storage.getAllUnits();
      res.json(units);
    } catch (error) {
      console.error('Error fetching units:', error);
      res.status(500).json({ error: 'Failed to fetch units' });
    }
  });

  app.get('/api/units/:id', async (req, res) => {
    try {
      const unit = await storage.getUnitById(req.params.id);
      if (!unit) {
        return res.status(404).json({ error: 'Unit not found' });
      }
      res.json(unit);
    } catch (error) {
      console.error('Error fetching unit:', error);
      res.status(500).json({ error: 'Failed to fetch unit' });
    }
  });

  app.get('/api/units/:unitId/modules', async (req, res) => {
    try {
      const modules = await storage.getModulesByUnit(req.params.unitId);
      res.json(modules);
    } catch (error) {
      console.error('Error fetching modules:', error);
      res.status(500).json({ error: 'Failed to fetch modules' });
    }
  });

  app.get('/api/modules/:id', async (req, res) => {
    try {
      const module = await storage.getModuleById(req.params.id);
      if (!module) {
        return res.status(404).json({ error: 'Module not found' });
      }
      res.json(module);
    } catch (error) {
      console.error('Error fetching module:', error);
      res.status(500).json({ error: 'Failed to fetch module' });
    }
  });

  // Progress routes
  app.get('/api/progress/user/:unitId?', isAuthenticated, async (req, res) => {
    try {
      let progress;
      if (req.params.unitId) {
        // Get progress for specific unit
        const modules = await storage.getModulesByUnit(req.params.unitId);
        const moduleIds = modules.map(m => m.id);
        const allProgress = await storage.getUserProgress(req.user!.id);
        progress = allProgress.filter(p => moduleIds.includes(p.moduleId));
      } else {
        progress = await storage.getUserProgress(req.user!.id);
      }
      res.json(progress);
    } catch (error) {
      console.error('Error fetching user progress:', error);
      res.status(500).json({ error: 'Failed to fetch progress' });
    }
  });

  app.post('/api/progress/update', isAuthenticated, async (req, res) => {
    try {
      const { moduleId, ...data } = req.body;
      const progress = await storage.updateUserProgress(req.user!.id, moduleId, data);
      
      // Update team progress if user is in a team
      const teams = await storage.getUserTeams(req.user!.id);
      for (const team of teams) {
        await storage.updateTeamProgress(team.id, moduleId);
      }
      
      res.json(progress);
    } catch (error) {
      console.error('Error updating progress:', error);
      res.status(500).json({ error: 'Failed to update progress' });
    }
  });

  app.get('/api/progress/team/:teamId', isAuthenticated, async (req, res) => {
    try {
      const progress = await storage.getTeamProgress(req.params.teamId);
      res.json(progress);
    } catch (error) {
      console.error('Error fetching team progress:', error);
      res.status(500).json({ error: 'Failed to fetch team progress' });
    }
  });

  // Notes routes
  app.post('/api/notes', isAuthenticated, async (req, res) => {
    try {
      const data = insertNoteSchema.parse({
        ...req.body,
        userId: req.user!.id,
      });
      const note = await storage.createNote(data);
      res.json(note);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: error.errors });
      } else {
        console.error('Error creating note:', error);
        res.status(500).json({ error: 'Failed to create note' });
      }
    }
  });

  app.get('/api/notes', isAuthenticated, async (req, res) => {
    try {
      const { moduleId } = req.query;
      const notes = await storage.getUserNotes(req.user!.id, moduleId as string);
      res.json(notes);
    } catch (error) {
      console.error('Error fetching notes:', error);
      res.status(500).json({ error: 'Failed to fetch notes' });
    }
  });

  app.put('/api/notes/:id', isAuthenticated, async (req, res) => {
    try {
      const { content } = req.body;
      const note = await storage.updateNote(req.params.id, content);
      if (!note) {
        return res.status(404).json({ error: 'Note not found' });
      }
      res.json(note);
    } catch (error) {
      console.error('Error updating note:', error);
      res.status(500).json({ error: 'Failed to update note' });
    }
  });

  app.delete('/api/notes/:id', isAuthenticated, async (req, res) => {
    try {
      await storage.deleteNote(req.params.id);
      res.json({ message: 'Note deleted successfully' });
    } catch (error) {
      console.error('Error deleting note:', error);
      res.status(500).json({ error: 'Failed to delete note' });
    }
  });

  // Leadership test route (simplified)
  app.post('/api/leadership-test', isAuthenticated, async (req, res) => {
    try {
      const { score, data } = req.body;
      await storage.updateUser(req.user!.id, {
        hasCompletedLeadershipTest: true,
        leadershipTestScore: score,
        leadershipTestData: data,
      });
      res.json({ message: 'Leadership test completed' });
    } catch (error) {
      console.error('Error saving leadership test:', error);
      res.status(500).json({ error: 'Failed to save leadership test' });
    }
  });

  // Health check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });
}
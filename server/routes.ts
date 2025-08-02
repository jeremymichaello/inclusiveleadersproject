import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { insertTeamSchema, insertTeamMemberSchema, insertUserProgressSchema } from "@shared/schema";
import { z } from "zod";
import { randomBytes } from "crypto";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Initialize default data
  await storage.initializeDefaultData();

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Team routes
  app.post('/api/teams', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const teamData = insertTeamSchema.parse({
        ...req.body,
        code: generateTeamCode(),
        createdBy: userId,
      });

      const team = await storage.createTeam(teamData);
      
      // Add creator as admin
      await storage.addTeamMember({
        teamId: team.id,
        userId: userId,
        role: "admin",
      });

      res.json(team);
    } catch (error) {
      console.error("Error creating team:", error);
      res.status(500).json({ message: "Failed to create team" });
    }
  });

  app.post('/api/teams/join', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { code } = req.body;

      if (!code) {
        return res.status(400).json({ message: "Team code is required" });
      }

      const team = await storage.getTeamByCode(code);
      if (!team) {
        return res.status(404).json({ message: "Team not found" });
      }

      const teamMember = await storage.addTeamMember({
        teamId: team.id,
        userId: userId,
        role: "member",
      });

      res.json({ team, teamMember });
    } catch (error) {
      console.error("Error joining team:", error);
      res.status(500).json({ message: "Failed to join team" });
    }
  });

  app.get('/api/teams/my', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const teams = await storage.getUserTeams(userId);
      res.json(teams);
    } catch (error) {
      console.error("Error fetching user teams:", error);
      res.status(500).json({ message: "Failed to fetch teams" });
    }
  });

  app.get('/api/teams/:teamId/members', isAuthenticated, async (req, res) => {
    try {
      const { teamId } = req.params;
      const members = await storage.getTeamMembers(teamId);
      res.json(members);
    } catch (error) {
      console.error("Error fetching team members:", error);
      res.status(500).json({ message: "Failed to fetch team members" });
    }
  });

  // Learning content routes
  app.get('/api/units', async (req, res) => {
    try {
      const units = await storage.getUnits();
      res.json(units);
    } catch (error) {
      console.error("Error fetching units:", error);
      res.status(500).json({ message: "Failed to fetch units" });
    }
  });

  app.get('/api/units/:unitId/modules', async (req, res) => {
    try {
      const { unitId } = req.params;
      const modules = await storage.getModulesByUnit(unitId);
      res.json(modules);
    } catch (error) {
      console.error("Error fetching modules:", error);
      res.status(500).json({ message: "Failed to fetch modules" });
    }
  });

  app.get('/api/modules/:moduleId', async (req, res) => {
    try {
      const { moduleId } = req.params;
      const module = await storage.getModule(moduleId);
      if (!module) {
        return res.status(404).json({ message: "Module not found" });
      }
      res.json(module);
    } catch (error) {
      console.error("Error fetching module:", error);
      res.status(500).json({ message: "Failed to fetch module" });
    }
  });

  // Progress routes
  app.get('/api/progress/user/:unitId', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { unitId } = req.params;
      const progress = await storage.getUserProgressByUnit(userId, unitId);
      res.json(progress);
    } catch (error) {
      console.error("Error fetching user progress:", error);
      res.status(500).json({ message: "Failed to fetch progress" });
    }
  });

  app.post('/api/progress', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const progressData = insertUserProgressSchema.parse({
        ...req.body,
        userId,
      });

      const progress = await storage.updateUserProgress(progressData);
      
      // Update team progress if user is part of a team
      const teams = await storage.getUserTeams(userId);
      for (const team of teams) {
        await storage.updateTeamProgress(team.id, progressData.moduleId);
      }

      res.json(progress);
    } catch (error) {
      console.error("Error updating progress:", error);
      res.status(500).json({ message: "Failed to update progress" });
    }
  });

  app.get('/api/progress/team/:teamId', isAuthenticated, async (req, res) => {
    try {
      const { teamId } = req.params;
      const progress = await storage.getTeamProgress(teamId);
      res.json(progress);
    } catch (error) {
      console.error("Error fetching team progress:", error);
      res.status(500).json({ message: "Failed to fetch team progress" });
    }
  });

  // Notes routes  
  app.get('/api/notes/all', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const notes = await storage.getAllUserNotes(userId);
      res.json(notes);
    } catch (error) {
      console.error("Error fetching all notes:", error);
      res.status(500).json({ message: "Failed to fetch all notes" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

function generateTeamCode(): string {
  const prefix = "TEAM";
  const year = new Date().getFullYear();
  const random = randomBytes(3).toString('hex').toUpperCase();
  return `${prefix}-${year}-${random}`;
}

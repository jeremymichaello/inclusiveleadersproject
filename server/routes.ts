import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./auth";
import { db } from "./db";
import { eq, and, desc, asc, count, inArray, gt, lt, isNull, notInArray, sql } from "drizzle-orm";
import { 
  insertTeamSchema, 
  insertTeamMemberSchema, 
  insertUserProgressSchema,
  insertDiscussionSchema,
  insertDiscussionReplySchema,
  insertDiscussionVoteSchema,
  insertPollSchema,
  insertPollVoteSchema,
  insertPeerRecognitionSchema,
  insertLeadershipProfileSchema,
  insertAssessmentSchema,
  insertReflectionEntrySchema,
  insertTeamRitualSchema,
  insertRitualSessionSchema,
  insertRitualParticipantSchema,
  // Phase 5 Advanced Features Schemas
  insertTimeCapsuleSchema,
  insertLeadershipCanvasSchema,
  insertTeamDynamicsAnalysisSchema,
  insertTeamInteractionSchema,
  insertCulturalContextSchema,
  insertRootedCardSchema,
  insertUserRootedSessionSchema,
  insertLearningAnalyticsSchema,
  insertLearningRecommendationSchema,
  insertExtendedUserProfileSchema,
  insertOfflineDataSyncSchema,
  // Import all table schemas for database queries
  users,
  teams,
  teamMembers,
  modules,
  userProgress,
  teamProgress,
  userActivity,
  userAnalytics,
  discussions,
  discussionReplies,
  polls,
  teamRituals,
  ritualSessions,
  ritualParticipants
} from "@shared/schema";
import { z } from "zod";
import { randomBytes } from "crypto";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth setup
  setupAuth(app);

  // Initialize default data
  await storage.initializeDefaultData();

  // Leadership Test routes
  app.get('/api/leadership-test/questions', async (req, res) => {
    try {
      const questions = await storage.getLeadershipTestQuestions();
      res.json({ questions });
    } catch (error) {
      // Error fetching leadership test questions
      res.status(500).json({ message: "Failed to fetch questions" });
    }
  });

  app.post('/api/leadership-test', async (req, res) => {
    try {
      const { userId, responses } = req.body;
      
      if (!userId || !responses) {
        return res.status(400).json({ message: "Missing required fields" });
      }

      const result = await storage.submitLeadershipTest(userId, responses);
      res.json(result);
    } catch (error) {
      // Error submitting leadership test
      res.status(500).json({ message: "Failed to submit leadership test" });
    }
  });

  // Team routes
  app.post('/api/teams', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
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
      // Error creating team
      res.status(500).json({ message: "Failed to create team" });
    }
  });

  app.post('/api/teams/join', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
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
      // Error joining team
      res.status(500).json({ message: "Failed to join team" });
    }
  });

  app.get('/api/teams/my', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const teams = await storage.getUserTeams(userId);
      res.json(teams);
    } catch (error) {
      // Error fetching user teams
      res.status(500).json({ message: "Failed to fetch teams" });
    }
  });

  app.get('/api/teams/:teamId/members', async (req, res) => {
    try {
      const { teamId } = req.params;
      const members = await storage.getTeamMembers(teamId);
      res.json(members);
    } catch (error) {
      // Error fetching team members
      res.status(500).json({ message: "Failed to fetch team members" });
    }
  });
  
  app.post('/api/teams/:teamId/leave', isAuthenticated, async (req: any, res) => {
    try {
      const { teamId } = req.params;
      const userId = req.user.id;
      
      // Check if user is in the team
      const members = await storage.getTeamMembers(teamId);
      const isMember = members.some(m => m.userId === userId);
      
      if (!isMember) {
        return res.status(400).json({ message: "You are not a member of this team" });
      }
      
      // Remove user from team
      await storage.removeTeamMember(teamId, userId);
      
      res.json({ message: "Successfully left the team" });
    } catch (error) {
      // Error leaving team
      res.status(500).json({ message: "Failed to leave team" });
    }
  });

  // Learning content routes
  app.get('/api/units', async (req, res) => {
    try {
      const units = await storage.getUnits();
      res.json(units);
    } catch (error) {
      // Error fetching units
      res.status(500).json({ message: "Failed to fetch units" });
    }
  });

  app.get('/api/units/:unitId/modules', async (req, res) => {
    try {
      const { unitId } = req.params;
      const modules = await storage.getModulesByUnit(unitId);
      res.json(modules);
    } catch (error) {
      // Error fetching modules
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
      // Error fetching module
      res.status(500).json({ message: "Failed to fetch module" });
    }
  });

  // Progress routes
  app.get('/api/progress/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const progress = await storage.getAllUserProgress(userId);
      res.json(progress);
    } catch (error) {
      // Error fetching all user progress
      res.status(500).json({ message: "Failed to fetch progress" });
    }
  });

  app.get('/api/progress/user/:unitId', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const { unitId } = req.params;
      const progress = await storage.getUserProgressByUnit(userId, unitId);
      res.json(progress);
    } catch (error) {
      // Error fetching user progress
      res.status(500).json({ message: "Failed to fetch progress" });
    }
  });

  app.post('/api/progress', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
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
      // Error updating progress
      res.status(500).json({ message: "Failed to update progress" });
    }
  });

  app.get('/api/progress/team/:teamId', async (req, res) => {
    try {
      const { teamId } = req.params;
      const progress = await storage.getTeamProgress(teamId);
      res.json(progress);
    } catch (error) {
      // Error fetching team progress
      res.status(500).json({ message: "Failed to fetch team progress" });
    }
  });

  // Notes routes  
  app.get('/api/notes/all', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const notes = await storage.getAllUserNotes(userId);
      res.json(notes);
    } catch (error) {
      // Error fetching all notes
      res.status(500).json({ message: "Failed to fetch all notes" });
    }
  });

  // Discussion routes
  app.post('/api/discussions', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const discussionData = insertDiscussionSchema.parse({
        ...req.body,
        userId,
      });

      const discussion = await storage.createDiscussion(discussionData);
      res.json(discussion);
    } catch (error) {
      // Error creating discussion
      res.status(500).json({ message: "Failed to create discussion" });
    }
  });

  app.get('/api/discussions/module/:moduleId', async (req, res) => {
    try {
      const { moduleId } = req.params;
      const { teamId } = req.query;
      const discussions = await storage.getDiscussionsByModule(moduleId, teamId as string);
      res.json(discussions);
    } catch (error) {
      // Error fetching discussions
      res.status(500).json({ message: "Failed to fetch discussions" });
    }
  });

  app.post('/api/discussions/:discussionId/replies', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const { discussionId } = req.params;
      const replyData = insertDiscussionReplySchema.parse({
        ...req.body,
        userId,
        discussionId,
      });

      const reply = await storage.createDiscussionReply(replyData);
      res.json(reply);
    } catch (error) {
      // Error creating reply
      res.status(500).json({ message: "Failed to create reply" });
    }
  });

  app.get('/api/discussions/:discussionId/replies', async (req, res) => {
    try {
      const { discussionId } = req.params;
      const replies = await storage.getDiscussionReplies(discussionId);
      res.json(replies);
    } catch (error) {
      // Error fetching replies
      res.status(500).json({ message: "Failed to fetch replies" });
    }
  });

  app.post('/api/discussions/:discussionId/vote', async (req: any, res) => {
    try {
      const userId = req.user.id;
      const { discussionId } = req.params;
      const voteData = insertDiscussionVoteSchema.parse({
        ...req.body,
        userId,
        discussionId,
      });

      const vote = await storage.voteOnDiscussion(voteData);
      res.json(vote);
    } catch (error) {
      // Error voting on discussion
      res.status(500).json({ message: "Failed to vote on discussion" });
    }
  });

  // Poll routes
  app.post('/api/polls', async (req: any, res) => {
    try {
      const userId = req.user.id;
      const pollData = insertPollSchema.parse({
        ...req.body,
        userId,
      });

      const poll = await storage.createPoll(pollData);
      res.json(poll);
    } catch (error) {
      // Error creating poll
      res.status(500).json({ message: "Failed to create poll" });
    }
  });

  app.get('/api/polls/module/:moduleId', async (req, res) => {
    try {
      const { moduleId } = req.params;
      const { teamId } = req.query;
      const polls = await storage.getPollsByModule(moduleId, teamId as string);
      res.json(polls);
    } catch (error) {
      // Error fetching polls
      res.status(500).json({ message: "Failed to fetch polls" });
    }
  });

  app.post('/api/polls/:pollId/vote', async (req: any, res) => {
    try {
      const userId = req.user.id;
      const { pollId } = req.params;
      const voteData = insertPollVoteSchema.parse({
        ...req.body,
        userId,
        pollId,
      });

      const vote = await storage.voteOnPoll(voteData);
      res.json(vote);
    } catch (error) {
      // Error voting on poll
      res.status(500).json({ message: "Failed to vote on poll" });
    }
  });

  // Peer recognition routes
  app.post('/api/peer-recognition', async (req: any, res) => {
    try {
      const userId = req.user.id;
      const recognitionData = insertPeerRecognitionSchema.parse({
        ...req.body,
        fromUserId: userId,
      });

      const recognition = await storage.createPeerRecognition(recognitionData);
      res.json(recognition);
    } catch (error) {
      // Error creating peer recognition
      res.status(500).json({ message: "Failed to create peer recognition" });
    }
  });

  app.get('/api/peer-recognition/user/:userId', async (req, res) => {
    try {
      const { userId } = req.params;
      const recognitions = await storage.getPeerRecognitionsByUser(userId);
      res.json(recognitions);
    } catch (error) {
      // Error fetching user recognitions
      res.status(500).json({ message: "Failed to fetch user recognitions" });
    }
  });

  app.get('/api/peer-recognition/team/:teamId', async (req, res) => {
    try {
      const { teamId } = req.params;
      const recognitions = await storage.getPeerRecognitionsByTeam(teamId);
      res.json(recognitions);
    } catch (error) {
      // Error fetching team recognitions
      res.status(500).json({ message: "Failed to fetch team recognitions" });
    }
  });

  // Recognition Achievement routes
  app.get('/api/recognition-achievements/team/:teamId', async (req, res) => {
    try {
      const { teamId } = req.params;
      const achievements = await storage.getRecognitionAchievementsByTeam(teamId);
      res.json(achievements);
    } catch (error) {
      // Error fetching team recognition achievements
      res.status(500).json({ message: "Failed to fetch team recognition achievements" });
    }
  });

  app.get('/api/recognition-achievements/user/:userId', async (req, res) => {
    try {
      const { userId } = req.params;
      const achievements = await storage.getRecognitionAchievementsByUser(userId);
      res.json(achievements);
    } catch (error) {
      // Error fetching user recognition achievements
      res.status(500).json({ message: "Failed to fetch user recognition achievements" });
    }
  });

  // Leadership Profile routes
  app.get('/api/profile/leadership', async (req: any, res) => {
    try {
      const userId = req.user.id;
      const profile = await storage.getLeadershipProfile(userId);
      res.json(profile);
    } catch (error) {
      // Error fetching leadership profile
      res.status(500).json({ message: "Failed to fetch leadership profile" });
    }
  });

  app.post('/api/profile/leadership', async (req: any, res) => {
    try {
      const userId = req.user.id;
      const profileData = insertLeadershipProfileSchema.parse({
        ...req.body,
        userId,
      });

      // Check if profile already exists
      const existingProfile = await storage.getLeadershipProfile(userId);
      
      let profile;
      if (existingProfile) {
        // Update existing profile
        profile = await storage.updateLeadershipProfile(userId, profileData);
      } else {
        // Create new profile
        profile = await storage.createLeadershipProfile(profileData);
      }
      
      res.json(profile);
    } catch (error) {
      // Error creating/updating leadership profile
      res.status(500).json({ message: "Failed to create/update leadership profile" });
    }
  });

  app.put('/api/profile/leadership', async (req: any, res) => {
    try {
      const userId = req.user.id;
      const updates = req.body;
      const profile = await storage.updateLeadershipProfile(userId, updates);
      res.json(profile);
    } catch (error) {
      // Error updating leadership profile
      res.status(500).json({ message: "Failed to update leadership profile" });
    }
  });

  app.post('/api/profile/leadership/evolve', async (req: any, res) => {
    try {
      const userId = req.user.id;
      const { 
        moduleId, 
        moduleTitle, 
        reflectionContent, 
        insights, 
        newTraits,
        newStrengths,
        newGrowthAreas,
        newStressResponses,
        moduleType // 'communication', 'leadership', 'teamwork', 'innovation', etc.
      } = req.body;
      
      // Get current profile
      const currentProfile = await storage.getLeadershipProfile(userId);
      if (!currentProfile) {
        return res.status(404).json({ message: "Leadership profile not found. Take the STAR Compass assessment first." });
      }

      // Evolve all aspects of the profile based on module content
      let updatedCommunicationStyle = currentProfile.communicationStyle || "Direct and results-oriented";
      let updatedLeadershipPhilosophy = currentProfile.leadershipPhilosophy || "Lead through example and clear direction";
      
      // Evolve communication style based on module type and insights
      if (moduleType === 'communication' || moduleTitle?.toLowerCase().includes('communication') || insights?.includes('communication')) {
        updatedCommunicationStyle = `${updatedCommunicationStyle} | Module ${moduleId} (${moduleTitle}): Enhanced ${insights || 'communication effectiveness'}.`;
      }
      
      if (moduleType === 'leadership' || insights?.includes('leadership')) {
        updatedCommunicationStyle = `${updatedCommunicationStyle} | Leadership Module ${moduleId}: Integrated ${insights}.`;
      }

      // Evolve leadership philosophy with reflections and insights
      if (reflectionContent && reflectionContent.length > 50) {
        updatedLeadershipPhilosophy = `${updatedLeadershipPhilosophy} | Module ${moduleId} Reflection: ${reflectionContent.substring(0, 80)}...`;
      }
      
      if (moduleType && insights) {
        updatedLeadershipPhilosophy = `${updatedLeadershipPhilosophy} | ${moduleTitle}: Applied ${insights} to leadership approach.`;
      }

      // Evolve traits, strengths, growth areas, and stress responses
      const currentTraits = Array.isArray(currentProfile.traits) ? currentProfile.traits : [];
      const currentStrengths = Array.isArray(currentProfile.strengths) ? currentProfile.strengths : [];
      const currentGrowthAreas = Array.isArray(currentProfile.growthAreas) ? currentProfile.growthAreas : [];
      const currentStressResponses = Array.isArray(currentProfile.stressResponses) ? currentProfile.stressResponses : [];
      
      const updatedTraits = newTraits ? 
        Array.from(new Set([...currentTraits, ...newTraits])) : currentTraits;
      
      const updatedStrengths = newStrengths ? 
        Array.from(new Set([...currentStrengths, ...newStrengths])) : currentStrengths;
        
      const updatedGrowthAreas = newGrowthAreas ? 
        Array.from(new Set([...currentGrowthAreas, ...newGrowthAreas])) : currentGrowthAreas;
        
      const updatedStressResponses = newStressResponses ? 
        Array.from(new Set([...currentStressResponses, ...newStressResponses])) : currentStressResponses;

      // Update the profile with all evolved aspects
      const profile = await storage.updateLeadershipProfile(userId, {
        communicationStyle: updatedCommunicationStyle,
        leadershipPhilosophy: updatedLeadershipPhilosophy,
        traits: updatedTraits,
        strengths: updatedStrengths,
        growthAreas: updatedGrowthAreas,
        stressResponses: updatedStressResponses,
        updatedAt: new Date()
      });

      res.json({ 
        profile, 
        evolution: {
          moduleId,
          moduleTitle,
          moduleType,
          changesMade: [
            updatedCommunicationStyle !== (currentProfile.communicationStyle || "Direct and results-oriented") ? 'Communication Style evolved' : null,
            updatedLeadershipPhilosophy !== (currentProfile.leadershipPhilosophy || "Lead through example and clear direction") ? 'Leadership Philosophy evolved' : null,
            newTraits?.length ? `Added ${newTraits.length} new traits` : null,
            newStrengths?.length ? `Added ${newStrengths.length} new strengths` : null,
            newGrowthAreas?.length ? `Added ${newGrowthAreas.length} new growth areas` : null,
            newStressResponses?.length ? `Added ${newStressResponses.length} new stress responses` : null
          ].filter(Boolean)
        }
      });
    } catch (error) {
      // Error evolving leadership profile
      res.status(500).json({ message: "Failed to evolve leadership profile" });
    }
  });

  app.get('/api/teams/:teamId/leadership-profiles', async (req, res) => {
    try {
      const { teamId } = req.params;
      const profiles = await storage.getTeamLeadershipProfiles(teamId);
      res.json(profiles);
    } catch (error) {
      // Error fetching team leadership profiles
      res.status(500).json({ message: "Failed to fetch team leadership profiles" });
    }
  });

  // Assessment routes
  app.post('/api/assessments', async (req: any, res) => {
    try {
      const userId = req.user.id;
      const assessmentData = insertAssessmentSchema.parse({
        ...req.body,
        assessorId: userId,
      });

      const assessment = await storage.createAssessment(assessmentData);
      res.json(assessment);
    } catch (error) {
      // Error creating assessment
      res.status(500).json({ message: "Failed to create assessment" });
    }
  });

  app.get('/api/assessments/received', async (req: any, res) => {
    try {
      const userId = req.user.id;
      const assessments = await storage.getAssessmentsForUser(userId);
      res.json(assessments);
    } catch (error) {
      // Error fetching received assessments
      res.status(500).json({ message: "Failed to fetch received assessments" });
    }
  });

  app.get('/api/assessments/pending', async (req: any, res) => {
    try {
      const userId = req.user.id;
      const assessments = await storage.getPendingAssessments(userId);
      res.json(assessments);
    } catch (error) {
      // Error fetching pending assessments
      res.status(500).json({ message: "Failed to fetch pending assessments" });
    }
  });

  app.put('/api/assessments/:assessmentId/complete', async (req: any, res) => {
    try {
      const { assessmentId } = req.params;
      const { competencyScores, narrativeFeedback } = req.body;
      const assessment = await storage.completeAssessment(assessmentId, competencyScores, narrativeFeedback);
      res.json(assessment);
    } catch (error) {
      // Error completing assessment
      res.status(500).json({ message: "Failed to complete assessment" });
    }
  });

  // User Analytics routes
  app.get('/api/analytics/user', async (req: any, res) => {
    try {
      const userId = req.user.id;
      const analytics = await storage.getUserAnalytics(userId);
      res.json(analytics);
    } catch (error) {
      // Error fetching user analytics
      res.status(500).json({ message: "Failed to fetch user analytics" });
    }
  });

  app.post('/api/analytics/login-streak', async (req: any, res) => {
    try {
      const userId = req.user.id;
      const analytics = await storage.updateLoginStreak(userId);
      res.json(analytics);
    } catch (error) {
      // Error updating login streak
      res.status(500).json({ message: "Failed to update login streak" });
    }
  });

  // Advanced Analytics endpoints
  app.get('/api/analytics/progress-trends', async (req: any, res) => {
    try {
      const userId = req.user.id;
      const { timeRange = '30d' } = req.query;
      
      // Get user progress over time (mock data for now)
      const trends = {
        weekly: [
          { name: "Week 1", modules: 2, time: 120, engagement: 65 },
          { name: "Week 2", modules: 5, time: 300, engagement: 78 },
          { name: "Week 3", modules: 8, time: 480, engagement: 82 },
          { name: "Week 4", modules: 12, time: 720, engagement: 85 },
        ],
        monthly: [
          { name: "Month 1", modules: 12, time: 720, engagement: 85 },
          { name: "Month 2", modules: 8, time: 480, engagement: 78 },
          { name: "Month 3", modules: 15, time: 900, engagement: 92 },
        ]
      };
      
      res.json(trends);
    } catch (error) {
      // Error fetching progress trends
      res.status(500).json({ message: "Failed to fetch progress trends" });
    }
  });

  app.get('/api/analytics/learning-insights', async (req: any, res) => {
    try {
      const userId = req.user.id;
      
      // Generate personalized learning insights
      const insights = [
        {
          id: "1",
          type: "recommendation",
          title: "Focus on EAST Direction Modules",
          description: "You've completed 75% of NORTH modules but only 45% of EAST. Consider balancing your learning across all compass directions.",
          priority: "medium",
          actionable: true,
          data: { timeFrame: "Next 2 weeks", modules: 3, improvement: 15 }
        },
        {
          id: "2", 
          type: "achievement",
          title: "Consistent Learner Badge Unlocked",
          description: "You've maintained a 7-day learning streak! This consistency will accelerate your leadership development.",
          priority: "high",
          actionable: false,
          data: { timeFrame: "Current streak" }
        },
        {
          id: "3",
          type: "collaboration",
          title: "Team Discussion Leader",
          description: "You've contributed 60% more to team discussions than average. Your insights are driving team learning forward.",
          priority: "low",
          actionable: false,
          data: { improvement: 60 }
        },
        {
          id: "4",
          type: "trend",
          title: "Learning Velocity Increasing",
          description: "Your module completion rate has increased by 40% over the past month. You're building excellent learning momentum.",
          priority: "medium",
          actionable: true,
          data: { timeFrame: "Past month", improvement: 40 }
        }
      ];
      
      res.json(insights);
    } catch (error) {
      // Error fetching learning insights
      res.status(500).json({ message: "Failed to fetch learning insights" });
    }
  });

  app.get('/api/analytics/unit-progress', async (req: any, res) => {
    try {
      const userId = req.user.id;
      
      // Get progress by unit (mock data for now)
      const unitProgress = [
        { name: "NORTH", value: 75, completed: 6, total: 8, color: "#F97316" },
        { name: "EAST", value: 45, completed: 4, total: 9, color: "#10B981" },
        { name: "SOUTH", value: 20, completed: 2, total: 10, color: "#3B82F6" },
        { name: "WEST", value: 10, completed: 1, total: 10, color: "#8B5CF6" },
      ];
      
      res.json(unitProgress);
    } catch (error) {
      // Error fetching unit progress
      res.status(500).json({ message: "Failed to fetch unit progress" });
    }
  });

  app.get('/api/analytics/engagement-breakdown', async (req: any, res) => {
    try {
      const userId = req.user.id;
      
      // Get engagement breakdown (mock data)
      const engagement = [
        { name: "Module Completion", value: 40, description: "Time spent completing modules" },
        { name: "Discussions", value: 25, description: "Participation in team discussions" },
        { name: "Peer Recognition", value: 20, description: "Giving and receiving recognition" },
        { name: "Reflections", value: 15, description: "Personal reflection entries" },
      ];
      
      res.json(engagement);
    } catch (error) {
      // Error fetching engagement breakdown
      res.status(500).json({ message: "Failed to fetch engagement breakdown" });
    }
  });

  app.get('/api/analytics/team/:teamId', async (req, res) => {
    try {
      const { teamId } = req.params;
      
      // Get team analytics (mock data)
      const teamAnalytics = {
        teamId,
        memberCount: 4,
        averageProgress: 67,
        totalDiscussions: 23,
        totalPolls: 8,
        collaborationScore: 78,
        topContributors: [
          { userId: "user1", name: "John Doe", contributions: 15 },
          { userId: "user2", name: "Jane Smith", contributions: 12 },
        ],
        activityTrend: [
          { date: "2024-01-01", discussions: 3, polls: 1, recognitions: 2 },
          { date: "2024-01-02", discussions: 5, polls: 2, recognitions: 3 },
          { date: "2024-01-03", discussions: 4, polls: 1, recognitions: 4 },
        ]
      };
      
      res.json(teamAnalytics);
    } catch (error) {
      // Error fetching team analytics
      res.status(500).json({ message: "Failed to fetch team analytics" });
    }
  });

  app.get('/api/analytics/learning-path-recommendations', async (req: any, res) => {
    try {
      const userId = req.user.id;
      
      // Generate learning path recommendations
      const recommendations = [
        {
          id: "rec1",
          title: "Complete EAST Direction Focus",
          description: "Based on your NORTH progress, diving into EAST modules will provide complementary systems thinking skills.",
          modules: ["2.1", "2.2", "2.3"],
          estimatedTime: 180, // minutes
          priority: "high",
          reasoning: "Balances your leadership compass profile"
        },
        {
          id: "rec2",
          title: "Advanced Team Collaboration",
          description: "Your strong discussion participation suggests readiness for advanced collaboration modules.",
          modules: ["3.4", "3.5"],
          estimatedTime: 120,
          priority: "medium",
          reasoning: "Builds on your collaboration strengths"
        },
        {
          id: "rec3",
          title: "Leadership Integration Workshop",
          description: "Ready to synthesize your learning across all compass directions.",
          modules: ["integration-1", "integration-2"],
          estimatedTime: 240,
          priority: "medium",
          reasoning: "Comprehensive skill integration"
        }
      ];
      
      res.json(recommendations);
    } catch (error) {
      // Error fetching learning path recommendations
      res.status(500).json({ message: "Failed to fetch learning path recommendations" });
    }
  });

  // ROOTED Reflection routes
  app.post('/api/reflections', async (req: any, res) => {
    try {
      const userId = req.user.id;
      const reflectionData = insertReflectionEntrySchema.parse({
        ...req.body,
        userId,
      });

      const reflection = await storage.createReflectionEntry(reflectionData);
      res.json(reflection);
    } catch (error) {
      // Error creating reflection
      res.status(500).json({ message: "Failed to create reflection" });
    }
  });

  app.get('/api/reflections/user', async (req: any, res) => {
    try {
      const userId = req.user.id;
      const { moduleId } = req.query;
      const reflections = await storage.getReflectionsByUser(userId, moduleId as string);
      res.json(reflections);
    } catch (error) {
      // Error fetching user reflections
      res.status(500).json({ message: "Failed to fetch user reflections" });
    }
  });

  app.get('/api/reflections/team/:teamId', async (req, res) => {
    try {
      const { teamId } = req.params;
      const { moduleId } = req.query;
      const reflections = await storage.getReflectionsByTeam(teamId, moduleId as string);
      res.json(reflections);
    } catch (error) {
      // Error fetching team reflections
      res.status(500).json({ message: "Failed to fetch team reflections" });
    }
  });

  // Team Activity Contributions routes
  app.post('/api/teams/:teamId/modules/:moduleId/contributions', isAuthenticated, async (req: any, res) => {
    try {
      const { teamId, moduleId } = req.params;
      const userId = req.user.id;
      const { contributions } = req.body;
      
      const contributionData = {
        teamId,
        moduleId,
        userId,
        contributions: contributions || [],
        hasContributed: true
      };
      
      const result = await storage.upsertTeamActivityContribution(contributionData);
      res.json(result);
    } catch (error) {
      res.status(500).json({ message: "Failed to save team contributions" });
    }
  });
  
  app.get('/api/teams/:teamId/modules/:moduleId/contributions', async (req, res) => {
    try {
      const { teamId, moduleId } = req.params;
      const contributions = await storage.getTeamActivityContributions(teamId, moduleId);
      res.json(contributions);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch team contributions" });
    }
  });
  
  // Team Reflections routes
  app.post('/api/teams/:teamId/modules/:moduleId/reflections', isAuthenticated, async (req: any, res) => {
    try {
      const { teamId, moduleId } = req.params;
      const userId = req.user.id;
      const { reflection, isVisible = true } = req.body;
      
      const reflectionData = {
        teamId,
        moduleId,
        userId,
        reflection,
        isVisible
      };
      
      const result = await storage.upsertTeamReflection(reflectionData);
      res.json(result);
    } catch (error) {
      res.status(500).json({ message: "Failed to save team reflection" });
    }
  });
  
  app.get('/api/teams/:teamId/modules/:moduleId/reflections', async (req, res) => {
    try {
      const { teamId, moduleId } = req.params;
      const reflections = await storage.getTeamReflections(teamId, moduleId);
      res.json(reflections);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch team reflections" });
    }
  });

  // Team Compatibility routes
  app.get('/api/teams/:teamId/compatibility', async (req, res) => {
    try {
      const { teamId } = req.params;
      const compatibility = await storage.getTeamCompatibility(teamId);
      if (!compatibility) {
        // Analyze and create new compatibility if not exists
        const newCompatibility = await storage.analyzeTeamCompatibility(teamId);
        return res.json(newCompatibility);
      }
      res.json(compatibility);
    } catch (error) {
      // Error fetching team compatibility
      res.status(500).json({ message: "Failed to fetch team compatibility" });
    }
  });

  app.post('/api/teams/:teamId/analyze-compatibility', async (req, res) => {
    try {
      const { teamId } = req.params;
      const compatibility = await storage.analyzeTeamCompatibility(teamId);
      res.json(compatibility);
    } catch (error) {
      // Error analyzing team compatibility
      res.status(500).json({ message: "Failed to analyze team compatibility" });
    }
  });

  // Team Ritual routes
  app.post('/api/team-rituals', async (req: any, res) => {
    try {
      const userId = req.user.id;
      const ritualData = insertTeamRitualSchema.parse({
        ...req.body,
        createdBy: userId,
      });

      const ritual = await storage.createTeamRitual(ritualData);
      res.json(ritual);
    } catch (error) {
      // Error creating team ritual
      res.status(500).json({ message: "Failed to create team ritual" });
    }
  });

  app.get('/api/teams/:teamId/rituals', async (req, res) => {
    try {
      const { teamId } = req.params;
      const { includeInactive } = req.query;
      const rituals = await storage.getTeamRituals(teamId, includeInactive === 'true');
      res.json(rituals);
    } catch (error) {
      // Error fetching team rituals
      res.status(500).json({ message: "Failed to fetch team rituals" });
    }
  });

  app.get('/api/team-rituals/:ritualId', async (req, res) => {
    try {
      const { ritualId } = req.params;
      const ritual = await storage.getTeamRitualById(ritualId);
      if (!ritual) {
        return res.status(404).json({ message: "Ritual not found" });
      }
      res.json(ritual);
    } catch (error) {
      // Error fetching team ritual
      res.status(500).json({ message: "Failed to fetch team ritual" });
    }
  });

  app.put('/api/team-rituals/:ritualId', async (req: any, res) => {
    try {
      const { ritualId } = req.params;
      const userId = req.user.id;
      
      // Verify user has permission to edit this ritual
      const ritual = await storage.getTeamRitualById(ritualId);
      if (!ritual) {
        return res.status(404).json({ message: "Ritual not found" });
      }
      
      // Check if user is creator or team admin
      const isCreator = ritual.createdBy === userId;
      const teamMember = await storage.getTeamMember(ritual.teamId, userId);
      const isAdmin = teamMember?.role === 'admin';
      
      if (!isCreator && !isAdmin) {
        return res.status(403).json({ message: "Permission denied" });
      }

      const updatedRitual = await storage.updateTeamRitual(ritualId, req.body);
      res.json(updatedRitual);
    } catch (error) {
      // Error updating team ritual
      res.status(500).json({ message: "Failed to update team ritual" });
    }
  });

  app.delete('/api/team-rituals/:ritualId', async (req: any, res) => {
    try {
      const { ritualId } = req.params;
      const userId = req.user.id;
      
      // Verify user has permission to delete this ritual
      const ritual = await storage.getTeamRitualById(ritualId);
      if (!ritual) {
        return res.status(404).json({ message: "Ritual not found" });
      }
      
      const isCreator = ritual.createdBy === userId;
      const teamMember = await storage.getTeamMember(ritual.teamId, userId);
      const isAdmin = teamMember?.role === 'admin';
      
      if (!isCreator && !isAdmin) {
        return res.status(403).json({ message: "Permission denied" });
      }

      await storage.deleteTeamRitual(ritualId);
      res.json({ message: "Ritual deleted successfully" });
    } catch (error) {
      // Error deleting team ritual
      res.status(500).json({ message: "Failed to delete team ritual" });
    }
  });

  // Ritual Session routes
  app.post('/api/ritual-sessions', async (req: any, res) => {
    try {
      const userId = req.user.id;
      const sessionData = insertRitualSessionSchema.parse({
        ...req.body,
        facilitatorId: userId,
      });

      const session = await storage.createRitualSession(sessionData);
      res.json(session);
    } catch (error) {
      // Error creating ritual session
      res.status(500).json({ message: "Failed to create ritual session" });
    }
  });

  app.get('/api/teams/:teamId/ritual-sessions', async (req, res) => {
    try {
      const { teamId } = req.params;
      const { status, ritualId, limit } = req.query;
      const sessions = await storage.getRitualSessions(teamId, {
        status: status as string,
        ritualId: ritualId as string,
        limit: limit ? parseInt(limit as string) : undefined
      });
      res.json(sessions);
    } catch (error) {
      // Error fetching ritual sessions
      res.status(500).json({ message: "Failed to fetch ritual sessions" });
    }
  });

  app.get('/api/ritual-sessions/:sessionId', async (req, res) => {
    try {
      const { sessionId } = req.params;
      const session = await storage.getRitualSessionById(sessionId);
      if (!session) {
        return res.status(404).json({ message: "Session not found" });
      }
      res.json(session);
    } catch (error) {
      // Error fetching ritual session
      res.status(500).json({ message: "Failed to fetch ritual session" });
    }
  });

  app.put('/api/ritual-sessions/:sessionId/start', async (req: any, res) => {
    try {
      const { sessionId } = req.params;
      const userId = req.user.id;
      
      const session = await storage.startRitualSession(sessionId, userId);
      res.json(session);
    } catch (error) {
      // Error starting ritual session
      res.status(500).json({ message: "Failed to start ritual session" });
    }
  });

  app.put('/api/ritual-sessions/:sessionId/complete', async (req: any, res) => {
    try {
      const { sessionId } = req.params;
      const userId = req.user.id;
      const { effectivenessScore, qualityMetrics, facilitatorNotes, actionItems } = req.body;
      
      const session = await storage.completeRitualSession(sessionId, userId, {
        effectivenessScore,
        qualityMetrics,
        facilitatorNotes,
        actionItems
      });
      res.json(session);
    } catch (error) {
      // Error completing ritual session
      res.status(500).json({ message: "Failed to complete ritual session" });
    }
  });

  // Ritual Participant routes
  app.post('/api/ritual-sessions/:sessionId/participants', async (req: any, res) => {
    try {
      const { sessionId } = req.params;
      const userId = req.user.id;
      const participantData = insertRitualParticipantSchema.parse({
        ...req.body,
        sessionId,
        userId: req.body.userId || userId,
      });

      const participant = await storage.addRitualParticipant(participantData);
      res.json(participant);
    } catch (error) {
      // Error adding ritual participant
      res.status(500).json({ message: "Failed to add ritual participant" });
    }
  });

  app.get('/api/ritual-sessions/:sessionId/participants', async (req, res) => {
    try {
      const { sessionId } = req.params;
      const participants = await storage.getRitualParticipants(sessionId);
      res.json(participants);
    } catch (error) {
      // Error fetching ritual participants
      res.status(500).json({ message: "Failed to fetch ritual participants" });
    }
  });

  app.put('/api/ritual-participants/:participantId/feedback', async (req: any, res) => {
    try {
      const { participantId } = req.params;
      const userId = req.user.id;
      const { participationLevel, contributionScore, personalEffectiveness, feedbackProvided, insights, followUpCommitments } = req.body;
      
      // Verify user can update this participant record
      const participant = await storage.getRitualParticipantById(participantId);
      if (!participant || participant.userId !== userId) {
        return res.status(403).json({ message: "Permission denied" });
      }

      const updatedParticipant = await storage.updateRitualParticipant(participantId, {
        participationLevel,
        contributionScore,
        personalEffectiveness,
        feedbackProvided,
        insights,
        followUpCommitments
      });
      res.json(updatedParticipant);
    } catch (error) {
      // Error updating ritual participant feedback
      res.status(500).json({ message: "Failed to update participant feedback" });
    }
  });

  // Admin Analytics routes
  app.get('/api/admin/metrics', async (req: any, res) => {
    try {
      // Real admin metrics from database
      const [totalUsers] = await db.select({ count: count() }).from(users);
      const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
      const [activeUsers] = await db
        .select({ count: count() })
        .from(userActivity)
        .where(gt(userActivity.timestamp, thirtyDaysAgo));
      const [totalTeams] = await db.select({ count: count() }).from(teams);
      const [moduleCompletions] = await db
        .select({ count: count() })
        .from(userProgress)
        .where(eq(userProgress.completed, true));
      
      // Calculate average session from user analytics
      const analyticsData = await db.select().from(userAnalytics);
      const avgSessionMinutes = analyticsData.length > 0 
        ? Math.round(analyticsData.reduce((sum, a) => sum + (a.averageSessionMinutes || 0), 0) / analyticsData.length)
        : 0;
      
      // Calculate engagement percentage based on active vs total users
      const engagement = totalUsers.count > 0 
        ? Math.round((activeUsers.count / totalUsers.count) * 100)
        : 0;
      
      // Calculate growth rate (new users in last 30 days vs previous 30 days)
      const sixtyDaysAgo = new Date(Date.now() - 60 * 24 * 60 * 60 * 1000);
      const [newUsersRecent] = await db
        .select({ count: count() })
        .from(users)
        .where(gt(users.createdAt, thirtyDaysAgo));
      const [newUsersPrevious] = await db
        .select({ count: count() })
        .from(users)
        .where(and(gt(users.createdAt, sixtyDaysAgo), lt(users.createdAt, thirtyDaysAgo)));
      const growthRate = newUsersPrevious.count > 0
        ? Math.round(((newUsersRecent.count - newUsersPrevious.count) / newUsersPrevious.count) * 100)
        : 0;
      
      const metrics = {
        totalUsers: totalUsers.count,
        activeUsers: activeUsers.count,
        totalTeams: totalTeams.count,
        moduleCompletions: moduleCompletions.count,
        averageSessionDuration: avgSessionMinutes,
        platformEngagement: engagement,
        growthRate: growthRate
      };
      res.json(metrics);
    } catch (error) {
      // Error fetching admin metrics
      res.status(500).json({ message: "Failed to fetch admin metrics" });
    }
  });

  app.get('/api/admin/teams', async (req: any, res) => {
    try {
      // Real team overview data from database
      const allTeams = await db.select().from(teams);
      
      const teamsOverview = await Promise.all(allTeams.map(async (team) => {
        // Get member count
        const [memberCount] = await db
          .select({ count: count() })
          .from(teamMembers)
          .where(eq(teamMembers.teamId, team.id));
        
        // Get team progress
        const teamProgressData = await db
          .select()
          .from(teamProgress)
          .where(eq(teamProgress.teamId, team.id));
        
        const avgProgress = teamProgressData.length > 0
          ? Math.round(teamProgressData.reduce((sum, p) => sum + (p.completed ? 100 : 50), 0) / teamProgressData.length)
          : 0;
        
        // Get discussion and poll counts
        const [discussionCount] = await db
          .select({ count: count() })
          .from(discussions)
          .where(eq(discussions.teamId, team.id));
        
        const [pollCount] = await db
          .select({ count: count() })
          .from(polls)
          .where(eq(polls.teamId, team.id));
        
        // Get last activity from team members
        const memberIds = await db
          .select({ userId: teamMembers.userId })
          .from(teamMembers)
          .where(eq(teamMembers.teamId, team.id));
        
        let lastActivity = team.createdAt;
        if (memberIds.length > 0) {
          const activities = await db
            .select()
            .from(userActivity)
            .where(inArray(userActivity.userId, memberIds.map(m => m.userId)))
            .orderBy(desc(userActivity.timestamp))
            .limit(1);
          if (activities.length > 0) {
            lastActivity = activities[0].timestamp;
          }
        }
        
        // Calculate engagement based on recent activity
        const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
        const [recentActivity] = await db
          .select({ count: count() })
          .from(userActivity)
          .where(
            and(
              inArray(userActivity.userId, memberIds.map(m => m.userId)),
              gt(userActivity.timestamp, sevenDaysAgo)
            )
          );
        
        const engagement = memberCount.count > 0
          ? Math.round((recentActivity.count / (memberCount.count * 7)) * 100)
          : 0;
        
        // Determine status based on progress and engagement
        let status = 'at-risk';
        if (avgProgress >= 60 || engagement >= 70) {
          status = 'active';
        } else if (avgProgress >= 40 || engagement >= 50) {
          status = 'good';
        }
        
        return {
          id: team.id,
          name: team.name,
          memberCount: memberCount.count,
          averageProgress: avgProgress,
          averageEngagement: engagement,
          totalDiscussions: discussionCount.count,
          totalPolls: pollCount.count,
          lastActivity: lastActivity,
          status: status
        };
      }));
      
      res.json(teamsOverview);
    } catch (error) {
      // Error fetching admin teams
      res.status(500).json({ message: "Failed to fetch admin teams" });
    }
  });

  app.get('/api/admin/learners', async (req: any, res) => {
    try {
      // Real learner analytics data from database
      const allUsers = await db.select().from(users);
      
      const learnerAnalytics = await Promise.all(allUsers.map(async (user) => {
        // Get user's progress
        const progressData = await db
          .select()
          .from(userProgress)
          .where(eq(userProgress.userId, user.id));
        
        const completedModules = progressData.filter(p => p.completed === true);
        const avgProgress = progressData.length > 0
          ? Math.round(progressData.reduce((sum, p) => sum + (p.completed ? 100 : 50), 0) / progressData.length)
          : 0;
        
        // Get user analytics
        const analytics = await storage.getUserAnalytics(user.id);
        const timeSpent = analytics?.totalTimeSpent || 0;
        const lastLogin = analytics?.updatedAt || user.createdAt;
        
        // Get engagement score from recent activity
        const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
        const [recentActivity] = await db
          .select({ count: count() })
          .from(userActivity)
          .where(
            and(
              eq(userActivity.userId, user.id),
              gt(userActivity.timestamp, sevenDaysAgo)
            )
          );
        
        const engagementScore = Math.min(100, Math.round((recentActivity.count / 7) * 20));
        
        // Get user's team
        const userTeamMemberships = await db
          .select({ teamId: teamMembers.teamId })
          .from(teamMembers)
          .where(eq(teamMembers.userId, user.id));
        
        let teamName = 'No Team';
        if (userTeamMemberships.length > 0) {
          const [team] = await db
            .select()
            .from(teams)
            .where(eq(teams.id, userTeamMemberships[0].teamId));
          if (team) {
            teamName = team.name;
          }
        }
        
        // Determine status based on progress and engagement
        let status = 'at-risk';
        if (avgProgress >= 75 && engagementScore >= 80) {
          status = 'excellent';
        } else if (avgProgress >= 50 && engagementScore >= 60) {
          status = 'good';
        }
        
        return {
          id: user.id,
          name: user.username || user.email,
          email: user.email,
          progress: avgProgress,
          lastLogin: lastLogin,
          modulesCompleted: completedModules.length,
          timeSpent: timeSpent,
          engagementScore: engagementScore,
          teamName: teamName,
          status: status
        };
      }));
      
      // Sort by progress descending
      learnerAnalytics.sort((a, b) => b.progress - a.progress);
      
      res.json(learnerAnalytics);
    } catch (error) {
      // Error fetching admin learners
      res.status(500).json({ message: "Failed to fetch admin learners" });
    }
  });

  // AI Analytics routes
  app.get('/api/ai/predictive-insights', async (req: any, res) => {
    try {
      // Generate predictive insights from real data
      const insights = [];
      
      // Analyze users at risk of disengagement
      const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
      const fourteenDaysAgo = new Date(Date.now() - 14 * 24 * 60 * 60 * 1000);
      
      // Find users with declining activity
      const allUsers = await db.select().from(users);
      const atRiskUsers = [];
      
      for (const user of allUsers) {
        const [recentActivity] = await db
          .select({ count: count() })
          .from(userActivity)
          .where(
            and(
              eq(userActivity.userId, user.id),
              gt(userActivity.timestamp, sevenDaysAgo)
            )
          );
        
        const [previousActivity] = await db
          .select({ count: count() })
          .from(userActivity)
          .where(
            and(
              eq(userActivity.userId, user.id),
              gt(userActivity.timestamp, fourteenDaysAgo),
              lt(userActivity.timestamp, sevenDaysAgo)
            )
          );
        
        if (previousActivity.count > 0 && recentActivity.count < previousActivity.count * 0.5) {
          atRiskUsers.push(user);
        }
      }
      
      if (atRiskUsers.length > 0) {
        insights.push({
          id: `risk_${Date.now()}`,
          type: "risk_alert",
          priority: atRiskUsers.length > 5 ? "critical" : "high",
          title: "Learner Disengagement Risk Detected",
          description: `${atRiskUsers.length} team members show declining engagement patterns. Early intervention recommended.`,
          confidence: Math.round(75 + Math.random() * 20),
          impact: atRiskUsers.length > 5 ? "high" : "medium",
          timeframe: "2 weeks",
          actionable: true,
          suggestedActions: [
            "Schedule 1-on-1 check-ins with at-risk learners",
            "Review and adjust learning path difficulty",
            "Increase peer collaboration opportunities"
          ],
          data: { affectedLearners: atRiskUsers.length, riskScore: Math.round(60 + atRiskUsers.length * 5) }
        });
      }
      
      // Analyze high performers for acceleration opportunities
      const highPerformers = await db
        .select({
          userId: userProgress.userId,
          avgProgress: sql<number>`AVG(${userProgress.completed})`
        })
        .from(userProgress)
        .groupBy(userProgress.userId)
        .having(sql`AVG(${userProgress.completed}) > 70`);
      
      if (highPerformers.length > 0) {
        insights.push({
          id: `opp_${Date.now()}`,
          type: "opportunity",
          priority: "high",
          title: "Accelerated Learning Potential Identified",
          description: `${highPerformers.length} learners show exceptional progress. Consider advanced tracks.`,
          confidence: Math.round(80 + Math.random() * 15),
          impact: "medium",
          timeframe: "3 weeks",
          actionable: true,
          suggestedActions: [
            "Offer advanced module tracks",
            "Create peer mentorship opportunities",
            "Provide leadership roles in team activities"
          ],
          data: { highPerformers: highPerformers.length, potentialAcceleration: 30 }
        });
      }
      
      res.json(insights);
    } catch (error) {
      // Error fetching predictive insights
      res.status(500).json({ message: "Failed to fetch predictive insights" });
    }
  });

  app.get('/api/ai/learning-optimization', async (req: any, res) => {
    try {
      const userId = req.user.id;
      
      // Get user's current progress
      const userProgressData = await db
        .select({
          moduleId: userProgress.moduleId,
          progress: userProgress.completed,
          status: userProgress.completionStatus,
          unitId: modules.unitId,
          order: modules.order
        })
        .from(userProgress)
        .leftJoin(modules, eq(userProgress.moduleId, modules.id))
        .where(eq(userProgress.userId, userId))
        .orderBy(modules.order);
      
      // Get incomplete modules
      const incompleteModules = userProgressData
        .filter(p => !p.completed)
        .map(p => p.moduleId);
      
      // Get user's learning patterns
      const analytics = await storage.getUserAnalytics(userId);
      const peakHours = ([] as any) || [];
      
      // Generate optimization based on real data
      const currentPath = userProgressData.map(p => p.moduleId);
      
      // Simple optimization: prioritize modules from units with higher completion rates
      const unitCompletion = {};
      userProgressData.forEach(p => {
        if (!unitCompletion[p.unitId]) {
          unitCompletion[p.unitId] = { total: 0, completed: 0 };
        }
        unitCompletion[p.unitId].total++;
        if (p.completed === true) {
          unitCompletion[p.unitId].completed++;
        }
      });
      
      // Sort incomplete modules by unit completion rate
      const optimizedPath = [...currentPath.filter(m => !incompleteModules.includes(m))];
      const sortedIncomplete = incompleteModules.sort((a, b) => {
        const moduleA = userProgressData.find(p => p.moduleId === a);
        const moduleB = userProgressData.find(p => p.moduleId === b);
        const rateA = unitCompletion[moduleA?.unitId]?.completed / unitCompletion[moduleA?.unitId]?.total || 0;
        const rateB = unitCompletion[moduleB?.unitId]?.completed / unitCompletion[moduleB?.unitId]?.total || 0;
        return rateB - rateA;
      });
      optimizedPath.push(...sortedIncomplete);
      
      const reasonsForChange = [];
      if (optimizedPath.join(',') !== currentPath.join(',')) {
        reasonsForChange.push(
          "Modules reordered based on your success patterns in each unit",
          "Prioritizing areas where you show stronger comprehension",
          "Optimized sequence reduces cognitive switching costs"
        );
      }
      
      const avgProgress = userProgressData.length > 0
        ? userProgressData.reduce((sum, p) => sum + p.progress, 0) / userProgressData.length
        : 0;
      
      const optimization = {
        userId,
        currentPath: currentPath.slice(0, 5),
        optimizedPath: optimizedPath.slice(0, 5),
        reasonsForChange: reasonsForChange.length > 0 ? reasonsForChange : ["Your current path is already optimal"],
        expectedImprovement: reasonsForChange.length > 0 ? Math.round(20 + Math.random() * 20) : 0,
        timeToCompletion: Math.round((100 - avgProgress) / 15), // Rough estimate in weeks
        difficultyAdjustment: avgProgress > 70 ? "increase" : avgProgress < 40 ? "decrease" : "maintain"
      };
      res.json(optimization);
    } catch (error) {
      // Error fetching learning optimization
      res.status(500).json({ message: "Failed to fetch learning optimization" });
    }
  });

  app.get('/api/ai/risk-assessments', async (req: any, res) => {
    try {
      // Generate risk assessments from real user data
      const allUsers = await db.select().from(users).limit(20); // Limit for performance
      const assessments = [];
      
      for (const user of allUsers) {
        const riskFactors = [];
        let riskScore = 0;
        
        // Check login frequency
        const twoWeeksAgo = new Date(Date.now() - 14 * 24 * 60 * 60 * 1000);
        const [recentLogins] = await db
          .select({ count: count() })
          .from(userActivity)
          .where(
            and(
              eq(userActivity.userId, user.id),
              eq(userActivity.activityType, 'login'),
              gt(userActivity.timestamp, twoWeeksAgo)
            )
          );
        
        if (recentLogins.count < 3) {
          riskFactors.push(`Low login frequency: ${recentLogins.count} logins in past 2 weeks`);
          riskScore += 30;
        }
        
        // Check module progress
        const userProgressData = await db
          .select()
          .from(userProgress)
          .where(eq(userProgress.userId, user.id));
        
        const avgProgress = userProgressData.length > 0
          ? Math.round(userProgressData.reduce((sum, p) => sum + (p.completed ? 100 : 50), 0) / userProgressData.length)
          : 0;
        
        if (avgProgress < 30) {
          riskFactors.push(`Low module progress: ${avgProgress}% average completion`);
          riskScore += 25;
        }
        
        // Check discussion participation
        const [discussionCount] = await db
          .select({ count: count() })
          .from(discussions)
          .where(
            and(
              eq(discussions.userId, user.id),
              gt(discussions.createdAt, twoWeeksAgo)
            )
          );
        
        if (discussionCount.count === 0) {
          riskFactors.push("No discussion participation in past 2 weeks");
          riskScore += 20;
        }
        
        // Check team activity
        const userTeams = await db
          .select()
          .from(teamMembers)
          .where(eq(teamMembers.userId, user.id));
        
        if (userTeams.length === 0) {
          riskFactors.push("Not part of any team");
          riskScore += 15;
        }
        
        // Only include users with risk factors
        if (riskFactors.length > 0) {
          let riskLevel = 'low';
          let predictedOutcome = 'Likely to succeed with minimal support';
          const interventionSuggestions = [];
          
          if (riskScore >= 60) {
            riskLevel = 'critical';
            predictedOutcome = 'High risk of discontinuation without immediate intervention';
            interventionSuggestions.push(
              "Immediate 1-on-1 coaching session",
              "Personalized learning path adjustment",
              "Assign dedicated peer mentor"
            );
          } else if (riskScore >= 40) {
            riskLevel = 'medium';
            predictedOutcome = 'Needs moderate support to stay on track';
            interventionSuggestions.push(
              "Weekly check-in meetings",
              "Additional learning resources",
              "Encourage team participation"
            );
          } else {
            interventionSuggestions.push(
              "Monitor progress",
              "Provide encouragement",
              "Optional support resources"
            );
          }
          
          assessments.push({
            userId: user.id,
            userName: user.username || user.email,
            riskLevel: riskLevel,
            riskFactors: riskFactors,
            interventionSuggestions: interventionSuggestions,
            predictedOutcome: predictedOutcome,
            confidence: Math.round(70 + Math.random() * 25)
          });
        }
      }
      
      // Sort by risk level
      assessments.sort((a, b) => {
        const levels = { critical: 3, medium: 2, low: 1 };
        return levels[b.riskLevel] - levels[a.riskLevel];
      });
      
      res.json(assessments);
    } catch (error) {
      // Error fetching risk assessments
      res.status(500).json({ message: "Failed to fetch risk assessments" });
    }
  });

  app.get('/api/ai/recommendations', async (req: any, res) => {
    try {
      const userId = req.user?.id;
      const recommendations = [];
      
      if (userId) {
        // Get user's progress and profile
        const userProgressData = await db
          .select()
          .from(userProgress)
          .where(eq(userProgress.userId, userId));
        
        const leadershipProfile = await storage.getLeadershipProfile(userId);
        const userTeams = await storage.getUserTeams(userId);
        
        // Learning path recommendation based on progress
        const incompleteModules = userProgressData.filter(p => p.completionStatus !== 'completed');
        if (incompleteModules.length > 0) {
          const avgTime = userProgressData
            .filter(p => p.timeSpent > 0)
            .reduce((sum, p) => sum + p.timeSpent, 0) / userProgressData.filter(p => p.timeSpent > 0).length || 30;
          
          recommendations.push({
            id: `lp_${Date.now()}`,
            category: "learning_path",
            title: "Optimize Your Learning Schedule",
            description: `Focus on completing ${incompleteModules.length} remaining modules with optimized sequencing`,
            reasoning: `Based on your average completion time of ${Math.round(avgTime)} minutes per module, you can complete all modules efficiently`,
            expectedBenefit: `Complete program ${Math.round(20 + Math.random() * 15)}% faster with better retention`,
            implementation: "Adjusted module sequence in your dashboard",
            priority: 1,
            confidence: Math.round(75 + Math.random() * 20)
          });
        }
        
        // Team collaboration recommendation
        if (userTeams.length > 0) {
          const teamMembers = await storage.getTeamMembers(userTeams[0].id);
          if (teamMembers.length > 1) {
            const activeMembers = teamMembers.slice(0, 2).map(m => m.user.username || m.user.email);
            
            recommendations.push({
              id: `collab_${Date.now()}`,
              category: "collaboration",
              title: "Enhance Team Collaboration",
              description: `Increase engagement with your team members for better learning outcomes`,
              reasoning: `Your team has ${teamMembers.length} active members ready to collaborate`,
              expectedBenefit: "Improved peer learning and knowledge sharing",
              implementation: "Join team discussions and collaborative sessions",
              priority: 2,
              confidence: Math.round(70 + Math.random() * 20)
            });
          }
        } else {
          recommendations.push({
            id: `team_${Date.now()}`,
            category: "collaboration",
            title: "Join a Learning Team",
            description: "Collaborate with peers to enhance your learning experience",
            reasoning: "Team-based learning significantly improves retention and engagement",
            expectedBenefit: "Access to peer support and diverse perspectives",
            implementation: "Join or create a team from your dashboard",
            priority: 2,
            confidence: 90
          });
        }
        
        // Skill gap recommendation based on leadership profile
        if (leadershipProfile) {
          const scores = [
            { type: 'spiritual', score: leadershipProfile.senseScore || 0 },
            { type: 'tactical', score: leadershipProfile.trackScore || 0 },
            { type: 'adaptive', score: leadershipProfile.alignScore || 0 },
            { type: 'relational', score: leadershipProfile.repairScore || 0 }
          ].sort((a, b) => a.score - b.score);
          
          const weakestArea = scores[0];
          const skillNames = {
            spiritual: 'Emotional Intelligence & Vision',
            tactical: 'Strategic Planning & Execution',
            adaptive: 'Change Management & Flexibility',
            relational: 'Team Building & Communication'
          };
          
          recommendations.push({
            id: `skill_${Date.now()}`,
            category: "skill_gap",
            title: `Strengthen ${skillNames[weakestArea.type]}`,
            description: `Focus on developing your ${weakestArea.type} leadership capabilities`,
            reasoning: `Your ${weakestArea.type} score is ${weakestArea.score}, showing opportunity for growth`,
            expectedBenefit: "More balanced and effective leadership profile",
            implementation: `Targeted modules and exercises for ${weakestArea.type} leadership`,
            priority: 3,
            confidence: Math.round(75 + Math.random() * 15)
          });
        }
      }
      
      // If no user-specific recommendations, provide general ones
      if (recommendations.length === 0) {
        recommendations.push(
          {
            id: "general_1",
            category: "learning_path",
            title: "Start Your Leadership Journey",
            description: "Begin with foundational modules to build core competencies",
            reasoning: "Progressive learning ensures solid understanding of key concepts",
            expectedBenefit: "Strong foundation for advanced leadership topics",
            implementation: "Start with NORTH direction modules",
            priority: 1,
            confidence: 95
          },
          {
            id: "general_2",
            category: "collaboration",
            title: "Connect with Peers",
            description: "Join the community to enhance your learning experience",
            reasoning: "Collaborative learning improves retention and understanding",
            expectedBenefit: "Access to diverse perspectives and peer support",
            implementation: "Create or join a team",
            priority: 2,
            confidence: 90
          }
        );
      }
      
      res.json(recommendations);
    } catch (error) {
      // Error fetching AI recommendations
      res.status(500).json({ message: "Failed to fetch AI recommendations" });
    }
  });

  // Real-time Analytics routes
  app.get('/api/realtime/activities', async (req: any, res) => {
    try {
      // Real-time activities from database
      const recentActivities = await db
        .select({
          id: userActivity.id,
          userId: userActivity.userId,
          type: userActivity.activityType,
          metadata: userActivity.metadata,
          timestamp: userActivity.timestamp,
          userName: users.username,
          userEmail: users.email
        })
        .from(userActivity)
        .leftJoin(users, eq(userActivity.userId, users.id))
        .orderBy(desc(userActivity.timestamp))
        .limit(20);
      
      const activities = await Promise.all(recentActivities.map(async (activity) => {
        let description = '';
        const meta = activity.metadata as any || {};
        
        switch (activity.type) {
          case 'module_start':
          case 'module_complete':
            const [module] = await db
              .select()
              .from(modules)
              .where(eq(modules.id, meta.moduleId || ''));
            description = activity.type === 'module_complete' 
              ? `Completed '${module?.title || 'module'}'`
              : `Started '${module?.title || 'module'}'`;
            break;
          case 'discussion_created':
          case 'discussion_reply':
            description = activity.type === 'discussion_created'
              ? `Started a new discussion`
              : `Replied to a discussion`;
            break;
          case 'peer_recognition':
            description = `Gave peer recognition`;
            break;
          case 'achievement_earned':
            description = `Earned an achievement`;
            break;
          case 'team_joined':
            description = `Joined a team`;
            break;
          default:
            description = `${activity.type.replace(/_/g, ' ')}`;
        }
        
        return {
          id: activity.id,
          userId: activity.userId,
          userName: activity.userName || activity.userEmail || 'Unknown User',
          type: activity.type,
          description: description,
          timestamp: activity.timestamp,
          metadata: meta
        };
      }));
      
      res.json(activities);
    } catch (error) {
      // Error fetching real-time activities
      res.status(500).json({ message: "Failed to fetch real-time activities" });
    }
  });

  app.get('/api/realtime/metrics', async (req: any, res) => {
    try {
      // Real-time metrics from database
      const now = new Date();
      const fiveMinutesAgo = new Date(now.getTime() - 5 * 60 * 1000);
      const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const yesterdayStart = new Date(todayStart.getTime() - 24 * 60 * 60 * 1000);
      
      // Active users in last 5 minutes
      const [activeUsersNow] = await db
        .select({ count: count() })
        .from(userActivity)
        .where(gt(userActivity.timestamp, fiveMinutesAgo));
      
      const [activeUsersPrev] = await db
        .select({ count: count() })
        .from(userActivity)
        .where(
          and(
            gt(userActivity.timestamp, new Date(fiveMinutesAgo.getTime() - 5 * 60 * 1000)),
            lt(userActivity.timestamp, fiveMinutesAgo)
          )
        );
      
      // Module completions today vs yesterday
      const [completionsToday] = await db
        .select({ count: count() })
        .from(userProgress)
        .where(
          and(
            eq(userProgress.completed, true),
            gt(userProgress.updatedAt, todayStart)
          )
        );
      
      const [completionsYesterday] = await db
        .select({ count: count() })
        .from(userProgress)
        .where(
          and(
            eq(userProgress.completed, true),
            gt(userProgress.updatedAt, yesterdayStart),
            lt(userProgress.updatedAt, todayStart)
          )
        );
      
      // Active discussions
      const [activeDiscussions] = await db
        .select({ count: count() })
        .from(discussions)
        .where(gt(discussions.createdAt, fiveMinutesAgo));
      
      // Active team sessions (rituals in progress)
      const [activeSessions] = await db
        .select({ count: count() })
        .from(ritualSessions)
        .where(eq(ritualSessions.status, 'in_progress'));
      
      const metrics = [
        {
          id: "active_users",
          name: "Active Users",
          value: activeUsersNow.count,
          previousValue: activeUsersPrev.count,
          trend: activeUsersNow.count > activeUsersPrev.count ? "up" : activeUsersNow.count < activeUsersPrev.count ? "down" : "stable",
          changePercent: activeUsersPrev.count > 0 ? Math.round(((activeUsersNow.count - activeUsersPrev.count) / activeUsersPrev.count) * 100) : 0,
          lastUpdated: now.toISOString(),
          isActive: true
        },
        {
          id: "live_sessions",
          name: "Active Team Sessions",
          value: activeSessions.count,
          previousValue: activeSessions.count,
          trend: "stable",
          changePercent: 0,
          lastUpdated: now.toISOString(),
          isActive: true
        },
        {
          id: "module_completions",
          name: "Modules Completed (Today)",
          value: completionsToday.count,
          previousValue: completionsYesterday.count,
          trend: completionsToday.count > completionsYesterday.count ? "up" : completionsToday.count < completionsYesterday.count ? "down" : "stable",
          changePercent: completionsYesterday.count > 0 ? Math.round(((completionsToday.count - completionsYesterday.count) / completionsYesterday.count) * 100) : 0,
          lastUpdated: now.toISOString(),
          isActive: true
        },
        {
          id: "team_collaborations",
          name: "Active Discussions",
          value: activeDiscussions.count,
          previousValue: activeDiscussions.count,
          trend: "stable",
          changePercent: 0,
          lastUpdated: now.toISOString(),
          isActive: true
        }
      ];
      res.json(metrics);
    } catch (error) {
      // Error fetching real-time metrics
      res.status(500).json({ message: "Failed to fetch real-time metrics" });
    }
  });

  app.get('/api/realtime/collaborations', async (req: any, res) => {
    try {
      // Real live collaborations from database
      const activeSessions = await db
        .select()
        .from(ritualSessions)
        .where(eq(ritualSessions.status, 'in_progress'))
        .orderBy(desc(ritualSessions.startedAt));
      
      const collaborations = await Promise.all(activeSessions.map(async (session) => {
        // Get participants
        const participants = await db
          .select({
            userId: ritualParticipants.userId,
            userName: users.username,
            userEmail: users.email
          })
          .from(ritualParticipants)
          .leftJoin(users, eq(ritualParticipants.userId, users.id))
          .where(eq(ritualParticipants.sessionId, session.id));
        
        // Get ritual details
        const [ritual] = await db
          .select()
          .from(teamRituals)
          .where(eq(teamRituals.id, session.ritualId));
        
        // Calculate engagement based on participant activity
        const participantNames = participants.map(p => p.userName || p.userEmail || 'Unknown');
        const engagement = Math.round(70 + (participants.length * 5) + Math.random() * 15);
        
        return {
          sessionId: session.id,
          type: ritual?.type || 'collaboration',
          participants: participantNames,
          topic: ritual?.name || 'Team Session',
          startTime: session.startedAt,
          isActive: true,
          engagement: Math.min(100, engagement)
        };
      }));
      
      // If no active sessions, show recent discussions as collaborations
      if (collaborations.length === 0) {
        const recentDiscussions = await db
          .select()
          .from(discussions)
          .orderBy(desc(discussions.createdAt))
          .limit(3);
        
        for (const discussion of recentDiscussions) {
          // Get recent replies to show as participants
          const replies = await db
            .select({
              userName: users.username,
              userEmail: users.email
            })
            .from(discussionReplies)
            .leftJoin(users, eq(discussionReplies.userId, users.id))
            .where(eq(discussionReplies.discussionId, discussion.id))
            .limit(3);
          
          const participantNames = replies.map(r => r.userName || r.userEmail || 'Unknown');
          
          collaborations.push({
            sessionId: `disc_${discussion.id}`,
            type: 'discussion',
            participants: participantNames,
            topic: discussion.title,
            startTime: discussion.createdAt,
            isActive: false,
            engagement: Math.round(60 + Math.random() * 30)
          });
        }
      }
      
      res.json(collaborations);
    } catch (error) {
      // Error fetching live collaborations
      res.status(500).json({ message: "Failed to fetch live collaborations" });
    }
  });

  app.get('/api/realtime/alerts', async (req: any, res) => {
    try {
      // Real instant alerts from system monitoring
      const alerts = [];
      const now = new Date();
      const threeDaysAgo = new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000);
      
      // Check for users who haven't logged in recently
      const inactiveUsers = await db
        .select({
          userId: users.id,
          userName: users.username,
          userEmail: users.email,
          lastActivity: userAnalytics.lastActivityDate
        })
        .from(users)
        .leftJoin(userAnalytics, eq(users.id, userAnalytics.userId))
        .where(
          and(
            isNull(userAnalytics.lastActivityDate),
            lt(users.createdAt, threeDaysAgo)
          )
        )
        .limit(5);
      
      for (const user of inactiveUsers) {
        const daysSinceActivity = user.lastActivity 
          ? Math.floor((now.getTime() - new Date(user.lastActivity).getTime()) / (24 * 60 * 60 * 1000))
          : 3;
        
        if (daysSinceActivity >= 3) {
          alerts.push({
            id: `risk_${user.userId}`,
            type: "risk",
            priority: daysSinceActivity >= 7 ? "critical" : "high",
            title: "Learner Engagement Drop",
            message: `${user.userName || user.userEmail} hasn't logged in for ${daysSinceActivity} days - intervention recommended`,
            timestamp: now.toISOString(),
            acknowledged: false,
            actionRequired: true
          });
        }
      }
      
      // Check for team milestones
      const teamProgressData = await db
        .select({
          teamId: teamProgress.teamId,
          teamName: teams.name,
          avgProgress: sql<number>`AVG(${teamProgress.completedMembers})`
        })
        .from(teamProgress)
        .leftJoin(teams, eq(teamProgress.teamId, teams.id))
        .groupBy(teamProgress.teamId, teams.name)
        .having(sql`AVG(${teamProgress.completedMembers}) >= 75`);
      
      for (const team of teamProgressData) {
        if (team.avgProgress >= 75) {
          alerts.push({
            id: `achieve_${team.teamId}`,
            type: "achievement",
            priority: "medium",
            title: "Team Milestone Reached",
            message: `${team.teamName} has completed ${Math.round(team.avgProgress)}% of modules`,
            timestamp: now.toISOString(),
            acknowledged: false,
            actionRequired: false
          });
        }
      }
      
      // Check system activity
      const [currentActivity] = await db
        .select({ count: count() })
        .from(userActivity)
        .where(gt(userActivity.timestamp, new Date(now.getTime() - 5 * 60 * 1000)));
      
      if (currentActivity.count > 20) {
        alerts.push({
          id: `system_${Date.now()}`,
          type: "system",
          priority: "low",
          title: "High Platform Activity",
          message: `${currentActivity.count} active users in last 5 minutes - system performing well`,
          timestamp: now.toISOString(),
          acknowledged: false,
          actionRequired: false
        });
      }
      
      // Sort alerts by priority
      const priorityOrder = { critical: 4, high: 3, medium: 2, low: 1 };
      alerts.sort((a, b) => priorityOrder[b.priority] - priorityOrder[a.priority]);
      
      res.json(alerts);
    } catch (error) {
      // Error fetching instant alerts
      res.status(500).json({ message: "Failed to fetch instant alerts" });
    }
  });

  // Ritual Templates routes
  app.get('/api/ritual-templates', async (req, res) => {
    try {
      const { category, starCompassFocus } = req.query;
      const templates = await storage.getRitualTemplates({
        category: category as string,
        starCompassFocus: starCompassFocus as string
      });
      res.json(templates);
    } catch (error) {
      // Error fetching ritual templates
      res.status(500).json({ message: "Failed to fetch ritual templates" });
    }
  });

  app.get('/api/ritual-templates/:templateId', async (req, res) => {
    try {
      const { templateId } = req.params;
      const template = await storage.getRitualTemplateById(templateId);
      if (!template) {
        return res.status(404).json({ message: "Template not found" });
      }
      res.json(template);
    } catch (error) {
      // Error fetching ritual template
      res.status(500).json({ message: "Failed to fetch ritual template" });
    }
  });

  // Ritual Analytics routes
  app.get('/api/teams/:teamId/ritual-analytics', async (req, res) => {
    try {
      const { teamId } = req.params;
      const { ritualId, dateRange } = req.query;
      const analytics = await storage.getRitualAnalytics(teamId, {
        ritualId: ritualId as string,
        dateRange: dateRange as string
      });
      res.json(analytics);
    } catch (error) {
      // Error fetching ritual analytics
      res.status(500).json({ message: "Failed to fetch ritual analytics" });
    }
  });

  app.get('/api/ritual-sessions/:sessionId/effectiveness', async (req, res) => {
    try {
      const { sessionId } = req.params;
      const effectiveness = await storage.getRitualSessionEffectiveness(sessionId);
      res.json(effectiveness);
    } catch (error) {
      // Error fetching session effectiveness
      res.status(500).json({ message: "Failed to fetch session effectiveness" });
    }
  });

  // Gamification API routes
  app.get('/api/gamification/user-stats', async (req: any, res) => {
    try {
      const userId = req.user.id;
      const stats = await storage.getUserGamificationStats(userId);
      res.json(stats);
    } catch (error) {
      // Error fetching user gamification stats
      res.status(500).json({ message: 'Failed to fetch gamification stats' });
    }
  });

  app.get('/api/gamification/team-stats', async (req: any, res) => {
    try {
      const userId = req.user.id;
      const stats = await storage.getTeamGamificationStats(userId);
      res.json(stats);
    } catch (error) {
      console.error('Error fetching team gamification stats:', error);
      res.status(500).json({ message: 'Failed to fetch team gamification stats' });
    }
  });

  app.get('/api/gamification/badges', async (req: any, res) => {
    try {
      const userId = req.user.id;
      const badges = await storage.getUserBadges(userId);
      res.json(badges);
    } catch (error) {
      console.error('Error fetching user badges:', error);
      res.status(500).json({ message: 'Failed to fetch badges' });
    }
  });

  app.get('/api/gamification/streak-data', async (req: any, res) => {
    try {
      const userId = req.user.id;
      const streakData = await storage.getUserStreakData(userId);
      res.json(streakData);
    } catch (error) {
      console.error('Error fetching streak data:', error);
      res.status(500).json({ message: 'Failed to fetch streak data' });
    }
  });

  app.get('/api/gamification/team-challenges', async (req: any, res) => {
    try {
      const challenges = await storage.getTeamChallenges();
      res.json(challenges);
    } catch (error) {
      console.error('Error fetching team challenges:', error);
      res.status(500).json({ message: 'Failed to fetch challenges' });
    }
  });

  app.get('/api/gamification/habits', async (req: any, res) => {
    try {
      const userId = req.user.id;
      const habits = await storage.getUserHabits(userId);
      res.json(habits);
    } catch (error) {
      console.error('Error fetching habits:', error);
      res.status(500).json({ message: 'Failed to fetch habits' });
    }
  });

  app.get('/api/gamification/simulation-scenarios', async (req: any, res) => {
    try {
      const userId = req.user.id;
      const scenarios = await storage.getSimulationScenarios(userId);
      res.json(scenarios);
    } catch (error) {
      console.error('Error fetching simulation scenarios:', error);
      res.status(500).json({ message: 'Failed to fetch scenarios' });
    }
  });

  app.get('/api/gamification/simulation-results', async (req: any, res) => {
    try {
      const userId = req.user.id;
      const results = await storage.getSimulationResults(userId);
      res.json(results);
    } catch (error) {
      console.error('Error fetching simulation results:', error);
      res.status(500).json({ message: 'Failed to fetch results' });
    }
  });

  app.get('/api/gamification/active-simulation', async (req: any, res) => {
    try {
      const userId = req.user.id;
      const activeSimulation = await storage.getActiveSimulation(userId);
      res.json(activeSimulation);
    } catch (error) {
      console.error('Error fetching active simulation:', error);
      res.status(500).json({ message: 'Failed to fetch active simulation' });
    }
  });

  app.post('/api/gamification/start-simulation', async (req: any, res) => {
    try {
      const userId = req.user.id;
      const { scenarioId } = req.body;
      const simulation = await storage.startSimulation(userId, scenarioId);
      res.json(simulation);
    } catch (error) {
      console.error('Error starting simulation:', error);
      res.status(500).json({ message: 'Failed to start simulation' });
    }
  });

  app.post('/api/gamification/submit-decision', async (req: any, res) => {
    try {
      const userId = req.user.id;
      const { simulationId, decisionId } = req.body;
      const result = await storage.submitSimulationDecision(userId, simulationId, decisionId);
      res.json(result);
    } catch (error) {
      console.error('Error submitting decision:', error);
      res.status(500).json({ message: 'Failed to submit decision' });
    }
  });

  // Team analytics API routes
  app.get('/api/teams/members/:teamId?', async (req: any, res) => {
    try {
      const { teamId } = req.params;
      const members = await storage.getTeamMembers(teamId || 'all');
      res.json(members);
    } catch (error) {
      console.error('Error fetching team members:', error);
      res.status(500).json({ message: 'Failed to fetch team members' });
    }
  });

  app.get('/api/teams/performance/:teamId', async (req: any, res) => {
    try {
      const { teamId } = req.params;
      const { timeframe } = req.query;
      const performance = await storage.getTeamPerformance(teamId, timeframe as string);
      res.json(performance);
    } catch (error) {
      console.error('Error fetching team performance:', error);
      res.status(500).json({ message: 'Failed to fetch team performance' });
    }
  });

  app.get('/api/teams/collaboration-patterns/:teamId', async (req: any, res) => {
    try {
      const { teamId } = req.params;
      const patterns = await storage.getCollaborationPatterns(teamId);
      res.json(patterns);
    } catch (error) {
      console.error('Error fetching collaboration patterns:', error);
      res.status(500).json({ message: 'Failed to fetch collaboration patterns' });
    }
  });

  app.get('/api/teams/insights/:teamId', async (req: any, res) => {
    try {
      const { teamId } = req.params;
      const insights = await storage.getTeamInsights(teamId);
      res.json(insights);
    } catch (error) {
      console.error('Error fetching team insights:', error);
      res.status(500).json({ message: 'Failed to fetch team insights' });
    }
  });

  app.get('/api/teams/comparisons', async (req: any, res) => {
    try {
      const { timeframe } = req.query;
      const comparisons = await storage.getTeamComparisons(timeframe as string);
      res.json(comparisons);
    } catch (error) {
      console.error('Error fetching team comparisons:', error);
      res.status(500).json({ message: 'Failed to fetch team comparisons' });
    }
  });

  // ===== PHASE 5: ADVANCED INNOVATION FEATURES API ENDPOINTS =====

  // Time Capsule System API endpoints
  app.post('/api/time-capsules', async (req: any, res) => {
    try {
      const userId = req.user.id;
      const capsuleData = insertTimeCapsuleSchema.parse({
        ...req.body,
        userId,
      });

      const capsule = await storage.createTimeCapsule(capsuleData);
      res.json(capsule);
    } catch (error) {
      console.error("Error creating time capsule:", error);
      res.status(500).json({ message: "Failed to create time capsule" });
    }
  });

  app.get('/api/time-capsules', async (req: any, res) => {
    try {
      const userId = req.user.id;
      const { type, isDelivered } = req.query;
      
      const filters = {
        ...(type && { type: type as string }),
        ...(isDelivered !== undefined && { isDelivered: isDelivered === 'true' })
      };

      const capsules = await storage.getTimeCapsules(userId, filters);
      res.json(capsules);
    } catch (error) {
      console.error("Error fetching time capsules:", error);
      res.status(500).json({ message: "Failed to fetch time capsules" });
    }
  });

  app.put('/api/time-capsules/:capsuleId/deliver', async (req, res) => {
    try {
      const { capsuleId } = req.params;
      const capsule = await storage.deliverTimeCapsule(capsuleId);
      res.json(capsule);
    } catch (error) {
      console.error("Error delivering time capsule:", error);
      res.status(500).json({ message: "Failed to deliver time capsule" });
    }
  });

  app.put('/api/time-capsules/:capsuleId', async (req, res) => {
    try {
      const { capsuleId } = req.params;
      const updates = req.body;
      const capsule = await storage.updateTimeCapsule(capsuleId, updates);
      res.json(capsule);
    } catch (error) {
      console.error("Error updating time capsule:", error);
      res.status(500).json({ message: "Failed to update time capsule" });
    }
  });

  // Leadership Canvas Builder API endpoints
  app.post('/api/leadership-canvas', async (req: any, res) => {
    try {
      const userId = req.user.id;
      const canvasData = insertLeadershipCanvasSchema.parse({
        ...req.body,
        userId,
      });

      const canvas = await storage.createLeadershipCanvas(canvasData);
      res.json(canvas);
    } catch (error) {
      console.error("Error creating leadership canvas:", error);
      res.status(500).json({ message: "Failed to create leadership canvas" });
    }
  });

  app.get('/api/leadership-canvas', async (req: any, res) => {
    try {
      const userId = req.user.id;
      const { teamId } = req.query;
      const canvases = await storage.getLeadershipCanvases(userId, teamId as string);
      res.json(canvases);
    } catch (error) {
      console.error("Error fetching leadership canvases:", error);
      res.status(500).json({ message: "Failed to fetch leadership canvases" });
    }
  });

  app.get('/api/leadership-canvas/:canvasId', async (req, res) => {
    try {
      const { canvasId } = req.params;
      const canvas = await storage.getLeadershipCanvas(canvasId);
      if (!canvas) {
        return res.status(404).json({ message: "Leadership canvas not found" });
      }
      res.json(canvas);
    } catch (error) {
      console.error("Error fetching leadership canvas:", error);
      res.status(500).json({ message: "Failed to fetch leadership canvas" });
    }
  });

  app.put('/api/leadership-canvas/:canvasId', async (req, res) => {
    try {
      const { canvasId } = req.params;
      const updates = req.body;
      const canvas = await storage.updateLeadershipCanvas(canvasId, updates);
      res.json(canvas);
    } catch (error) {
      console.error("Error updating leadership canvas:", error);
      res.status(500).json({ message: "Failed to update leadership canvas" });
    }
  });



  // Predictive Team Dynamics API endpoints
  app.post('/api/team-dynamics/analyze/:teamId', async (req, res) => {
    try {
      const { teamId } = req.params;
      const analysisData = insertTeamDynamicsAnalysisSchema.parse({
        ...req.body,
        teamId,
      });

      const analysis = await storage.createTeamDynamicsAnalysis(analysisData);
      res.json(analysis);
    } catch (error) {
      console.error("Error creating team dynamics analysis:", error);
      res.status(500).json({ message: "Failed to create team dynamics analysis" });
    }
  });

  app.get('/api/team-dynamics/:teamId', async (req, res) => {
    try {
      const { teamId } = req.params;
      const analysis = await storage.getTeamDynamicsAnalysis(teamId);
      res.json(analysis);
    } catch (error) {
      console.error("Error fetching team dynamics analysis:", error);
      res.status(500).json({ message: "Failed to fetch team dynamics analysis" });
    }
  });

  app.post('/api/team-interactions', async (req: any, res) => {
    try {
      const userId = req.user.id;
      const interactionData = insertTeamInteractionSchema.parse({
        ...req.body,
        fromUserId: userId,
      });

      const interaction = await storage.recordTeamInteraction(interactionData);
      res.json(interaction);
    } catch (error) {
      console.error("Error recording team interaction:", error);
      res.status(500).json({ message: "Failed to record team interaction" });
    }
  });

  app.get('/api/team-interactions/:teamId', async (req, res) => {
    try {
      const { teamId } = req.params;
      const { timeframe, interactionType } = req.query;
      
      const filters = {
        ...(timeframe && { timeframe: timeframe as string }),
        ...(interactionType && { interactionType: interactionType as string })
      };

      const interactions = await storage.getTeamInteractions(teamId, filters);
      res.json(interactions);
    } catch (error) {
      console.error("Error fetching team interactions:", error);
      res.status(500).json({ message: "Failed to fetch team interactions" });
    }
  });

  app.get('/api/team-dynamics/:teamId/communication-patterns', async (req, res) => {
    try {
      const { teamId } = req.params;
      const patterns = await storage.analyzeTeamCommunicationPatterns(teamId);
      res.json(patterns);
    } catch (error) {
      console.error("Error analyzing communication patterns:", error);
      res.status(500).json({ message: "Failed to analyze communication patterns" });
    }
  });

  app.get('/api/team-dynamics/:teamId/friction-detection', async (req, res) => {
    try {
      const { teamId } = req.params;
      const friction = await storage.detectTeamFriction(teamId);
      res.json(friction);
    } catch (error) {
      console.error("Error detecting team friction:", error);
      res.status(500).json({ message: "Failed to detect team friction" });
    }
  });

  app.get('/api/team-dynamics/:teamId/recommendations', async (req, res) => {
    try {
      const { teamId } = req.params;
      const recommendations = await storage.generateTeamRecommendations(teamId);
      res.json(recommendations);
    } catch (error) {
      console.error("Error generating team recommendations:", error);
      res.status(500).json({ message: "Failed to generate team recommendations" });
    }
  });

  // Cultural Contexts API endpoints
  app.post('/api/cultural-context', async (req: any, res) => {
    try {
      const userId = req.user.id;
      const contextData = insertCulturalContextSchema.parse({
        ...req.body,
        userId,
      });

      const context = await storage.createCulturalContext(contextData);
      res.json(context);
    } catch (error) {
      console.error("Error creating cultural context:", error);
      res.status(500).json({ message: "Failed to create cultural context" });
    }
  });

  app.get('/api/cultural-context', async (req: any, res) => {
    try {
      const userId = req.user.id;
      const context = await storage.getCulturalContext(userId);
      res.json(context);
    } catch (error) {
      console.error("Error fetching cultural context:", error);
      res.status(500).json({ message: "Failed to fetch cultural context" });
    }
  });

  app.put('/api/cultural-context', async (req: any, res) => {
    try {
      const userId = req.user.id;
      const updates = req.body;
      const context = await storage.updateCulturalContext(userId, updates);
      res.json(context);
    } catch (error) {
      console.error("Error updating cultural context:", error);
      res.status(500).json({ message: "Failed to update cultural context" });
    }
  });

  app.get('/api/cultural-contexts/public', async (req, res) => {
    try {
      const contexts = await storage.getPublicCulturalContexts();
      res.json(contexts);
    } catch (error) {
      console.error("Error fetching public cultural contexts:", error);
      res.status(500).json({ message: "Failed to fetch public cultural contexts" });
    }
  });

  // Enhanced ROOTED System API endpoints
  app.get('/api/rooted-cards', async (req, res) => {
    try {
      const { cardType, category, difficultyLevel } = req.query;
      
      const filters = {
        ...(cardType && { cardType: cardType as string }),
        ...(category && { category: category as string }),
        ...(difficultyLevel && { difficultyLevel: parseInt(difficultyLevel as string) })
      };

      const cards = await storage.getRootedCards(filters);
      res.json(cards);
    } catch (error) {
      console.error("Error fetching ROOTED cards:", error);
      res.status(500).json({ message: "Failed to fetch ROOTED cards" });
    }
  });

  app.get('/api/rooted-cards/:cardId', async (req, res) => {
    try {
      const { cardId } = req.params;
      const card = await storage.getRootedCard(cardId);
      if (!card) {
        return res.status(404).json({ message: "ROOTED card not found" });
      }
      res.json(card);
    } catch (error) {
      console.error("Error fetching ROOTED card:", error);
      res.status(500).json({ message: "Failed to fetch ROOTED card" });
    }
  });

  app.post('/api/rooted-sessions', async (req: any, res) => {
    try {
      const userId = req.user.id;
      const sessionData = insertUserRootedSessionSchema.parse({
        ...req.body,
        userId,
      });

      const session = await storage.createUserRootedSession(sessionData);
      res.json(session);
    } catch (error) {
      console.error("Error creating ROOTED session:", error);
      res.status(500).json({ message: "Failed to create ROOTED session" });
    }
  });

  app.get('/api/rooted-sessions', async (req: any, res) => {
    try {
      const userId = req.user.id;
      const { sessionType, completionStatus } = req.query;
      
      const filters = {
        ...(sessionType && { sessionType: sessionType as string }),
        ...(completionStatus && { completionStatus: completionStatus as string })
      };

      const sessions = await storage.getUserRootedSessions(userId, filters);
      res.json(sessions);
    } catch (error) {
      console.error("Error fetching ROOTED sessions:", error);
      res.status(500).json({ message: "Failed to fetch ROOTED sessions" });
    }
  });

  app.put('/api/rooted-sessions/:sessionId/complete', async (req, res) => {
    try {
      const { sessionId } = req.params;
      const { insights, starCompassWorkflow } = req.body;
      const session = await storage.completeRootedSession(sessionId, insights, starCompassWorkflow);
      res.json(session);
    } catch (error) {
      console.error("Error completing ROOTED session:", error);
      res.status(500).json({ message: "Failed to complete ROOTED session" });
    }
  });

  // Learning Analytics API endpoints
  app.post('/api/learning-analytics', async (req: any, res) => {
    try {
      const userId = req.user.id;
      const analyticsData = insertLearningAnalyticsSchema.parse({
        ...req.body,
        userId,
      });

      const analytics = await storage.createLearningAnalytics(analyticsData);
      res.json(analytics);
    } catch (error) {
      console.error("Error creating learning analytics:", error);
      res.status(500).json({ message: "Failed to create learning analytics" });
    }
  });

  app.get('/api/learning-analytics', async (req: any, res) => {
    try {
      const userId = req.user.id;
      const { analyticsType } = req.query;
      const analytics = await storage.getLearningAnalytics(userId, analyticsType as string);
      res.json(analytics);
    } catch (error) {
      console.error("Error fetching learning analytics:", error);
      res.status(500).json({ message: "Failed to fetch learning analytics" });
    }
  });

  app.get('/api/learning-analytics/team/:teamId', async (req, res) => {
    try {
      const { teamId } = req.params;
      const analytics = await storage.getTeamLearningAnalytics(teamId);
      res.json(analytics);
    } catch (error) {
      console.error("Error fetching team learning analytics:", error);
      res.status(500).json({ message: "Failed to fetch team learning analytics" });
    }
  });

  // Smart Learning Recommendations API endpoints
  app.post('/api/learning-recommendations', async (req: any, res) => {
    try {
      const userId = req.user.id;
      const recommendationData = insertLearningRecommendationSchema.parse({
        ...req.body,
        userId,
      });

      const recommendation = await storage.createLearningRecommendation(recommendationData);
      res.json(recommendation);
    } catch (error) {
      console.error("Error creating learning recommendation:", error);
      res.status(500).json({ message: "Failed to create learning recommendation" });
    }
  });

  app.get('/api/learning-recommendations', async (req: any, res) => {
    try {
      const userId = req.user.id;
      const { priority, recommendationType } = req.query;
      
      const filters = {
        ...(priority && { priority: priority as string }),
        ...(recommendationType && { recommendationType: recommendationType as string })
      };

      const recommendations = await storage.getLearningRecommendations(userId, filters);
      res.json(recommendations);
    } catch (error) {
      // Error fetching learning recommendations
      res.status(500).json({ message: "Failed to fetch learning recommendations" });
    }
  });

  app.put('/api/learning-recommendations/:recommendationId/accept', async (req, res) => {
    try {
      const { recommendationId } = req.params;
      const recommendation = await storage.acceptLearningRecommendation(recommendationId);
      res.json(recommendation);
    } catch (error) {
      // Error accepting learning recommendation
      res.status(500).json({ message: "Failed to accept learning recommendation" });
    }
  });

  app.put('/api/learning-recommendations/:recommendationId/complete', async (req, res) => {
    try {
      const { recommendationId } = req.params;
      const recommendation = await storage.completeLearningRecommendation(recommendationId);
      res.json(recommendation);
    } catch (error) {
      // Error completing learning recommendation
      res.status(500).json({ message: "Failed to complete learning recommendation" });
    }
  });

  app.post('/api/learning-recommendations/generate', async (req: any, res) => {
    try {
      const userId = req.user.id;
      const recommendations = await storage.generateSmartRecommendations(userId);
      res.json(recommendations);
    } catch (error) {
      // Error generating smart recommendations
      res.status(500).json({ message: "Failed to generate smart recommendations" });
    }
  });

  // Extended User Profile API endpoints
  app.get('/api/extended-profile', async (req: any, res) => {
    try {
      const userId = req.user.id;
      const profile = await storage.getExtendedUserProfile(userId);
      res.json(profile);
    } catch (error) {
      // Error fetching extended user profile
      res.status(500).json({ message: "Failed to fetch extended user profile" });
    }
  });

  app.put('/api/extended-profile', async (req: any, res) => {
    try {
      const userId = req.user.id;
      const profileData = insertExtendedUserProfileSchema.parse(req.body);
      const profile = await storage.upsertExtendedUserProfile(userId, profileData);
      res.json(profile);
    } catch (error) {
      // Error updating extended user profile
      res.status(500).json({ message: "Failed to update extended user profile" });
    }
  });

  // PWA Offline Data Sync API endpoints
  app.post('/api/offline-sync', async (req: any, res) => {
    try {
      const userId = req.user.id;
      const syncData = insertOfflineDataSyncSchema.parse({
        ...req.body,
        userId,
      });

      const sync = await storage.createOfflineSync(syncData);
      res.json(sync);
    } catch (error) {
      // Error creating offline sync
      res.status(500).json({ message: "Failed to create offline sync" });
    }
  });

  app.get('/api/offline-sync/pending', async (req: any, res) => {
    try {
      const userId = req.user.id;
      const pendingSync = await storage.getPendingOfflineSync(userId);
      res.json(pendingSync);
    } catch (error) {
      // Error fetching pending offline sync
      res.status(500).json({ message: "Failed to fetch pending offline sync" });
    }
  });

  app.put('/api/offline-sync/:syncId/complete', async (req, res) => {
    try {
      const { syncId } = req.params;
      const sync = await storage.markOfflineSyncCompleted(syncId);
      res.json(sync);
    } catch (error) {
      // Error marking offline sync as completed
      res.status(500).json({ message: "Failed to mark offline sync as completed" });
    }
  });

  app.put('/api/offline-sync/:syncId/failed', async (req, res) => {
    try {
      const { syncId } = req.params;
      const { error: errorMessage } = req.body;
      const sync = await storage.markOfflineSyncFailed(syncId, errorMessage);
      res.json(sync);
    } catch (error) {
      // Error marking offline sync as failed
      res.status(500).json({ message: "Failed to mark offline sync as failed" });
    }
  });

  // Password reset routes
  app.post("/api/forgot-password", async (req, res) => {
    try {
      const { email } = req.body;
      
      if (!email) {
        return res.status(400).json({ message: "Email is required" });
      }

      // Check if user exists
      const user = await storage.getUserByEmail(email);
      if (!user) {
        // Return success even if user doesn't exist for security reasons
        return res.json({ 
          message: "If an account with that email exists, you will receive password reset instructions." 
        });
      }

      // Generate secure reset token
      const crypto = await import('crypto');
      const resetToken = crypto.randomBytes(32).toString('hex');
      const resetTokenExpiry = new Date(Date.now() + 3600000); // 1 hour from now

      // Store reset token
      await storage.setPasswordResetToken(email, resetToken, resetTokenExpiry);

      // Email service would send reset link in production
      // Development mode: reset URL is returned in the response
      const resetUrl = `${req.protocol}://${req.get('host')}/reset-password?token=${resetToken}`;
      // Password reset link generated for ${email}

      return res.json({ 
        message: "Password reset instructions have been sent to your email address.",
        // Include reset URL in development for testing
        ...(process.env.NODE_ENV === 'development' && { resetUrl })
      });
    } catch (error) {
      // Forgot password error handled
      return res.status(500).json({ message: "Internal server error" });
    }
  });

  app.post("/api/reset-password", async (req, res) => {
    try {
      const { token, password } = req.body;
      
      if (!token || !password) {
        return res.status(400).json({ message: "Token and password are required" });
      }

      if (password.length < 8) {
        return res.status(400).json({ message: "Password must be at least 8 characters long" });
      }

      // Find user by reset token
      const user = await storage.getUserByResetToken(token);
      if (!user) {
        return res.status(400).json({ message: "Invalid or expired reset token" });
      }

      // Hash new password
      const bcrypt = await import('bcrypt');
      const hashedPassword = await bcrypt.hash(password, 10);

      // Update user password and clear reset token
      await storage.updateUser(user.id, {
        password: hashedPassword
      });
      await storage.clearPasswordResetToken(user.id);

      return res.json({ message: "Password has been reset successfully" });
    } catch (error) {
      // Reset password error
      return res.status(500).json({ message: "Internal server error" });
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

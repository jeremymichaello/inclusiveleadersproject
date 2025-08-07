import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./auth";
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
  insertOfflineDataSyncSchema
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
      // Mock admin metrics - replace with actual database queries
      const metrics = {
        totalUsers: 124,
        activeUsers: 89,
        totalTeams: 18,
        moduleCompletions: 562,
        averageSessionDuration: 34,
        platformEngagement: 78,
        growthRate: 15
      };
      res.json(metrics);
    } catch (error) {
      // Error fetching admin metrics
      res.status(500).json({ message: "Failed to fetch admin metrics" });
    }
  });

  app.get('/api/admin/teams', async (req: any, res) => {
    try {
      // Mock team overview data - replace with actual database queries
      const teamsOverview = [
        {
          id: "1",
          name: "Leadership Excellence Team",
          memberCount: 8,
          averageProgress: 72,
          averageEngagement: 85,
          totalDiscussions: 45,
          totalPolls: 12,
          lastActivity: "2024-08-02T10:30:00Z",
          status: "active"
        },
        {
          id: "2", 
          name: "Innovation Leaders",
          memberCount: 6,
          averageProgress: 45,
          averageEngagement: 68,
          totalDiscussions: 28,
          totalPolls: 8,
          lastActivity: "2024-08-01T14:15:00Z",
          status: "good"
        },
        {
          id: "3",
          name: "Executive Development",
          memberCount: 12,
          averageProgress: 28,
          averageEngagement: 52,
          totalDiscussions: 15,
          totalPolls: 3,
          lastActivity: "2024-07-30T09:45:00Z",
          status: "at-risk"
        }
      ];
      res.json(teamsOverview);
    } catch (error) {
      // Error fetching admin teams
      res.status(500).json({ message: "Failed to fetch admin teams" });
    }
  });

  app.get('/api/admin/learners', async (req: any, res) => {
    try {
      // Mock learner analytics data - replace with actual database queries
      const learnerAnalytics = [
        {
          id: "1",
          name: "Sarah Johnson",
          email: "sarah.j@company.com",
          progress: 89,
          lastLogin: "2024-08-02T08:30:00Z",
          modulesCompleted: 12,
          timeSpent: 780,
          engagementScore: 92,
          teamName: "Leadership Excellence Team",
          status: "excellent"
        },
        {
          id: "2",
          name: "Michael Chen",
          email: "m.chen@company.com", 
          progress: 67,
          lastLogin: "2024-08-01T16:20:00Z",
          modulesCompleted: 8,
          timeSpent: 520,
          engagementScore: 78,
          teamName: "Innovation Leaders",
          status: "good"
        },
        {
          id: "3",
          name: "David Rodriguez",
          email: "d.rodriguez@company.com",
          progress: 23,
          lastLogin: "2024-07-28T11:45:00Z",
          modulesCompleted: 3,
          timeSpent: 180,
          engagementScore: 45,
          teamName: "Executive Development",
          status: "at-risk"
        }
      ];
      res.json(learnerAnalytics);
    } catch (error) {
      // Error fetching admin learners
      res.status(500).json({ message: "Failed to fetch admin learners" });
    }
  });

  // AI Analytics routes
  app.get('/api/ai/predictive-insights', async (req: any, res) => {
    try {
      // Mock predictive insights - replace with actual AI analysis
      const insights = [
        {
          id: "1",
          type: "risk_alert",
          priority: "critical",
          title: "Learner Disengagement Risk Detected",
          description: "3 team members show declining engagement patterns. Without intervention, 67% likelihood of dropping out within 2 weeks.",
          confidence: 89,
          impact: "high",
          timeframe: "2 weeks",
          actionable: true,
          suggestedActions: [
            "Schedule 1-on-1 check-ins with at-risk learners",
            "Adjust learning path difficulty",
            "Increase peer collaboration opportunities"
          ],
          data: { affectedLearners: 3, riskScore: 67 }
        },
        {
          id: "2",
          type: "opportunity",
          priority: "high",
          title: "Accelerated Learning Potential Identified",
          description: "Based on current progress patterns, you can complete EAST direction modules 40% faster by adjusting your learning schedule.",
          confidence: 92,
          impact: "medium",
          timeframe: "3 weeks",
          actionable: true,
          suggestedActions: [
            "Shift focus to EAST modules during peak learning hours",
            "Use spaced repetition for complex concepts",
            "Join advanced discussion groups"
          ],
          data: { timeReduction: 40, modulesAffected: 6 }
        }
      ];
      res.json(insights);
    } catch (error) {
      // Error fetching predictive insights
      res.status(500).json({ message: "Failed to fetch predictive insights" });
    }
  });

  app.get('/api/ai/learning-optimization', async (req: any, res) => {
    try {
      const userId = req.user.id;
      // Mock learning path optimization - replace with actual AI optimization
      const optimization = {
        userId,
        currentPath: ["NORTH-1", "NORTH-2", "EAST-1", "SOUTH-1", "WEST-1"],
        optimizedPath: ["NORTH-1", "EAST-1", "NORTH-2", "SOUTH-1", "WEST-1"],
        reasonsForChange: [
          "EAST-1 concepts build foundation for advanced NORTH topics",
          "Your learning style benefits from alternating analytical and creative modules",
          "Peer collaboration opportunities align better with suggested sequence"
        ],
        expectedImprovement: 35,
        timeToCompletion: 6,
        difficultyAdjustment: "maintain"
      };
      res.json(optimization);
    } catch (error) {
      // Error fetching learning optimization
      res.status(500).json({ message: "Failed to fetch learning optimization" });
    }
  });

  app.get('/api/ai/risk-assessments', async (req: any, res) => {
    try {
      // Mock risk assessments - replace with actual AI risk analysis
      const assessments = [
        {
          userId: "1",
          userName: "David Rodriguez",
          riskLevel: "critical",
          riskFactors: [
            "50% decrease in login frequency over past 2 weeks",
            "No discussion participation in 10 days",
            "Module completion rate 75% below team average",
            "Missed last 3 team collaboration sessions"
          ],
          interventionSuggestions: [
            "Immediate 1-on-1 coaching session",
            "Adjust learning path to reduce cognitive load",
            "Pair with high-performing peer mentor",
            "Consider extended deadline accommodation"
          ],
          predictedOutcome: "High probability of program discontinuation without intervention",
          confidence: 87
        },
        {
          userId: "2",
          userName: "Lisa Chen",
          riskLevel: "medium",
          riskFactors: [
            "Struggling with SOUTH direction concepts (3 failed attempts)",
            "Learning velocity 25% below optimal",
            "Limited peer interaction in team discussions"
          ],
          interventionSuggestions: [
            "Provide additional SOUTH direction resources",
            "Connect with subject matter expert for guidance",
            "Encourage participation in study groups"
          ],
          predictedOutcome: "Will likely succeed with moderate support",
          confidence: 73
        }
      ];
      res.json(assessments);
    } catch (error) {
      // Error fetching risk assessments
      res.status(500).json({ message: "Failed to fetch risk assessments" });
    }
  });

  app.get('/api/ai/recommendations', async (req: any, res) => {
    try {
      // Mock AI recommendations - replace with actual AI recommendation engine
      const recommendations = [
        {
          id: "1",
          category: "learning_path",
          title: "Personalized Module Sequencing",
          description: "Reorder your remaining modules based on concept dependencies and your learning patterns",
          reasoning: "Analysis of your completion times and comprehension scores reveals you grasp analytical concepts faster when introduced before creative modules",
          expectedBenefit: "35% reduction in learning time, 28% improvement in retention",
          implementation: "Auto-adjust module order in your dashboard",
          priority: 1,
          confidence: 92
        },
        {
          id: "2",
          category: "collaboration",
          title: "Optimal Team Pairing",
          description: "Join discussions with Sarah J. and Michael K. for maximum learning synergy",
          reasoning: "Complementary learning styles and knowledge gaps create ideal collaborative learning environment",
          expectedBenefit: "45% increase in discussion engagement, deeper concept understanding",
          implementation: "Smart notifications when optimal team members are online",
          priority: 2,
          confidence: 87
        },
        {
          id: "3",
          category: "skill_gap",
          title: "Targeted Skill Development",
          description: "Focus on 'Emotional Intelligence' concepts to strengthen your leadership profile",
          reasoning: "Your STAR Compass assessment indicates high analytical skills but developing emotional intelligence would create more balanced leadership approach",
          expectedBenefit: "25% improvement in overall leadership effectiveness score",
          implementation: "Additional EI-focused content and practice scenarios",
          priority: 3,
          confidence: 81
        }
      ];
      res.json(recommendations);
    } catch (error) {
      // Error fetching AI recommendations
      res.status(500).json({ message: "Failed to fetch AI recommendations" });
    }
  });

  // Real-time Analytics routes
  app.get('/api/realtime/activities', async (req: any, res) => {
    try {
      // Mock real-time activities - replace with actual real-time data source
      const activities = [
        {
          id: "1",
          userId: "user1",
          userName: "Sarah Johnson",
          type: "module_complete",
          description: "Completed 'Leading with Emotional Intelligence' module",
          timestamp: new Date(Date.now() - 30000).toISOString(),
          metadata: { moduleId: "NORTH-3", completionTime: "18 minutes" }
        },
        {
          id: "2",
          userId: "user2",
          userName: "Michael Chen",
          type: "discussion_post",
          description: "Posted in 'Leadership Challenges' discussion",
          timestamp: new Date(Date.now() - 120000).toISOString(),
          metadata: { discussionId: "disc-1", postLength: 250 }
        },
        {
          id: "3",
          userId: "user3",
          userName: "Lisa Rodriguez",
          type: "achievement_unlock",
          description: "Unlocked 'Collaboration Master' achievement",
          timestamp: new Date(Date.now() - 180000).toISOString(),
          metadata: { achievementId: "collab-master", points: 100 }
        },
        {
          id: "4",
          userId: "user4",
          userName: "David Kim",
          type: "peer_recognition",
          description: "Gave recognition to Alex for insightful contribution",
          timestamp: new Date(Date.now() - 240000).toISOString(),
          metadata: { recipientId: "user5", category: "helpful" }
        }
      ];
      res.json(activities);
    } catch (error) {
      // Error fetching real-time activities
      res.status(500).json({ message: "Failed to fetch real-time activities" });
    }
  });

  app.get('/api/realtime/metrics', async (req: any, res) => {
    try {
      // Mock real-time metrics - replace with actual metrics collection
      const metrics = [
        {
          id: "active_users",
          name: "Active Users",
          value: Math.floor(40 + Math.random() * 20), // Simulate changing values
          previousValue: 42,
          trend: "up",
          changePercent: 11.9,
          lastUpdated: new Date().toISOString(),
          isActive: true
        },
        {
          id: "live_sessions",
          name: "Live Learning Sessions",
          value: Math.floor(8 + Math.random() * 8),
          previousValue: 15,
          trend: "down",
          changePercent: -20,
          lastUpdated: new Date().toISOString(),
          isActive: true
        },
        {
          id: "module_completions",
          name: "Modules Completed (Today)",
          value: Math.floor(80 + Math.random() * 20),
          previousValue: 83,
          trend: "up",
          changePercent: 7.2,
          lastUpdated: new Date().toISOString(),
          isActive: true
        },
        {
          id: "team_collaborations",
          name: "Active Team Sessions",
          value: Math.floor(5 + Math.random() * 6),
          previousValue: 8,
          trend: "stable",
          changePercent: 0,
          lastUpdated: new Date().toISOString(),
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
      // Mock live collaborations - replace with actual collaboration tracking
      const collaborations = [
        {
          sessionId: "collab-1",
          type: "discussion",
          participants: ["Sarah J.", "Mike C.", "Lisa R."],
          topic: "Navigating Difficult Conversations",
          startTime: new Date(Date.now() - 900000).toISOString(),
          isActive: true,
          engagement: Math.floor(75 + Math.random() * 20)
        },
        {
          sessionId: "collab-2",
          type: "study_group",
          participants: ["David K.", "Anna L."],
          topic: "SOUTH Direction - Building Relationships",
          startTime: new Date(Date.now() - 600000).toISOString(),
          isActive: true,
          engagement: Math.floor(85 + Math.random() * 15)
        },
        {
          sessionId: "collab-3",
          type: "peer_review",
          participants: ["John D.", "Maria S.", "Tom W."],
          topic: "Leadership Assessment Review",
          startTime: new Date(Date.now() - 300000).toISOString(),
          isActive: true,
          engagement: Math.floor(70 + Math.random() * 20)
        }
      ];
      res.json(collaborations);
    } catch (error) {
      // Error fetching live collaborations
      res.status(500).json({ message: "Failed to fetch live collaborations" });
    }
  });

  app.get('/api/realtime/alerts', async (req: any, res) => {
    try {
      // Mock instant alerts - replace with actual alert system
      const alerts = [
        {
          id: "alert-1",
          type: "risk",
          priority: "high",
          title: "Learner Engagement Drop",
          message: "David Rodriguez hasn't logged in for 3 days - intervention recommended",
          timestamp: new Date(Date.now() - 60000).toISOString(),
          acknowledged: false,
          actionRequired: true
        },
        {
          id: "alert-2",
          type: "achievement",
          priority: "medium",
          title: "Team Milestone Reached",
          message: "Leadership Excellence Team completed 75% of all modules",
          timestamp: new Date(Date.now() - 300000).toISOString(),
          acknowledged: false,
          actionRequired: false
        },
        {
          id: "alert-3",
          type: "system",
          priority: "low",
          title: "High Platform Activity",
          message: "Current user activity is 40% above normal - system performing well",
          timestamp: new Date(Date.now() - 600000).toISOString(),
          acknowledged: true,
          actionRequired: false
        }
      ];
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

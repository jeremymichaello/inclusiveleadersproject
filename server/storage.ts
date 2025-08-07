import {
  users,
  teams,
  teamMembers,
  units,
  modules,
  userProgress,
  teamProgress,
  notes,
  userProfiles,
  userActivity,
  userSettings,
  discussions,
  discussionReplies,
  discussionVotes,
  polls,
  pollVotes,
  peerRecognitions,
  recognitionAchievements,
  leadershipProfiles,
  assessments,
  userAnalytics,
  reflectionEntries,
  teamCompatibility,
  teamRituals,
  ritualSessions,
  ritualParticipants,
  ritualTemplates,
  // Phase 5 Advanced Features
  timeCapsules,
  leadershipCanvases,
  teamDynamicsAnalysis,
  teamInteractions,
  culturalContexts,
  rootedCards,
  userRootedSessions,
  learningAnalytics,
  learningRecommendations,
  extendedUserProfiles,
  offlineDataSync,
  type User,
  type InsertUser,
  type UpsertUser,
  type Team,
  type InsertTeam,
  type TeamMember,
  type InsertTeamMember,
  type Unit,
  type Module,
  type UserProgress,
  type InsertUserProgress,
  type TeamProgress,
  type InsertTeamProgress,
  type Note,
  type InsertNote,
  type UserProfile,
  type InsertUserProfile,
  type UserActivity,
  type InsertUserActivity,
  type UserSetting,
  type InsertUserSetting,
  type Discussion,
  type InsertDiscussion,
  type DiscussionReply,
  type InsertDiscussionReply,
  type DiscussionVote,
  type InsertDiscussionVote,
  type Poll,
  type InsertPoll,
  type PollVote,
  type InsertPollVote,
  type PeerRecognition,
  type InsertPeerRecognition,
  type RecognitionAchievement,
  type InsertRecognitionAchievement,
  type LeadershipProfile,
  type InsertLeadershipProfile,
  type Assessment,
  type InsertAssessment,
  type UserAnalytics,
  type InsertUserAnalytics,
  type ReflectionEntry,
  type InsertReflectionEntry,
  type TeamCompatibility,
  type InsertTeamCompatibility,
  type TeamRitual,
  type InsertTeamRitual,
  type RitualSession,
  type InsertRitualSession,
  type RitualParticipant,
  type InsertRitualParticipant,
  type RitualTemplate,
  // Phase 5 Types
  type TimeCapsule,
  type InsertTimeCapsule,
  type LeadershipCanvas,
  type InsertLeadershipCanvas,
  type TeamDynamicsAnalysis,
  type InsertTeamDynamicsAnalysis,
  type TeamInteraction,
  type InsertTeamInteraction,
  type CulturalContext,
  type InsertCulturalContext,
  type RootedCard,
  type InsertRootedCard,
  type UserRootedSession,
  type InsertUserRootedSession,
  type LearningAnalytics,
  type InsertLearningAnalytics,
  type LearningRecommendation,
  type InsertLearningRecommendation,
  type ExtendedUserProfile,
  type InsertExtendedUserProfile,
  type OfflineDataSync,
  type InsertOfflineDataSync,
  // Team collaboration types
  type TeamActivityContribution,
  type InsertTeamActivityContribution,
  type TeamReflection,
  type InsertTeamReflection,
  type ModulePDFExport,
  type InsertModulePDFExport,
  teamActivityContributions,
  teamReflections,
  modulePDFExports,
} from "@shared/schema";
import { db } from "./db";
import { eq, and, desc, asc, count, inArray, gt, lt, isNull, notInArray, sql } from "drizzle-orm";
import { scrypt, randomBytes } from "crypto";
import { promisify } from "util";

const scryptAsync = promisify(scrypt);

async function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  const buf = (await scryptAsync(password, salt, 64)) as Buffer;
  return `${buf.toString("hex")}.${salt}`;
}

export interface IStorage {
  // User operations - for local authentication
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, updates: Partial<User>): Promise<User>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // Password reset operations
  setPasswordResetToken(email: string, token: string, expiry: Date): Promise<void>;
  getUserByResetToken(token: string): Promise<User | undefined>;
  clearPasswordResetToken(userId: string): Promise<void>;
  
  // Leadership Test operations
  getLeadershipTestQuestions(): Promise<any[]>;
  submitLeadershipTest(userId: string, responses: Record<number, string>): Promise<any>;
  
  // Team operations
  createTeam(team: InsertTeam): Promise<Team>;
  getTeamByCode(code: string): Promise<Team | undefined>;
  getUserTeams(userId: string): Promise<Team[]>;
  addTeamMember(teamMember: InsertTeamMember): Promise<TeamMember>;
  removeTeamMember(teamId: string, userId: string): Promise<void>;
  getTeamMembers(teamId: string): Promise<(TeamMember & { user: User })[]>;
  getTeamMember(teamId: string, userId: string): Promise<TeamMember | undefined>;
  
  // Learning content
  getUnits(): Promise<Unit[]>;
  getModulesByUnit(unitId: string): Promise<Module[]>;
  getModule(moduleId: string): Promise<Module | undefined>;
  
  // Progress tracking
  getUserProgress(userId: string, moduleId: string): Promise<UserProgress | undefined>;
  getAllUserProgress(userId: string): Promise<any[]>;
  updateUserProgress(progress: InsertUserProgress): Promise<UserProgress>;
  getUserProgressByUnit(userId: string, unitId: string): Promise<UserProgress[]>;
  getTeamProgress(teamId: string): Promise<(TeamProgress & { module: Module })[]>;
  updateTeamProgress(teamId: string, moduleId: string): Promise<void>;
  
  // Notes operations
  createNote(note: InsertNote): Promise<Note>;
  getNotesByModule(userId: string, moduleId: string): Promise<Note[]>;
  getAllUserNotes(userId: string): Promise<(Note & { moduleTitle: string; unitId: string; unitName: string })[]>;
  updateNote(noteId: string, userId: string, updates: Partial<Pick<Note, 'content'>>): Promise<Note>;
  
  // Profile operations
  getUserProfile(userId: string): Promise<(User & UserProfile) | undefined>;
  upsertUserProfile(userId: string, profileData: Partial<InsertUserProfile>): Promise<UserProfile>;
  getUserStats(userId: string): Promise<{ modulesCompleted: number; totalTimeSpent: number; streakDays: number; achievementsCount: number }>;
  
  // Activity tracking
  logUserActivity(activity: InsertUserActivity): Promise<UserActivity>;
  getUserActivity(userId: string, limit?: number): Promise<UserActivity[]>;
  
  // Settings operations
  getUserSetting(userId: string, settingKey: string): Promise<UserSetting | undefined>;
  setUserSetting(userId: string, settingKey: string, settingValue: any, category?: string): Promise<UserSetting>;
  
  // Collaboration operations
  createDiscussion(discussion: InsertDiscussion): Promise<Discussion>;
  getDiscussionsByModule(moduleId: string, teamId?: string): Promise<(Discussion & { user: User; repliesCount: number })[]>;
  createDiscussionReply(reply: InsertDiscussionReply): Promise<DiscussionReply>;
  getDiscussionReplies(discussionId: string): Promise<(DiscussionReply & { user: User })[]>;
  voteOnDiscussion(vote: InsertDiscussionVote): Promise<DiscussionVote>;
  
  createPoll(poll: InsertPoll): Promise<Poll>;
  getPollsByModule(moduleId: string, teamId?: string): Promise<(Poll & { user: User; votes: PollVote[] })[]>;
  voteOnPoll(vote: InsertPollVote): Promise<PollVote>;
  
  createPeerRecognition(recognition: InsertPeerRecognition): Promise<PeerRecognition>;
  getPeerRecognitionsByUser(userId: string): Promise<(PeerRecognition & { giver: User; receiver: User })[]>;
  getPeerRecognitionsByTeam(teamId: string): Promise<(PeerRecognition & { giver: User; receiver: User })[]>;
  
  // Recognition Achievement operations
  getRecognitionAchievementsByTeam(teamId: string): Promise<RecognitionAchievement[]>;
  getRecognitionAchievementsByUser(userId: string): Promise<RecognitionAchievement[]>;
  updateRecognitionAchievements(giverId: string, receiverId: string): Promise<void>;
  
  // Leadership Profile operations
  createLeadershipProfile(profile: InsertLeadershipProfile): Promise<LeadershipProfile>;
  getLeadershipProfile(userId: string): Promise<LeadershipProfile | undefined>;
  updateLeadershipProfile(userId: string, updates: Partial<InsertLeadershipProfile>): Promise<LeadershipProfile>;
  getTeamLeadershipProfiles(teamId: string): Promise<(LeadershipProfile & { user: User })[]>;
  
  // Assessment operations
  createAssessment(assessment: InsertAssessment): Promise<Assessment>;
  getAssessmentsForUser(userId: string): Promise<(Assessment & { assessorUser: User })[]>;
  getPendingAssessments(userId: string): Promise<(Assessment & { subjectUser: User })[]>;
  completeAssessment(assessmentId: string, competencyScores: any, narrativeFeedback?: string): Promise<Assessment>;
  
  // User Analytics operations
  getUserAnalytics(userId: string): Promise<UserAnalytics | undefined>;
  upsertUserAnalytics(userId: string, analytics: Partial<InsertUserAnalytics>): Promise<UserAnalytics>;
  updateLoginStreak(userId: string): Promise<UserAnalytics>;
  
  // ROOTED Reflection operations
  createReflectionEntry(reflection: InsertReflectionEntry): Promise<ReflectionEntry>;
  getReflectionsByUser(userId: string, moduleId?: string): Promise<ReflectionEntry[]>;
  getReflectionsByTeam(teamId: string, moduleId?: string): Promise<(ReflectionEntry & { user: User })[]>;
  
  // Team Compatibility operations
  analyzeTeamCompatibility(teamId: string): Promise<TeamCompatibility>;
  getTeamCompatibility(teamId: string): Promise<TeamCompatibility | undefined>;

  // Team Rituals operations
  createTeamRitual(ritual: InsertTeamRitual): Promise<TeamRitual>;
  getTeamRituals(teamId: string, includeInactive?: boolean): Promise<TeamRitual[]>;
  getTeamRitualById(ritualId: string): Promise<TeamRitual | undefined>;
  updateTeamRitual(ritualId: string, updates: Partial<TeamRitual>): Promise<TeamRitual>;
  deleteTeamRitual(ritualId: string): Promise<void>;

  // Ritual Sessions operations
  createRitualSession(session: InsertRitualSession): Promise<RitualSession>;
  getRitualSessions(teamId: string, filters?: { status?: string; ritualId?: string; limit?: number }): Promise<RitualSession[]>;
  getRitualSessionById(sessionId: string): Promise<RitualSession | undefined>;
  startRitualSession(sessionId: string, facilitatorId: string): Promise<RitualSession>;
  completeRitualSession(sessionId: string, facilitatorId: string, data: any): Promise<RitualSession>;

  // Ritual Participants operations
  addRitualParticipant(participant: InsertRitualParticipant): Promise<RitualParticipant>;
  getRitualParticipants(sessionId: string): Promise<(RitualParticipant & { user: User })[]>;
  getRitualParticipantById(participantId: string): Promise<RitualParticipant | undefined>;
  updateRitualParticipant(participantId: string, updates: Partial<RitualParticipant>): Promise<RitualParticipant>;

  // Ritual Templates operations
  getRitualTemplates(filters?: { category?: string; starCompassFocus?: string }): Promise<RitualTemplate[]>;
  getRitualTemplateById(templateId: string): Promise<RitualTemplate | undefined>;

  // Ritual Analytics operations
  getRitualAnalytics(teamId: string, filters?: { ritualId?: string; dateRange?: string }): Promise<any>;
  getRitualSessionEffectiveness(sessionId: string): Promise<any>;

  // Gamification methods
  getUserGamificationStats(userId: string): Promise<any>;
  getTeamGamificationStats(userId: string): Promise<any>;
  getUserBadges(userId: string): Promise<any[]>;
  getUserStreakData(userId: string): Promise<any>;
  getTeamChallenges(): Promise<any[]>;
  getUserHabits(userId: string): Promise<any[]>;
  getSimulationScenarios(userId: string): Promise<any[]>;
  getSimulationResults(userId: string): Promise<any[]>;
  getActiveSimulation(userId: string): Promise<any>;
  startSimulation(userId: string, scenarioId: string): Promise<any>;
  submitSimulationDecision(userId: string, simulationId: string, decisionId: string): Promise<any>;

  // Team analytics methods
  getTeamPerformance(teamId: string, timeframe: string): Promise<any>;
  getCollaborationPatterns(teamId: string): Promise<any[]>;
  getTeamInsights(teamId: string): Promise<any[]>;
  getTeamComparisons(timeframe: string): Promise<any[]>;

  // ===== PHASE 5: ADVANCED INNOVATION FEATURES =====
  
  // Time Capsule System operations
  createTimeCapsule(capsule: InsertTimeCapsule): Promise<TimeCapsule>;
  getTimeCapsules(userId: string, filters?: { type?: string; isDelivered?: boolean }): Promise<TimeCapsule[]>;
  getScheduledTimeCapsules(): Promise<TimeCapsule[]>;
  deliverTimeCapsule(capsuleId: string): Promise<TimeCapsule>;
  updateTimeCapsule(capsuleId: string, updates: Partial<TimeCapsule>): Promise<TimeCapsule>;
  
  // Leadership Canvas Builder operations
  createLeadershipCanvas(canvas: InsertLeadershipCanvas): Promise<LeadershipCanvas>;
  getLeadershipCanvases(userId: string, teamId?: string): Promise<LeadershipCanvas[]>;
  getLeadershipCanvas(canvasId: string): Promise<LeadershipCanvas | undefined>;
  updateLeadershipCanvas(canvasId: string, updates: Partial<LeadershipCanvas>): Promise<LeadershipCanvas>;

  
  // Predictive Team Dynamics operations
  createTeamDynamicsAnalysis(analysis: InsertTeamDynamicsAnalysis): Promise<TeamDynamicsAnalysis>;
  getTeamDynamicsAnalysis(teamId: string): Promise<TeamDynamicsAnalysis | undefined>;
  recordTeamInteraction(interaction: InsertTeamInteraction): Promise<TeamInteraction>;
  getTeamInteractions(teamId: string, filters?: { timeframe?: string; interactionType?: string }): Promise<TeamInteraction[]>;
  analyzeTeamCommunicationPatterns(teamId: string): Promise<any>;
  detectTeamFriction(teamId: string): Promise<any>;
  generateTeamRecommendations(teamId: string): Promise<any[]>;
  
  // Cultural Context operations
  createCulturalContext(context: InsertCulturalContext): Promise<CulturalContext>;
  getCulturalContext(userId: string): Promise<CulturalContext | undefined>;
  updateCulturalContext(userId: string, updates: Partial<CulturalContext>): Promise<CulturalContext>;
  getPublicCulturalContexts(): Promise<CulturalContext[]>;
  
  // Enhanced ROOTED System operations
  getRootedCards(filters?: { cardType?: string; category?: string; difficultyLevel?: number }): Promise<RootedCard[]>;
  getRootedCard(cardId: string): Promise<RootedCard | undefined>;
  createUserRootedSession(session: InsertUserRootedSession): Promise<UserRootedSession>;
  getUserRootedSessions(userId: string, filters?: { sessionType?: string; completionStatus?: string }): Promise<UserRootedSession[]>;
  completeRootedSession(sessionId: string, insights: any, starCompassWorkflow: any): Promise<UserRootedSession>;
  
  // Learning Analytics operations
  createLearningAnalytics(analytics: InsertLearningAnalytics): Promise<LearningAnalytics>;
  getLearningAnalytics(userId: string, analyticsType?: string): Promise<LearningAnalytics[]>;
  getTeamLearningAnalytics(teamId: string): Promise<LearningAnalytics[]>;
  
  // Smart Learning Recommendations operations
  createLearningRecommendation(recommendation: InsertLearningRecommendation): Promise<LearningRecommendation>;
  getLearningRecommendations(userId: string, filters?: { priority?: string; recommendationType?: string }): Promise<LearningRecommendation[]>;
  acceptLearningRecommendation(recommendationId: string): Promise<LearningRecommendation>;
  completeLearningRecommendation(recommendationId: string): Promise<LearningRecommendation>;
  generateSmartRecommendations(userId: string): Promise<LearningRecommendation[]>;
  
  // Extended User Profile operations
  getExtendedUserProfile(userId: string): Promise<ExtendedUserProfile | undefined>;
  upsertExtendedUserProfile(userId: string, profile: Partial<InsertExtendedUserProfile>): Promise<ExtendedUserProfile>;
  
  // PWA Offline Data Sync operations
  createOfflineSync(syncData: InsertOfflineDataSync): Promise<OfflineDataSync>;
  getPendingOfflineSync(userId: string): Promise<OfflineDataSync[]>;
  markOfflineSyncCompleted(syncId: string): Promise<OfflineDataSync>;
  markOfflineSyncFailed(syncId: string, error: string): Promise<OfflineDataSync>;
  
  // Team collaboration operations
  upsertTeamActivityContribution(contribution: InsertTeamActivityContribution): Promise<TeamActivityContribution>;
  getTeamActivityContributions(teamId: string, moduleId: string): Promise<TeamActivityContribution[]>;
  upsertTeamReflection(reflection: InsertTeamReflection): Promise<TeamReflection>;
  getTeamReflections(teamId: string, moduleId: string): Promise<TeamReflection[]>;
  createModulePDFExport(pdfExport: InsertModulePDFExport): Promise<ModulePDFExport>;
  getModulePDFExports(userId: string, moduleId: string): Promise<ModulePDFExport[]>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async createUser(userData: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(userData).returning();
    return user;
  }

  async updateUser(id: string, updates: Partial<User>): Promise<User> {
    const [user] = await db
      .update(users)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(users.id, id))
      .returning();
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Password reset operations
  async setPasswordResetToken(email: string, token: string, expiry: Date): Promise<void> {
    await db
      .update(users)
      .set({
        resetToken: token,
        resetTokenExpiry: expiry,
        updatedAt: new Date(),
      })
      .where(eq(users.email, email));
  }

  async getUserByResetToken(token: string): Promise<User | undefined> {
    const [user] = await db
      .select()
      .from(users)
      .where(
        and(
          eq(users.resetToken, token),
          gt(users.resetTokenExpiry, new Date())
        )
      );
    return user;
  }

  async clearPasswordResetToken(userId: string): Promise<void> {
    await db
      .update(users)
      .set({
        resetToken: null,
        resetTokenExpiry: null,
        updatedAt: new Date(),
      })
      .where(eq(users.id, userId));
  }

  // Leadership Test operations
  async getLeadershipTestQuestions(): Promise<any[]> {
    return [
      {
        id: 1,
        question: "When faced with a challenging team situation, what is your natural first response?",
        options: [
          { value: "reflect", text: "Take time to reflect on the deeper meaning and values at stake", weight: 10 },
          { value: "analyze", text: "Analyze the problem systematically and gather all available data", weight: 7 },
          { value: "adapt", text: "Quickly assess what changes need to be made and pivot accordingly", weight: 8 },
          { value: "connect", text: "Focus on understanding each person's perspective and building consensus", weight: 9 }
        ]
      },
      {
        id: 2,
        question: "How do you prefer to make important decisions?",
        options: [
          { value: "intuitive", text: "Trust my intuition and inner guidance", weight: 9 },
          { value: "data-driven", text: "Base decisions on concrete evidence and logical analysis", weight: 8 },
          { value: "flexible", text: "Keep options open and be ready to change course as needed", weight: 7 },
          { value: "collaborative", text: "Involve others and seek input from all stakeholders", weight: 10 }
        ]
      },
      {
        id: 3,
        question: "What energizes you most as a leader?",
        options: [
          { value: "purpose", text: "Connecting work to a higher purpose and meaningful impact", weight: 10 },
          { value: "results", text: "Achieving clear, measurable outcomes and goals", weight: 8 },
          { value: "innovation", text: "Exploring new possibilities and creative solutions", weight: 9 },
          { value: "relationships", text: "Building strong, supportive relationships with team members", weight: 7 }
        ]
      },
      {
        id: 4,
        question: "When your team is struggling, you typically:",
        options: [
          { value: "inspire", text: "Help them reconnect with their deeper motivation and values", weight: 9 },
          { value: "strategize", text: "Create a clear action plan with specific steps to move forward", weight: 8 },
          { value: "experiment", text: "Encourage trying new approaches and learning from failures", weight: 7 },
          { value: "support", text: "Provide emotional support and strengthen team bonds", weight: 10 }
        ]
      },
      {
        id: 5,
        question: "Your greatest strength as a leader is:",
        options: [
          { value: "wisdom", text: "Providing perspective and helping others see the bigger picture", weight: 10 },
          { value: "execution", text: "Getting things done efficiently and effectively", weight: 7 },
          { value: "agility", text: "Adapting quickly to change and helping others do the same", weight: 8 },
          { value: "empathy", text: "Understanding and connecting with people on a personal level", weight: 9 }
        ]
      }
    ];
  }

  async submitLeadershipTest(userId: string, responses: Record<number, string>): Promise<any> {
    // Calculate STAR profile based on responses
    const scores = { spiritual: 0, tactical: 0, adaptive: 0, relational: 0 };
    const questions = await this.getLeadershipTestQuestions();
    
    Object.entries(responses).forEach(([questionId, answer]) => {
      const question = questions.find(q => q.id === parseInt(questionId));
      if (question) {
        const option = question.options.find((opt: any) => opt.value === answer);
        if (option) {
          switch (answer) {
            case 'reflect':
            case 'intuitive':
            case 'purpose':
            case 'inspire':
            case 'wisdom':
              scores.spiritual += option.weight;
              break;
            case 'analyze':
            case 'data-driven':
            case 'results':
            case 'strategize':
            case 'execution':
              scores.tactical += option.weight;
              break;
            case 'adapt':
            case 'flexible':
            case 'innovation':
            case 'experiment':
            case 'agility':
              scores.adaptive += option.weight;
              break;
            case 'connect':
            case 'collaborative':
            case 'relationships':
            case 'support':
            case 'empathy':
              scores.relational += option.weight;
              break;
          }
        }
      }
    });

    // Determine primary and secondary directions
    const sortedScores = Object.entries(scores).sort(([,a], [,b]) => b - a);
    const primaryDirection = sortedScores[0][0];
    const secondaryDirection = sortedScores[1][0];
    const totalScore = Object.values(scores).reduce((a, b) => a + b, 0);

    // Update user with leadership test completion
    await this.updateUser(userId, {
      hasCompletedLeadershipTest: true,
      leadershipTestScore: totalScore,
      leadershipTestData: { scores, responses, primaryDirection, secondaryDirection },
      accountStatus: 'active'
    });

    return {
      success: true,
      scores,
      primaryDirection,
      secondaryDirection,
      totalScore,
      profileType: `${primaryDirection.toUpperCase()}-${secondaryDirection.toUpperCase()}`
    };
  }

  // Team operations
  async createTeam(teamData: InsertTeam): Promise<Team> {
    const [team] = await db.insert(teams).values(teamData).returning();
    return team;
  }

  async getTeamByCode(code: string): Promise<Team | undefined> {
    const [team] = await db.select().from(teams).where(eq(teams.code, code));
    return team;
  }

  async getUserTeams(userId: string): Promise<Team[]> {
    const userTeams = await db
      .select({ team: teams })
      .from(teamMembers)
      .innerJoin(teams, eq(teamMembers.teamId, teams.id))
      .where(eq(teamMembers.userId, userId));
    
    return userTeams.map(row => row.team);
  }

  async addTeamMember(teamMemberData: InsertTeamMember): Promise<TeamMember> {
    const [teamMember] = await db.insert(teamMembers).values(teamMemberData).returning();
    return teamMember;
  }
  
  async removeTeamMember(teamId: string, userId: string): Promise<void> {
    await db.delete(teamMembers)
      .where(and(
        eq(teamMembers.teamId, teamId),
        eq(teamMembers.userId, userId)
      ));
  }

  async getTeamMembers(teamId: string): Promise<(TeamMember & { user: User })[]> {
    const members = await db
      .select({
        id: teamMembers.id,
        teamId: teamMembers.teamId,
        userId: teamMembers.userId,
        role: teamMembers.role,
        joinedAt: teamMembers.joinedAt,
        user: users,
      })
      .from(teamMembers)
      .innerJoin(users, eq(teamMembers.userId, users.id))
      .where(eq(teamMembers.teamId, teamId));
    
    return members;
  }

  // Learning content
  async getUnits(): Promise<Unit[]> {
    return await db.select().from(units).orderBy(asc(units.order));
  }

  async getModulesByUnit(unitId: string): Promise<Module[]> {
    return await db
      .select()
      .from(modules)
      .where(eq(modules.unitId, unitId))
      .orderBy(asc(modules.order));
  }

  async getModule(moduleId: string): Promise<Module | undefined> {
    const [module] = await db.select().from(modules).where(eq(modules.id, moduleId));
    return module;
  }

  // Progress tracking
  async getUserProgress(userId: string, moduleId: string): Promise<UserProgress | undefined> {
    const [progress] = await db
      .select()
      .from(userProgress)
      .where(and(eq(userProgress.userId, userId), eq(userProgress.moduleId, moduleId)));
    return progress;
  }

  async updateUserProgress(progressData: InsertUserProgress): Promise<UserProgress> {
    const [progress] = await db
      .insert(userProgress)
      .values(progressData)
      .onConflictDoUpdate({
        target: [userProgress.userId, userProgress.moduleId],
        set: {
          ...progressData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return progress;
  }

  async getAllUserProgress(userId: string): Promise<any[]> {
    const results = await db
      .select({
        id: userProgress.id,
        userId: userProgress.userId,
        moduleId: userProgress.moduleId,
        completed: userProgress.completed,
        completedAt: userProgress.completedAt,
        timeSpent: userProgress.timeSpent,
        data: userProgress.data,
        updatedAt: userProgress.updatedAt,
        moduleId_mod: modules.id,
        moduleUnitId: modules.unitId,
        moduleTitle: modules.title,
        moduleDescription: modules.description,
        moduleContent: modules.content,
        moduleOrder: modules.order,
        moduleEstimatedDuration: modules.estimatedDuration,
        unitId: units.id,
        unitName: units.name,
        unitDescription: units.description,
        unitColor: units.color,
        unitIcon: units.icon,
        unitOrder: units.order
      })
      .from(userProgress)
      .innerJoin(modules, eq(userProgress.moduleId, modules.id))
      .innerJoin(units, eq(modules.unitId, units.id))
      .where(eq(userProgress.userId, userId))
      .orderBy(asc(units.order), asc(modules.order));

    return results.map(row => ({
      id: row.id,
      userId: row.userId,
      moduleId: row.moduleId,
      completed: row.completed,
      completedAt: row.completedAt,
      timeSpent: row.timeSpent,
      data: row.data,
      updatedAt: row.updatedAt,
      module: {
        id: row.moduleId_mod,
        unitId: row.moduleUnitId,
        title: row.moduleTitle,
        description: row.moduleDescription,
        content: row.moduleContent,
        order: row.moduleOrder,
        estimatedDuration: row.moduleEstimatedDuration,
        unit: {
          id: row.unitId,
          name: row.unitName,
          description: row.unitDescription,
          color: row.unitColor,
          icon: row.unitIcon,
          order: row.unitOrder
        }
      }
    }));
  }

  async getUserProgressByUnit(userId: string, unitId: string): Promise<UserProgress[]> {
    return await db
      .select({ progress: userProgress })
      .from(userProgress)
      .innerJoin(modules, eq(userProgress.moduleId, modules.id))
      .where(and(eq(userProgress.userId, userId), eq(modules.unitId, unitId)))
      .then(rows => rows.map(row => row.progress));
  }

  async getTeamProgress(teamId: string): Promise<(TeamProgress & { module: Module })[]> {
    return await db
      .select({
        id: teamProgress.id,
        teamId: teamProgress.teamId,
        moduleId: teamProgress.moduleId,
        completedMembers: teamProgress.completedMembers,
        totalMembers: teamProgress.totalMembers,
        lastActivity: teamProgress.lastActivity,
        updatedAt: teamProgress.updatedAt,
        module: modules,
      })
      .from(teamProgress)
      .innerJoin(modules, eq(teamProgress.moduleId, modules.id))
      .where(eq(teamProgress.teamId, teamId));
  }

  async updateTeamProgress(teamId: string, moduleId: string): Promise<void> {
    // Count completed members for this module
    const completedCount = await db
      .select({ count: userProgress.userId })
      .from(userProgress)
      .innerJoin(teamMembers, eq(userProgress.userId, teamMembers.userId))
      .where(
        and(
          eq(teamMembers.teamId, teamId),
          eq(userProgress.moduleId, moduleId),
          eq(userProgress.completed, true)
        )
      );

    // Count total team members
    const totalCount = await db
      .select({ count: teamMembers.userId })
      .from(teamMembers)
      .where(eq(teamMembers.teamId, teamId));

    await db
      .insert(teamProgress)
      .values({
        teamId,
        moduleId,
        completedMembers: completedCount.length,
        totalMembers: totalCount.length,
        lastActivity: new Date(),
      })
      .onConflictDoUpdate({
        target: [teamProgress.teamId, teamProgress.moduleId],
        set: {
          completedMembers: completedCount.length,
          totalMembers: totalCount.length,
          lastActivity: new Date(),
          updatedAt: new Date(),
        },
      });
  }

  // Initialize default data
  async initializeDefaultData(): Promise<void> {
    // Check if units already exist
    const existingUnits = await this.getUnits();
    if (existingUnits.length > 0) return;

    // Insert units
    await db.insert(units).values([
      {
        id: "north",
        name: "NORTH",
        description: "Sense",
        color: "#f39c12",
        icon: "compass",
        order: 1,
      },
      {
        id: "east", 
        name: "EAST",
        description: "Track",
        color: "#10b981",
        icon: "sun",
        order: 2,
      },
      {
        id: "south",
        name: "SOUTH", 
        description: "Align",
        color: "#f97316",
        icon: "users",
        order: 3,
      },
      {
        id: "west",
        name: "WEST",
        description: "Repair, Restore, Rejoice", 
        color: "#8b5cf6",
        icon: "star",
        order: 4,
      },
    ]);

    // Insert modules for each unit
    const moduleData = [
      // North Unit modules - Based on detailed specification
      { unitId: "north", title: "Module 1.1: Foundational Identity", description: "Discover Your Team DNA - Explore the heartbeat of your team by discovering the values that truly connect and inspire each member.", order: 1 },
      { unitId: "north", title: "Module 1.2: Narrative Memory", description: "Craft Your Collective Story - Celebrate your team's journey by weaving individual experiences into a powerful, collective story that honors every voice.", order: 2 },
      { unitId: "north", title: "Module 1.3: Contextual Embedding", description: "Navigate Your Environment - Empower your team to confidently navigate the complex world around you through environmental awareness.", order: 3 },
      { unitId: "north", title: "Module 1.4: Purpose Activation", description: "Ignite Your Mission - Transform your team's shared dreams and ambitions into heartfelt, meaningful actions through inclusive engagement.", order: 4 },
      { unitId: "north", title: "Module 1.5: Value Networks", description: "Master Your Connections - Unlock the power of meaningful connections by deeply appreciating and nurturing your relationships.", order: 5 },
      { unitId: "north", title: "Module 1.6: Relational Dynamics", description: "Strengthen Your Bonds - Nurture a warm and supportive team environment by celebrating each person's unique strengths and communication style.", order: 6 },
      { unitId: "north", title: "Module 1.7: Cognitive Resonance", description: "Align Your Mindset - Create clarity and harmony by uncovering and shifting thought patterns that might limit collective growth.", order: 7 },
      { unitId: "north", title: "Module 1.8: Vision Realization", description: "Achieve Your Dreams - Dream boldly about your team's future and create inspiring pathways with heartfelt rituals that keep your purpose alive.", order: 8 },

      // East Unit modules  
      { unitId: "east", title: "Module 2.1: System Mapping", description: "Map organizational systems", order: 1 },
      { unitId: "east", title: "Module 2.2: Process Flow", description: "Analyze organizational processes", order: 2 },
      { unitId: "east", title: "Module 2.3: Resource Alignment", description: "Align resources with goals", order: 3 },
      { unitId: "east", title: "Module 2.4: Feedback Loops", description: "Create effective feedback systems", order: 4 },
      { unitId: "east", title: "Module 2.5: Change Dynamics", description: "Understand organizational change", order: 5 },
      { unitId: "east", title: "Module 2.6: Systems Thinking", description: "Apply systems thinking principles", order: 6 },
      { unitId: "east", title: "Module 2.7: Network Analysis", description: "Analyze organizational networks", order: 7 },
      { unitId: "east", title: "Module 2.8: System Integration", description: "Integrate system improvements", order: 8 },

      // South Unit modules
      { unitId: "south", title: "Module 3.1: Impact Assessment", description: "Assess organizational impact", order: 1 },
      { unitId: "south", title: "Module 3.2: Change Catalysis", description: "Catalyze organizational change", order: 2 },
      { unitId: "south", title: "Module 3.3: Stakeholder Engagement", description: "Engage key stakeholders", order: 3 },
      { unitId: "south", title: "Module 3.4: Resource Mobilization", description: "Mobilize resources for change", order: 4 },
      { unitId: "south", title: "Module 3.5: Coalition Building", description: "Build strategic coalitions", order: 5 },
      { unitId: "south", title: "Module 3.6: Communication Strategy", description: "Develop communication plans", order: 6 },
      { unitId: "south", title: "Module 3.7: Influence Networks", description: "Navigate influence networks", order: 7 },
      { unitId: "south", title: "Module 3.8: Sustainable Change", description: "Create sustainable change", order: 8 },

      // West Unit modules
      { unitId: "west", title: "Module 4.1: Reflection Practice", description: "Establish reflective inquiry habits", order: 1 },
      { unitId: "west", title: "Module 4.2: Knowledge Reframing", description: "Reinterpret insights for fresh perspectives", order: 2 },
      { unitId: "west", title: "Module 4.3: Cultural Embedding", description: "Integrate practices into organizational culture", order: 3 },
      { unitId: "west", title: "Module 4.4: Renewal Pathways", description: "Orchestrate rituals to reinvigorate purpose", order: 4 },
      { unitId: "west", title: "Module 4.5: Wisdom Synthesis", description: "Combine collective learnings into artifacts", order: 5 },
      { unitId: "west", title: "Module 4.6: Holistic Integration", description: "Connect insights across quadrants", order: 6 },
      { unitId: "west", title: "Module 4.7: Narrative Reiteration", description: "Reinforce your evolving story", order: 7 },
      { unitId: "west", title: "Module 4.8: Future Seeding", description: "Set aspirational challenges for next cycle", order: 8 },
    ];

    for (const module of moduleData) {
      // Create numbered ID based on unit order and module order
      const unitMap = { north: 1, east: 2, south: 3, west: 4 };
      const moduleId = `${unitMap[module.unitId as keyof typeof unitMap]}.${module.order}`;
      
      await db.insert(modules).values({
        id: moduleId,
        unitId: module.unitId,
        title: module.title,
        description: module.description,
        order: module.order,
        estimatedDuration: 60, // Default 60 minutes
        content: {}, // Empty content for now
      });
    }

    // Create demo user for testing
    try {
      const existingDemoUser = await this.getUserByUsername('demo');
      if (!existingDemoUser) {
        const hashedPassword = await hashPassword('demo123');
        const demoUserData: InsertUser = {
          email: 'demo@example.com',
          username: 'demo',
          password: hashedPassword,
          firstName: 'Demo',
          lastName: 'User',
          accountStatus: "active",
          hasCompletedLeadershipTest: true,
          leadershipTestScore: 85,
          leadershipTestData: {
            profile: {
              profileType: "N/E",
              primaryDirection: "NORTH",
              secondaryDirection: "EAST",
              scores: { north: 18, east: 15, south: 12, west: 10 },
              totalScore: 85
            }
          }
        };
        await this.createUser(demoUserData);
        // Demo user created successfully
      }
    } catch (error) {
      // Silently handle if demo user exists
    }
  }

  // Notes operations
  async createNote(noteData: InsertNote): Promise<Note> {
    const [note] = await db
      .insert(notes)
      .values(noteData)
      .returning();
    return note;
  }

  async getNotesByModule(userId: string, moduleId: string): Promise<Note[]> {
    return await db
      .select()
      .from(notes)
      .where(and(eq(notes.userId, userId), eq(notes.moduleId, moduleId)))
      .orderBy(desc(notes.createdAt));
  }

  async getAllUserNotes(userId: string): Promise<(Note & { moduleTitle: string; unitId: string; unitName: string })[]> {
    const result = await db
      .select({
        id: notes.id,
        userId: notes.userId,
        moduleId: notes.moduleId,
        content: notes.content,
        createdAt: notes.createdAt,
        updatedAt: notes.updatedAt,
        moduleTitle: modules.title,
        unitId: modules.unitId,
        unitName: units.name,
      })
      .from(notes)
      .innerJoin(modules, eq(notes.moduleId, modules.id))
      .innerJoin(units, eq(modules.unitId, units.id))
      .where(eq(notes.userId, userId))
      .orderBy(desc(notes.createdAt));
    
    return result;
  }

  async updateNote(noteId: string, userId: string, updates: Partial<Pick<Note, 'content'>>): Promise<Note> {
    const [note] = await db
      .update(notes)
      .set({
        ...updates,
        updatedAt: new Date(),
      })
      .where(and(eq(notes.id, noteId), eq(notes.userId, userId)))
      .returning();
    return note;
  }

  // Profile operations
  async getUserProfile(userId: string): Promise<(User & UserProfile) | undefined> {
    const [result] = await db
      .select({
        id: users.id,
        email: users.email,
        firstName: users.firstName,
        lastName: users.lastName,
        profileImageUrl: users.profileImageUrl,
        createdAt: users.createdAt,
        updatedAt: users.updatedAt,
        bio: userProfiles.bio,
        role: userProfiles.role,
        organization: userProfiles.organization,
        learningGoals: userProfiles.learningGoals,
        preferences: userProfiles.preferences,
        socialLinks: userProfiles.socialLinks,
        skills: userProfiles.skills,
      })
      .from(users)
      .leftJoin(userProfiles, eq(users.id, userProfiles.userId))
      .where(eq(users.id, userId));
    return result as (User & UserProfile) | undefined;
  }

  async upsertUserProfile(userId: string, profileData: Partial<InsertUserProfile>): Promise<UserProfile> {
    const [profile] = await db
      .insert(userProfiles)
      .values({ ...profileData, userId })
      .onConflictDoUpdate({
        target: userProfiles.userId,
        set: {
          ...profileData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return profile;
  }

  async getUserStats(userId: string): Promise<{ modulesCompleted: number; totalTimeSpent: number; streakDays: number; achievementsCount: number }> {
    // Get completed modules count
    const completedModules = await db
      .select({ count: userProgress.id })
      .from(userProgress)
      .where(and(eq(userProgress.userId, userId), eq(userProgress.completed, true)));
    
    // Get total time spent
    const timeSpent = await db
      .select({ total: userProgress.timeSpent })
      .from(userProgress)
      .where(eq(userProgress.userId, userId));
    
    const totalTime = timeSpent.reduce((sum, record) => sum + (record.total || 0), 0);
    
    // Get user analytics for streak data
    const [analytics] = await db.select()
      .from(userAnalytics)
      .where(eq(userAnalytics.userId, userId));

    // Count achievements (recognitions received)
    const achievements = await db.select({ count: count() })
      .from(recognitionAchievements)
      .where(eq(recognitionAchievements.userId, userId));
    
    return {
      modulesCompleted: completedModules.length,
      totalTimeSpent: totalTime,
      streakDays: analytics?.currentStreak || 0,
      achievementsCount: achievements[0]?.count || 0,
    };
  }

  // Activity tracking
  async logUserActivity(activityData: InsertUserActivity): Promise<UserActivity> {
    const [activity] = await db
      .insert(userActivity)
      .values(activityData)
      .returning();
    return activity;
  }

  async getUserActivity(userId: string, limit: number = 50): Promise<UserActivity[]> {
    return await db
      .select()
      .from(userActivity)
      .where(eq(userActivity.userId, userId))
      .orderBy(desc(userActivity.timestamp))
      .limit(limit);
  }

  // Settings operations
  async getUserSetting(userId: string, settingKey: string): Promise<UserSetting | undefined> {
    const [setting] = await db
      .select()
      .from(userSettings)
      .where(and(eq(userSettings.userId, userId), eq(userSettings.settingKey, settingKey)));
    return setting;
  }

  async setUserSetting(userId: string, settingKey: string, settingValue: any, category?: string): Promise<UserSetting> {
    const [setting] = await db
      .insert(userSettings)
      .values({ userId, settingKey, settingValue, category })
      .onConflictDoUpdate({
        target: [userSettings.userId, userSettings.settingKey],
        set: {
          settingValue,
          category,
          updatedAt: new Date(),
        },
      })
      .returning();
    return setting;
  }

  // Collaboration operations
  async createDiscussion(discussionData: InsertDiscussion): Promise<Discussion> {
    const [discussion] = await db
      .insert(discussions)
      .values(discussionData)
      .returning();
    return discussion;
  }

  async getDiscussionsByModule(moduleId: string, teamId?: string): Promise<(Discussion & { user: User; repliesCount: number })[]> {
    const baseQuery = db
      .select({
        id: discussions.id,
        moduleId: discussions.moduleId,
        teamId: discussions.teamId,
        userId: discussions.userId,
        title: discussions.title,
        content: discussions.content,
        type: discussions.type,
        upvotes: discussions.upvotes,
        createdAt: discussions.createdAt,
        updatedAt: discussions.updatedAt,
        user: users
      })
      .from(discussions)
      .innerJoin(users, eq(discussions.userId, users.id));
    
    let whereConditions = [eq(discussions.moduleId, moduleId)];
    if (teamId) {
      whereConditions.push(eq(discussions.teamId, teamId));
    }
    
    const result = await baseQuery
      .where(and(...whereConditions))
      .orderBy(desc(discussions.createdAt));
    
    // Add repliesCount to each discussion
    return result.map(discussion => ({ ...discussion, repliesCount: 0 }));
  }

  async createDiscussionReply(replyData: InsertDiscussionReply): Promise<DiscussionReply> {
    const [reply] = await db
      .insert(discussionReplies)
      .values(replyData)
      .returning();
    return reply;
  }

  async getDiscussionReplies(discussionId: string): Promise<(DiscussionReply & { user: User })[]> {
    return await db
      .select({
        id: discussionReplies.id,
        discussionId: discussionReplies.discussionId,
        userId: discussionReplies.userId,
        content: discussionReplies.content,
        upvotes: discussionReplies.upvotes,
        createdAt: discussionReplies.createdAt,
        updatedAt: discussionReplies.updatedAt,
        user: users,
      })
      .from(discussionReplies)
      .innerJoin(users, eq(discussionReplies.userId, users.id))
      .where(eq(discussionReplies.discussionId, discussionId))
      .orderBy(asc(discussionReplies.createdAt));
  }

  async voteOnDiscussion(voteData: InsertDiscussionVote): Promise<DiscussionVote> {
    const [vote] = await db
      .insert(discussionVotes)
      .values(voteData)
      .onConflictDoUpdate({
        target: [discussionVotes.userId, discussionVotes.discussionId],
        set: {
          voteType: voteData.voteType,
          createdAt: new Date(),
        },
      })
      .returning();
    return vote;
  }

  async createPoll(pollData: InsertPoll): Promise<Poll> {
    const [poll] = await db
      .insert(polls)
      .values(pollData)
      .returning();
    return poll;
  }

  async getPollsByModule(moduleId: string, teamId?: string): Promise<(Poll & { user: User; votes: PollVote[] })[]> {
    const baseQuery = db
      .select({
        id: polls.id,
        moduleId: polls.moduleId,
        teamId: polls.teamId,
        userId: polls.userId,
        question: polls.question,
        options: polls.options,
        allowMultiple: polls.allowMultiple,
        expiresAt: polls.expiresAt,
        createdAt: polls.createdAt,
        user: users,
      })
      .from(polls)
      .innerJoin(users, eq(polls.userId, users.id));
    
    let whereConditions = [eq(polls.moduleId, moduleId)];
    if (teamId) {
      whereConditions.push(eq(polls.teamId, teamId));
    }
    
    const pollsResult = await baseQuery
      .where(and(...whereConditions))
      .orderBy(desc(polls.createdAt));
    
    // Get votes for each poll
    const pollsWithVotes = await Promise.all(
      pollsResult.map(async (poll) => {
        const votes = await db
          .select()
          .from(pollVotes)
          .where(eq(pollVotes.pollId, poll.id));
        return { ...poll, votes };
      })
    );
    
    return pollsWithVotes;
  }

  async voteOnPoll(voteData: InsertPollVote): Promise<PollVote> {
    const [vote] = await db
      .insert(pollVotes)
      .values(voteData)
      .onConflictDoUpdate({
        target: [pollVotes.userId, pollVotes.pollId, pollVotes.optionIndex],
        set: {
          createdAt: new Date(),
        },
      })
      .returning();
    return vote;
  }

  async createPeerRecognition(recognitionData: InsertPeerRecognition): Promise<PeerRecognition> {
    const [recognition] = await db
      .insert(peerRecognitions)
      .values(recognitionData)
      .returning();
    
    // Update recognition achievements
    await this.updateRecognitionAchievements(recognitionData.fromUserId, recognitionData.toUserId);
    
    return recognition;
  }

  async getPeerRecognitionsByUser(userId: string): Promise<(PeerRecognition & { giver: User; receiver: User })[]> {
    const giverAlias = { ...users, table: 'giver_users' };
    const receiverAlias = { ...users, table: 'receiver_users' };
    
    return await db
      .select({
        id: peerRecognitions.id,
        fromUserId: peerRecognitions.fromUserId,
        toUserId: peerRecognitions.toUserId,
        teamId: peerRecognitions.teamId,
        moduleId: peerRecognitions.moduleId,
        type: peerRecognitions.type,
        category: peerRecognitions.category,
        message: peerRecognitions.message,
        createdAt: peerRecognitions.createdAt,
        giver: users,
        receiver: users,
      })
      .from(peerRecognitions)
      .innerJoin(users, eq(peerRecognitions.fromUserId, users.id))
      .where(eq(peerRecognitions.toUserId, userId))
      .orderBy(desc(peerRecognitions.createdAt));
  }

  async getPeerRecognitionsByTeam(teamId: string): Promise<(PeerRecognition & { giver: User; receiver: User })[]> {
    return await db
      .select({
        id: peerRecognitions.id,
        fromUserId: peerRecognitions.fromUserId,
        toUserId: peerRecognitions.toUserId,
        teamId: peerRecognitions.teamId,
        moduleId: peerRecognitions.moduleId,
        category: peerRecognitions.category,
        type: peerRecognitions.type,
        message: peerRecognitions.message,
        createdAt: peerRecognitions.createdAt,
        giver: users,
        receiver: users,
      })
      .from(peerRecognitions)
      .innerJoin(users, eq(peerRecognitions.fromUserId, users.id))
      .where(eq(peerRecognitions.teamId, teamId))
      .orderBy(desc(peerRecognitions.createdAt));
  }

  // Recognition Achievement operations
  async getRecognitionAchievementsByTeam(teamId: string): Promise<RecognitionAchievement[]> {
    const teamMemberUsers = await db  
      .select({ userId: teamMembers.userId })
      .from(teamMembers)
      .where(eq(teamMembers.teamId, teamId));
    
    const userIds = teamMemberUsers.map(tm => tm.userId);
    
    if (userIds.length === 0) return [];
    
    return await db
      .select()
      .from(recognitionAchievements)
      .where(inArray(recognitionAchievements.userId, userIds))
      .orderBy(desc(recognitionAchievements.unlockedAt));
  }

  async getRecognitionAchievementsByUser(userId: string): Promise<RecognitionAchievement[]> {
    return await db
      .select()
      .from(recognitionAchievements)
      .where(eq(recognitionAchievements.userId, userId))
      .orderBy(desc(recognitionAchievements.unlockedAt));
  }

  async updateRecognitionAchievements(giverId: string, receiverId: string): Promise<void> {
    try {
      // Count recognitions given by giver
      const givenCount = await db
        .select({ count: count() })
        .from(peerRecognitions)
        .where(eq(peerRecognitions.fromUserId, giverId));
      
      // Count recognitions received by receiver
      const receivedCount = await db
        .select({ count: count() })
        .from(peerRecognitions)
        .where(eq(peerRecognitions.toUserId, receiverId));
      
      const achievementLevels = [1, 3, 5, 10, 20];
      
      // Update giver achievements
      for (const threshold of achievementLevels) {
        if (givenCount[0].count >= threshold) {
          const level = achievementLevels.indexOf(threshold) + 1;
          try {
            await db
              .insert(recognitionAchievements)
              .values({
                userId: giverId,
                type: 'recognition_given',
                category: 'recognition_giver',
                level,
                threshold,
                metadata: { count: givenCount[0].count }
              })
              .onConflictDoNothing();
          } catch (error) {
            // Ignore duplicate key errors
          }
        }
      }
      
      // Update receiver achievements
      for (const threshold of achievementLevels) {
        if (receivedCount[0].count >= threshold) {
          const level = achievementLevels.indexOf(threshold) + 1;
          try {
            await db
              .insert(recognitionAchievements)
              .values({
                userId: receiverId,
                type: 'recognition_received',
                category: 'recognition_received',
                level,
                threshold,
                metadata: { count: receivedCount[0].count }
              })
              .onConflictDoNothing();
          } catch (error) {
            // Ignore duplicate key errors
          }
        }
      }
    } catch (error) {
      // Error updating recognition achievements - silently continue
    }
  }

  // Leadership Profile operations
  async createLeadershipProfile(profileData: InsertLeadershipProfile): Promise<LeadershipProfile> {
    const [profile] = await db
      .insert(leadershipProfiles)
      .values(profileData)
      .returning();
    return profile;
  }

  async getLeadershipProfile(userId: string): Promise<LeadershipProfile | undefined> {
    const [profile] = await db
      .select()
      .from(leadershipProfiles)
      .where(eq(leadershipProfiles.userId, userId));
    return profile;
  }

  async updateLeadershipProfile(userId: string, updates: Partial<InsertLeadershipProfile>): Promise<LeadershipProfile> {
    const [profile] = await db
      .update(leadershipProfiles)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(leadershipProfiles.userId, userId))
      .returning();
    return profile;
  }

  async getTeamLeadershipProfiles(teamId: string): Promise<(LeadershipProfile & { user: User })[]> {
    return await db
      .select({
        id: leadershipProfiles.id,
        userId: leadershipProfiles.userId,
        profileType: leadershipProfiles.profileType,
        primaryDirection: leadershipProfiles.primaryDirection,
        secondaryDirection: leadershipProfiles.secondaryDirection,
        traits: leadershipProfiles.traits,
        strengths: leadershipProfiles.strengths,
        challenges: leadershipProfiles.challenges,
        naturalTendencies: leadershipProfiles.naturalTendencies,
        stressResponses: leadershipProfiles.stressResponses,
        growthAreas: leadershipProfiles.growthAreas,
        communicationStyle: leadershipProfiles.communicationStyle,
        decisionMakingStyle: leadershipProfiles.decisionMakingStyle,
        leadershipPhilosophy: leadershipProfiles.leadershipPhilosophy,
        overallImpact: leadershipProfiles.overallImpact,
        assessmentScore: leadershipProfiles.assessmentScore,
        createdAt: leadershipProfiles.createdAt,
        updatedAt: leadershipProfiles.updatedAt,
        user: {
          id: users.id,
          email: users.email,
          username: users.username,
          password: users.password,
          firstName: users.firstName,
          lastName: users.lastName,
          profileImageUrl: users.profileImageUrl,
          hasCompletedLeadershipTest: users.hasCompletedLeadershipTest,
          leadershipTestScore: users.leadershipTestScore,
          leadershipTestData: users.leadershipTestData,
          accountStatus: users.accountStatus,
          resetToken: users.resetToken,
          resetTokenExpiry: users.resetTokenExpiry,
          createdAt: users.createdAt,
          updatedAt: users.updatedAt,
        },
      })
      .from(leadershipProfiles)
      .innerJoin(teamMembers, eq(leadershipProfiles.userId, teamMembers.userId))
      .innerJoin(users, eq(leadershipProfiles.userId, users.id))
      .where(eq(teamMembers.teamId, teamId));
  }

  // Assessment operations
  async createAssessment(assessmentData: InsertAssessment): Promise<Assessment> {
    const [assessment] = await db
      .insert(assessments)
      .values(assessmentData)
      .returning();
    return assessment;
  }

  async getAssessmentsForUser(userId: string): Promise<(Assessment & { assessorUser: User })[]> {
    return await db
      .select({
        id: assessments.id,
        subjectUserId: assessments.subjectUserId,
        assessorUserId: assessments.assessorUserId,
        assessmentType: assessments.assessmentType,
        moduleId: assessments.moduleId,
        teamId: assessments.teamId,
        competencyScores: assessments.competencyScores,
        narrativeFeedback: assessments.narrativeFeedback,
        isAnonymous: assessments.isAnonymous,
        status: assessments.status,
        createdAt: assessments.createdAt,
        completedAt: assessments.completedAt,
        assessorUser: users,
      })
      .from(assessments)
      .innerJoin(users, eq(assessments.assessorUserId, users.id))
      .where(eq(assessments.subjectUserId, userId))
      .orderBy(desc(assessments.createdAt));
  }

  async getPendingAssessments(userId: string): Promise<(Assessment & { subjectUser: User })[]> {
    return await db
      .select({
        id: assessments.id,
        subjectUserId: assessments.subjectUserId,
        assessorUserId: assessments.assessorUserId,
        assessmentType: assessments.assessmentType,
        moduleId: assessments.moduleId,
        teamId: assessments.teamId,
        competencyScores: assessments.competencyScores,
        narrativeFeedback: assessments.narrativeFeedback,
        isAnonymous: assessments.isAnonymous,
        status: assessments.status,
        createdAt: assessments.createdAt,
        completedAt: assessments.completedAt,
        subjectUser: users,
      })
      .from(assessments)
      .innerJoin(users, eq(assessments.subjectUserId, users.id))
      .where(and(eq(assessments.assessorUserId, userId), eq(assessments.status, "pending")))
      .orderBy(desc(assessments.createdAt));
  }

  async completeAssessment(assessmentId: string, competencyScores: any, narrativeFeedback?: string): Promise<Assessment> {
    const [assessment] = await db
      .update(assessments)
      .set({
        competencyScores,
        narrativeFeedback,
        status: "completed",
        completedAt: new Date(),
      })
      .where(eq(assessments.id, assessmentId))
      .returning();
    return assessment;
  }

  // User Analytics operations
  async getUserAnalytics(userId: string): Promise<UserAnalytics | undefined> {
    const [analytics] = await db
      .select()
      .from(userAnalytics)
      .where(eq(userAnalytics.userId, userId));
    return analytics;
  }

  async upsertUserAnalytics(userId: string, analyticsData: Partial<InsertUserAnalytics>): Promise<UserAnalytics> {
    const [analytics] = await db
      .insert(userAnalytics)
      .values({ ...analyticsData, userId })
      .onConflictDoUpdate({
        target: userAnalytics.userId,
        set: {
          ...analyticsData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return analytics;
  }

  async updateLoginStreak(userId: string): Promise<UserAnalytics> {
    const currentAnalytics = await this.getUserAnalytics(userId);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    let newStreak = 1;
    let newLongestStreak = 1;
    
    if (currentAnalytics) {
      const lastLogin = new Date(currentAnalytics.lastLoginDate || 0);
      lastLogin.setHours(0, 0, 0, 0);
      
      const dayDiff = (today.getTime() - lastLogin.getTime()) / (1000 * 60 * 60 * 24);
      
      if (dayDiff === 1) {
        newStreak = (currentAnalytics.loginStreak || 0) + 1;
      } else if (dayDiff === 0) {
        newStreak = currentAnalytics.loginStreak || 0;
      }
      
      newLongestStreak = Math.max(currentAnalytics.longestStreak || 0, newStreak);
    }
    
    return await this.upsertUserAnalytics(userId, {
      loginStreak: newStreak,
      longestStreak: newLongestStreak,
      lastLoginDate: new Date(),
    });
  }

  // ROOTED Reflection operations
  async createReflectionEntry(reflectionData: InsertReflectionEntry): Promise<ReflectionEntry> {
    const [reflection] = await db
      .insert(reflectionEntries)
      .values(reflectionData)
      .returning();
    return reflection;
  }

  async getReflectionsByUser(userId: string, moduleId?: string): Promise<ReflectionEntry[]> {
    const conditions = [eq(reflectionEntries.userId, userId)];
    
    if (moduleId) {
      conditions.push(eq(reflectionEntries.moduleId, moduleId));
    }
    
    return await db
      .select()
      .from(reflectionEntries)
      .where(and(...conditions))
      .orderBy(desc(reflectionEntries.createdAt));
  }

  async getReflectionsByTeam(teamId: string, moduleId?: string): Promise<(ReflectionEntry & { user: User })[]> {
    const conditions = [eq(reflectionEntries.teamId, teamId)];
    
    if (moduleId) {
      conditions.push(eq(reflectionEntries.moduleId, moduleId));
    }
    
    return await db
      .select({
        id: reflectionEntries.id,
        userId: reflectionEntries.userId,
        moduleId: reflectionEntries.moduleId,
        teamId: reflectionEntries.teamId,
        chapterNumber: reflectionEntries.chapterNumber,
        storyPrompt: reflectionEntries.storyPrompt,
        seedCard: reflectionEntries.seedCard,
        soilCard: reflectionEntries.soilCard,
        waterCard: reflectionEntries.waterCard,
        personalReflection: reflectionEntries.personalReflection,
        sharedInsights: reflectionEntries.sharedInsights,
        starPhase: reflectionEntries.starPhase,
        emotionalResonance: reflectionEntries.emotionalResonance,
        createdAt: reflectionEntries.createdAt,
        updatedAt: reflectionEntries.updatedAt,
        user: users,
      })
      .from(reflectionEntries)
      .innerJoin(users, eq(reflectionEntries.userId, users.id))
      .where(and(...conditions))
      .orderBy(desc(reflectionEntries.createdAt));
  }

  // Team Compatibility operations
  async analyzeTeamCompatibility(teamId: string): Promise<TeamCompatibility> {
    // Get team member profiles
    const teamProfiles = await this.getTeamLeadershipProfiles(teamId);
    
    // Calculate profile distribution
    const profileDistribution: Record<string, number> = {};
    teamProfiles.forEach(profile => {
      profileDistribution[profile.profileType] = (profileDistribution[profile.profileType] || 0) + 1;
    });
    
    // Calculate synergy score based on profile diversity and balance
    const profileTypes = Object.keys(profileDistribution);
    const synergyScore = Math.min(100, profileTypes.length * 20 + (teamProfiles.length > 4 ? 20 : 0));
    
    // Identify potential friction points based on profile combinations
    const frictionPoints: string[] = [];
    if (profileDistribution['N/E'] && profileDistribution['S/W']) {
      frictionPoints.push('Rapid decision-making vs. cautious deliberation');
    }
    if (profileDistribution['W/N'] && profileDistribution['E/S']) {
      frictionPoints.push('Structured precision vs. creative flexibility');
    }
    
    // Generate recommendations
    const recommendations: string[] = [];
    if (profileTypes.length < 3) {
      recommendations.push('Consider adding team members with complementary leadership styles');
    }
    if (!profileDistribution['S/E'] && !profileDistribution['E/S']) {
      recommendations.push('Team would benefit from more empathetic, relationship-focused leadership');
    }
    
    const compatibilityData: InsertTeamCompatibility = {
      teamId,
      profileDistribution,
      synergyScore,
      frictionPoints,
      recommendations,
      balanceIndex: Math.round(synergyScore * 0.8),
      communicationStyle: profileTypes.includes('S/E') ? 'Collaborative' : 'Direct',
      decisionMakingApproach: profileTypes.includes('N/E') ? 'Fast-paced' : 'Deliberate',
    };
    
    const [compatibility] = await db
      .insert(teamCompatibility)
      .values(compatibilityData)
      .onConflictDoUpdate({
        target: teamCompatibility.teamId,
        set: {
          ...compatibilityData,
          lastAnalyzed: new Date(),
          updatedAt: new Date(),
        },
      })
      .returning();
    
    return compatibility;
  }

  async getTeamCompatibility(teamId: string): Promise<TeamCompatibility | undefined> {
    const [compatibility] = await db
      .select()
      .from(teamCompatibility)
      .where(eq(teamCompatibility.teamId, teamId));
    return compatibility;
  }

  // Missing getTeamMember method
  async getTeamMember(teamId: string, userId: string): Promise<TeamMember | undefined> {
    const [member] = await db
      .select()
      .from(teamMembers)
      .where(and(eq(teamMembers.teamId, teamId), eq(teamMembers.userId, userId)));
    return member;
  }

  // Team Rituals implementations
  async createTeamRitual(ritual: InsertTeamRitual): Promise<TeamRitual> {
    const [createdRitual] = await db
      .insert(teamRituals)
      .values(ritual)
      .returning();
    return createdRitual;
  }

  async getTeamRituals(teamId: string, includeInactive = false): Promise<TeamRitual[]> {
    const conditions = [eq(teamRituals.teamId, teamId)];
    
    if (!includeInactive) {
      conditions.push(eq(teamRituals.isActive, true));
    }
    
    return await db
      .select()
      .from(teamRituals)
      .where(and(...conditions))
      .orderBy(desc(teamRituals.createdAt));
  }

  async getTeamRitualById(ritualId: string): Promise<TeamRitual | undefined> {
    const [ritual] = await db
      .select()
      .from(teamRituals)
      .where(eq(teamRituals.id, ritualId));
    return ritual;
  }

  async updateTeamRitual(ritualId: string, updates: Partial<TeamRitual>): Promise<TeamRitual> {
    const [updatedRitual] = await db
      .update(teamRituals)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(teamRituals.id, ritualId))
      .returning();
    return updatedRitual;
  }

  async deleteTeamRitual(ritualId: string): Promise<void> {
    await db
      .delete(teamRituals)
      .where(eq(teamRituals.id, ritualId));
  }

  // Ritual Sessions implementations
  async createRitualSession(session: InsertRitualSession): Promise<RitualSession> {
    const [createdSession] = await db
      .insert(ritualSessions)
      .values(session)
      .returning();
    return createdSession;
  }

  async getRitualSessions(teamId: string, filters?: { status?: string; ritualId?: string; limit?: number }): Promise<RitualSession[]> {
    let whereConditions = [eq(ritualSessions.teamId, teamId)];

    if (filters?.status) {
      whereConditions.push(eq(ritualSessions.status, filters.status));
    }
    if (filters?.ritualId) {
      whereConditions.push(eq(ritualSessions.ritualId, filters.ritualId));
    }

    const query = db
      .select()
      .from(ritualSessions)
      .where(and(...whereConditions))
      .orderBy(desc(ritualSessions.scheduledStart));

    if (filters?.limit) {
      return await query.limit(filters.limit);
    }

    return await query;
  }

  async getRitualSessionById(sessionId: string): Promise<RitualSession | undefined> {
    const [session] = await db
      .select()
      .from(ritualSessions)
      .where(eq(ritualSessions.id, sessionId));
    return session;
  }

  async startRitualSession(sessionId: string, facilitatorId: string): Promise<RitualSession> {
    const [updatedSession] = await db
      .update(ritualSessions)
      .set({
        status: 'in_progress',
        actualStart: new Date(),
        facilitatorId
      })
      .where(eq(ritualSessions.id, sessionId))
      .returning();
    return updatedSession;
  }

  async completeRitualSession(sessionId: string, facilitatorId: string, data: any): Promise<RitualSession> {
    const [updatedSession] = await db
      .update(ritualSessions)
      .set({
        status: 'completed',
        actualEnd: new Date(),
        effectivenessScore: data.effectivenessScore,
        qualityMetrics: data.qualityMetrics,
        facilitatorNotes: data.facilitatorNotes,
        actionItems: data.actionItems,
        completedAt: new Date()
      })
      .where(eq(ritualSessions.id, sessionId))
      .returning();
    return updatedSession;
  }

  // Ritual Participants implementations
  async addRitualParticipant(participant: InsertRitualParticipant): Promise<RitualParticipant> {
    const [createdParticipant] = await db
      .insert(ritualParticipants)
      .values({
        ...participant,
        joinedAt: new Date()
      })
      .returning();
    return createdParticipant;
  }

  async getRitualParticipants(sessionId: string): Promise<(RitualParticipant & { user: User })[]> {
    return await db
      .select({
        id: ritualParticipants.id,
        sessionId: ritualParticipants.sessionId,
        userId: ritualParticipants.userId,
        role: ritualParticipants.role,
        joinedAt: ritualParticipants.joinedAt,
        leftAt: ritualParticipants.leftAt,
        participationLevel: ritualParticipants.participationLevel,
        contributionScore: ritualParticipants.contributionScore,
        personalEffectiveness: ritualParticipants.personalEffectiveness,
        feedbackProvided: ritualParticipants.feedbackProvided,
        insights: ritualParticipants.insights,
        starCompassResponse: ritualParticipants.starCompassResponse,
        followUpCommitments: ritualParticipants.followUpCommitments,
        createdAt: ritualParticipants.createdAt,
        user: {
          id: users.id,
          email: users.email,
          username: users.username,
          password: users.password,
          firstName: users.firstName,
          lastName: users.lastName,
          profileImageUrl: users.profileImageUrl,
          hasCompletedLeadershipTest: users.hasCompletedLeadershipTest,
          leadershipTestScore: users.leadershipTestScore,
          leadershipTestData: users.leadershipTestData,
          accountStatus: users.accountStatus,
          resetToken: users.resetToken,
          resetTokenExpiry: users.resetTokenExpiry,
          createdAt: users.createdAt,
          updatedAt: users.updatedAt
        }
      })
      .from(ritualParticipants)
      .innerJoin(users, eq(ritualParticipants.userId, users.id))
      .where(eq(ritualParticipants.sessionId, sessionId));
  }

  async getRitualParticipantById(participantId: string): Promise<RitualParticipant | undefined> {
    const [participant] = await db
      .select()
      .from(ritualParticipants)
      .where(eq(ritualParticipants.id, participantId));
    return participant;
  }

  async updateRitualParticipant(participantId: string, updates: Partial<RitualParticipant>): Promise<RitualParticipant> {
    const [updatedParticipant] = await db
      .update(ritualParticipants)
      .set(updates)
      .where(eq(ritualParticipants.id, participantId))
      .returning();
    return updatedParticipant;
  }

  // Ritual Templates implementations
  async getRitualTemplates(filters?: { category?: string; starCompassFocus?: string }): Promise<RitualTemplate[]> {
    let whereConditions = [eq(ritualTemplates.isPublic, true)];

    if (filters?.category) {
      whereConditions.push(eq(ritualTemplates.category, filters.category));
    }
    if (filters?.starCompassFocus) {
      whereConditions.push(eq(ritualTemplates.starCompassFocus, filters.starCompassFocus));
    }

    return await db
      .select()
      .from(ritualTemplates)
      .where(and(...whereConditions))
      .orderBy(desc(ritualTemplates.averageRating), asc(ritualTemplates.name));
  }

  async getRitualTemplateById(templateId: string): Promise<RitualTemplate | undefined> {
    const [template] = await db
      .select()
      .from(ritualTemplates)
      .where(eq(ritualTemplates.id, templateId));
    return template;
  }

  // Ritual Analytics implementations
  async getRitualAnalytics(teamId: string, filters?: { ritualId?: string; dateRange?: string }): Promise<any> {
    // This would contain complex analytics queries
    // For now, return basic session count and effectiveness scores
    const conditions = [eq(ritualSessions.teamId, teamId)];
    
    if (filters?.ritualId) {
      conditions.push(eq(ritualSessions.ritualId, filters.ritualId));
    }

    let query = db
      .select({
        sessionCount: ritualSessions.id,
        avgEffectiveness: ritualSessions.effectivenessScore,
        completedSessions: ritualSessions.status
      })
      .from(ritualSessions)
      .where(and(...conditions));

    const results = await query;
    
    const completedCount = results.filter(r => r.completedSessions === 'completed').length;
    const avgEffectiveness = results
      .filter(r => r.avgEffectiveness)
      .reduce((sum, r) => sum + (r.avgEffectiveness || 0), 0) / Math.max(completedCount, 1);

    return {
      totalSessions: results.length,
      completedSessions: completedCount,
      avgEffectivenessScore: Math.round(avgEffectiveness * 10) / 10,
      completionRate: results.length > 0 ? Math.round((completedCount / results.length) * 100) : 0
    };
  }

  async getRitualSessionEffectiveness(sessionId: string): Promise<any> {
    const [session] = await db
      .select()
      .from(ritualSessions)
      .where(eq(ritualSessions.id, sessionId));

    if (!session) {
      throw new Error('Session not found');
    }

    const participants = await this.getRitualParticipants(sessionId);
    
    const avgParticipationLevel = participants
      .filter(p => p.participationLevel)
      .reduce((sum, p) => sum + (p.participationLevel || 0), 0) / Math.max(participants.length, 1);

    const avgContributionScore = participants
      .filter(p => p.contributionScore)
      .reduce((sum, p) => sum + (p.contributionScore || 0), 0) / Math.max(participants.length, 1);

    const avgPersonalEffectiveness = participants
      .filter(p => p.personalEffectiveness)
      .reduce((sum, p) => sum + (p.personalEffectiveness || 0), 0) / Math.max(participants.length, 1);

    return {
      sessionId,
      overallEffectiveness: session.effectivenessScore,
      qualityMetrics: session.qualityMetrics,
      participantMetrics: {
        avgParticipationLevel: Math.round(avgParticipationLevel * 10) / 10,
        avgContributionScore: Math.round(avgContributionScore * 10) / 10,
        avgPersonalEffectiveness: Math.round(avgPersonalEffectiveness * 10) / 10
      },
      attendanceCount: session.attendanceCount,
      duration: session.actualDuration,
      actionItemsGenerated: session.actionItems ? Object.keys(session.actionItems).length : 0
    };
  }

  // Gamification implementations
  async getUserGamificationStats(userId: string): Promise<any> {
    // Get user analytics
    const [analytics] = await db.select()
      .from(userAnalytics)
      .where(eq(userAnalytics.userId, userId));

    // Get completed modules for points calculation
    const completedModules = await db.select({ count: count() })
      .from(userProgress)
      .where(and(
        eq(userProgress.userId, userId),
        eq(userProgress.completed, true)
      ));

    // Get achievements count
    const achievements = await db.select({ count: count() })
      .from(recognitionAchievements)
      .where(eq(recognitionAchievements.userId, userId));

    // Calculate level based on completed modules (1 level per 2 modules)
    const modulesCount = completedModules[0]?.count || 0;
    const level = Math.floor(modulesCount / 2) + 1;
    const levelProgress = (modulesCount % 2) * 50;

    // Calculate total points (100 per module, 50 per achievement)
    const totalPoints = (modulesCount * 100) + ((achievements[0]?.count || 0) * 50);

    // Get rank based on total points (simplified)
    const [rank] = await db.select({ rank: sql`COUNT(*) + 1` })
      .from(userAnalytics)
      .where(sql`total_points > ${totalPoints}`);

    return {
      totalPoints,
      level,
      levelProgress,
      badgesEarned: achievements[0]?.count || 0,
      totalBadges: 24, // Total possible badges
      currentStreak: analytics?.currentStreak || 0,
      longestStreak: analytics?.longestStreak || 0,
      weeklyGoalProgress: analytics?.weeklyProgress || 0,
      simulationsCompleted: 0, // Not implemented yet
      leaderboardRank: rank?.rank || 999
    };
  }

  async getTeamGamificationStats(userId: string): Promise<any> {
    // Get user's teams
    const userTeams = await db.select({ teamId: teamMembers.teamId })
      .from(teamMembers)
      .where(eq(teamMembers.userId, userId));

    if (userTeams.length === 0) {
      return {
        teamRank: 0,
        teamStreak: 0,
        teamPoints: 0,
        challengesWon: 0,
        activeChallenges: 0
      };
    }

    // Get team progress for the first team
    const teamId = userTeams[0].teamId;
    
    // Calculate team points from all members' progress
    const [teamProgressData] = await db.select({ 
      count: count(),
      totalPoints: sql`COUNT(*) * 100`
    })
      .from(teamProgress)
      .where(and(
        eq(teamProgress.teamId, teamId),
        eq(teamProgress.completed, true)
      ));

    // Get team members count for streak calculation
    const [members] = await db.select({ count: count() })
      .from(teamMembers)
      .where(eq(teamMembers.teamId, teamId));

    const teamPoints = teamProgressData?.totalPoints || 0;

    // Calculate team rank based on points
    const [rank] = await db.select({ rank: sql`COUNT(DISTINCT team_id) + 1` })
      .from(teamProgress)
      .where(sql`team_id != ${teamId}`);

    return {
      teamRank: rank?.rank || 1,
      teamStreak: Math.floor((teamProgressData?.count || 0) / (members?.count || 1)),
      teamPoints,
      challengesWon: Math.floor(teamPoints / 1000), // 1 challenge per 1000 points
      activeChallenges: 0 // Not implemented yet
    };
  }

  async getUserBadges(userId: string): Promise<any[]> {
    // Get user's achievements and recognitions
    const achievements = await db.select()
      .from(recognitionAchievements)
      .where(eq(recognitionAchievements.userId, userId))
      .orderBy(desc(recognitionAchievements.createdAt));

    // Get completed modules count for milestone badges
    const [completedModules] = await db.select({ count: count() })
      .from(userProgress)
      .where(and(
        eq(userProgress.userId, userId),
        eq(userProgress.completed, true)
      ));

    const badges = [];
    const moduleCount = completedModules?.count || 0;

    // Module completion badges
    if (moduleCount >= 1) badges.push({ id: 'first-module', name: 'First Steps', description: 'Completed your first module', icon: 'star', earned: true });
    if (moduleCount >= 5) badges.push({ id: 'five-modules', name: 'Rising Leader', description: 'Completed 5 modules', icon: 'award', earned: true });
    if (moduleCount >= 10) badges.push({ id: 'ten-modules', name: 'Dedicated Learner', description: 'Completed 10 modules', icon: 'trophy', earned: true });
    if (moduleCount >= 16) badges.push({ id: 'all-modules', name: 'Master Leader', description: 'Completed all modules', icon: 'crown', earned: true });

    // Achievement-based badges
    achievements.forEach(achievement => {
      if (achievement.achievementType === 'recognition_giver') {
        badges.push({ id: 'recognition-giver', name: 'Supportive Teammate', description: 'Recognized team members', icon: 'heart', earned: true });
      }
      if (achievement.achievementType === 'recognition_receiver') {
        badges.push({ id: 'recognition-receiver', name: 'Valued Contributor', description: 'Received peer recognition', icon: 'users', earned: true });
      }
    });

    return badges;
  }

  async getUserStreakData(userId: string): Promise<any> {
    // Get user analytics
    const [analytics] = await db.select()
      .from(userAnalytics)
      .where(eq(userAnalytics.userId, userId));

    // Get today's activity
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const [todayModules] = await db.select({ count: count() })
      .from(userProgress)
      .where(and(
        eq(userProgress.userId, userId),
        gt(userProgress.updatedAt, today)
      ));

    const [todayDiscussions] = await db.select({ count: count() })
      .from(discussions)
      .where(and(
        eq(discussions.userId, userId),
        gt(discussions.createdAt, today)
      ));

    const [todayReflections] = await db.select({ count: count() })
      .from(reflectionEntries)
      .where(and(
        eq(reflectionEntries.userId, userId),
        gt(reflectionEntries.createdAt, today)
      ));

    // Get week's progress
    const weekStart = new Date();
    weekStart.setDate(weekStart.getDate() - weekStart.getDay());
    weekStart.setHours(0, 0, 0, 0);

    const [weekActivity] = await db.select({ count: count() })
      .from(userActivity)
      .where(and(
        eq(userActivity.userId, userId),
        gt(userActivity.timestamp, weekStart)
      ));

    const weeklyProgress = Math.min(100, (weekActivity?.count || 0) * 20); // 5 activities = 100%

    return {
      currentStreak: analytics?.currentStreak || 0,
      longestStreak: analytics?.longestStreak || 0,
      streakHistory: analytics?.streakHistory || [],
      weeklyGoal: 5,
      weeklyProgress,
      dailyGoals: {
        modules: { target: 1, completed: todayModules?.count || 0 },
        discussions: { target: 2, completed: todayDiscussions?.count || 0 },
        reflections: { target: 1, completed: todayReflections?.count || 0 }
      }
    };
  }

  async getTeamChallenges(): Promise<any[]> {
    // Get all teams with their progress
    const teamsData = await db.select({
      teamId: teams.id,
      teamName: teams.name,
      moduleCount: sql`COUNT(DISTINCT ${teamProgress.moduleId})`,
      completedCount: sql`COUNT(CASE WHEN ${teamProgress.completed} = true THEN 1 END)`
    })
      .from(teams)
      .leftJoin(teamProgress, eq(teams.id, teamProgress.teamId))
      .groupBy(teams.id, teams.name);

    // Create challenges based on team progress
    const challenges = [];
    const currentWeek = new Date();
    
    teamsData.forEach((team, index) => {
      if (index < 3) { // Top 3 teams get special challenges
        challenges.push({
          id: `challenge-${team.teamId}`,
          name: `${team.teamName} Weekly Sprint`,
          description: `Complete 3 modules as a team this week`,
          type: 'team',
          status: 'active',
          progress: Math.min(100, (team.completedCount || 0) * 33),
          reward: '300 Team Points',
          endDate: new Date(currentWeek.getTime() + 7 * 24 * 60 * 60 * 1000)
        });
      }
    });

    // Add global challenges
    challenges.push({
      id: 'global-collab',
      name: 'Collaboration Champion',
      description: 'Participate in 5 team discussions this week',
      type: 'individual',
      status: 'active',
      progress: 0,
      reward: '100 Points',
      endDate: new Date(currentWeek.getTime() + 7 * 24 * 60 * 60 * 1000)
    });

    return challenges;
  }

  async getUserHabits(userId: string): Promise<any[]> {
    // Get user's recent activity patterns
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const activities = await db.select({
      activityType: userActivity.activityType,
      count: count(),
      avgTimeOfDay: sql`AVG(EXTRACT(HOUR FROM timestamp))`
    })
      .from(userActivity)
      .where(and(
        eq(userActivity.userId, userId),
        gt(userActivity.timestamp, thirtyDaysAgo)
      ))
      .groupBy(userActivity.activityType);

    const habits = activities.map(activity => ({
      id: `habit-${activity.activityType}`,
      name: activity.activityType.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase()),
      frequency: activity.count || 0,
      consistency: Math.min(100, ((activity.count || 0) / 30) * 100),
      preferredTime: activity.avgTimeOfDay ? `${Math.round(activity.avgTimeOfDay)}:00` : 'Variable',
      streak: Math.floor((activity.count || 0) / 7),
      lastActivity: new Date()
    }));

    return habits;
  }

  async getSimulationScenarios(userId: string): Promise<any[]> {
    // Get user's completed modules to determine available scenarios
    const completedModules = await db.select({ moduleId: userProgress.moduleId })
      .from(userProgress)
      .where(and(
        eq(userProgress.userId, userId),
        eq(userProgress.completed, true)
      ));

    const scenarios = [];
    const completedIds = completedModules.map(m => m.moduleId);

    // Basic scenarios always available
    scenarios.push({
      id: 'scenario-conflict',
      name: 'Conflict Resolution',
      description: 'Navigate a team conflict between two valuable members',
      difficulty: 'Medium',
      duration: '15 minutes',
      skills: ['Communication', 'Empathy', 'Problem Solving'],
      available: true
    });

    // Unlock scenarios based on progress
    if (completedIds.length >= 3) {
      scenarios.push({
        id: 'scenario-change',
        name: 'Leading Through Change',
        description: 'Guide your team through a major organizational restructure',
        difficulty: 'Hard',
        duration: '20 minutes',
        skills: ['Adaptability', 'Communication', 'Strategic Thinking'],
        available: true
      });
    }

    if (completedIds.length >= 5) {
      scenarios.push({
        id: 'scenario-diversity',
        name: 'Building Inclusive Teams',
        description: 'Create an inclusive environment for a diverse team',
        difficulty: 'Medium',
        duration: '15 minutes',
        skills: ['Cultural Awareness', 'Equity', 'Team Building'],
        available: true
      });
    }

    return scenarios;
  }

  async getSimulationResults(userId: string): Promise<any[]> {
    // Get user's leadership profile for personalized results
    const [profile] = await db.select()
      .from(leadershipProfiles)
      .where(eq(leadershipProfiles.userId, userId));

    if (!profile) return [];

    // Generate results based on profile (simulated for now)
    const results = [];
    
    if (profile.primaryDirection) {
      results.push({
        id: 'result-1',
        scenarioId: 'scenario-conflict',
        completedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        score: 85,
        decisions: [
          { question: 'Initial Response', choice: 'Listen to both parties', correct: true },
          { question: 'Resolution Approach', choice: 'Facilitate dialogue', correct: true },
          { question: 'Follow-up Action', choice: 'Monitor team dynamics', correct: true }
        ],
        feedback: 'Excellent conflict resolution using your ' + profile.primaryDirection + ' leadership style',
        skillsImproved: ['Active Listening', 'Mediation', 'Team Cohesion']
      });
    }

    return results;
  }

  async getActiveSimulation(userId: string): Promise<any> {
    // Check if user has any in-progress activities
    const recentActivity = await db.select()
      .from(userActivity)
      .where(and(
        eq(userActivity.userId, userId),
        eq(userActivity.activityType, 'simulation_started'),
        gt(userActivity.timestamp, new Date(Date.now() - 60 * 60 * 1000)) // Within last hour
      ))
      .orderBy(desc(userActivity.timestamp))
      .limit(1);

    if (recentActivity.length > 0) {
      return {
        id: 'active-sim-1',
        scenarioId: 'scenario-conflict',
        startedAt: recentActivity[0].timestamp,
        currentStep: 1,
        totalSteps: 3,
        timeRemaining: 900 // 15 minutes in seconds
      };
    }

    return null;
  }

  async startSimulation(userId: string, scenarioId: string): Promise<any> {
    // Log the simulation start
    await db.insert(userActivity).values({
      userId,
      activityType: 'simulation_started',
      details: { scenarioId },
      timestamp: new Date()
    });

    return {
      id: `sim-${Date.now()}`,
      scenarioId,
      status: 'started',
      startedAt: new Date(),
      currentStep: 1,
      totalSteps: 3,
      timeLimit: 900 // 15 minutes
    };
  }

  async submitSimulationDecision(userId: string, simulationId: string, decisionId: string): Promise<any> {
    // Log the decision
    await db.insert(userActivity).values({
      userId,
      activityType: 'simulation_decision',
      details: { simulationId, decisionId },
      timestamp: new Date()
    });

    // Calculate score based on decision (simplified)
    const isCorrect = Math.random() > 0.3; // 70% chance of correct decision
    const points = isCorrect ? 10 : 5;

    return {
      result: 'success',
      decisionId,
      isCorrect,
      points,
      feedback: isCorrect 
        ? 'Great choice! This decision aligns with inclusive leadership principles.'
        : 'Consider how this might impact team dynamics. Try thinking about alternative approaches.',
      nextStep: 2
    };
  }

  // Team analytics implementations
  async getTeamPerformance(teamId: string, timeframe: string): Promise<any> {
    // Get team details
    const [team] = await db.select().from(teams).where(eq(teams.id, teamId));
    if (!team) return null;

    // Get member count
    const [memberCount] = await db.select({ count: count() })
      .from(teamMembers)
      .where(eq(teamMembers.teamId, teamId));

    // Get team progress
    const [progress] = await db.select({
      completed: sql`COUNT(CASE WHEN ${teamProgress.completed} = true THEN 1 END)`,
      total: count()
    })
      .from(teamProgress)
      .where(eq(teamProgress.teamId, teamId));

    // Get collaboration metrics
    const [discussions] = await db.select({ count: count() })
      .from(discussions)
      .where(eq(discussions.teamId, teamId));

    const [recognitions] = await db.select({ count: count() })
      .from(peerRecognitions)
      .where(eq(peerRecognitions.teamId, teamId));

    // Calculate metrics
    const completionRate = progress?.total ? (progress.completed / progress.total) * 100 : 0;
    const totalCollaborations = (discussions?.count || 0) + (recognitions?.count || 0);
    const averageProgress = completionRate;
    const averageEngagement = Math.min(100, totalCollaborations * 5); // Scale collaborations

    return {
      teamId,
      teamName: team.name,
      memberCount: memberCount?.count || 0,
      averageProgress,
      totalCollaborations,
      averageEngagement,
      completionRate,
      retentionRate: memberCount?.count ? 100 : 0, // All current members are retained
      satisfactionScore: Math.min(100, averageEngagement + 20), // Derived from engagement
      productivityIndex: completionRate,
      knowledgeSharing: Math.min(100, (discussions?.count || 0) * 10),
      peerSupport: Math.min(100, (recognitions?.count || 0) * 15)
    };
  }

  async getCollaborationPatterns(teamId: string): Promise<any[]> {
    // Get team discussions and interactions
    const discussionsData = await db.select({
      userId: discussions.userId,
      count: count(),
      lastActivity: sql`MAX(${discussions.createdAt})`
    })
      .from(discussions)
      .where(eq(discussions.teamId, teamId))
      .groupBy(discussions.userId);

    // Get peer recognitions
    const recognitionsData = await db.select({
      fromUserId: peerRecognitions.fromUserId,
      toUserId: peerRecognitions.toUserId,
      count: count()
    })
      .from(peerRecognitions)
      .where(eq(peerRecognitions.teamId, teamId))
      .groupBy(peerRecognitions.fromUserId, peerRecognitions.toUserId);

    // Build collaboration patterns
    const patterns = [];
    const userMap = new Map();

    // Track discussion participation
    discussionsData.forEach(d => {
      if (!userMap.has(d.userId)) {
        userMap.set(d.userId, {
          userId: d.userId,
          discussionCount: 0,
          recognitionsGiven: 0,
          recognitionsReceived: 0,
          collaborationScore: 0
        });
      }
      const user = userMap.get(d.userId);
      user.discussionCount = d.count || 0;
    });

    // Track recognitions
    recognitionsData.forEach(r => {
      if (!userMap.has(r.fromUserId)) {
        userMap.set(r.fromUserId, {
          userId: r.fromUserId,
          discussionCount: 0,
          recognitionsGiven: 0,
          recognitionsReceived: 0,
          collaborationScore: 0
        });
      }
      if (!userMap.has(r.toUserId)) {
        userMap.set(r.toUserId, {
          userId: r.toUserId,
          discussionCount: 0,
          recognitionsGiven: 0,
          recognitionsReceived: 0,
          collaborationScore: 0
        });
      }
      userMap.get(r.fromUserId).recognitionsGiven += r.count || 0;
      userMap.get(r.toUserId).recognitionsReceived += r.count || 0;
    });

    // Calculate collaboration scores
    userMap.forEach(user => {
      user.collaborationScore = 
        (user.discussionCount * 2) + 
        (user.recognitionsGiven * 3) + 
        (user.recognitionsReceived * 2);
      patterns.push(user);
    });

    return patterns.sort((a, b) => b.collaborationScore - a.collaborationScore);
  }

  async getTeamInsights(teamId: string): Promise<any[]> {
    const insights = [];

    // Get team progress metrics
    const [progress] = await db.select({
      completed: sql`COUNT(CASE WHEN ${teamProgress.completed} = true THEN 1 END)`,
      total: count(),
      avgTimeSpent: sql`AVG(${teamProgress.timeSpent})`
    })
      .from(teamProgress)
      .where(eq(teamProgress.teamId, teamId));

    // Get recent activity
    const [recentActivity] = await db.select({ count: count() })
      .from(discussions)
      .where(and(
        eq(discussions.teamId, teamId),
        gt(discussions.createdAt, new Date(Date.now() - 7 * 24 * 60 * 60 * 1000))
      ));

    // Generate insights based on data
    const completionRate = progress?.total ? (progress.completed / progress.total) * 100 : 0;
    
    if (completionRate > 75) {
      insights.push({
        type: 'success',
        title: 'High Achievement Team',
        message: `Your team has completed ${completionRate.toFixed(0)}% of modules. Excellent progress!`,
        recommendation: 'Consider mentoring other teams or taking on advanced challenges.'
      });
    } else if (completionRate < 30) {
      insights.push({
        type: 'warning',
        title: 'Opportunity for Growth',
        message: `Team completion rate is at ${completionRate.toFixed(0)}%.`,
        recommendation: 'Schedule regular team sessions to boost collective progress.'
      });
    }

    if (recentActivity?.count && recentActivity.count > 10) {
      insights.push({
        type: 'success',
        title: 'Active Collaboration',
        message: `${recentActivity.count} discussions in the past week shows strong engagement.`,
        recommendation: 'Keep up the great communication!'
      });
    } else {
      insights.push({
        type: 'info',
        title: 'Boost Team Interaction',
        message: 'Increase team discussions to enhance collaborative learning.',
        recommendation: 'Try setting weekly discussion goals or topics.'
      });
    }

    if (progress?.avgTimeSpent && progress.avgTimeSpent > 3600) {
      insights.push({
        type: 'info',
        title: 'Deep Learning Approach',
        message: 'Your team spends quality time on each module.',
        recommendation: 'This thorough approach leads to better retention and application.'
      });
    }

    return insights;
  }

  async getTeamComparisons(timeframe: string): Promise<any[]> {
    // Get date range based on timeframe
    const startDate = new Date();
    switch(timeframe) {
      case 'week':
        startDate.setDate(startDate.getDate() - 7);
        break;
      case 'month':
        startDate.setMonth(startDate.getMonth() - 1);
        break;
      case 'quarter':
        startDate.setMonth(startDate.getMonth() - 3);
        break;
      default:
        startDate.setFullYear(startDate.getFullYear() - 1);
    }

    // Get all teams with their metrics
    const teamMetrics = await db.select({
      teamId: teams.id,
      teamName: teams.name,
      memberCount: sql`COUNT(DISTINCT ${teamMembers.userId})`,
      completedModules: sql`COUNT(DISTINCT CASE WHEN ${teamProgress.completed} = true THEN ${teamProgress.moduleId} END)`,
      totalProgress: sql`COUNT(DISTINCT ${teamProgress.moduleId})`,
      discussionCount: sql`COUNT(DISTINCT ${discussions.id})`,
      recognitionCount: sql`COUNT(DISTINCT ${peerRecognitions.id})`
    })
      .from(teams)
      .leftJoin(teamMembers, eq(teams.id, teamMembers.teamId))
      .leftJoin(teamProgress, and(
        eq(teams.id, teamProgress.teamId),
        gt(teamProgress.updatedAt, startDate)
      ))
      .leftJoin(discussions, and(
        eq(teams.id, discussions.teamId),
        gt(discussions.createdAt, startDate)
      ))
      .leftJoin(peerRecognitions, and(
        eq(teams.id, peerRecognitions.teamId),
        gt(peerRecognitions.createdAt, startDate)
      ))
      .groupBy(teams.id, teams.name)
      .orderBy(sql`COUNT(DISTINCT CASE WHEN ${teamProgress.completed} = true THEN ${teamProgress.moduleId} END) DESC`);

    // Calculate comparison metrics
    return teamMetrics.map((team, index) => ({
      rank: index + 1,
      teamId: team.teamId,
      teamName: team.teamName,
      memberCount: team.memberCount || 0,
      completionRate: team.totalProgress ? ((team.completedModules || 0) / team.totalProgress) * 100 : 0,
      collaborationScore: ((team.discussionCount || 0) * 2) + ((team.recognitionCount || 0) * 3),
      trend: index === 0 ? 'up' : index < 3 ? 'stable' : 'down',
      badges: index === 0 ? ['Top Team', 'Most Collaborative'] : index === 1 ? ['Rising Star'] : []
    }));
  }

  // ===== PHASE 5: ADVANCED INNOVATION FEATURES IMPLEMENTATIONS =====

  // Time Capsule System implementations
  async createTimeCapsule(capsule: InsertTimeCapsule): Promise<TimeCapsule> {
    const [result] = await db.insert(timeCapsules).values(capsule).returning();
    return result;
  }

  async getTimeCapsules(userId: string, filters?: { type?: string; isDelivered?: boolean }): Promise<TimeCapsule[]> {
    const conditions = [eq(timeCapsules.userId, userId)];

    if (filters?.type) {
      conditions.push(eq(timeCapsules.type, filters.type));
    }
    if (filters?.isDelivered !== undefined) {
      conditions.push(eq(timeCapsules.isDelivered, filters.isDelivered));
    }

    return db.select().from(timeCapsules)
      .where(and(...conditions))
      .orderBy(desc(timeCapsules.createdAt));
  }

  async getScheduledTimeCapsules(): Promise<TimeCapsule[]> {
    return db.select().from(timeCapsules)
      .where(and(
        eq(timeCapsules.isDelivered, false),
        lt(timeCapsules.scheduledFor, new Date())
      ));
  }

  async deliverTimeCapsule(capsuleId: string): Promise<TimeCapsule> {
    const [result] = await db.update(timeCapsules)
      .set({ 
        isDelivered: true, 
        deliveredAt: new Date(),
        updatedAt: new Date()
      })
      .where(eq(timeCapsules.id, capsuleId))
      .returning();
    return result;
  }

  async updateTimeCapsule(capsuleId: string, updates: Partial<TimeCapsule>): Promise<TimeCapsule> {
    const [result] = await db.update(timeCapsules)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(timeCapsules.id, capsuleId))
      .returning();
    return result;
  }

  // Leadership Canvas Builder implementations
  async createLeadershipCanvas(canvas: InsertLeadershipCanvas): Promise<LeadershipCanvas> {
    const [result] = await db.insert(leadershipCanvases).values(canvas).returning();
    return result;
  }

  async getLeadershipCanvases(userId: string, teamId?: string): Promise<LeadershipCanvas[]> {
    const conditions = [eq(leadershipCanvases.userId, userId)];

    if (teamId) {
      conditions.push(eq(leadershipCanvases.teamId, teamId));
    }

    return db.select().from(leadershipCanvases)
      .where(and(...conditions))
      .orderBy(desc(leadershipCanvases.updatedAt));
  }

  async getLeadershipCanvas(canvasId: string): Promise<LeadershipCanvas | undefined> {
    const [canvas] = await db.select().from(leadershipCanvases)
      .where(eq(leadershipCanvases.id, canvasId));
    return canvas;
  }

  async updateLeadershipCanvas(canvasId: string, updates: Partial<LeadershipCanvas>): Promise<LeadershipCanvas> {
    const [result] = await db.update(leadershipCanvases)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(leadershipCanvases.id, canvasId))
      .returning();
    return result;
  }



  // Predictive Team Dynamics implementations
  async createTeamDynamicsAnalysis(analysis: InsertTeamDynamicsAnalysis): Promise<TeamDynamicsAnalysis> {
    const [result] = await db.insert(teamDynamicsAnalysis).values(analysis).returning();
    return result;
  }

  async getTeamDynamicsAnalysis(teamId: string): Promise<TeamDynamicsAnalysis | undefined> {
    const [analysis] = await db.select().from(teamDynamicsAnalysis)
      .where(eq(teamDynamicsAnalysis.teamId, teamId))
      .orderBy(desc(teamDynamicsAnalysis.analysisDate));
    return analysis;
  }

  async recordTeamInteraction(interaction: InsertTeamInteraction): Promise<TeamInteraction> {
    const [result] = await db.insert(teamInteractions).values(interaction).returning();
    return result;
  }

  async getTeamInteractions(teamId: string, filters?: { timeframe?: string; interactionType?: string }): Promise<TeamInteraction[]> {
    const conditions = [eq(teamInteractions.teamId, teamId)];

    if (filters?.interactionType) {
      conditions.push(eq(teamInteractions.interactionType, filters.interactionType));
    }

    if (filters?.timeframe) {
      const timeframeDate = new Date();
      switch (filters.timeframe) {
        case 'day':
          timeframeDate.setDate(timeframeDate.getDate() - 1);
          break;
        case 'week':
          timeframeDate.setDate(timeframeDate.getDate() - 7);
          break;
        case 'month':
          timeframeDate.setMonth(timeframeDate.getMonth() - 1);
          break;
      }
      conditions.push(gt(teamInteractions.timestamp, timeframeDate));
    }

    return db.select().from(teamInteractions)
      .where(and(...conditions))
      .orderBy(desc(teamInteractions.timestamp));
  }

  async analyzeTeamCommunicationPatterns(teamId: string): Promise<any> {
    const interactions = await this.getTeamInteractions(teamId, { timeframe: 'month' });
    
    // Analyze communication patterns
    const patterns = {
      totalInteractions: interactions.length,
      averageResponseTime: interactions.reduce((acc, i) => acc + (i.responseTime || 0), 0) / interactions.length,
      sentimentDistribution: interactions.reduce((acc, i) => {
        acc[i.sentiment || 'neutral'] = (acc[i.sentiment || 'neutral'] || 0) + 1;
        return acc;
      }, {} as Record<string, number>),
      interactionTypes: interactions.reduce((acc, i) => {
        acc[i.interactionType] = (acc[i.interactionType] || 0) + 1;
        return acc;
      }, {} as Record<string, number>),
      averageEngagement: interactions.reduce((acc, i) => acc + (i.engagementLevel || 0), 0) / interactions.length
    };

    return patterns;
  }

  async detectTeamFriction(teamId: string): Promise<any> {
    const patterns = await this.analyzeTeamCommunicationPatterns(teamId);
    
    // Detect friction indicators
    const frictionLevel = {
      level: 'low',
      indicators: [],
      score: 0
    };

    if (patterns.averageResponseTime > 60) {
      (frictionLevel.indicators as string[]).push('High response times detected');
      frictionLevel.score += 20;
    }

    if (patterns.sentimentDistribution.negative > patterns.totalInteractions * 0.3) {
      (frictionLevel.indicators as string[]).push('High negative sentiment');
      frictionLevel.score += 30;
    }

    if (patterns.averageEngagement < 5) {
      (frictionLevel.indicators as string[]).push('Low engagement levels');
      frictionLevel.score += 25;
    }

    if (frictionLevel.score > 50) frictionLevel.level = 'high';
    else if (frictionLevel.score > 25) frictionLevel.level = 'medium';

    return frictionLevel;
  }

  async generateTeamRecommendations(teamId: string): Promise<any[]> {
    const friction = await this.detectTeamFriction(teamId);
    const patterns = await this.analyzeTeamCommunicationPatterns(teamId);
    
    const recommendations = [];

    if (friction.level === 'high') {
      recommendations.push({
        type: 'intervention',
        priority: 'high',
        title: 'Team Communication Workshop',
        description: 'Schedule a team communication workshop to address detected friction',
        actionSteps: ['Schedule team meeting', 'Review communication patterns', 'Implement communication guidelines']
      });
    }

    if (patterns.averageEngagement < 6) {
      recommendations.push({
        type: 'engagement',
        priority: 'medium',
        title: 'Boost Team Engagement',
        description: 'Implement strategies to increase team member engagement',
        actionSteps: ['Create team challenges', 'Introduce peer recognition', 'Schedule team building activities']
      });
    }

    return recommendations;
  }

  // Cultural Context implementations
  async createCulturalContext(context: InsertCulturalContext): Promise<CulturalContext> {
    const [result] = await db.insert(culturalContexts).values(context).returning();
    return result;
  }

  async getCulturalContext(userId: string): Promise<CulturalContext | undefined> {
    const [context] = await db.select().from(culturalContexts)
      .where(eq(culturalContexts.userId, userId));
    return context;
  }

  async updateCulturalContext(userId: string, updates: Partial<CulturalContext>): Promise<CulturalContext> {
    const [result] = await db.update(culturalContexts)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(culturalContexts.userId, userId))
      .returning();
    return result;
  }

  async getPublicCulturalContexts(): Promise<CulturalContext[]> {
    return db.select().from(culturalContexts)
      .where(eq(culturalContexts.isPublic, true))
      .orderBy(desc(culturalContexts.updatedAt));
  }

  // Enhanced ROOTED System implementations
  async getRootedCards(filters?: { cardType?: string; category?: string; difficultyLevel?: number }): Promise<RootedCard[]> {
    const conditions = [eq(rootedCards.isActive, true)];

    if (filters?.cardType) {
      conditions.push(eq(rootedCards.cardType, filters.cardType));
    }
    if (filters?.category) {
      conditions.push(eq(rootedCards.category, filters.category));
    }
    if (filters?.difficultyLevel) {
      conditions.push(eq(rootedCards.difficultyLevel, filters.difficultyLevel));
    }

    return db.select().from(rootedCards)
      .where(and(...conditions))
      .orderBy(asc(rootedCards.createdAt));
  }

  async getRootedCard(cardId: string): Promise<RootedCard | undefined> {
    const [card] = await db.select().from(rootedCards)
      .where(eq(rootedCards.id, cardId));
    return card;
  }

  async createUserRootedSession(session: InsertUserRootedSession): Promise<UserRootedSession> {
    const [result] = await db.insert(userRootedSessions).values(session).returning();
    return result;
  }

  async getUserRootedSessions(userId: string, filters?: { sessionType?: string; completionStatus?: string }): Promise<UserRootedSession[]> {
    const conditions = [eq(userRootedSessions.userId, userId)];

    if (filters?.sessionType) {
      conditions.push(eq(userRootedSessions.sessionType, filters.sessionType));
    }
    if (filters?.completionStatus) {
      conditions.push(eq(userRootedSessions.completionStatus, filters.completionStatus));
    }

    return db.select().from(userRootedSessions)
      .where(and(...conditions))
      .orderBy(desc(userRootedSessions.createdAt));
  }

  async completeRootedSession(sessionId: string, insights: any, starCompassWorkflow: any): Promise<UserRootedSession> {
    const [result] = await db.update(userRootedSessions)
      .set({
        insights,
        starCompassWorkflow,
        completionStatus: 'completed',
        completedAt: new Date()
      })
      .where(eq(userRootedSessions.id, sessionId))
      .returning();
    return result;
  }

  // Learning Analytics implementations
  async createLearningAnalytics(analytics: InsertLearningAnalytics): Promise<LearningAnalytics> {
    const [result] = await db.insert(learningAnalytics).values(analytics).returning();
    return result;
  }

  async getLearningAnalytics(userId: string, analyticsType?: string): Promise<LearningAnalytics[]> {
    const conditions = [eq(learningAnalytics.userId, userId)];

    if (analyticsType) {
      conditions.push(eq(learningAnalytics.analyticsType, analyticsType));
    }

    return db.select().from(learningAnalytics)
      .where(and(...conditions))
      .orderBy(desc(learningAnalytics.generatedAt));
  }

  async getTeamLearningAnalytics(teamId: string): Promise<LearningAnalytics[]> {
    return db.select().from(learningAnalytics)
      .where(eq(learningAnalytics.teamId, teamId))
      .orderBy(desc(learningAnalytics.generatedAt));
  }

  // Smart Learning Recommendations implementations
  async createLearningRecommendation(recommendation: InsertLearningRecommendation): Promise<LearningRecommendation> {
    const [result] = await db.insert(learningRecommendations).values(recommendation).returning();
    return result;
  }

  async getLearningRecommendations(userId: string, filters?: { priority?: string; recommendationType?: string }): Promise<LearningRecommendation[]> {
    const conditions = [
      eq(learningRecommendations.userId, userId),
      isNull(learningRecommendations.completedAt)
    ];

    if (filters?.priority) {
      conditions.push(eq(learningRecommendations.priority, filters.priority));
    }
    if (filters?.recommendationType) {
      conditions.push(eq(learningRecommendations.recommendationType, filters.recommendationType));
    }

    return db.select().from(learningRecommendations)
      .where(and(...conditions))
      .orderBy(desc(learningRecommendations.createdAt));
  }

  async acceptLearningRecommendation(recommendationId: string): Promise<LearningRecommendation> {
    const [result] = await db.update(learningRecommendations)
      .set({ 
        isAccepted: true, 
        acceptedAt: new Date() 
      })
      .where(eq(learningRecommendations.id, recommendationId))
      .returning();
    return result;
  }

  async completeLearningRecommendation(recommendationId: string): Promise<LearningRecommendation> {
    const [result] = await db.update(learningRecommendations)
      .set({ completedAt: new Date() })
      .where(eq(learningRecommendations.id, recommendationId))
      .returning();
    return result;
  }

  async generateSmartRecommendations(userId: string): Promise<LearningRecommendation[]> {
    // Get user progress and analytics to generate personalized recommendations
    const userProgress = await this.getAllUserProgress(userId);
    const analytics = await this.getUserAnalytics(userId);
    
    const recommendations: InsertLearningRecommendation[] = [];

    // Example recommendation logic
    if (userProgress.length < 3) {
      recommendations.push({
        userId,
        recommendationType: 'next_module',
        priority: 'high',
        title: 'Continue Your Learning Journey',
        description: 'Complete your next recommended module to build on your current progress',
        timeEstimate: 45,
        difficultyLevel: 2,
        reasoning: 'Based on your current progress, this module will help you advance your skills',
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 7 days from now
      });
    }

    // Create recommendations in database
    const createdRecommendations: LearningRecommendation[] = [];
    for (const rec of recommendations) {
      const created = await this.createLearningRecommendation(rec);
      createdRecommendations.push(created);
    }

    return createdRecommendations;
  }

  // Extended User Profile implementations
  async getExtendedUserProfile(userId: string): Promise<ExtendedUserProfile | undefined> {
    const [profile] = await db.select().from(extendedUserProfiles)
      .where(eq(extendedUserProfiles.userId, userId));
    return profile;
  }

  async upsertExtendedUserProfile(userId: string, profile: Partial<InsertExtendedUserProfile>): Promise<ExtendedUserProfile> {
    const [result] = await db.insert(extendedUserProfiles)
      .values({ ...profile, userId })
      .onConflictDoUpdate({
        target: extendedUserProfiles.userId,
        set: {
          ...profile,
          updatedAt: new Date()
        }
      })
      .returning();
    return result;
  }

  // PWA Offline Data Sync implementations
  async createOfflineSync(syncData: InsertOfflineDataSync): Promise<OfflineDataSync> {
    const [result] = await db.insert(offlineDataSync).values(syncData).returning();
    return result;
  }

  async getPendingOfflineSync(userId: string): Promise<OfflineDataSync[]> {
    return db.select().from(offlineDataSync)
      .where(and(
        eq(offlineDataSync.userId, userId),
        eq(offlineDataSync.syncStatus, 'pending')
      ))
      .orderBy(asc(offlineDataSync.offlineTimestamp));
  }

  async markOfflineSyncCompleted(syncId: string): Promise<OfflineDataSync> {
    const [result] = await db.update(offlineDataSync)
      .set({ 
        syncStatus: 'synced', 
        syncedAt: new Date() 
      })
      .where(eq(offlineDataSync.id, syncId))
      .returning();
    return result;
  }

  async markOfflineSyncFailed(syncId: string, error: string): Promise<OfflineDataSync> {
    const [result] = await db.update(offlineDataSync)
      .set({ 
        syncStatus: 'failed', 
        errorMessage: error,
        retryCount: sql`${offlineDataSync.retryCount} + 1`
      })
      .where(eq(offlineDataSync.id, syncId))
      .returning();
    return result;
  }

  // Team collaboration operations
  async upsertTeamActivityContribution(contribution: InsertTeamActivityContribution): Promise<TeamActivityContribution> {
    const existingContribution = await db.select()
      .from(teamActivityContributions)
      .where(
        and(
          eq(teamActivityContributions.teamId, contribution.teamId),
          eq(teamActivityContributions.moduleId, contribution.moduleId),
          eq(teamActivityContributions.userId, contribution.userId)
        )
      )
      .limit(1);

    if (existingContribution.length > 0) {
      const [updated] = await db.update(teamActivityContributions)
        .set({
          contributions: contribution.contributions,
          hasContributed: contribution.hasContributed,
          updatedAt: new Date(),
        })
        .where(eq(teamActivityContributions.id, existingContribution[0].id))
        .returning();
      return updated;
    }

    const [created] = await db.insert(teamActivityContributions)
      .values(contribution)
      .returning();
    return created;
  }

  async getTeamActivityContributions(teamId: string, moduleId: string): Promise<TeamActivityContribution[]> {
    return await db.select()
      .from(teamActivityContributions)
      .where(
        and(
          eq(teamActivityContributions.teamId, teamId),
          eq(teamActivityContributions.moduleId, moduleId)
        )
      );
  }

  async upsertTeamReflection(reflection: InsertTeamReflection): Promise<TeamReflection> {
    const existingReflection = await db.select()
      .from(teamReflections)
      .where(
        and(
          eq(teamReflections.teamId, reflection.teamId),
          eq(teamReflections.moduleId, reflection.moduleId),
          eq(teamReflections.userId, reflection.userId)
        )
      )
      .limit(1);

    if (existingReflection.length > 0) {
      const [updated] = await db.update(teamReflections)
        .set({
          reflection: reflection.reflection,
          isVisible: reflection.isVisible ?? true,
          updatedAt: new Date(),
        })
        .where(eq(teamReflections.id, existingReflection[0].id))
        .returning();
      return updated;
    }

    const [created] = await db.insert(teamReflections)
      .values(reflection)
      .returning();
    return created;
  }

  async getTeamReflections(teamId: string, moduleId: string): Promise<TeamReflection[]> {
    return await db.select()
      .from(teamReflections)
      .where(
        and(
          eq(teamReflections.teamId, teamId),
          eq(teamReflections.moduleId, moduleId),
          eq(teamReflections.isVisible, true)
        )
      )
      .orderBy(desc(teamReflections.updatedAt));
  }

  async createModulePDFExport(pdfExport: InsertModulePDFExport): Promise<ModulePDFExport> {
    const [created] = await db.insert(modulePDFExports)
      .values(pdfExport)
      .returning();
    return created;
  }

  async getModulePDFExports(userId: string, moduleId: string): Promise<ModulePDFExport[]> {
    return await db.select()
      .from(modulePDFExports)
      .where(
        and(
          eq(modulePDFExports.userId, userId),
          eq(modulePDFExports.moduleId, moduleId)
        )
      )
      .orderBy(desc(modulePDFExports.createdAt));
  }
}

export const storage = new DatabaseStorage();

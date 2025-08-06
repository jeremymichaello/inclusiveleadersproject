import { sql } from 'drizzle-orm';
import {
  index,
  jsonb,
  pgTable,
  timestamp,
  varchar,
  integer,
  text,
  boolean,
  unique,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Session storage table - mandatory for Replit Auth
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// User storage table with local authentication
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique().notNull(),
  username: varchar("username").unique().notNull(),
  password: varchar("password").notNull(),
  firstName: varchar("first_name").notNull(),
  lastName: varchar("last_name").notNull(),
  profileImageUrl: varchar("profile_image_url"),
  hasCompletedLeadershipTest: boolean("has_completed_leadership_test").default(false),
  leadershipTestScore: integer("leadership_test_score"),
  leadershipTestData: jsonb("leadership_test_data"), // Store test responses
  accountStatus: varchar("account_status", { length: 20 }).default("pending"), // "pending", "active", "disabled"
  resetToken: varchar("reset_token"),
  resetTokenExpiry: timestamp("reset_token_expiry"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Teams table
export const teams = pgTable("teams", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  code: varchar("code", { length: 20 }).unique().notNull(),
  name: varchar("name", { length: 100 }).notNull(),
  createdBy: varchar("created_by").references(() => users.id),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Team members junction table
export const teamMembers = pgTable("team_members", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  teamId: varchar("team_id").references(() => teams.id, { onDelete: "cascade" }).notNull(),
  userId: varchar("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  role: varchar("role", { length: 20 }).default("member"), // "admin", "member"
  joinedAt: timestamp("joined_at").defaultNow(),
}, (table) => [
  unique().on(table.teamId, table.userId),
]);

// Units table
export const units = pgTable("units", {
  id: varchar("id").primaryKey(),
  name: varchar("name", { length: 100 }).notNull(),
  description: text("description"),
  color: varchar("color", { length: 20 }),
  icon: varchar("icon", { length: 50 }),
  order: integer("order").notNull(),
});

// Modules table
export const modules = pgTable("modules", {
  id: varchar("id").primaryKey(),
  unitId: varchar("unit_id").references(() => units.id).notNull(),
  title: varchar("title", { length: 200 }).notNull(),
  description: text("description"),
  content: jsonb("content"), // Store module content as JSON
  order: integer("order").notNull(),
  estimatedDuration: integer("estimated_duration"), // in minutes
});

// User progress tracking
export const userProgress = pgTable("user_progress", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  moduleId: varchar("module_id").references(() => modules.id).notNull(),
  completed: boolean("completed").default(false),
  completedAt: timestamp("completed_at"),
  timeSpent: integer("time_spent").default(0), // in minutes
  data: jsonb("data"), // Store module-specific data (responses, notes, etc.)
  updatedAt: timestamp("updated_at").defaultNow(),
}, (table) => [
  unique().on(table.userId, table.moduleId),
]);

// Team progress tracking
export const teamProgress = pgTable("team_progress", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  teamId: varchar("team_id").references(() => teams.id, { onDelete: "cascade" }).notNull(),
  moduleId: varchar("module_id").references(() => modules.id).notNull(),
  completedMembers: integer("completed_members").default(0),
  totalMembers: integer("total_members").default(0),
  lastActivity: timestamp("last_activity").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
}, (table) => [
  unique().on(table.teamId, table.moduleId),
]);

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  teamMemberships: many(teamMembers),
  progress: many(userProgress),
  createdTeams: many(teams),
}));

export const teamsRelations = relations(teams, ({ one, many }) => ({
  creator: one(users, { fields: [teams.createdBy], references: [users.id] }),
  members: many(teamMembers),
  progress: many(teamProgress),
}));

export const teamMembersRelations = relations(teamMembers, ({ one }) => ({
  team: one(teams, { fields: [teamMembers.teamId], references: [teams.id] }),
  user: one(users, { fields: [teamMembers.userId], references: [users.id] }),
}));

export const unitsRelations = relations(units, ({ many }) => ({
  modules: many(modules),
}));

export const modulesRelations = relations(modules, ({ one, many }) => ({
  unit: one(units, { fields: [modules.unitId], references: [units.id] }),
  userProgress: many(userProgress),
  teamProgress: many(teamProgress),
}));

export const userProgressRelations = relations(userProgress, ({ one }) => ({
  user: one(users, { fields: [userProgress.userId], references: [users.id] }),
  module: one(modules, { fields: [userProgress.moduleId], references: [modules.id] }),
}));

export const teamProgressRelations = relations(teamProgress, ({ one }) => ({
  team: one(teams, { fields: [teamProgress.teamId], references: [teams.id] }),
  module: one(modules, { fields: [teamProgress.moduleId], references: [modules.id] }),
}));

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertTeamSchema = createInsertSchema(teams).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertTeamMemberSchema = createInsertSchema(teamMembers).omit({
  id: true,
  joinedAt: true,
});

export const insertUserProgressSchema = createInsertSchema(userProgress).omit({
  id: true,
  updatedAt: true,
});

export const insertTeamProgressSchema = createInsertSchema(teamProgress).omit({
  id: true,
  updatedAt: true,
});

// Notes table
export const notes = pgTable("notes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  moduleId: varchar("module_id").references(() => modules.id).notNull(),
  content: text("content").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Achievements table
export const achievements = pgTable("achievements", {
  id: varchar("id").primaryKey(),
  title: varchar("title", { length: 100 }).notNull(),
  description: text("description").notNull(),
  type: varchar("type", { length: 50 }).notNull(), // 'completion', 'streak', 'collaboration', etc.
  icon: varchar("icon", { length: 50 }),
  criteria: jsonb("criteria"), // Achievement criteria as JSON
  points: integer("points").default(0),
});

// User achievements junction table
export const userAchievements = pgTable("user_achievements", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  achievementId: varchar("achievement_id").references(() => achievements.id).notNull(),
  earnedAt: timestamp("earned_at").defaultNow(),
  progress: integer("progress").default(0),
  data: jsonb("data"), // Additional achievement data
}, (table) => [
  unique().on(table.userId, table.achievementId),
]);

// User profiles table for extended user data
export const userProfiles = pgTable("user_profiles", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id, { onDelete: "cascade" }).notNull().unique(),
  bio: text("bio"),
  role: varchar("role", { length: 100 }),
  organization: varchar("organization", { length: 200 }),
  learningGoals: jsonb("learning_goals"), // Array of learning goals
  preferences: jsonb("preferences"), // User preferences object
  socialLinks: jsonb("social_links"), // Social media links
  skills: jsonb("skills"), // Skills and competencies
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// User activity log for data persistence and analytics
export const userActivity = pgTable("user_activity", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  activityType: varchar("activity_type", { length: 50 }).notNull(), // 'login', 'module_start', 'module_complete', 'note_create', etc.
  entityType: varchar("entity_type", { length: 50 }), // 'module', 'team', 'note', etc.
  entityId: varchar("entity_id"), // ID of the related entity
  metadata: jsonb("metadata"), // Additional activity data
  timestamp: timestamp("timestamp").defaultNow(),
  ipAddress: varchar("ip_address", { length: 45 }),
  userAgent: text("user_agent"),
});

// User settings for granular preferences
export const userSettings = pgTable("user_settings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  settingKey: varchar("setting_key", { length: 100 }).notNull(),
  settingValue: jsonb("setting_value").notNull(),
  category: varchar("category", { length: 50 }), // 'notification', 'privacy', 'display', etc.
  updatedAt: timestamp("updated_at").defaultNow(),
}, (table) => [
  unique().on(table.userId, table.settingKey),
]);

// Types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type UpsertUser = typeof users.$inferInsert;
export type Note = typeof notes.$inferSelect;
export type InsertNote = typeof notes.$inferInsert;
export type Achievement = typeof achievements.$inferSelect;
export type UserAchievement = typeof userAchievements.$inferSelect;
export type InsertUserAchievement = typeof userAchievements.$inferInsert;
export type UserProfile = typeof userProfiles.$inferSelect;
export type InsertUserProfile = typeof userProfiles.$inferInsert;
export type UserActivity = typeof userActivity.$inferSelect;
export type InsertUserActivity = typeof userActivity.$inferInsert;
export type UserSetting = typeof userSettings.$inferSelect;
export type InsertUserSetting = typeof userSettings.$inferInsert;

// Extended schemas for profile operations
export const insertUserProfileSchema = createInsertSchema(userProfiles).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertUserActivitySchema = createInsertSchema(userActivity).omit({
  id: true,
  timestamp: true,
});

export const insertUserSettingSchema = createInsertSchema(userSettings).omit({
  id: true,
  updatedAt: true,
});
export type Team = typeof teams.$inferSelect;
export type InsertTeam = z.infer<typeof insertTeamSchema>;
export type TeamMember = typeof teamMembers.$inferSelect;
export type InsertTeamMember = z.infer<typeof insertTeamMemberSchema>;
export type Unit = typeof units.$inferSelect;
export type Module = typeof modules.$inferSelect;
export type UserProgress = typeof userProgress.$inferSelect;
export type InsertUserProgress = z.infer<typeof insertUserProgressSchema>;
export type TeamProgress = typeof teamProgress.$inferSelect;
export type InsertTeamProgress = z.infer<typeof insertTeamProgressSchema>;

// Team Discussions table
export const discussions = pgTable("discussions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  moduleId: varchar("module_id").references(() => modules.id).notNull(),
  teamId: varchar("team_id").references(() => teams.id, { onDelete: "cascade" }),
  userId: varchar("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  title: varchar("title", { length: 200 }).notNull(),
  content: text("content").notNull(),
  type: varchar("type", { length: 50 }).default("discussion"), // 'discussion', 'question', 'insight'
  upvotes: integer("upvotes").default(0),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Discussion replies table
export const discussionReplies = pgTable("discussion_replies", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  discussionId: varchar("discussion_id").references(() => discussions.id, { onDelete: "cascade" }).notNull(),
  userId: varchar("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  content: text("content").notNull(),
  upvotes: integer("upvotes").default(0),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Discussion votes table
export const discussionVotes = pgTable("discussion_votes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  discussionId: varchar("discussion_id").references(() => discussions.id, { onDelete: "cascade" }),
  replyId: varchar("reply_id").references(() => discussionReplies.id, { onDelete: "cascade" }),
  voteType: varchar("vote_type", { length: 10 }).notNull(), // 'up', 'down'
  createdAt: timestamp("created_at").defaultNow(),
}, (table) => [
  unique().on(table.userId, table.discussionId),
  unique().on(table.userId, table.replyId),
]);

// Team polls table
export const polls = pgTable("polls", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  moduleId: varchar("module_id").references(() => modules.id).notNull(),
  teamId: varchar("team_id").references(() => teams.id, { onDelete: "cascade" }),
  userId: varchar("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  question: varchar("question", { length: 500 }).notNull(),
  options: jsonb("options").notNull(), // Array of poll options
  allowMultiple: boolean("allow_multiple").default(false),
  expiresAt: timestamp("expires_at"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Poll votes table
export const pollVotes = pgTable("poll_votes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  pollId: varchar("poll_id").references(() => polls.id, { onDelete: "cascade" }).notNull(),
  userId: varchar("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  optionIndex: integer("option_index").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
}, (table) => [
  unique().on(table.pollId, table.userId, table.optionIndex),
]);

// Team activity contributions table
export const teamActivityContributions = pgTable("team_activity_contributions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  teamId: varchar("team_id").references(() => teams.id, { onDelete: "cascade" }).notNull(),
  moduleId: varchar("module_id").references(() => modules.id).notNull(),
  userId: varchar("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  contributions: jsonb("contributions").notNull().default(sql`'[]'::jsonb`), // Array of contribution strings
  hasContributed: boolean("has_contributed").default(false),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
}, (table) => [
  unique().on(table.teamId, table.moduleId, table.userId),
]);

// Shared team reflections table
export const teamReflections = pgTable("team_reflections", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  teamId: varchar("team_id").references(() => teams.id, { onDelete: "cascade" }).notNull(),
  moduleId: varchar("module_id").references(() => modules.id).notNull(),
  userId: varchar("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  reflection: text("reflection").notNull(),
  isVisible: boolean("is_visible").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
}, (table) => [
  unique().on(table.teamId, table.moduleId, table.userId),
]);

// Module PDF exports table
export const modulePDFExports = pgTable("module_pdf_exports", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  moduleId: varchar("module_id").references(() => modules.id).notNull(),
  userId: varchar("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  teamId: varchar("team_id").references(() => teams.id, { onDelete: "cascade" }),
  exportData: jsonb("export_data").notNull(), // Contains all module content and user/team responses
  fileUrl: varchar("file_url", { length: 500 }),
  createdAt: timestamp("created_at").defaultNow(),
});

// Peer recognition table with STAR Compass integration
export const peerRecognitions = pgTable("peer_recognitions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  fromUserId: varchar("from_user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  toUserId: varchar("to_user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  moduleId: varchar("module_id").references(() => modules.id),
  teamId: varchar("team_id").references(() => teams.id, { onDelete: "cascade" }),
  category: varchar("category", { length: 20 }).notNull(), // 'north', 'east', 'south', 'west'
  type: varchar("type", { length: 50 }).notNull(), // specific recognition type within category
  message: text("message"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Recognition-specific achievements table
export const recognitionAchievements = pgTable("recognition_achievements", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  type: varchar("type", { length: 50 }).notNull(), // 'recognition_received', 'recognition_given', etc.
  category: varchar("category", { length: 50 }).notNull(), // 'leadership_diversity', 'team_impact', etc.
  level: integer("level").notNull().default(1), // achievement level (1-5)
  threshold: integer("threshold").notNull(), // threshold reached to unlock this achievement
  metadata: jsonb("metadata"), // additional achievement data
  unlockedAt: timestamp("unlocked_at").defaultNow(),
}, (table) => [
  unique().on(table.userId, table.type, table.category, table.level),
]);

// Relations for new tables
export const discussionsRelations = relations(discussions, ({ one, many }) => ({
  module: one(modules, { fields: [discussions.moduleId], references: [modules.id] }),
  team: one(teams, { fields: [discussions.teamId], references: [teams.id] }),
  user: one(users, { fields: [discussions.userId], references: [users.id] }),
  replies: many(discussionReplies),
  votes: many(discussionVotes),
}));

export const discussionRepliesRelations = relations(discussionReplies, ({ one, many }) => ({
  discussion: one(discussions, { fields: [discussionReplies.discussionId], references: [discussions.id] }),
  user: one(users, { fields: [discussionReplies.userId], references: [users.id] }),
  votes: many(discussionVotes),
}));

export const pollsRelations = relations(polls, ({ one, many }) => ({
  module: one(modules, { fields: [polls.moduleId], references: [modules.id] }),
  team: one(teams, { fields: [polls.teamId], references: [teams.id] }),
  user: one(users, { fields: [polls.userId], references: [users.id] }),
  votes: many(pollVotes),
}));

export const peerRecognitionsRelations = relations(peerRecognitions, ({ one }) => ({
  fromUser: one(users, { fields: [peerRecognitions.fromUserId], references: [users.id] }),
  toUser: one(users, { fields: [peerRecognitions.toUserId], references: [users.id] }),
  module: one(modules, { fields: [peerRecognitions.moduleId], references: [modules.id] }),
  team: one(teams, { fields: [peerRecognitions.teamId], references: [teams.id] }),
}));

export const recognitionAchievementsRelations = relations(recognitionAchievements, ({ one }) => ({
  user: one(users, { fields: [recognitionAchievements.userId], references: [users.id] }),
}));

// Types for new tables
export type Discussion = typeof discussions.$inferSelect;
export type InsertDiscussion = typeof discussions.$inferInsert;
export type DiscussionReply = typeof discussionReplies.$inferSelect;
export type InsertDiscussionReply = typeof discussionReplies.$inferInsert;
export type DiscussionVote = typeof discussionVotes.$inferSelect;
export type InsertDiscussionVote = typeof discussionVotes.$inferInsert;

export type Poll = typeof polls.$inferSelect;
export type InsertPoll = typeof polls.$inferInsert;
export type PollVote = typeof pollVotes.$inferSelect;
export type InsertPollVote = typeof pollVotes.$inferInsert;

export type PeerRecognition = typeof peerRecognitions.$inferSelect;
export type InsertPeerRecognition = typeof peerRecognitions.$inferInsert;

export type RecognitionAchievement = typeof recognitionAchievements.$inferSelect;
export type InsertRecognitionAchievement = typeof recognitionAchievements.$inferInsert;

// Gamification tables
export const badges = pgTable("badges", {
  id: varchar("id").primaryKey(),
  type: varchar("type", { length: 50 }).notNull(),
  title: varchar("title", { length: 100 }).notNull(),
  description: text("description").notNull(),
  icon: varchar("icon", { length: 50 }),
  rarity: varchar("rarity", { length: 20 }).notNull(),
  category: varchar("category", { length: 50 }).notNull(),
  points: integer("points").default(0),
  criteria: jsonb("criteria"),
});

export const userBadges = pgTable("user_badges", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  badgeId: varchar("badge_id").references(() => badges.id).notNull(),
  earnedAt: timestamp("earned_at").defaultNow(),
  progress: integer("progress").default(0),
}, (table) => [
  unique().on(table.userId, table.badgeId),
]);

export const streakData = pgTable("streak_data", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id, { onDelete: "cascade" }).notNull().unique(),
  currentStreak: integer("current_streak").default(0),
  longestStreak: integer("longest_streak").default(0),
  lastActivityDate: timestamp("last_activity_date"),
  weeklyGoal: integer("weekly_goal").default(5),
  weeklyProgress: integer("weekly_progress").default(0),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const habits = pgTable("habits", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  name: varchar("name", { length: 100 }).notNull(),
  description: text("description"),
  category: varchar("category", { length: 50 }).notNull(),
  target: integer("target").notNull(),
  currentStreak: integer("current_streak").default(0),
  bestStreak: integer("best_streak").default(0),
  lastCompleted: timestamp("last_completed"),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

export const simulationScenarios = pgTable("simulation_scenarios", {
  id: varchar("id").primaryKey(),
  title: varchar("title", { length: 200 }).notNull(),
  description: text("description").notNull(),
  category: varchar("category", { length: 50 }).notNull(),
  difficulty: varchar("difficulty", { length: 20 }).notNull(),
  estimatedTime: integer("estimated_time").notNull(),
  prerequisiteId: varchar("prerequisite_id"),
  profileTypes: jsonb("profile_types").notNull(),
  scenarioData: jsonb("scenario_data").notNull(),
  isActive: boolean("is_active").default(true),
});

export const simulationResults = pgTable("simulation_results", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  scenarioId: varchar("scenario_id").references(() => simulationScenarios.id).notNull(),
  score: integer("score").notNull(),
  timeSpent: integer("time_spent").notNull(),
  decisions: jsonb("decisions").notNull(),
  feedback: jsonb("feedback"),
  completedAt: timestamp("completed_at").defaultNow(),
});

export const teamChallenges = pgTable("team_challenges", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: varchar("title", { length: 200 }).notNull(),
  description: text("description").notNull(),
  type: varchar("type", { length: 50 }).notNull(),
  status: varchar("status", { length: 20 }).default("upcoming"),
  startDate: timestamp("start_date").notNull(),
  endDate: timestamp("end_date").notNull(),
  targetMetric: varchar("target_metric", { length: 50 }).notNull(),
  targetValue: integer("target_value").notNull(),
  reward: text("reward").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const challengeParticipants = pgTable("challenge_participants", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  challengeId: varchar("challenge_id").references(() => teamChallenges.id, { onDelete: "cascade" }).notNull(),
  userId: varchar("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  joinedAt: timestamp("joined_at").defaultNow(),
  progress: integer("progress").default(0),
}, (table) => [
  unique().on(table.challengeId, table.userId),
]);

// Gamification relations
export const badgesRelations = relations(badges, ({ many }) => ({
  userBadges: many(userBadges),
}));

export const userBadgesRelations = relations(userBadges, ({ one }) => ({
  user: one(users, { fields: [userBadges.userId], references: [users.id] }),
  badge: one(badges, { fields: [userBadges.badgeId], references: [badges.id] }),
}));

export const streakDataRelations = relations(streakData, ({ one }) => ({
  user: one(users, { fields: [streakData.userId], references: [users.id] }),
}));

export const habitsRelations = relations(habits, ({ one }) => ({
  user: one(users, { fields: [habits.userId], references: [users.id] }),
}));

export const simulationScenariosRelations = relations(simulationScenarios, ({ many }) => ({
  results: many(simulationResults),
}));

export const simulationResultsRelations = relations(simulationResults, ({ one }) => ({
  user: one(users, { fields: [simulationResults.userId], references: [users.id] }),
  scenario: one(simulationScenarios, { fields: [simulationResults.scenarioId], references: [simulationScenarios.id] }),
}));

export const teamChallengesRelations = relations(teamChallenges, ({ many }) => ({
  participants: many(challengeParticipants),
}));

export const challengeParticipantsRelations = relations(challengeParticipants, ({ one }) => ({
  challenge: one(teamChallenges, { fields: [challengeParticipants.challengeId], references: [teamChallenges.id] }),
  user: one(users, { fields: [challengeParticipants.userId], references: [users.id] }),
}));

// Gamification types
export type Badge = typeof badges.$inferSelect;
export type UserBadge = typeof userBadges.$inferSelect;
export type StreakData = typeof streakData.$inferSelect;
export type Habit = typeof habits.$inferSelect;
export type SimulationScenario = typeof simulationScenarios.$inferSelect;
export type SimulationResult = typeof simulationResults.$inferSelect;
export type TeamChallenge = typeof teamChallenges.$inferSelect;
export type ChallengeParticipant = typeof challengeParticipants.$inferSelect;

// Gamification insert schemas
export const insertBadgeSchema = createInsertSchema(badges);
export const insertUserBadgeSchema = createInsertSchema(userBadges).omit({
  id: true,
  earnedAt: true,
});
export const insertStreakDataSchema = createInsertSchema(streakData).omit({
  id: true,
  updatedAt: true,
});
export const insertHabitSchema = createInsertSchema(habits).omit({
  id: true,
  createdAt: true,
});
export const insertSimulationResultSchema = createInsertSchema(simulationResults).omit({
  id: true,
  completedAt: true,
});
export const insertTeamChallengeSchema = createInsertSchema(teamChallenges).omit({
  id: true,
  createdAt: true,
});
export const insertChallengeParticipantSchema = createInsertSchema(challengeParticipants).omit({
  id: true,
  joinedAt: true,
});

// Insert schemas for collaboration features
export const insertDiscussionSchema = createInsertSchema(discussions).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertDiscussionReplySchema = createInsertSchema(discussionReplies).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertDiscussionVoteSchema = createInsertSchema(discussionVotes).omit({
  id: true,
  createdAt: true,
});

export const insertPollSchema = createInsertSchema(polls).omit({
  id: true,
  createdAt: true,
});

export const insertPollVoteSchema = createInsertSchema(pollVotes).omit({
  id: true,
  createdAt: true,
});

export const insertPeerRecognitionSchema = createInsertSchema(peerRecognitions).omit({
  id: true,
  createdAt: true,
});

export const insertRecognitionAchievementSchema = createInsertSchema(recognitionAchievements).omit({
  id: true,
  unlockedAt: true,
});

// Leadership Profiles table
export const leadershipProfiles = pgTable("leadership_profiles", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id, { onDelete: "cascade" }).notNull().unique(),
  profileType: varchar("profile_type", { length: 10 }).notNull(), // N/E, E/N, S/W, etc.
  primaryDirection: varchar("primary_direction", { length: 10 }).notNull(), // NORTH, EAST, SOUTH, WEST
  secondaryDirection: varchar("secondary_direction", { length: 10 }).notNull(),
  traits: jsonb("traits").notNull(), // Core traits array
  strengths: jsonb("strengths").notNull(), // Strengths array
  challenges: jsonb("challenges").notNull(), // Challenges array
  naturalTendencies: jsonb("natural_tendencies"), // Natural tendencies array
  stressResponses: jsonb("stress_responses"), // Stress responses array
  growthAreas: jsonb("growth_areas"), // Growth areas array
  communicationStyle: text("communication_style"), // Evolving communication style
  decisionMakingStyle: text("decision_making_style").notNull(),
  leadershipPhilosophy: text("leadership_philosophy"), // Evolving leadership philosophy
  overallImpact: text("overall_impact").notNull(),
  assessmentScore: integer("assessment_score").default(0),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// 360-Degree Assessments table
export const assessments = pgTable("assessments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  subjectUserId: varchar("subject_user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  assessorUserId: varchar("assessor_user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  assessmentType: varchar("assessment_type", { length: 20 }).notNull(), // 'self', 'peer', 'supervisor'
  moduleId: varchar("module_id").references(() => modules.id),
  teamId: varchar("team_id").references(() => teams.id, { onDelete: "cascade" }),
  competencyScores: jsonb("competency_scores").notNull(), // Object with competency ratings
  narrativeFeedback: text("narrative_feedback"),
  isAnonymous: boolean("is_anonymous").default(true),
  status: varchar("status", { length: 20 }).default("pending"), // 'pending', 'completed', 'expired'
  createdAt: timestamp("created_at").defaultNow(),
  completedAt: timestamp("completed_at"),
});

// User Analytics table for enhanced tracking
export const userAnalytics = pgTable("user_analytics", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id, { onDelete: "cascade" }).notNull().unique(),
  loginStreak: integer("login_streak").default(0),
  longestStreak: integer("longest_streak").default(0),
  totalModulesCompleted: integer("total_modules_completed").default(0),
  totalTimeSpent: integer("total_time_spent").default(0), // in minutes
  reflectionEntries: integer("reflection_entries").default(0),
  peerInteractions: integer("peer_interactions").default(0),
  achievementPoints: integer("achievement_points").default(0),
  lastLoginDate: timestamp("last_login_date"),
  learningVelocity: integer("learning_velocity").default(0), // modules per week
  engagementScore: integer("engagement_score").default(0),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// ROOTED Reflection Entries table
export const reflectionEntries = pgTable("reflection_entries", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  moduleId: varchar("module_id").references(() => modules.id),
  teamId: varchar("team_id").references(() => teams.id, { onDelete: "cascade" }),
  chapterNumber: integer("chapter_number").notNull(), // ROOTED chapter 1-8
  storyPrompt: text("story_prompt").notNull(),
  seedCard: jsonb("seed_card"), // Seed card data and reflection
  soilCard: jsonb("soil_card"), // Soil card data and reflection
  waterCard: jsonb("water_card"), // Water card data and reflection
  personalReflection: text("personal_reflection"),
  sharedInsights: text("shared_insights"), // Insights shared with team
  starPhase: varchar("star_phase", { length: 20 }), // 'sensing', 'tracking', 'aligning', 'restoring'
  emotionalResonance: integer("emotional_resonance").default(0), // 1-10 scale
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Team Compatibility Analysis table
export const teamCompatibility = pgTable("team_compatibility", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  teamId: varchar("team_id").references(() => teams.id, { onDelete: "cascade" }).notNull().unique(),
  profileDistribution: jsonb("profile_distribution").notNull(), // Count of each profile type
  synergyScore: integer("synergy_score").default(0), // Overall team synergy rating
  frictionPoints: jsonb("friction_points"), // Identified friction areas
  recommendations: jsonb("recommendations"), // Team balancing recommendations
  balanceIndex: integer("balance_index").default(0), // Team balance score
  communicationStyle: varchar("communication_style", { length: 50 }), // Dominant communication pattern
  decisionMakingApproach: varchar("decision_making_approach", { length: 50 }),
  lastAnalyzed: timestamp("last_analyzed").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Team Rituals table for custom ceremonies with STAR Compass integration
export const teamRituals = pgTable("team_rituals", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  teamId: varchar("team_id").references(() => teams.id, { onDelete: "cascade" }).notNull(),
  createdBy: varchar("created_by").references(() => users.id, { onDelete: "cascade" }).notNull(),
  name: varchar("name", { length: 100 }).notNull(),
  description: text("description"),
  type: varchar("type", { length: 50 }).notNull(), // 'weekly_checkin', 'project_kickoff', 'retrospective', 'celebration', 'custom'
  frequency: varchar("frequency", { length: 20 }), // 'daily', 'weekly', 'bi-weekly', 'monthly', 'project-based', 'one-time'
  duration: integer("duration").default(30), // in minutes
  starCompassPhase: varchar("star_compass_phase", { length: 20 }), // 'sensing', 'tracking', 'aligning', 'restoring', 'all'
  ceremonyStructure: jsonb("ceremony_structure").notNull(), // Array of ceremony steps with timings and activities
  rootedIntegration: jsonb("rooted_integration"), // Integration with ROOTED story prompts
  requiredRoles: jsonb("required_roles"), // Required STAR Compass profile types for effectiveness
  adaptiveElements: jsonb("adaptive_elements"), // Elements that adapt based on team profile distribution
  effectivenessMetrics: jsonb("effectiveness_metrics"), // Metrics to track (engagement, clarity, action_items, etc.)
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Ritual Sessions table for tracking individual ritual executions
export const ritualSessions = pgTable("ritual_sessions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  ritualId: varchar("ritual_id").references(() => teamRituals.id, { onDelete: "cascade" }).notNull(),
  teamId: varchar("team_id").references(() => teams.id, { onDelete: "cascade" }).notNull(),
  facilitatorId: varchar("facilitator_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  scheduledStart: timestamp("scheduled_start").notNull(),
  actualStart: timestamp("actual_start"),
  actualEnd: timestamp("actual_end"),
  actualDuration: integer("actual_duration"), // in minutes
  attendanceCount: integer("attendance_count").default(0),
  profileDistribution: jsonb("profile_distribution"), // Distribution of STAR Compass profiles present
  ceremonyAdaptations: jsonb("ceremony_adaptations"), // How ceremony was adapted for this session
  facilitatorNotes: text("facilitator_notes"),
  actionItems: jsonb("action_items"), // Action items generated during the ritual
  status: varchar("status", { length: 20 }).default("scheduled"), // 'scheduled', 'in_progress', 'completed', 'cancelled'
  effectivenessScore: integer("effectiveness_score"), // 1-10 rating from participants
  qualityMetrics: jsonb("quality_metrics"), // Engagement, clarity, productivity scores
  createdAt: timestamp("created_at").defaultNow(),
  completedAt: timestamp("completed_at"),
});

// Ritual Participants table for tracking individual participation and effectiveness
export const ritualParticipants = pgTable("ritual_participants", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  sessionId: varchar("session_id").references(() => ritualSessions.id, { onDelete: "cascade" }).notNull(),
  userId: varchar("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  role: varchar("role", { length: 30 }).default("participant"), // 'facilitator', 'participant', 'observer'
  joinedAt: timestamp("joined_at"),
  leftAt: timestamp("left_at"),
  participationLevel: integer("participation_level"), // 1-5 engagement rating
  contributionScore: integer("contribution_score"), // 1-5 contribution quality
  personalEffectiveness: integer("personal_effectiveness"), // 1-5 how effective for this individual
  feedbackProvided: text("feedback_provided"),
  insights: jsonb("insights"), // Personal insights gained from the ritual
  starCompassResponse: jsonb("star_compass_response"), // How they responded based on their profile
  followUpCommitments: jsonb("follow_up_commitments"), // Personal commitments made
  createdAt: timestamp("created_at").defaultNow(),
}, (table) => [
  unique().on(table.sessionId, table.userId),
]);

// Ritual Templates table for pre-built ceremony templates with STAR Compass methodology
export const ritualTemplates = pgTable("ritual_templates", {
  id: varchar("id").primaryKey(),
  name: varchar("name", { length: 100 }).notNull(),
  category: varchar("category", { length: 50 }).notNull(), // 'team_building', 'decision_making', 'reflection', 'planning', 'celebration'
  description: text("description").notNull(),
  recommendedFor: jsonb("recommended_for"), // Array of team compositions/situations this works best for
  starCompassFocus: varchar("star_compass_focus", { length: 20 }), // Primary STAR Compass phase this addresses
  ceremonyStructure: jsonb("ceremony_structure").notNull(),
  estimatedDuration: integer("estimated_duration").notNull(), // in minutes
  minParticipants: integer("min_participants").default(2),
  maxParticipants: integer("max_participants").default(12),
  facilitationLevel: varchar("facilitation_level", { length: 20 }), // 'beginner', 'intermediate', 'advanced'
  requiredMaterials: jsonb("required_materials"), // Any materials needed
  adaptationGuidelines: jsonb("adaptation_guidelines"), // How to adapt for different team compositions
  effectivenessResearch: text("effectiveness_research"), // Research or reasoning behind this template
  usageCount: integer("usage_count").default(0),
  averageRating: integer("average_rating").default(0),
  isPublic: boolean("is_public").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Relations for leadership profile tables
export const leadershipProfilesRelations = relations(leadershipProfiles, ({ one }) => ({
  user: one(users, { fields: [leadershipProfiles.userId], references: [users.id] }),
}));

export const assessmentsRelations = relations(assessments, ({ one }) => ({
  subjectUser: one(users, { fields: [assessments.subjectUserId], references: [users.id] }),
  assessorUser: one(users, { fields: [assessments.assessorUserId], references: [users.id] }),
  module: one(modules, { fields: [assessments.moduleId], references: [modules.id] }),
  team: one(teams, { fields: [assessments.teamId], references: [teams.id] }),
}));

export const userAnalyticsRelations = relations(userAnalytics, ({ one }) => ({
  user: one(users, { fields: [userAnalytics.userId], references: [users.id] }),
}));

export const reflectionEntriesRelations = relations(reflectionEntries, ({ one }) => ({
  user: one(users, { fields: [reflectionEntries.userId], references: [users.id] }),
  module: one(modules, { fields: [reflectionEntries.moduleId], references: [modules.id] }),
  team: one(teams, { fields: [reflectionEntries.teamId], references: [teams.id] }),
}));

export const teamCompatibilityRelations = relations(teamCompatibility, ({ one }) => ({
  team: one(teams, { fields: [teamCompatibility.teamId], references: [teams.id] }),
}));

// Relations for team ritual tables
export const teamRitualsRelations = relations(teamRituals, ({ one, many }) => ({
  team: one(teams, { fields: [teamRituals.teamId], references: [teams.id] }),
  creator: one(users, { fields: [teamRituals.createdBy], references: [users.id] }),
  sessions: many(ritualSessions),
}));

export const ritualSessionsRelations = relations(ritualSessions, ({ one, many }) => ({
  ritual: one(teamRituals, { fields: [ritualSessions.ritualId], references: [teamRituals.id] }),
  team: one(teams, { fields: [ritualSessions.teamId], references: [teams.id] }),
  facilitator: one(users, { fields: [ritualSessions.facilitatorId], references: [users.id] }),
  participants: many(ritualParticipants),
}));

export const ritualParticipantsRelations = relations(ritualParticipants, ({ one }) => ({
  session: one(ritualSessions, { fields: [ritualParticipants.sessionId], references: [ritualSessions.id] }),
  user: one(users, { fields: [ritualParticipants.userId], references: [users.id] }),
}));

// Types for leadership profile tables
export type LeadershipProfile = typeof leadershipProfiles.$inferSelect;
export type InsertLeadershipProfile = typeof leadershipProfiles.$inferInsert;
export type Assessment = typeof assessments.$inferSelect;
export type InsertAssessment = typeof assessments.$inferInsert;
export type UserAnalytics = typeof userAnalytics.$inferSelect;
export type InsertUserAnalytics = typeof userAnalytics.$inferInsert;
export type ReflectionEntry = typeof reflectionEntries.$inferSelect;
export type InsertReflectionEntry = typeof reflectionEntries.$inferInsert;
export type TeamCompatibility = typeof teamCompatibility.$inferSelect;
export type InsertTeamCompatibility = typeof teamCompatibility.$inferInsert;
export type TeamRitual = typeof teamRituals.$inferSelect;
export type InsertTeamRitual = typeof teamRituals.$inferInsert;
export type RitualSession = typeof ritualSessions.$inferSelect;
export type InsertRitualSession = typeof ritualSessions.$inferInsert;
export type RitualParticipant = typeof ritualParticipants.$inferSelect;
export type InsertRitualParticipant = typeof ritualParticipants.$inferInsert;
export type RitualTemplate = typeof ritualTemplates.$inferSelect;
export type InsertRitualTemplate = typeof ritualTemplates.$inferInsert;

// Insert schemas for leadership profile features
export const insertLeadershipProfileSchema = createInsertSchema(leadershipProfiles).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertAssessmentSchema = createInsertSchema(assessments).omit({
  id: true,
  createdAt: true,
  completedAt: true,
});

export const insertUserAnalyticsSchema = createInsertSchema(userAnalytics).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertReflectionEntrySchema = createInsertSchema(reflectionEntries).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertTeamCompatibilitySchema = createInsertSchema(teamCompatibility).omit({
  id: true,
  lastAnalyzed: true,
  updatedAt: true,
});

// Insert schemas for team ritual tables
export const insertTeamRitualSchema = createInsertSchema(teamRituals).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertRitualSessionSchema = createInsertSchema(ritualSessions).omit({
  id: true,
  createdAt: true,
  completedAt: true,
});

export const insertRitualParticipantSchema = createInsertSchema(ritualParticipants).omit({
  id: true,
  createdAt: true,
});

export const insertRitualTemplateSchema = createInsertSchema(ritualTemplates).omit({
  createdAt: true,
  updatedAt: true,
  usageCount: true,
  averageRating: true,
});

// Types for team collaboration tables
export type TeamActivityContribution = typeof teamActivityContributions.$inferSelect;
export type InsertTeamActivityContribution = typeof teamActivityContributions.$inferInsert;
export type TeamReflection = typeof teamReflections.$inferSelect;
export type InsertTeamReflection = typeof teamReflections.$inferInsert;
export type ModulePDFExport = typeof modulePDFExports.$inferSelect;
export type InsertModulePDFExport = typeof modulePDFExports.$inferInsert;

// Insert schemas for team collaboration features
export const insertTeamActivityContributionSchema = createInsertSchema(teamActivityContributions).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertTeamReflectionSchema = createInsertSchema(teamReflections).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertModulePDFExportSchema = createInsertSchema(modulePDFExports).omit({
  id: true,
  createdAt: true,
});

// ===== PHASE 5: ADVANCED INNOVATION FEATURES =====

// Time Capsule System for future message delivery and goal tracking
export const timeCapsules = pgTable("time_capsules", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  type: varchar("type", { length: 50 }).notNull(), // 'future_message', 'goal_tracker', 'milestone_celebration', 'growth_documentation'
  title: varchar("title", { length: 200 }).notNull(),
  content: text("content").notNull(),
  recipientId: varchar("recipient_id").references(() => users.id, { onDelete: "cascade" }), // can be self or others
  teamId: varchar("team_id").references(() => teams.id, { onDelete: "cascade" }),
  moduleId: varchar("module_id").references(() => modules.id),
  scheduledFor: timestamp("scheduled_for").notNull(),
  deliveredAt: timestamp("delivered_at"),
  isDelivered: boolean("is_delivered").default(false),
  deliveryMethod: varchar("delivery_method", { length: 50 }).default("platform"), // 'platform', 'email'
  attachments: jsonb("attachments"), // Store file references, images, etc.
  goalData: jsonb("goal_data"), // For goal tracking - targets, progress, milestones
  celebrationData: jsonb("celebration_data"), // For milestone celebrations
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Leadership Canvas Builder for visual leadership style mapping
export const leadershipCanvases = pgTable("leadership_canvases", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  title: varchar("title", { length: 200 }).notNull(),
  description: text("description"),
  canvasType: varchar("canvas_type", { length: 50 }).notNull(), // 'personal', 'team_comparison', 'development_plan'
  canvasData: jsonb("canvas_data").notNull(), // Visual elements, positioning, connections
  visualStyle: jsonb("visual_style"), // Colors, layout preferences, themes
  developmentGoals: jsonb("development_goals"), // Personal development planning data
  teamId: varchar("team_id").references(() => teams.id, { onDelete: "cascade" }),
  isSharedWithTeam: boolean("is_shared_with_team").default(false),
  sharedAt: timestamp("shared_at"),
  version: integer("version").default(1),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Predictive Team Dynamics for communication pattern analysis
export const teamDynamicsAnalysis = pgTable("team_dynamics_analysis", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  teamId: varchar("team_id").references(() => teams.id, { onDelete: "cascade" }).notNull(),
  analysisDate: timestamp("analysis_date").defaultNow(),
  communicationPatterns: jsonb("communication_patterns").notNull(), // Interaction frequency, response times, etc.
  frictionIndicators: jsonb("friction_indicators"), // Early warning signs, conflict patterns
  collaborationMetrics: jsonb("collaboration_metrics"), // Team effectiveness scores
  personalityDynamics: jsonb("personality_dynamics"), // Leadership profile interactions
  riskLevel: varchar("risk_level", { length: 20 }).notNull(), // 'low', 'medium', 'high'
  recommendations: jsonb("recommendations"), // Proactive intervention suggestions
  automatedInsights: jsonb("automated_insights"), // AI-generated insights
  accuracy: integer("accuracy").default(0), // Prediction accuracy score
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Team Interaction Tracking for predictive analysis
export const teamInteractions = pgTable("team_interactions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  teamId: varchar("team_id").references(() => teams.id, { onDelete: "cascade" }).notNull(),
  fromUserId: varchar("from_user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  toUserId: varchar("to_user_id").references(() => users.id, { onDelete: "cascade" }),
  interactionType: varchar("interaction_type", { length: 50 }).notNull(), // 'message', 'collaboration', 'feedback', 'recognition'
  moduleId: varchar("module_id").references(() => modules.id),
  sentiment: varchar("sentiment", { length: 20 }), // 'positive', 'neutral', 'negative'
  responseTime: integer("response_time"), // in minutes
  engagementLevel: integer("engagement_level"), // 1-10 scale
  contextData: jsonb("context_data"), // Additional interaction context
  timestamp: timestamp("timestamp").defaultNow(),
});

// Cultural Context System for global perspective sharing
export const culturalContexts = pgTable("cultural_contexts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  country: varchar("country", { length: 100 }),
  region: varchar("region", { length: 100 }),
  cultureIdentifier: varchar("culture_identifier", { length: 100 }),
  languagePreferences: jsonb("language_preferences"), // Primary and secondary languages
  culturalValues: jsonb("cultural_values"), // Hofstede dimensions, values, etc.
  leadershipStyles: jsonb("leadership_styles"), // Cultural leadership preferences
  communicationNorms: jsonb("communication_norms"), // Cultural communication patterns
  sharedPerspectives: jsonb("shared_perspectives"), // User-contributed cultural insights
  moduleAdaptations: jsonb("module_adaptations"), // How modules are adapted for culture
  isPublic: boolean("is_public").default(false),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Enhanced ROOTED System - Digital Cards
export const rootedCards = pgTable("rooted_cards", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  cardType: varchar("card_type", { length: 20 }).notNull(), // 'seed', 'soil', 'water'
  category: varchar("category", { length: 50 }).notNull(), // Sub-categories within each type
  title: varchar("title", { length: 200 }).notNull(),
  description: text("description").notNull(),
  promptText: text("prompt_text").notNull(),
  storyPrompts: jsonb("story_prompts"), // Associated story prompts
  starCompassAlignment: varchar("star_compass_alignment", { length: 50 }), // 'sensing', 'tracking', 'aligning', 'restoring'
  moduleIds: jsonb("module_ids"), // Which modules this card relates to
  visualElements: jsonb("visual_elements"), // Card design, colors, imagery
  difficultyLevel: integer("difficulty_level").default(1), // 1-5 scale
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

// User interactions with ROOTED cards
export const userRootedSessions = pgTable("user_rooted_sessions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  sessionType: varchar("session_type", { length: 50 }).notNull(), // 'individual', 'team', 'guided'
  teamId: varchar("team_id").references(() => teams.id, { onDelete: "cascade" }),
  moduleId: varchar("module_id").references(() => modules.id),
  cardsUsed: jsonb("cards_used").notNull(), // Array of card IDs used in session
  responses: jsonb("responses").notNull(), // User responses to card prompts
  insights: jsonb("insights"), // Generated insights from the session
  starCompassWorkflow: jsonb("star_compass_workflow"), // STAR workflow tracking
  duration: integer("duration"), // Session duration in minutes
  completionStatus: varchar("completion_status", { length: 20 }).default("in_progress"),
  createdAt: timestamp("created_at").defaultNow(),
  completedAt: timestamp("completed_at"),
});

// Learning Analytics for advanced insights
export const learningAnalytics = pgTable("learning_analytics", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  teamId: varchar("team_id").references(() => teams.id, { onDelete: "cascade" }),
  analyticsType: varchar("analytics_type", { length: 50 }).notNull(), // 'learning_path', 'competency_growth', 'engagement_pattern'
  timeframe: varchar("timeframe", { length: 20 }).notNull(), // 'daily', 'weekly', 'monthly', 'quarterly'
  dataPoints: jsonb("data_points").notNull(), // Analytical data points
  insights: jsonb("insights"), // Generated insights from data
  recommendations: jsonb("recommendations"), // Smart learning path suggestions
  predictionAccuracy: integer("prediction_accuracy"), // How accurate predictions were
  trendAnalysis: jsonb("trend_analysis"), // Learning trend analysis
  comparisonData: jsonb("comparison_data"), // Comparison with peers/benchmarks
  generatedAt: timestamp("generated_at").defaultNow(),
  validUntil: timestamp("valid_until"),
});

// Smart Learning Recommendations
export const learningRecommendations = pgTable("learning_recommendations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  recommendationType: varchar("recommendation_type", { length: 50 }).notNull(), // 'next_module', 'skill_development', 'peer_connection'
  priority: varchar("priority", { length: 20 }).notNull(), // 'high', 'medium', 'low'
  title: varchar("title", { length: 200 }).notNull(),
  description: text("description").notNull(),
  actionableSteps: jsonb("actionable_steps"), // Specific steps to take
  moduleIds: jsonb("module_ids"), // Recommended modules
  timeEstimate: integer("time_estimate"), // Estimated time in minutes
  difficultyLevel: integer("difficulty_level"), // 1-5 scale
  reasoning: text("reasoning"), // Why this recommendation was made
  basedOnData: jsonb("based_on_data"), // What data influenced this recommendation
  isAccepted: boolean("is_accepted"),
  acceptedAt: timestamp("accepted_at"),
  completedAt: timestamp("completed_at"),
  createdAt: timestamp("created_at").defaultNow(),
  expiresAt: timestamp("expires_at"),
});

// Extended User Profiles for Phase 5 features
export const extendedUserProfiles = pgTable("extended_user_profiles", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id, { onDelete: "cascade" }).notNull().unique(),
  learningAnalytics: jsonb("learning_analytics"), // Advanced learning analytics data
  predictionPreferences: jsonb("prediction_preferences"), // How user wants predictive features
  timeCapsuleSettings: jsonb("time_capsule_settings"), // Time capsule preferences
  canvasPreferences: jsonb("canvas_preferences"), // Leadership canvas preferences
  culturalProfile: jsonb("cultural_profile"), // Enhanced cultural information
  rootedJourneyData: jsonb("rooted_journey_data"), // ROOTED system progress and insights
  aiInsightsEnabled: boolean("ai_insights_enabled").default(true),
  predictiveAnalyticsEnabled: boolean("predictive_analytics_enabled").default(true),
  globalPerspectiveSharing: boolean("global_perspective_sharing").default(false),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// PWA Enhancement - Offline Data Sync
export const offlineDataSync = pgTable("offline_data_sync", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  dataType: varchar("data_type", { length: 50 }).notNull(), // 'module_content', 'progress', 'notes', 'discussions'
  entityId: varchar("entity_id").notNull(), // ID of the synced entity
  actionType: varchar("action_type", { length: 20 }).notNull(), // 'create', 'update', 'delete'
  data: jsonb("data").notNull(), // The actual data to sync
  syncStatus: varchar("sync_status", { length: 20 }).default("pending"), // 'pending', 'synced', 'failed'
  createdOffline: boolean("created_offline").default(false),
  offlineTimestamp: timestamp("offline_timestamp").notNull(),
  syncedAt: timestamp("synced_at"),
  retryCount: integer("retry_count").default(0),
  errorMessage: text("error_message"),
});

// Phase 5 Advanced Features Relations
export const timeCapsulesRelations = relations(timeCapsules, ({ one }) => ({
  user: one(users, { fields: [timeCapsules.userId], references: [users.id] }),
  recipient: one(users, { fields: [timeCapsules.recipientId], references: [users.id] }),
  team: one(teams, { fields: [timeCapsules.teamId], references: [teams.id] }),
  module: one(modules, { fields: [timeCapsules.moduleId], references: [modules.id] }),
}));

export const leadershipCanvasesRelations = relations(leadershipCanvases, ({ one }) => ({
  user: one(users, { fields: [leadershipCanvases.userId], references: [users.id] }),
  team: one(teams, { fields: [leadershipCanvases.teamId], references: [teams.id] }),
}));

export const teamDynamicsAnalysisRelations = relations(teamDynamicsAnalysis, ({ one }) => ({
  team: one(teams, { fields: [teamDynamicsAnalysis.teamId], references: [teams.id] }),
}));

export const teamInteractionsRelations = relations(teamInteractions, ({ one }) => ({
  team: one(teams, { fields: [teamInteractions.teamId], references: [teams.id] }),
  fromUser: one(users, { fields: [teamInteractions.fromUserId], references: [users.id] }),
  toUser: one(users, { fields: [teamInteractions.toUserId], references: [users.id] }),
  module: one(modules, { fields: [teamInteractions.moduleId], references: [modules.id] }),
}));

export const culturalContextsRelations = relations(culturalContexts, ({ one }) => ({
  user: one(users, { fields: [culturalContexts.userId], references: [users.id] }),
}));

export const userRootedSessionsRelations = relations(userRootedSessions, ({ one }) => ({
  user: one(users, { fields: [userRootedSessions.userId], references: [users.id] }),
  team: one(teams, { fields: [userRootedSessions.teamId], references: [teams.id] }),
  module: one(modules, { fields: [userRootedSessions.moduleId], references: [modules.id] }),
}));

export const learningAnalyticsRelations = relations(learningAnalytics, ({ one }) => ({
  user: one(users, { fields: [learningAnalytics.userId], references: [users.id] }),
  team: one(teams, { fields: [learningAnalytics.teamId], references: [teams.id] }),
}));

export const learningRecommendationsRelations = relations(learningRecommendations, ({ one }) => ({
  user: one(users, { fields: [learningRecommendations.userId], references: [users.id] }),
}));

export const extendedUserProfilesRelations = relations(extendedUserProfiles, ({ one }) => ({
  user: one(users, { fields: [extendedUserProfiles.userId], references: [users.id] }),
}));

export const offlineDataSyncRelations = relations(offlineDataSync, ({ one }) => ({
  user: one(users, { fields: [offlineDataSync.userId], references: [users.id] }),
}));

// Phase 5 Advanced Features Types
export type TimeCapsule = typeof timeCapsules.$inferSelect;
export type InsertTimeCapsule = typeof timeCapsules.$inferInsert;

export type LeadershipCanvas = typeof leadershipCanvases.$inferSelect;
export type InsertLeadershipCanvas = typeof leadershipCanvases.$inferInsert;

export type TeamDynamicsAnalysis = typeof teamDynamicsAnalysis.$inferSelect;
export type InsertTeamDynamicsAnalysis = typeof teamDynamicsAnalysis.$inferInsert;

export type TeamInteraction = typeof teamInteractions.$inferSelect;
export type InsertTeamInteraction = typeof teamInteractions.$inferInsert;

export type CulturalContext = typeof culturalContexts.$inferSelect;
export type InsertCulturalContext = typeof culturalContexts.$inferInsert;

export type RootedCard = typeof rootedCards.$inferSelect;
export type InsertRootedCard = typeof rootedCards.$inferInsert;

export type UserRootedSession = typeof userRootedSessions.$inferSelect;
export type InsertUserRootedSession = typeof userRootedSessions.$inferInsert;

export type LearningAnalytics = typeof learningAnalytics.$inferSelect;
export type InsertLearningAnalytics = typeof learningAnalytics.$inferInsert;

export type LearningRecommendation = typeof learningRecommendations.$inferSelect;
export type InsertLearningRecommendation = typeof learningRecommendations.$inferInsert;

export type ExtendedUserProfile = typeof extendedUserProfiles.$inferSelect;
export type InsertExtendedUserProfile = typeof extendedUserProfiles.$inferInsert;

export type OfflineDataSync = typeof offlineDataSync.$inferSelect;
export type InsertOfflineDataSync = typeof offlineDataSync.$inferInsert;

// Insert schemas for Phase 5 features
export const insertTimeCapsuleSchema = createInsertSchema(timeCapsules).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  deliveredAt: true,
  isDelivered: true,
});

export const insertLeadershipCanvasSchema = createInsertSchema(leadershipCanvases).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  sharedAt: true,
  version: true,
});

export const insertTeamDynamicsAnalysisSchema = createInsertSchema(teamDynamicsAnalysis).omit({
  id: true,
  analysisDate: true,
  updatedAt: true,
});

export const insertTeamInteractionSchema = createInsertSchema(teamInteractions).omit({
  id: true,
  timestamp: true,
});

export const insertCulturalContextSchema = createInsertSchema(culturalContexts).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertRootedCardSchema = createInsertSchema(rootedCards).omit({
  id: true,
  createdAt: true,
});

export const insertUserRootedSessionSchema = createInsertSchema(userRootedSessions).omit({
  id: true,
  createdAt: true,
  completedAt: true,
});

export const insertLearningAnalyticsSchema = createInsertSchema(learningAnalytics).omit({
  id: true,
  generatedAt: true,
});

export const insertLearningRecommendationSchema = createInsertSchema(learningRecommendations).omit({
  id: true,
  createdAt: true,
  acceptedAt: true,
  completedAt: true,
});

export const insertExtendedUserProfileSchema = createInsertSchema(extendedUserProfiles).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertOfflineDataSyncSchema = createInsertSchema(offlineDataSync).omit({
  id: true,
  syncedAt: true,
});

import {
  users,
  teams,
  teamMembers,
  units,
  modules,
  userProgress,
  teamProgress,
  notes,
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
} from "@shared/schema";
import { db } from './db';
import { eq, and, desc, sql } from 'drizzle-orm';
import bcrypt from 'bcrypt';

export interface IStorage {
  // User management
  createUser(data: InsertUser): Promise<User>;
  getUserById(id: string): Promise<User | null>;
  getUserByEmail(email: string): Promise<User | null>;
  getUserByUsername(username: string): Promise<User | null>;
  updateUser(id: string, data: Partial<User>): Promise<User | null>;
  validatePassword(password: string, hashedPassword: string): Promise<boolean>;
  updateUserPassword(id: string, newPassword: string): Promise<void>;
  
  // Team management
  createTeam(data: InsertTeam): Promise<Team>;
  getTeamById(id: string): Promise<Team | null>;
  getTeamByCode(code: string): Promise<Team | null>;
  getUserTeams(userId: string): Promise<Team[]>;
  addTeamMember(data: InsertTeamMember): Promise<TeamMember>;
  getTeamMembers(teamId: string): Promise<User[]>;
  removeTeamMember(teamId: string, userId: string): Promise<void>;
  
  // Unit and Module management
  getAllUnits(): Promise<Unit[]>;
  getUnitById(id: string): Promise<Unit | null>;
  getModulesByUnit(unitId: string): Promise<Module[]>;
  getModuleById(id: string): Promise<Module | null>;
  
  // Progress tracking
  getUserProgress(userId: string, moduleId?: string): Promise<UserProgress[]>;
  updateUserProgress(userId: string, moduleId: string, data: Partial<UserProgress>): Promise<UserProgress>;
  getTeamProgress(teamId: string, moduleId?: string): Promise<TeamProgress[]>;
  updateTeamProgress(teamId: string, moduleId: string): Promise<void>;
  
  // Notes
  createNote(data: InsertNote): Promise<Note>;
  getUserNotes(userId: string, moduleId?: string): Promise<Note[]>;
  updateNote(id: string, content: string): Promise<Note | null>;
  deleteNote(id: string): Promise<void>;
  
  // Authentication
  createPasswordResetToken(userId: string): Promise<string>;
  getUserByResetToken(token: string): Promise<User | null>;
  clearPasswordResetToken(userId: string): Promise<void>;
}

class Storage implements IStorage {
  async createUser(data: InsertUser): Promise<User> {
    const hashedPassword = await bcrypt.hash(data.password, 10);
    const [user] = await db.insert(users).values({
      ...data,
      password: hashedPassword,
    }).returning();
    return user;
  }

  async getUserById(id: string): Promise<User | null> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || null;
  }

  async getUserByEmail(email: string): Promise<User | null> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user || null;
  }

  async getUserByUsername(username: string): Promise<User | null> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || null;
  }

  async updateUser(id: string, data: Partial<User>): Promise<User | null> {
    const [updated] = await db.update(users)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(users.id, id))
      .returning();
    return updated || null;
  }

  async validatePassword(password: string, hashedPassword: string): Promise<boolean> {
    return bcrypt.compare(password, hashedPassword);
  }

  async updateUserPassword(id: string, newPassword: string): Promise<void> {
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    await db.update(users)
      .set({ password: hashedPassword, updatedAt: new Date() })
      .where(eq(users.id, id));
  }

  async createTeam(data: InsertTeam): Promise<Team> {
    const [team] = await db.insert(teams).values(data).returning();
    return team;
  }

  async getTeamById(id: string): Promise<Team | null> {
    const [team] = await db.select().from(teams).where(eq(teams.id, id));
    return team || null;
  }

  async getTeamByCode(code: string): Promise<Team | null> {
    const [team] = await db.select().from(teams).where(eq(teams.code, code));
    return team || null;
  }

  async getUserTeams(userId: string): Promise<Team[]> {
    const result = await db.select({
      team: teams,
    })
    .from(teamMembers)
    .innerJoin(teams, eq(teamMembers.teamId, teams.id))
    .where(eq(teamMembers.userId, userId));
    
    return result.map(r => r.team);
  }

  async addTeamMember(data: InsertTeamMember): Promise<TeamMember> {
    const [member] = await db.insert(teamMembers).values(data).returning();
    return member;
  }

  async getTeamMembers(teamId: string): Promise<User[]> {
    const result = await db.select({
      user: users,
    })
    .from(teamMembers)
    .innerJoin(users, eq(teamMembers.userId, users.id))
    .where(eq(teamMembers.teamId, teamId));
    
    return result.map(r => r.user);
  }

  async removeTeamMember(teamId: string, userId: string): Promise<void> {
    await db.delete(teamMembers)
      .where(and(
        eq(teamMembers.teamId, teamId),
        eq(teamMembers.userId, userId)
      ));
  }

  async getAllUnits(): Promise<Unit[]> {
    return db.select().from(units).orderBy(units.order);
  }

  async getUnitById(id: string): Promise<Unit | null> {
    const [unit] = await db.select().from(units).where(eq(units.id, id));
    return unit || null;
  }

  async getModulesByUnit(unitId: string): Promise<Module[]> {
    return db.select()
      .from(modules)
      .where(eq(modules.unitId, unitId))
      .orderBy(modules.order);
  }

  async getModuleById(id: string): Promise<Module | null> {
    const [module] = await db.select().from(modules).where(eq(modules.id, id));
    return module || null;
  }

  async getUserProgress(userId: string, moduleId?: string): Promise<UserProgress[]> {
    const query = moduleId 
      ? db.select().from(userProgress).where(and(
          eq(userProgress.userId, userId),
          eq(userProgress.moduleId, moduleId)
        ))
      : db.select().from(userProgress).where(eq(userProgress.userId, userId));
    
    return query;
  }

  async updateUserProgress(userId: string, moduleId: string, data: Partial<UserProgress>): Promise<UserProgress> {
    const existing = await db.select()
      .from(userProgress)
      .where(and(
        eq(userProgress.userId, userId),
        eq(userProgress.moduleId, moduleId)
      ));

    if (existing.length > 0) {
      const [updated] = await db.update(userProgress)
        .set({ ...data, updatedAt: new Date() })
        .where(and(
          eq(userProgress.userId, userId),
          eq(userProgress.moduleId, moduleId)
        ))
        .returning();
      return updated;
    } else {
      const [created] = await db.insert(userProgress)
        .values({
          userId,
          moduleId,
          ...data,
        })
        .returning();
      return created;
    }
  }

  async getTeamProgress(teamId: string, moduleId?: string): Promise<TeamProgress[]> {
    const query = moduleId
      ? db.select().from(teamProgress).where(and(
          eq(teamProgress.teamId, teamId),
          eq(teamProgress.moduleId, moduleId)
        ))
      : db.select().from(teamProgress).where(eq(teamProgress.teamId, teamId));
    
    return query;
  }

  async updateTeamProgress(teamId: string, moduleId: string): Promise<void> {
    const memberCount = await db.select({ count: sql<number>`count(*)` })
      .from(teamMembers)
      .where(eq(teamMembers.teamId, teamId));
    
    const completedCount = await db.select({ count: sql<number>`count(*)` })
      .from(userProgress)
      .innerJoin(teamMembers, eq(userProgress.userId, teamMembers.userId))
      .where(and(
        eq(teamMembers.teamId, teamId),
        eq(userProgress.moduleId, moduleId),
        eq(userProgress.completed, true)
      ));

    const existing = await db.select()
      .from(teamProgress)
      .where(and(
        eq(teamProgress.teamId, teamId),
        eq(teamProgress.moduleId, moduleId)
      ));

    if (existing.length > 0) {
      await db.update(teamProgress)
        .set({
          completedMembers: completedCount[0].count,
          totalMembers: memberCount[0].count,
          lastActivity: new Date(),
          updatedAt: new Date(),
        })
        .where(and(
          eq(teamProgress.teamId, teamId),
          eq(teamProgress.moduleId, moduleId)
        ));
    } else {
      await db.insert(teamProgress)
        .values({
          teamId,
          moduleId,
          completedMembers: completedCount[0].count,
          totalMembers: memberCount[0].count,
        });
    }
  }

  async createNote(data: InsertNote): Promise<Note> {
    const [note] = await db.insert(notes).values(data).returning();
    return note;
  }

  async getUserNotes(userId: string, moduleId?: string): Promise<Note[]> {
    const query = moduleId
      ? db.select().from(notes).where(and(
          eq(notes.userId, userId),
          eq(notes.moduleId, moduleId)
        ))
      : db.select().from(notes).where(eq(notes.userId, userId));
    
    return query.orderBy(desc(notes.createdAt));
  }

  async updateNote(id: string, content: string): Promise<Note | null> {
    const [updated] = await db.update(notes)
      .set({ content, updatedAt: new Date() })
      .where(eq(notes.id, id))
      .returning();
    return updated || null;
  }

  async deleteNote(id: string): Promise<void> {
    await db.delete(notes).where(eq(notes.id, id));
  }

  async createPasswordResetToken(userId: string): Promise<string> {
    const token = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
    const expiry = new Date();
    expiry.setHours(expiry.getHours() + 1); // Token expires in 1 hour
    
    await db.update(users)
      .set({
        resetToken: token,
        resetTokenExpiry: expiry,
      })
      .where(eq(users.id, userId));
    
    return token;
  }

  async getUserByResetToken(token: string): Promise<User | null> {
    const [user] = await db.select()
      .from(users)
      .where(and(
        eq(users.resetToken, token),
        sql`${users.resetTokenExpiry} > NOW()`
      ));
    return user || null;
  }

  async clearPasswordResetToken(userId: string): Promise<void> {
    await db.update(users)
      .set({
        resetToken: null,
        resetTokenExpiry: null,
      })
      .where(eq(users.id, userId));
  }
}

// Memory storage implementation (kept for backward compatibility)
class MemStorage implements IStorage {
  private users: Map<string, User> = new Map();
  private teams: Map<string, Team> = new Map();
  private teamMembers: Map<string, TeamMember[]> = new Map();
  private units: Map<string, Unit> = new Map();
  private modules: Map<string, Module> = new Map();
  private userProgress: Map<string, UserProgress[]> = new Map();
  private teamProgress: Map<string, TeamProgress[]> = new Map();
  private notes: Map<string, Note> = new Map();

  constructor() {
    // Initialize with default units and modules
    this.initializeDefaultData();
  }

  private initializeDefaultData() {
    // Add default units
    const defaultUnits: Unit[] = [
      { id: 'north', name: 'NORTH', description: 'Identity & Purpose', color: 'blue', icon: 'Compass', order: 1 },
      { id: 'east', name: 'EAST', description: 'Vision & Innovation', color: 'yellow', icon: 'Sunrise', order: 2 },
      { id: 'south', name: 'SOUTH', description: 'Action & Impact', color: 'red', icon: 'Flame', order: 3 },
      { id: 'west', name: 'WEST', description: 'Reflection & Growth', color: 'purple', icon: 'Moon', order: 4 },
    ];

    defaultUnits.forEach(unit => this.units.set(unit.id, unit));

    // Add default modules for each unit
    const moduleData = [
      { unitId: 'north', count: 8 },
      { unitId: 'east', count: 8 },
      { unitId: 'south', count: 8 },
      { unitId: 'west', count: 8 },
    ];

    moduleData.forEach(({ unitId, count }) => {
      for (let i = 1; i <= count; i++) {
        const moduleId = `${i}.${unitId === 'north' ? 1 : unitId === 'east' ? 2 : unitId === 'south' ? 3 : 4}`;
        const module: Module = {
          id: moduleId,
          unitId,
          title: `Module ${moduleId}`,
          description: `Description for module ${moduleId}`,
          content: {},
          order: i,
          estimatedDuration: 60,
        };
        this.modules.set(moduleId, module);
      }
    });
  }

  async createUser(data: InsertUser): Promise<User> {
    const hashedPassword = await bcrypt.hash(data.password, 10);
    const user: User = {
      id: Math.random().toString(36).substring(7),
      ...data,
      password: hashedPassword,
      profileImageUrl: null,
      hasCompletedLeadershipTest: false,
      leadershipTestScore: null,
      leadershipTestData: null,
      accountStatus: 'active',
      resetToken: null,
      resetTokenExpiry: null,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.users.set(user.id, user);
    return user;
  }

  async getUserById(id: string): Promise<User | null> {
    return this.users.get(id) || null;
  }

  async getUserByEmail(email: string): Promise<User | null> {
    return Array.from(this.users.values()).find(u => u.email === email) || null;
  }

  async getUserByUsername(username: string): Promise<User | null> {
    return Array.from(this.users.values()).find(u => u.username === username) || null;
  }

  async updateUser(id: string, data: Partial<User>): Promise<User | null> {
    const user = this.users.get(id);
    if (!user) return null;
    const updated = { ...user, ...data, updatedAt: new Date() };
    this.users.set(id, updated);
    return updated;
  }

  async validatePassword(password: string, hashedPassword: string): Promise<boolean> {
    return bcrypt.compare(password, hashedPassword);
  }

  async updateUserPassword(id: string, newPassword: string): Promise<void> {
    const user = this.users.get(id);
    if (!user) return;
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedPassword;
    user.updatedAt = new Date();
    this.users.set(id, user);
  }

  async createTeam(data: InsertTeam): Promise<Team> {
    const team: Team = {
      id: Math.random().toString(36).substring(7),
      ...data,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.teams.set(team.id, team);
    return team;
  }

  async getTeamById(id: string): Promise<Team | null> {
    return this.teams.get(id) || null;
  }

  async getTeamByCode(code: string): Promise<Team | null> {
    return Array.from(this.teams.values()).find(t => t.code === code) || null;
  }

  async getUserTeams(userId: string): Promise<Team[]> {
    const teams: Team[] = [];
    this.teamMembers.forEach((members, teamId) => {
      if (members.some(m => m.userId === userId)) {
        const team = this.teams.get(teamId);
        if (team) teams.push(team);
      }
    });
    return teams;
  }

  async addTeamMember(data: InsertTeamMember): Promise<TeamMember> {
    const member: TeamMember = {
      id: Math.random().toString(36).substring(7),
      ...data,
      role: data.role || 'member',
      joinedAt: new Date(),
    };
    const members = this.teamMembers.get(data.teamId) || [];
    members.push(member);
    this.teamMembers.set(data.teamId, members);
    return member;
  }

  async getTeamMembers(teamId: string): Promise<User[]> {
    const members = this.teamMembers.get(teamId) || [];
    const users: User[] = [];
    members.forEach(m => {
      const user = this.users.get(m.userId);
      if (user) users.push(user);
    });
    return users;
  }

  async removeTeamMember(teamId: string, userId: string): Promise<void> {
    const members = this.teamMembers.get(teamId) || [];
    const filtered = members.filter(m => m.userId !== userId);
    this.teamMembers.set(teamId, filtered);
  }

  async getAllUnits(): Promise<Unit[]> {
    return Array.from(this.units.values()).sort((a, b) => a.order - b.order);
  }

  async getUnitById(id: string): Promise<Unit | null> {
    return this.units.get(id) || null;
  }

  async getModulesByUnit(unitId: string): Promise<Module[]> {
    return Array.from(this.modules.values())
      .filter(m => m.unitId === unitId)
      .sort((a, b) => a.order - b.order);
  }

  async getModuleById(id: string): Promise<Module | null> {
    return this.modules.get(id) || null;
  }

  async getUserProgress(userId: string, moduleId?: string): Promise<UserProgress[]> {
    const progress = this.userProgress.get(userId) || [];
    return moduleId ? progress.filter(p => p.moduleId === moduleId) : progress;
  }

  async updateUserProgress(userId: string, moduleId: string, data: Partial<UserProgress>): Promise<UserProgress> {
    const userProgressList = this.userProgress.get(userId) || [];
    const existingIndex = userProgressList.findIndex(p => p.moduleId === moduleId);
    
    if (existingIndex >= 0) {
      userProgressList[existingIndex] = {
        ...userProgressList[existingIndex],
        ...data,
        updatedAt: new Date(),
      };
      this.userProgress.set(userId, userProgressList);
      return userProgressList[existingIndex];
    } else {
      const newProgress: UserProgress = {
        id: Math.random().toString(36).substring(7),
        userId,
        moduleId,
        completed: false,
        completedAt: null,
        timeSpent: 0,
        data: null,
        ...data,
        updatedAt: new Date(),
      };
      userProgressList.push(newProgress);
      this.userProgress.set(userId, userProgressList);
      return newProgress;
    }
  }

  async getTeamProgress(teamId: string, moduleId?: string): Promise<TeamProgress[]> {
    const progress = this.teamProgress.get(teamId) || [];
    return moduleId ? progress.filter(p => p.moduleId === moduleId) : progress;
  }

  async updateTeamProgress(teamId: string, moduleId: string): Promise<void> {
    // Implementation simplified for memory storage
  }

  async createNote(data: InsertNote): Promise<Note> {
    const note: Note = {
      id: Math.random().toString(36).substring(7),
      ...data,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.notes.set(note.id, note);
    return note;
  }

  async getUserNotes(userId: string, moduleId?: string): Promise<Note[]> {
    const notes = Array.from(this.notes.values()).filter(n => n.userId === userId);
    return moduleId ? notes.filter(n => n.moduleId === moduleId) : notes;
  }

  async updateNote(id: string, content: string): Promise<Note | null> {
    const note = this.notes.get(id);
    if (!note) return null;
    note.content = content;
    note.updatedAt = new Date();
    this.notes.set(id, note);
    return note;
  }

  async deleteNote(id: string): Promise<void> {
    this.notes.delete(id);
  }

  async createPasswordResetToken(userId: string): Promise<string> {
    const token = Math.random().toString(36).substring(2, 15);
    const user = this.users.get(userId);
    if (user) {
      user.resetToken = token;
      user.resetTokenExpiry = new Date(Date.now() + 3600000);
      this.users.set(userId, user);
    }
    return token;
  }

  async getUserByResetToken(token: string): Promise<User | null> {
    return Array.from(this.users.values()).find(u => 
      u.resetToken === token && 
      u.resetTokenExpiry && 
      u.resetTokenExpiry > new Date()
    ) || null;
  }

  async clearPasswordResetToken(userId: string): Promise<void> {
    const user = this.users.get(userId);
    if (user) {
      user.resetToken = null;
      user.resetTokenExpiry = null;
      this.users.set(userId, user);
    }
  }
}

// Export both storage implementations
export const dbStorage = new Storage();
export const memStorage = new MemStorage();

// Default to database storage
export const storage = dbStorage;
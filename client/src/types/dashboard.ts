/* ==========================================================================
   DASHBOARD TYPES - Proper TypeScript Interfaces
   ========================================================================== */

export interface User {
  id: string;
  firstName?: string;
  lastName?: string;
  email: string;
  profileImageUrl?: string;
}

export interface Team {
  id: string;
  name: string;
  code: string;
  description?: string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface Unit {
  id: string;
  name: string;
  description: string;
  color: string;
  videoUrl?: string;
  orderIndex: number;
}

export interface TeamMember {
  id: string;
  userId: string;
  teamId: string;
  role: 'admin' | 'member';
  joinedAt: string;
  user: User;
  status: 'online' | 'away' | 'offline';
  currentModule?: string;
}

export interface ProgressData {
  overall: number;
  modulesCompleted: number;
  totalModules: number;
  currentStreak: number;
  totalTimeSpent: number;
}

export interface NotificationItem {
  id: string;
  type: 'team_update' | 'discussion' | 'achievement' | 'reminder';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  metadata?: Record<string, any>;
}

export interface ModalState {
  accessibility: boolean;
  socialShare: boolean;
  notifications: boolean;
  sensoryLessons: boolean;
  microObjectives: boolean;
}
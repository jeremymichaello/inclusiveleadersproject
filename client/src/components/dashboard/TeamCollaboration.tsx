/* ==========================================================================
   TEAM COLLABORATION - Team Workspace and Individual Learning Section
   ========================================================================== */

import { memo } from 'react';
import { Link } from 'wouter';
import { Users } from 'lucide-react';
import { Team, User } from '@/types/dashboard';

interface TeamCollaborationProps {
  teams: Team[];
  user: User | null;
  userInitials: string;
}

const TeamCollaboration = memo(function TeamCollaboration({ teams, user, userInitials }: TeamCollaborationProps) {
  return (
    <section className="relative z-10 py-4">
      <div className="max-w-6xl mx-auto px-4">
        {teams.length > 0 && (
          <div className="luxury-card p-6 fade-in rounded-2xl">
            <div className="grid lg:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <h3 className="font-display text-xl gold-leaf-text mb-3">Team Workspace</h3>
                  <p className="text-sm executive-text mb-4 leading-relaxed">
                    Collaborate with colleagues in real-time. Access shared resources and track collective progress.
                  </p>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-4 luxury-card rounded-lg">
                    <div className="p-2 wood-accent rounded-lg">
                      <Users className="h-4 w-4 text-gold-leaf" />
                    </div>
                    <div>
                      <div className="text-sm font-bold executive-text">Team Code</div>
                      <div className="text-lg font-display gold-leaf-text">{teams[0]?.code}</div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <div className="flex items-center gap-2 luxury-card p-2 rounded-md">
                      <div className="w-2 h-2 bg-gold-leaf rounded-full shadow-lg"></div>
                      <span className="executive-text font-medium text-xs">Active Sessions</span>
                    </div>
                    <div className="flex items-center gap-2 luxury-card p-2 rounded-md">
                      <div className="w-2 h-2 bg-gold-leaf rounded-full shadow-lg"></div>
                      <span className="executive-text font-medium text-xs">Synchronized</span>
                    </div>
                  </div>
                </div>

                <Link href="/team">
                  <button className="executive-button w-full px-6 py-3 text-sm font-semibold rounded-lg">
                    Enter Team Workspace
                  </button>
                </Link>
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="text-lg font-display gold-leaf-text mb-4">Team Members</h4>
                </div>
                
                <div className="space-y-2">
                  <div className="team-member">
                    <div className="team-member-avatar">
                      {userInitials}
                    </div>
                    <div className="team-member-info">
                      <div className="team-member-name">{user?.firstName} {user?.lastName} (You)</div>
                      <div className="team-member-status">Working on Module 1.2</div>
                    </div>
                    <div className="team-member-indicator"></div>
                  </div>
                  
                  {/* Mock additional team members for demonstration */}
                  <div className="team-member opacity-75">
                    <div className="team-member-avatar bg-gradient-to-br from-brand-accent to-brand-info">
                      SJ
                    </div>
                    <div className="team-member-info">
                      <div className="team-member-name">Sarah Johnson</div>
                      <div className="team-member-status">Completed Module 1.1</div>
                    </div>
                    <div className="w-0.75 h-0.75 bg-brand-warning rounded-full"></div>
                  </div>
                  
                  <div className="team-member opacity-75">
                    <div className="team-member-avatar bg-gradient-to-br from-brand-warning to-brand-error">
                      MR
                    </div>
                    <div className="team-member-info">
                      <div className="team-member-name">Michael Rodriguez</div>
                      <div className="team-member-status">Starting Module 1.3</div>
                    </div>
                    <div className="w-0.75 h-0.75 bg-gray-500 rounded-full"></div>
                  </div>
                </div>
                
                <div className="pt-3 border-t border-border-primary">
                  <div className="text-center">
                    <button className="executive-button text-sm px-4 py-2 rounded-lg">
                      Invite Colleagues
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
});

export default TeamCollaboration;
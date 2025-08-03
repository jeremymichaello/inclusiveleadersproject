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
    <section className="relative z-10 section-padding">
      <div className="container-max">
        {teams.length > 0 && (
          <div className="luxury-card p-10 fade-in rounded-3xl">
            <div className="grid lg:grid-cols-2 gap-12">
              <div className="space-y-6">
                <div>
                  <h3 className="font-display text-3xl gold-leaf-text mb-6">Team Workspace</h3>
                  <p className="text-lg executive-text mb-8 leading-relaxed">
                    Collaborate seamlessly with your colleagues in real-time. Access shared resources, participate in discussions, and track collective progress toward leadership excellence.
                  </p>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center gap-4 p-6 luxury-card rounded-xl">
                    <div className="p-3 wood-accent rounded-xl">
                      <Users className="h-6 w-6 text-gold-leaf" />
                    </div>
                    <div>
                      <div className="text-base font-bold executive-text">Team Code</div>
                      <div className="text-2xl font-display gold-leaf-text">{teams[0]?.code}</div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-2 luxury-card p-3 rounded-lg">
                      <div className="w-3 h-3 bg-gold-leaf rounded-full shadow-lg"></div>
                      <span className="executive-text font-medium">Active Sessions</span>
                    </div>
                    <div className="flex items-center gap-2 luxury-card p-3 rounded-lg">
                      <div className="w-3 h-3 bg-gold-leaf rounded-full shadow-lg"></div>
                      <span className="executive-text font-medium">Synchronized Progress</span>
                    </div>
                  </div>
                </div>

                <Link href="/team">
                  <button className="executive-button w-full sm:w-auto px-10 py-4 text-lg font-semibold rounded-xl">
                    Enter Team Workspace
                  </button>
                </Link>
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="text-2xl font-display gold-leaf-text mb-8">Team Members</h4>
                </div>
                
                <div className="space-y-3">
                  <div className="team-member">
                    <div className="team-member-avatar">
                      {userInitials}
                    </div>
                    <div className="team-member-info">
                      <div className="team-member-name">{user?.firstName} {user?.lastName} (You)</div>
                      <div className="team-member-status">Working on Module 1.2 - Contextual Embedding</div>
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
                      <div className="team-member-status">Completed Module 1.1 - Self-Assessment</div>
                    </div>
                    <div className="w-0.75 h-0.75 bg-brand-warning rounded-full"></div>
                  </div>
                  
                  <div className="team-member opacity-75">
                    <div className="team-member-avatar bg-gradient-to-br from-brand-warning to-brand-error">
                      MR
                    </div>
                    <div className="team-member-info">
                      <div className="team-member-name">Michael Rodriguez</div>
                      <div className="team-member-status">Starting Module 1.3 - Communication Patterns</div>
                    </div>
                    <div className="w-0.75 h-0.75 bg-gray-500 rounded-full"></div>
                  </div>
                </div>
                
                <div className="pt-4 border-t border-border-primary">
                  <div className="text-center">
                    <button className="executive-button text-base px-6 py-3 rounded-xl">
                      Invite More Colleagues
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
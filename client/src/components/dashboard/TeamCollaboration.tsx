/* ==========================================================================
   TEAM COLLABORATION - Team Workspace and Individual Learning Section
   ========================================================================== */

import { memo } from 'react';
import { Link } from 'wouter';
import { Users, Heart } from 'lucide-react';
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
        <div className="content-card-feature p-8 fade-in">
          {teams.length > 0 ? (
            <div className="grid lg:grid-cols-2 gap-12">
              <div className="space-y-6">
                <div>
                  <h3 className="font-display text-heading-2 gradient-text mb-4">Team Workspace</h3>
                  <p className="text-body text-text-secondary mb-6 leading-relaxed">
                    Collaborate seamlessly with your colleagues in real-time. Access shared resources, participate in discussions, and track collective progress toward leadership excellence.
                  </p>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center gap-4 p-4 bg-surface-secondary rounded-lg border border-border-primary">
                    <div className="p-2 bg-brand-accent/20 rounded-lg">
                      <Users className="h-5 w-5 text-brand-accent" />
                    </div>
                    <div>
                      <div className="text-body-small font-semibold text-text-primary">Team Code</div>
                      <div className="text-heading-3 font-display gradient-text">{teams[0]?.code}</div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="status-indicator info">
                      <div className="w-2 h-2 bg-brand-info rounded-full"></div>
                      Active Sessions
                    </div>
                    <div className="status-indicator success">
                      <div className="w-2 h-2 bg-brand-success rounded-full"></div>
                      Synchronized Progress
                    </div>
                  </div>
                </div>

                <Link href="/team">
                  <button className="themed-btn w-full sm:w-auto px-8 py-4 text-body font-ui">
                    Enter Team Workspace
                  </button>
                </Link>
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="text-heading-3 font-display gradient-text-accent mb-6">Team Members</h4>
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
                    <button className="themed-btn-ghost text-body-small">
                      Invite More Colleagues
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center space-y-8 max-w-2xl mx-auto">
              <div>
                <div className="w-16 h-16 bg-gradient-to-br from-brand-info to-brand-accent rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Heart className="h-8 w-8 text-white" />
                </div>
                <h3 className="font-display text-heading-2 gradient-text mb-4">Individual Learning Journey</h3>
                <p className="text-body text-text-secondary leading-relaxed">
                  You're currently on an individual learning path. While this provides focused personal development, 
                  consider creating or joining a team to unlock collaborative learning experiences and peer insights.
                </p>
              </div>
              
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="p-6 bg-surface-secondary rounded-lg border border-border-primary text-left">
                  <div className="text-body-small font-semibold text-brand-gold mb-2">Individual Benefits</div>
                  <ul className="text-body-small text-text-secondary space-y-1">
                    <li>• Self-paced learning</li>
                    <li>• Personal reflection time</li>
                    <li>• Focused development</li>
                  </ul>
                </div>
                
                <div className="p-6 bg-surface-secondary rounded-lg border border-border-accent text-left">
                  <div className="text-body-small font-semibold text-brand-accent mb-2">Team Benefits</div>
                  <ul className="text-body-small text-text-secondary space-y-1">
                    <li>• Peer learning & insights</li>
                    <li>• Collaborative discussions</li>
                    <li>• Shared experiences</li>
                  </ul>
                </div>
              </div>
              
              <Link href="/team-setup">
                <button className="themed-btn px-8 py-4 text-body font-ui">
                  Create or Join Team
                </button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
});

export default TeamCollaboration;
/* ==========================================================================
   PROGRESS OVERVIEW - Dashboard Progress Section
   ========================================================================== */

import { memo } from 'react';
import { ProgressData, Team } from '@/types/dashboard';
import ProgressRing from '@/components/progress-ring';
import RealTimeActivity from '@/components/real-time-activity';

interface ProgressOverviewProps {
  progressData: ProgressData;
  teams: Team[];
}

const ProgressOverview = memo(function ProgressOverview({ progressData, teams }: ProgressOverviewProps) {
  return (
    <section 
      className="relative z-10 section-padding"
      role="region"
      aria-labelledby="progress-heading"
    >
      <div className="container-max">
        <div className="content-card-elevated p-8 mb-8 fade-in">
          <div className="grid md:grid-cols-3 gap-8 items-center">
            <div className="space-y-6">
              <div>
                <h1 id="progress-heading" className="font-display text-heading-2 gradient-text mb-3">Your Progress</h1>
                <p className="text-body text-text-secondary">Continue your transformative leadership journey</p>
              </div>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-body-small font-medium text-text-primary">Overall Completion</span>
                  <span className="status-indicator success" role="status" aria-label={`${progressData.overall}% complete`}>
                    <div className="w-2 h-2 bg-brand-success rounded-full" aria-hidden="true"></div>
                    {progressData.overall}%
                  </span>
                </div>
                <div 
                  className="progress-enhanced w-full h-3 rounded-lg overflow-hidden" 
                  role="progressbar" 
                  aria-label="Overall completion progress" 
                  aria-valuenow={progressData.overall} 
                  aria-valuemin={0} 
                  aria-valuemax={100}
                >
                  <div 
                    className="h-full bg-gradient-to-r from-brand-gold to-brand-gold-light rounded-lg transition-all duration-700 ease-out" 
                    style={{ width: `${progressData.overall}%` }}
                  ></div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 pt-2" role="group" aria-label="Module progress statistics">
                  <div className="text-center">
                    <div className="text-heading-3 font-display gradient-text" aria-label={`${progressData.modulesCompleted} modules completed`}>{progressData.modulesCompleted}</div>
                    <div className="text-caption text-text-tertiary">Modules Completed</div>
                  </div>
                  <div className="text-center">
                    <div className="text-heading-3 font-display gradient-text" aria-label={`${progressData.totalModules - progressData.modulesCompleted} modules remaining`}>{progressData.totalModules - progressData.modulesCompleted}</div>
                    <div className="text-caption text-text-tertiary">Remaining</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-center">
              <div className="relative">
                <ProgressRing progress={progressData.overall} total={progressData.totalModules} />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-heading-3 font-display gradient-text">{progressData.overall}%</div>
                    <div className="text-caption text-text-tertiary">Complete</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-heading-3 font-display gradient-text-accent mb-4">Recent Activity</h3>
              <RealTimeActivity teamId={teams.length > 0 ? teams[0].id : undefined} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});

export default ProgressOverview;
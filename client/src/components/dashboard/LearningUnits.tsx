/* ==========================================================================
   LEARNING UNITS - Unit Cards Grid Section
   ========================================================================== */

import { memo, useCallback } from 'react';
import { Unit } from '@shared/schema';
import UnitCard from '@/components/unit-card';
import EmojiReactions from '@/components/emoji-reactions';

interface LearningUnitsProps {
  units: Unit[];
}

const LearningUnits = memo(function LearningUnits({ units }: LearningUnitsProps) {
  return (
    <div className="dashboard-grid">
      {units.map((unit, index) => (
        <div key={unit.id} className="content-card p-6 group hover:shadow-elevated transition-all duration-300">
          <div className="space-y-4">
            {/* Unit Header */}
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-medium ${
                unit.color === '#f39c12' ? 'bg-gradient-to-br from-orange-400 to-orange-600' :
                unit.color === '#e74c3c' ? 'bg-gradient-to-br from-red-400 to-red-600' :
                unit.color === '#2ecc71' ? 'bg-gradient-to-br from-green-400 to-green-600' :
                'bg-gradient-to-br from-blue-400 to-blue-600'
              }`}>
                <span className="text-xl text-white">{unit.icon === 'compass' ? '🧭' : unit.icon === 'settings' ? '⚙️' : unit.icon === 'heart' ? '❤️' : '🌟'}</span>
              </div>
              <div className="flex-1">
                <h3 className="font-display text-heading-3 text-text-primary group-hover:gradient-text transition-all">{unit.name}</h3>
                <p className="text-body-small text-text-secondary">{unit.description}</p>
              </div>
            </div>

            {/* Progress Section */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-body-small font-medium text-text-primary">Progress</span>
                <span className="text-body-small font-semibold text-brand-teal">{index === 0 ? '37.5%' : '0%'}</span>
              </div>
              <div className="w-full h-2 bg-surface-tertiary rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-brand-teal to-brand-teal-light rounded-full transition-all duration-500"
                  style={{ width: index === 0 ? '37.5%' : '0%' }}
                ></div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-3">
              <div className="text-center p-3 bg-surface-secondary rounded-lg border border-border-primary">
                <div className="text-heading-3 font-display text-brand-gold">{index === 0 ? '3' : '0'}</div>
                <div className="text-caption text-text-tertiary">Modules</div>
              </div>
              <div className="text-center p-3 bg-surface-secondary rounded-lg border border-border-primary">
                <div className="text-heading-3 font-display text-brand-info">{index === 0 ? '45m' : '0m'}</div>
                <div className="text-caption text-text-tertiary">Time</div>
              </div>
            </div>

            {/* Action Button */}
            <button className="w-full themed-btn mt-4 text-center">
              {index === 0 ? 'Continue Learning' : 'Start Journey'}
            </button>

            {/* Reactions for active unit */}
            {(index === 0 && unit.id === 'north') && (
              <div className="pt-4 border-t border-border-primary">
                <EmojiReactions 
                  moduleId={unit.id} 
                  onReaction={useCallback((emoji: string) => console.log(`Reacted with ${emoji} to ${unit.name}`), [unit.name])} 
                />
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
});

export default LearningUnits;
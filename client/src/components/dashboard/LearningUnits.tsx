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
    <section className="relative z-10 pb-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {units.map((unit, index) => (
            <div key={unit.id} className="space-y-4">
              <UnitCard
                unit={unit}
                progress={index === 0 ? 37.5 : 0} // Mock progress for first unit
                className={`fade-in stagger-${index + 1}`}
              />
              {/* Show reactions for units with progress */}
              {(index === 0 && unit.id === 'north') && (
                <EmojiReactions 
                  moduleId={unit.id} 
                  onReaction={useCallback((emoji: string) => console.log(`Reacted with ${emoji} to ${unit.name}`), [unit.name])} 
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});

export default LearningUnits;
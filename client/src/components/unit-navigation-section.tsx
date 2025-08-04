/* ==========================================================================
   UNIT NAVIGATION SECTION - Navigation cards for units (moved from banner)
   ========================================================================== */

import { Link } from 'wouter';
import { Compass, Sun, Users, Star } from 'lucide-react';

export default function UnitNavigationSection() {
  const units = [
    {
      id: 'north',
      name: 'NORTH',
      description: 'Sense',
      definition: 'Discover your foundational identity and build authentic team connections through shared values and storytelling.',
      icon: Compass,
      textColor: 'text-orange-400',
      bgGradient: 'from-orange-500/30 to-orange-600/30',
      borderColor: 'border-orange-400/50'
    },
    {
      id: 'east',
      name: 'EAST', 
      description: 'Track',
      definition: 'Master systematic tracking and process optimization to enhance organizational effectiveness and flow.',
      icon: Sun,
      textColor: 'text-green-400',
      bgGradient: 'from-green-500/30 to-green-600/30',
      borderColor: 'border-green-400/50'
    },
    {
      id: 'south',
      name: 'SOUTH',
      description: 'Align', 
      definition: 'Align resources and stakeholders to create sustainable organizational change and lasting impact.',
      icon: Users,
      textColor: 'text-orange-400',
      bgGradient: 'from-orange-500/30 to-red-600/30',
      borderColor: 'border-orange-400/50'
    },
    {
      id: 'west',
      name: 'WEST',
      description: 'Repair, Restore, Rejoice',
      definition: 'Integrate learnings, restore balance, and celebrate achievements while seeding future growth.',
      icon: Star,
      textColor: 'text-purple-400',
      bgGradient: 'from-purple-500/30 to-purple-600/30', 
      borderColor: 'border-purple-400/50'
    }
  ];

  return (
    <div className="w-full">
      <div className="rounded-lg p-4 bg-slate-800/40 border border-slate-600/50 shadow-md">
        <div className="flex items-center justify-center gap-3 sm:gap-4 md:gap-6">
          {units.map((unit) => {
            const IconComponent = unit.icon;
            
            return (
              <div
                key={unit.id}
                className="relative flex-1 min-w-0 h-[70px] sm:h-[80px] max-w-[220px]"
              >
                <Link href={`/unit/${unit.id}`}>
                  <button
                    type="button"
                    className={`
                      relative w-full h-full transition-all duration-200 cursor-pointer outline-none focus:ring-2 focus:ring-white/50 focus:ring-offset-2 focus:ring-offset-slate-900 rounded-xl
                      hover:scale-105 hover:shadow-lg
                    `}
                  >
                    <div
                      className={`
                        absolute inset-0 w-full h-full rounded-xl border-2 
                        bg-gradient-to-br ${unit.bgGradient} ${unit.borderColor}
                        flex flex-col items-center justify-center text-center p-2
                        shadow-[inset_0_2px_4px_rgba(0,0,0,0.6),inset_0_-2px_4px_rgba(255,255,255,0.1),0_1px_2px_rgba(0,0,0,0.8)] 
                        hover:shadow-[inset_0_3px_6px_rgba(0,0,0,0.7),inset_0_-3px_6px_rgba(255,255,255,0.15),0_1px_3px_rgba(0,0,0,0.9)] 
                        transition-all duration-200 transform translate-y-[1px]
                      `}
                    >
                      <IconComponent className={`w-5 h-5 sm:w-6 sm:h-6 ${unit.textColor} mb-1`} />
                      <div className={`font-bold text-xs sm:text-sm ${unit.textColor} mb-1`}>{unit.name}</div>
                      <div className="text-[10px] sm:text-xs text-slate-300 opacity-80 leading-tight px-1 truncate max-w-full">{unit.description}</div>
                    </div>
                  </button>
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
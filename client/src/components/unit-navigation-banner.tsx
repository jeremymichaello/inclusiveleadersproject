/* ==========================================================================
   UNIT CONTROLLER - Interactive Flip Cards for Unit Navigation
   ========================================================================== */

import { Link, useLocation } from 'wouter';
import { Compass, Sun, Users, Star, ArrowRight, User } from 'lucide-react';
import { useState } from 'react';

interface UnitBannerProps {
  currentUnitId?: string;
}

export default function UnitNavigationBanner({ currentUnitId }: UnitBannerProps) {
  const [location] = useLocation();

  const [flippedCard, setFlippedCard] = useState<string | null>(null);

  const units = [
    {
      id: 'north',
      name: 'NORTH',
      description: 'Sense',
      definition: 'Discover your foundational identity and build authentic team connections through shared values and storytelling.',
      color: '#f39c12',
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
      color: '#10b981',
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
      color: '#f97316',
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
      color: '#8b5cf6',
      icon: Star,
      textColor: 'text-purple-400',
      bgGradient: 'from-purple-500/30 to-purple-600/30', 
      borderColor: 'border-purple-400/50'
    }
  ];

  // Add leadership profile as a special navigation item
  const leadershipProfileLink = {
    id: 'leadership',
    name: 'PROFILE',
    description: 'Leadership',
    definition: 'View and manage your leadership profile, track your evolution, and take assessments.',
    color: '#3b82f6',
    icon: User,
    textColor: 'text-blue-400',
    bgGradient: 'from-blue-500/30 to-blue-600/30',
    borderColor: 'border-blue-400/50',
    href: '/leadership-profile'
  };

  return (
    <div className="w-full bg-slate-900/90 border-b-2 border-slate-700/60 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 py-4 pt-[0px] pb-[0px] mt-[0px] mb-[0px] pl-[0px] pr-[0px]">
        <div className="flex items-center justify-center gap-3 sm:gap-4 md:gap-6 mt-[0px] mb-[0px] pt-[3px] pb-[3px]">
          {/* Leadership Profile Link */}
          <div
            className="relative flex-1 min-w-0 h-[70px] sm:h-[80px] max-w-[220px]"
            style={{ perspective: '1000px' }}
            onMouseEnter={() => setFlippedCard('leadership')}
            onMouseLeave={() => setFlippedCard(null)}
          >
            <Link href={leadershipProfileLink.href}>
              <button
                type="button"
                className={`
                  relative w-full h-full transition-transform duration-500 cursor-pointer outline-none focus:ring-2 focus:ring-white/50 focus:ring-offset-2 focus:ring-offset-slate-900 rounded-xl
                  ${flippedCard === 'leadership' ? 'rotate-y-180' : ''}
                `}
                style={{ transformStyle: 'preserve-3d', transform: flippedCard === 'leadership' ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
              >
                {/* Front Side */}
                <div
                  className={`
                    absolute inset-0 w-full h-full rounded-xl border-2 
                    bg-gradient-to-br ${leadershipProfileLink.bgGradient} ${leadershipProfileLink.borderColor}
                    flex flex-col items-center justify-center text-center p-2
                    shadow-[inset_0_2px_4px_rgba(0,0,0,0.6),inset_0_-2px_4px_rgba(255,255,255,0.1),0_1px_2px_rgba(0,0,0,0.8)] 
                    hover:shadow-[inset_0_3px_6px_rgba(0,0,0,0.7),inset_0_-3px_6px_rgba(255,255,255,0.15),0_1px_3px_rgba(0,0,0,0.9)] 
                    transition-all duration-200 transform translate-y-[1px]
                    ${location === '/leadership-profile' ? 'ring-2 ring-white/30 shadow-[inset_0_4px_8px_rgba(0,0,0,0.8),inset_0_-4px_8px_rgba(255,255,255,0.2)]' : ''}
                  `}
                  style={{ backfaceVisibility: 'hidden' }}
                >
                  <User className={`w-5 h-5 sm:w-6 sm:h-6 ${leadershipProfileLink.textColor} mb-1`} />
                  <div className={`font-bold text-xs sm:text-sm ${leadershipProfileLink.textColor} mb-1`}>{leadershipProfileLink.name}</div>
                  <div className="text-[10px] sm:text-xs text-slate-300 opacity-80 leading-tight px-1 truncate max-w-full">{leadershipProfileLink.description}</div>
                </div>

                {/* Back Side */}
                <div
                  className={`
                    absolute inset-0 w-full h-full rounded-xl border-2
                    bg-gradient-to-br from-slate-800/90 to-slate-900/90 border-slate-600/50
                    flex flex-col items-center justify-center text-center p-3
                    shadow-[inset_0_2px_4px_rgba(0,0,0,0.6),inset_0_-2px_4px_rgba(255,255,255,0.1),0_1px_2px_rgba(0,0,0,0.8)] 
                    transform translate-y-[1px]
                  `}
                  style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                >
                  <div className="text-xs text-slate-200 leading-tight px-1">
                    {leadershipProfileLink.definition}
                  </div>
                </div>
              </button>
            </Link>
          </div>

          {/* Unit Links */}
          {units.map((unit) => {
            const IconComponent = unit.icon;
            const isActive = currentUnitId === unit.id || location === `/unit/${unit.id}`;
            const isFlipped = flippedCard === unit.id;
            
            return (
              <div
                key={unit.id}
                className="relative flex-1 min-w-0 h-[70px] sm:h-[80px] max-w-[220px]"
                style={{ perspective: '1000px' }}
                onMouseEnter={() => setFlippedCard(unit.id)}
                onMouseLeave={() => setFlippedCard(null)}
              >
                <Link href={`/unit/${unit.id}`}>
                  <button
                    type="button"
                    className={`
                      relative w-full h-full transition-transform duration-500 cursor-pointer outline-none focus:ring-2 focus:ring-white/50 focus:ring-offset-2 focus:ring-offset-slate-900 rounded-xl
                      ${isFlipped ? 'rotate-y-180' : ''}
                    `}
                    style={{ transformStyle: 'preserve-3d', transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
                  >
                    {/* Front Side */}
                    <div
                      className={`
                        absolute inset-0 w-full h-full rounded-xl border-2 
                        bg-gradient-to-br ${unit.bgGradient} ${unit.borderColor}
                        flex flex-col items-center justify-center text-center p-2
                        shadow-[inset_0_2px_4px_rgba(0,0,0,0.6),inset_0_-2px_4px_rgba(255,255,255,0.1),0_1px_2px_rgba(0,0,0,0.8)] 
                        hover:shadow-[inset_0_3px_6px_rgba(0,0,0,0.7),inset_0_-3px_6px_rgba(255,255,255,0.15),0_1px_3px_rgba(0,0,0,0.9)] 
                        transition-all duration-200 transform translate-y-[1px]
                        ${isActive ? 'ring-2 ring-white/30 shadow-[inset_0_4px_8px_rgba(0,0,0,0.8),inset_0_-4px_8px_rgba(255,255,255,0.2)]' : ''}
                      `}
                      style={{ backfaceVisibility: 'hidden' }}
                    >
                      <IconComponent className={`w-5 h-5 sm:w-6 sm:h-6 ${unit.textColor} mb-1`} />
                      <div className={`font-bold text-xs sm:text-sm ${unit.textColor} mb-1`}>{unit.name}</div>
                      <div className="text-[10px] sm:text-xs text-slate-300 opacity-80 leading-tight px-1 truncate max-w-full">{unit.description}</div>
                    </div>

                    {/* Back Side */}
                    <div
                      className={`
                        absolute inset-0 w-full h-full rounded-xl border-2
                        bg-gradient-to-br from-slate-800/90 to-slate-900/90 border-slate-600/50
                        flex flex-col items-center justify-center text-center p-3
                        shadow-[inset_0_2px_4px_rgba(0,0,0,0.6),inset_0_-2px_4px_rgba(255,255,255,0.1),0_1px_2px_rgba(0,0,0,0.8)] 
                        transform translate-y-[1px]
                      `}
                      style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                    >
                      <div className="text-xs text-slate-200 leading-tight px-1">
                        {unit.definition}
                      </div>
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
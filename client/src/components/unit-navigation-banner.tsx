/* ==========================================================================
   UNIT NAVIGATION BANNER - Top Banner for Unit Navigation
   ========================================================================== */

import { Link, useLocation } from 'wouter';
import { Compass, Sun, Users, Star } from 'lucide-react';

interface UnitBannerProps {
  currentUnitId?: string;
}

export default function UnitNavigationBanner({ currentUnitId }: UnitBannerProps) {
  const [location] = useLocation();

  const units = [
    {
      id: 'north',
      name: 'NORTH',
      description: 'Sense',
      color: '#f39c12',
      icon: Compass,
      textColor: 'text-orange-400',
      bgColor: 'bg-orange-500/20',
      borderColor: 'border-orange-400/30'
    },
    {
      id: 'east',
      name: 'EAST', 
      description: 'Track',
      color: '#10b981',
      icon: Sun,
      textColor: 'text-green-400',
      bgColor: 'bg-green-500/20',
      borderColor: 'border-green-400/30'
    },
    {
      id: 'south',
      name: 'SOUTH',
      description: 'Align', 
      color: '#f97316',
      icon: Users,
      textColor: 'text-orange-400',
      bgColor: 'bg-orange-500/20',
      borderColor: 'border-orange-400/30'
    },
    {
      id: 'west',
      name: 'WEST',
      description: 'Repair, Restore, Rejoice',
      color: '#8b5cf6',
      icon: Star,
      textColor: 'text-purple-400',
      bgColor: 'bg-purple-500/20', 
      borderColor: 'border-purple-400/30'
    }
  ];

  return (
    <div className="w-full bg-slate-900/80 border-b border-slate-700/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-center gap-2 sm:gap-4">
          {units.map((unit) => {
            const IconComponent = unit.icon;
            const isActive = currentUnitId === unit.id || location === `/unit/${unit.id}`;
            
            return (
              <Link key={unit.id} href={`/unit/${unit.id}`}>
                <div className={`
                  flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-200 cursor-pointer
                  ${isActive 
                    ? `${unit.bgColor} ${unit.borderColor} border shadow-lg ${unit.textColor}` 
                    : 'hover:bg-slate-800/60 text-slate-400 hover:text-slate-200'
                  }
                `}>
                  <IconComponent className="w-4 h-4" />
                  <div className="hidden sm:block">
                    <div className="font-semibold text-sm">{unit.name}</div>
                    <div className="text-xs opacity-80">{unit.description}</div>
                  </div>
                  <div className="sm:hidden">
                    <div className="font-semibold text-xs">{unit.name}</div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
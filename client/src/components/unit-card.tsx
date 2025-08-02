import { memo } from "react";
import { Link } from "wouter";
import { Compass, Sun, Users, Star } from "lucide-react";
import type { Unit } from "@shared/schema";
import ProgressiveImage from "@/components/progressive-image";

interface UnitCardProps {
  unit: Unit;
  progress: number;
  className?: string;
}

const iconMap = {
  compass: Compass,
  sun: Sun,
  users: Users,
  star: Star,
};

const colorMap = {
  north: { bg: "from-orange-400 to-orange-300", text: "text-orange-300", border: "border-orange-400" },
  east: { bg: "from-green-400 to-green-300", text: "text-green-300", border: "border-green-400" },
  south: { bg: "from-orange-400 to-red-400", text: "text-orange-300", border: "border-orange-400" },
  west: { bg: "from-purple-400 to-indigo-400", text: "text-purple-300", border: "border-purple-400" },
};

const UnitCard = memo(({ unit, progress, className = "" }: UnitCardProps) => {
  const Icon = iconMap[unit.icon as keyof typeof iconMap] || Compass;
  const colors = colorMap[unit.id as keyof typeof colorMap] || colorMap.north;
  const completedModules = Math.floor((progress / 100) * 8);

  return (
    <Link href={`/unit/${unit.id}`}>
      <div className={`unit-card content-card interactive-element p-6 ${className}`} role="article" aria-label={`${unit.name} unit progress`}>
        <div className="text-center mb-6">
          <div className={`w-20 h-20 mx-auto mb-4 bg-gradient-to-br ${colors.bg} rounded-full flex items-center justify-center`} aria-hidden="true">
            <Icon className="text-3xl text-gray-900" size={32} aria-hidden="true" />
          </div>
          <h3 className="font-serif text-2xl font-bold gradient-text mb-2">{unit.name}</h3>
          <p className={`font-medium ${colors.text}`}>{unit.description}</p>
        </div>
        
        <div className="space-y-3 mb-6">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-300">Progress</span>
            <span className={`text-sm ${colors.text}`}>{completedModules}/8 modules</span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div 
              className={`h-2 rounded-full`} 
              style={{ 
                width: `${progress}%`,
                background: `linear-gradient(to right, ${unit.color}, ${unit.color}88)`
              }}
            ></div>
          </div>
        </div>

        <div className="space-y-2 text-sm text-gray-300 mb-6">
          <p>
            <span className="w-3 h-3 bg-green-500 rounded-full inline-block mr-2" aria-hidden="true"></span>
            {completedModules} completed
          </p>
          <p>
            <span className="w-3 h-3 bg-gray-500 rounded-full inline-block mr-2" aria-hidden="true"></span>
            {8 - completedModules} remaining
          </p>
        </div>

        <button className={`w-full mt-6 font-semibold py-3 rounded-lg transition-colors ${
          progress > 0 
            ? `bg-gradient-to-r ${colors.bg} text-gray-900 hover:opacity-90`
            : `border-2 ${colors.border} ${colors.text} hover:bg-gradient-to-r hover:${colors.bg} hover:text-gray-900`
        }`}>
          {progress > 0 ? `Continue ${unit.name} Unit` : `Start ${unit.name} Unit`}
        </button>
      </div>
    </Link>
  );
});

UnitCard.displayName = "UnitCard";
export default UnitCard;

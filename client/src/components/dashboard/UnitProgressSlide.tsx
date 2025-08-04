import { Link } from "wouter";
import { TrendingUp, Clock, CheckCircle } from "lucide-react";
import { memo, useMemo } from "react";

interface UnitProgressSlideProps {
  units: any[];
}

export const UnitProgressSlide = memo(function UnitProgressSlide({ units }: UnitProgressSlideProps) {
  const unitData = useMemo(() => [
    {
      id: "north",
      name: "NORTH",
      theme: "Sense",
      color: "#f39c12",
      bgGradient: "from-orange-900/80 to-yellow-900/80",
      borderColor: "border-orange-700/60",
      iconColor: "text-orange-400",
      modules: 8,
      estimatedHours: 8,
    },
    {
      id: "east",
      name: "EAST",
      theme: "Track",
      color: "#10b981",
      bgGradient: "from-green-900/80 to-emerald-900/80",
      borderColor: "border-green-700/60",
      iconColor: "text-green-400",
      modules: 8,
      estimatedHours: 8,
    },
    {
      id: "south",
      name: "SOUTH",
      theme: "Align",
      color: "#f97316",
      bgGradient: "from-orange-900/80 to-red-900/80",
      borderColor: "border-orange-700/60",
      iconColor: "text-orange-400",
      modules: 8,
      estimatedHours: 8,
    },
    {
      id: "west",
      name: "WEST",
      theme: "Repair, Restore, Rejoice",
      color: "#8b5cf6",
      bgGradient: "from-purple-900/80 to-indigo-900/80",
      borderColor: "border-purple-700/60",
      iconColor: "text-purple-400",
      modules: 8,
      estimatedHours: 8,
    },
  ], []);

  return (
    <div className="w-full flex-shrink-0 px-2">
      <div className="p-4">
        <h2 className="text-xl font-bold gradient-text mb-4">Your Learning Journey</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {unitData.map((unit) => {
            const unitFromData = units.find((u) => u.id === unit.id);
            const progress = unitFromData?.progress || 0;
            const isCompleted = progress === 100;

            return (
              <Link key={unit.id} href={`/unit/${unit.id}`}>
                <div
                  className={`relative overflow-hidden rounded-lg bg-gradient-to-br ${unit.bgGradient} border ${unit.borderColor} p-6 hover:shadow-xl transition-all duration-300 cursor-pointer group transform hover:scale-[1.02]`}
                >
                  {/* Animated background gradient */}
                  <div
                    className="absolute inset-0 opacity-20"
                    style={{
                      background: `radial-gradient(circle at 30% 50%, ${unit.color}44, transparent 50%)`,
                    }}
                  />

                  {/* Content */}
                  <div className="relative z-10">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-white mb-1">{unit.name}</h3>
                        <p className={`text-sm ${unit.iconColor} font-medium`}>{unit.theme}</p>
                      </div>
                      <div
                        className={`w-12 h-12 rounded-full flex items-center justify-center ${
                          isCompleted ? "bg-green-500" : "bg-gray-700/50"
                        }`}
                      >
                        {isCompleted ? (
                          <CheckCircle className="h-6 w-6 text-white" />
                        ) : (
                          <TrendingUp className="h-6 w-6 text-gray-300" />
                        )}
                      </div>
                    </div>

                    {/* Progress bar */}
                    <div className="mb-4">
                      <div className="flex items-center justify-between text-xs text-gray-300 mb-1">
                        <span>Progress</span>
                        <span>{Math.round(progress)}%</span>
                      </div>
                      <div className="h-2 bg-gray-700/50 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-white to-gray-300 transition-all duration-700 ease-out"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center gap-2 text-gray-300">
                        <Clock className="h-4 w-4" />
                        <span>{unit.estimatedHours}h total</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-300">
                        <CheckCircle className="h-4 w-4" />
                        <span>{unit.modules} modules</span>
                      </div>
                    </div>

                    {/* Hover effect */}
                    <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
});
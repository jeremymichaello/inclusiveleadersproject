import { memo, ReactNode } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface MetricsCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: ReactNode;
  trend?: {
    direction: "up" | "down" | "neutral";
    value: string;
    label: string;
  };
  color?: "orange" | "blue" | "green" | "purple" | "red" | "yellow";
  className?: string;
}

const colorVariants = {
  orange: "text-orange-400",
  blue: "text-blue-400", 
  green: "text-green-400",
  purple: "text-purple-400",
  red: "text-red-400",
  yellow: "text-yellow-400"
};

const trendColors = {
  up: "text-green-400",
  down: "text-red-400", 
  neutral: "text-gray-400"
};

const MetricsCard = memo(({ 
  title, 
  value, 
  subtitle, 
  icon, 
  trend, 
  color = "orange",
  className = ""
}: MetricsCardProps) => {
  const renderTrendIcon = () => {
    if (!trend) return null;
    
    switch (trend.direction) {
      case "up":
        return <TrendingUp className="h-4 w-4" />;
      case "down":
        return <TrendingDown className="h-4 w-4" />;
      case "neutral":
        return <Minus className="h-4 w-4" />;
    }
  };

  return (
    <Card className={`bg-gray-800/50 border-gray-700 ${className}`}>
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-medium text-gray-400">{title}</h3>
          {icon && (
            <div className={colorVariants[color]}>
              {icon}
            </div>
          )}
        </div>
        
        <div className="flex items-baseline justify-between">
          <div>
            <p className={`text-2xl font-bold ${colorVariants[color]}`}>
              {value}
            </p>
            {subtitle && (
              <p className="text-xs text-gray-500 mt-1">{subtitle}</p>
            )}
          </div>
          
          {trend && (
            <div className={`flex items-center gap-1 ${trendColors[trend.direction]}`}>
              {renderTrendIcon()}
              <span className="text-xs font-medium">
                {trend.value} {trend.label}
              </span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
});

MetricsCard.displayName = "MetricsCard";
export default MetricsCard;
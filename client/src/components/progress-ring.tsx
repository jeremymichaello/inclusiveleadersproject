import { memo } from "react";

interface ProgressRingProps {
  progress: number;
  total: number;
  size?: number;
}

const ProgressRing = memo(({ progress, total, size = 128 }: ProgressRingProps) => {
  const radius = (size - 16) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / total) * circumference;

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg className="progress-ring w-full h-full">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="rgba(243, 156, 18, 0.1)"
          strokeWidth="8"
          fill="transparent"
        />
        <circle
          className="progress-ring-circle"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#f39c12"
          strokeWidth="8"
          fill="transparent"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-2xl font-bold gradient-text">
          {progress}/{total}
        </span>
      </div>
    </div>
  );
});

ProgressRing.displayName = "ProgressRing";
export default ProgressRing;

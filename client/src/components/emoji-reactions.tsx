import { useState } from "react";
import { Heart, ThumbsUp, Star, Zap, Trophy, Target } from "lucide-react";

interface EmojiReactionsProps {
  moduleId: string;
  onReaction?: (emoji: string) => void;
}

const reactions = [
  { emoji: "👏", label: "Applause", icon: ThumbsUp },
  { emoji: "🎉", label: "Celebrate", icon: Trophy },
  { emoji: "💪", label: "Strong", icon: Zap },
  { emoji: "🌟", label: "Amazing", icon: Star },
  { emoji: "🔥", label: "Fire", icon: Target },
  { emoji: "❤️", label: "Love", icon: Heart },
];

export default function EmojiReactions({ moduleId, onReaction }: EmojiReactionsProps) {
  const [activeReactions, setActiveReactions] = useState<Record<string, number>>({
    "👏": 12,
    "🎉": 8,
    "💪": 15,
    "🌟": 6,
    "🔥": 9,
    "❤️": 4,
  });
  const [userReactions, setUserReactions] = useState<Set<string>>(new Set());

  const handleReaction = (emoji: string) => {
    const newUserReactions = new Set(userReactions);
    const newActiveReactions = { ...activeReactions };

    if (userReactions.has(emoji)) {
      // Remove reaction
      newUserReactions.delete(emoji);
      newActiveReactions[emoji] = Math.max(0, (newActiveReactions[emoji] || 0) - 1);
    } else {
      // Add reaction
      newUserReactions.add(emoji);
      newActiveReactions[emoji] = (newActiveReactions[emoji] || 0) + 1;
    }

    setUserReactions(newUserReactions);
    setActiveReactions(newActiveReactions);
    onReaction?.(emoji);
  };

  return (
    <div className="flex flex-wrap gap-2 p-4 bg-gray-800/30 rounded-lg border border-gray-700/50">
      <h4 className="w-full text-sm font-medium text-gray-300 mb-2">Team Reactions</h4>
      
      <div className="flex flex-wrap gap-2">
        {reactions.map(({ emoji, label }) => {
          const count = activeReactions[emoji] || 0;
          const isActive = userReactions.has(emoji);
          
          return (
            <button
              key={emoji}
              onClick={() => handleReaction(emoji)}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-sm transition-all duration-200 ${
                isActive
                  ? "bg-orange-400/20 border-orange-400/50 text-orange-300 scale-110"
                  : "bg-gray-700/50 border-gray-600/50 text-gray-400 hover:bg-gray-600/50 hover:text-gray-300"
              } border`}
              title={`React with ${label}`}
            >
              <span className="text-lg">{emoji}</span>
              {count > 0 && (
                <span className="text-xs font-medium min-w-[1rem] text-center">
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>
      
      <div className="w-full mt-2 pt-2 border-t border-gray-700/50">
        <p className="text-xs text-gray-500">
          React to celebrate your team's progress and achievements!
        </p>
      </div>
    </div>
  );
}
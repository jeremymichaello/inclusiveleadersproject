import { apiRequest } from "@/lib/queryClient";

export interface ProfileEvolutionData {
  moduleId: string;
  moduleTitle: string;
  reflectionContent?: string;
  insights?: string;
  newTraits?: string[];
  newStrengths?: string[];
  newGrowthAreas?: string[];
  newStressResponses?: string[];
  moduleType?: 'communication' | 'leadership' | 'teamwork' | 'innovation' | 'problem-solving' | 'emotional-intelligence';
}

export interface ProfileEvolutionResult {
  profile: any;
  evolution: {
    moduleId: string;
    moduleTitle: string;
    changesMade: string[];
  };
}

/**
 * Call this function from any module to evolve the user's leadership profile
 * based on their learning, reflections, and insights.
 * 
 * Example usage in Module 1.5:
 * ```
 * await evolveLeadershipProfile({
 *   moduleId: "1.5",
 *   moduleTitle: "Communication Mastery",
 *   moduleType: "communication",
 *   reflectionContent: "I learned that active listening transforms team dynamics...",
 *   insights: "communication effectiveness and empathy",
 *   newTraits: ["Active Listener", "Empathetic Communicator"],
 *   newStrengths: ["Empathetic Communication", "Active Listening"],
 *   newGrowthAreas: ["Non-verbal communication awareness"],
 *   newStressResponses: ["Seeks to understand before being understood"]
 * });
 * ```
 */
export async function evolveLeadershipProfile(data: ProfileEvolutionData): Promise<ProfileEvolutionResult> {
  try {
    const result = await apiRequest("POST", "/api/profile/leadership/evolve", data) as unknown as ProfileEvolutionResult;
    return result;
  } catch (error) {
    console.error("Failed to evolve leadership profile:", error);
    throw error;
  }
}

/**
 * Get comprehensive profile evolution suggestions based on module content
 */
export function getModuleEvolutionSuggestions(moduleId: string, moduleType: string): {
  traits: string[];
  strengths: string[];
  growthAreas: string[];
  stressResponses: string[];
} {
  const suggestions: Record<string, any> = {
    "1.5": {
      traits: ["Active Listener", "Empathetic Communicator", "Clear Communicator"],
      strengths: ["Effective Communication", "Building Understanding", "Conflict Resolution"],
      growthAreas: ["Non-verbal communication", "Cross-cultural communication"],
      stressResponses: ["Seeks clarity through dialogue", "Pauses to listen before responding"]
    },
    "2.1": {
      traits: ["Systems Thinker", "Process Optimizer", "Detail-Oriented"],
      strengths: ["Strategic Planning", "Process Improvement", "Quality Focus"],
      growthAreas: ["Balancing big picture with details", "Flexibility in planning"],
      stressResponses: ["Creates structured approaches", "Breaks down complex problems"]
    },
    "3.2": {
      traits: ["Team Builder", "Relationship Focused", "Collaborative Leader"],
      strengths: ["Team Collaboration", "Relationship Building", "Inclusive Leadership"],
      growthAreas: ["Leading through influence", "Managing team conflicts"],
      stressResponses: ["Seeks team input", "Focuses on maintaining relationships"]
    }
  };

  return suggestions[moduleId] || {
    traits: [],
    strengths: [],
    growthAreas: [],
    stressResponses: []
  };
}

/**
 * Example integrations for different module types
 */

// Module 1.5 - Communication module
export async function handleModule1_5Completion(userReflection: string, communicationInsights: string[]) {
  await evolveLeadershipProfile({
    moduleId: "1.5",
    moduleTitle: "Effective Communication Strategies",
    moduleType: "communication",
    reflectionContent: userReflection,
    insights: communicationInsights.join(", "),
    newTraits: ["Active Listener", "Empathetic Communicator", "Clear Communicator"],
    newStrengths: ["Effective Communication", "Building Understanding", "Conflict Resolution"],
    newGrowthAreas: ["Non-verbal communication", "Cross-cultural communication"],
    newStressResponses: ["Seeks clarity through dialogue", "Pauses to listen before responding"]
  });
}

// Module 2.3 - Team Leadership module
export async function handleTeamLeadershipCompletion(userReflection: string, teamInsights: string[]) {
  await evolveLeadershipProfile({
    moduleId: "2.3",
    moduleTitle: "Leading High-Performance Teams",
    moduleType: "teamwork",
    reflectionContent: userReflection,
    insights: teamInsights.join(", "),
    newTraits: ["Team Builder", "Inclusive Leader", "Performance Coach"],
    newStrengths: ["Team Development", "Creating Psychological Safety", "Performance Management"],
    newGrowthAreas: ["Difficult conversations", "Team conflict resolution"],
    newStressResponses: ["Focuses on team support", "Seeks collaborative solutions"]
  });
}

// Module 3.1 - Innovation and Change module
export async function handleInnovationCompletion(userReflection: string, innovationInsights: string[]) {
  await evolveLeadershipProfile({
    moduleId: "3.1",
    moduleTitle: "Leading Innovation and Change",
    moduleType: "innovation",
    reflectionContent: userReflection,
    insights: innovationInsights.join(", "),
    newTraits: ["Change Agent", "Innovation Catalyst", "Strategic Thinker"],
    newStrengths: ["Change Management", "Creative Problem Solving", "Future Visioning"],
    newGrowthAreas: ["Managing resistance to change", "Balancing innovation with stability"],
    newStressResponses: ["Adapts quickly to new situations", "Looks for creative alternatives"]
  });
}

// Module 4.2 - Emotional Intelligence module
export async function handleEmotionalIntelligenceCompletion(userReflection: string, eqInsights: string[]) {
  await evolveLeadershipProfile({
    moduleId: "4.2",
    moduleTitle: "Emotional Intelligence in Leadership",
    moduleType: "emotional-intelligence",
    reflectionContent: userReflection,
    insights: eqInsights.join(", "),
    newTraits: ["Emotionally Aware", "Self-Regulated", "Empathetic Leader"],
    newStrengths: ["Emotional Awareness", "Empathy", "Social Skills"],
    newGrowthAreas: ["Managing emotional triggers", "Reading team emotional dynamics"],
    newStressResponses: ["Pauses to process emotions", "Seeks to understand emotional context"]
  });
}
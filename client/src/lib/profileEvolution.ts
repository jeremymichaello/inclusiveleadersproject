import { apiRequest } from "@/lib/queryClient";

export interface ProfileEvolutionData {
  moduleId: string;
  moduleTitle: string;
  reflectionContent?: string;
  insights?: string;
  newTraits?: string[];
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
 *   reflectionContent: "I learned that active listening transforms team dynamics...",
 *   insights: "communication effectiveness and empathy",
 *   newTraits: ["Active Listener", "Empathetic Communicator"]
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
 * Get suggested traits based on module content and user responses
 */
export function suggestTraitsFromModule(moduleId: string, responses: any[]): string[] {
  const traitSuggestions: Record<string, string[]> = {
    "1.5": ["Active Listener", "Empathetic Communicator", "Clear Communicator"],
    "2.1": ["Systems Thinker", "Process Optimizer", "Detail-Oriented"],
    "3.2": ["Team Builder", "Relationship Focused", "Collaborative Leader"],
    "4.3": ["Creative Problem Solver", "Innovation Catalyst", "Change Agent"]
  };

  return traitSuggestions[moduleId] || [];
}

/**
 * Example integration for Module 1.5 - Communication module
 */
export async function handleModule1_5Completion(userReflection: string, communicationInsights: string[]) {
  const suggestedTraits = suggestTraitsFromModule("1.5", []);
  
  await evolveLeadershipProfile({
    moduleId: "1.5",
    moduleTitle: "Effective Communication Strategies",
    reflectionContent: userReflection,
    insights: communicationInsights.join(", "),
    newTraits: suggestedTraits
  });
}
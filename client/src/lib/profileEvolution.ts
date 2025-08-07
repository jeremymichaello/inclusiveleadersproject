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
  moduleType?: 'identity' | 'systems' | 'impact' | 'reflection' | 'communication' | 'leadership' | 'teamwork' | 'innovation' | 'problem-solving' | 'emotional-intelligence';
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
    const result = await apiRequest("/api/profile/leadership/evolve", { method: "POST", body: JSON.stringify(data), headers: { "Content-Type": "application/json" }}) as unknown as ProfileEvolutionResult;
    return result;
  } catch (error) {
    // Failed to evolve leadership profile
    throw error;
  }
}

/**
 * Get comprehensive profile evolution suggestions based on ILP module content
 * North (1.1-1.8): Identity Competencies
 * East (2.1-2.8): Systems Competencies  
 * South (3.1-3.8): Impact Competencies
 * West (4.1-4.8): Reflection Competencies
 */
export function getModuleEvolutionSuggestions(moduleId: string, moduleType: string): {
  traits: string[];
  strengths: string[];
  growthAreas: string[];
  stressResponses: string[];
} {
  const suggestions: Record<string, any> = {
    // North Quadrant - Identity Competencies (1.1-1.8)
    "1.1": {
      traits: ["Self-Aware Leader", "Values-Driven", "Authentic Communicator"],
      strengths: ["Self-Knowledge", "Personal Values Clarity", "Authentic Leadership"],
      growthAreas: ["Vulnerability in leadership", "Values-behavior alignment"],
      stressResponses: ["Returns to core values", "Seeks authentic self-expression"]
    },
    "1.2": {
      traits: ["Culturally Aware", "Inclusive Mindset", "Bias Recognizer"],
      strengths: ["Cultural Competence", "Bias Recognition", "Inclusive Thinking"],
      growthAreas: ["Unconscious bias management", "Cross-cultural communication"],
      stressResponses: ["Seeks diverse perspectives", "Questions own assumptions"]
    },
    "1.3": {
      traits: ["Growth Mindset Leader", "Learning Oriented", "Adaptable Thinker"],
      strengths: ["Continuous Learning", "Mental Agility", "Change Adaptability"],
      growthAreas: ["Fixed mindset recognition", "Learning from failure"],
      stressResponses: ["Views challenges as opportunities", "Seeks learning from setbacks"]
    },
    "1.4": {
      traits: ["Empathetic Leader", "Perspective Taker", "Compassionate Guide"],
      strengths: ["Emotional Intelligence", "Perspective Taking", "Compassionate Leadership"],
      growthAreas: ["Balancing empathy with decisions", "Managing emotional boundaries"],
      stressResponses: ["Seeks to understand others", "Considers multiple viewpoints"]
    },
    "1.5": {
      traits: ["Authentic Communicator", "Active Listener", "Clear Messenger"],
      strengths: ["Authentic Communication", "Active Listening", "Message Clarity"],
      growthAreas: ["Difficult conversations", "Non-verbal communication"],
      stressResponses: ["Seeks open dialogue", "Prioritizes understanding"]
    },
    "1.6": {
      traits: ["Resilient Leader", "Stress Manager", "Bouncing Back Expert"],
      strengths: ["Personal Resilience", "Stress Management", "Recovery Skills"],
      growthAreas: ["Stress prevention strategies", "Supporting others' resilience"],
      stressResponses: ["Uses coping strategies", "Seeks support when needed"]
    },
    "1.7": {
      traits: ["Confident Leader", "Self-Assured", "Presence Builder"],
      strengths: ["Leadership Presence", "Self-Confidence", "Executive Presence"],
      growthAreas: ["Confidence without arrogance", "Presence in virtual settings"],
      stressResponses: ["Draws on inner confidence", "Maintains composure"]
    },
    "1.8": {
      traits: ["Purpose-Driven", "Vision Holder", "Mission Focused"],
      strengths: ["Purpose Clarity", "Vision Articulation", "Mission Alignment"],
      growthAreas: ["Translating vision to action", "Inspiring others' purpose"],
      stressResponses: ["Returns to core purpose", "Focuses on meaningful impact"]
    },

    // East Quadrant - Systems Competencies (2.1-2.8)
    "2.1": {
      traits: ["Systems Thinker", "Complexity Navigator", "Pattern Recognizer"],
      strengths: ["Systems Thinking", "Complex Problem Solving", "Pattern Recognition"],
      growthAreas: ["Simplifying complex systems", "Systems communication"],
      stressResponses: ["Looks for interconnections", "Seeks systemic solutions"]
    },
    "2.2": {
      traits: ["Strategic Planner", "Future Focused", "Goal Setter"],
      strengths: ["Strategic Planning", "Future Visioning", "Goal Setting"],
      growthAreas: ["Short-term to long-term balance", "Strategy communication"],
      stressResponses: ["Focuses on long-term vision", "Creates structured plans"]
    },
    "2.3": {
      traits: ["Team Builder", "Collaboration Catalyst", "Performance Coach"],
      strengths: ["Team Building", "Collaborative Leadership", "Performance Management"],
      growthAreas: ["Remote team building", "Managing team conflicts"],
      stressResponses: ["Seeks team solutions", "Focuses on collective success"]
    },
    "2.4": {
      traits: ["Decision Maker", "Analytical Thinker", "Problem Solver"],
      strengths: ["Decision Making", "Analytical Thinking", "Problem Resolution"],
      growthAreas: ["Quick decision making", "Decision communication"],
      stressResponses: ["Gathers information systematically", "Seeks data-driven solutions"]
    },
    "2.5": {
      traits: ["Change Leader", "Innovation Driver", "Transformation Guide"],
      strengths: ["Change Leadership", "Innovation Management", "Transformation Skills"],
      growthAreas: ["Change resistance management", "Innovation culture building"],
      stressResponses: ["Embraces change as opportunity", "Seeks innovative solutions"]
    },
    "2.6": {
      traits: ["Process Optimizer", "Efficiency Expert", "Quality Focused"],
      strengths: ["Process Improvement", "Operational Excellence", "Quality Management"],
      growthAreas: ["Balancing efficiency with innovation", "Process standardization"],
      stressResponses: ["Seeks process improvements", "Focuses on systematic approaches"]
    },
    "2.7": {
      traits: ["Resource Manager", "Budget Conscious", "Asset Optimizer"],
      strengths: ["Resource Management", "Financial Acumen", "Asset Optimization"],
      growthAreas: ["Resource allocation communication", "Long-term resource planning"],
      stressResponses: ["Optimizes available resources", "Seeks cost-effective solutions"]
    },
    "2.8": {
      traits: ["Risk Manager", "Compliance Focused", "Safety Oriented"],
      strengths: ["Risk Assessment", "Compliance Management", "Safety Leadership"],
      growthAreas: ["Risk communication", "Balancing risk with innovation"],
      stressResponses: ["Assesses potential risks", "Seeks safe, compliant solutions"]
    },

    // South Quadrant - Impact Competencies (3.1-3.8)
    "3.1": {
      traits: ["Results Driver", "Achievement Focused", "Goal Achiever"],
      strengths: ["Results Orientation", "Goal Achievement", "Performance Focus"],
      growthAreas: ["Process vs. results balance", "Sustainable performance"],
      stressResponses: ["Focuses on deliverable outcomes", "Seeks measurable progress"]
    },
    "3.2": {
      traits: ["Customer Advocate", "Service Oriented", "Experience Designer"],
      strengths: ["Customer Focus", "Service Excellence", "Experience Design"],
      growthAreas: ["Internal vs. external customer balance", "Service recovery"],
      stressResponses: ["Prioritizes customer needs", "Seeks customer-centric solutions"]
    },
    "3.3": {
      traits: ["Quality Champion", "Excellence Driver", "Standard Setter"],
      strengths: ["Quality Focus", "Excellence Standards", "Continuous Improvement"],
      growthAreas: ["Quality vs. speed balance", "Quality culture building"],
      stressResponses: ["Maintains high standards", "Seeks quality improvements"]
    },
    "3.4": {
      traits: ["Innovation Catalyst", "Creative Thinker", "Future Builder"],
      strengths: ["Innovation Leadership", "Creative Problem Solving", "Future Orientation"],
      growthAreas: ["Innovation implementation", "Creative idea evaluation"],
      stressResponses: ["Seeks creative alternatives", "Focuses on breakthrough solutions"]
    },
    "3.5": {
      traits: ["Growth Facilitator", "Development Coach", "Talent Builder"],
      strengths: ["People Development", "Talent Management", "Growth Facilitation"],
      growthAreas: ["Development time investment", "Performance vs. development balance"],
      stressResponses: ["Invests in people growth", "Seeks development opportunities"]
    },
    "3.6": {
      traits: ["Communication Bridge", "Message Amplifier", "Information Sharer"],
      strengths: ["Communication Excellence", "Information Sharing", "Message Clarity"],
      growthAreas: ["Communication frequency", "Message consistency"],
      stressResponses: ["Increases communication", "Seeks clarity and understanding"]
    },
    "3.7": {
      traits: ["Community Builder", "Relationship Weaver", "Network Creator"],
      strengths: ["Community Building", "Relationship Management", "Network Development"],
      growthAreas: ["Virtual community building", "Relationship maintenance"],
      stressResponses: ["Strengthens relationships", "Seeks collaborative connections"]
    },
    "3.8": {
      traits: ["Legacy Creator", "Impact Maker", "Sustainability Champion"],
      strengths: ["Legacy Building", "Sustainable Impact", "Long-term Thinking"],
      growthAreas: ["Short-term vs. long-term impact balance", "Legacy communication"],
      stressResponses: ["Focuses on lasting impact", "Seeks sustainable solutions"]
    },

    // West Quadrant - Reflection Competencies (4.1-4.8)
    "4.1": {
      traits: ["Self Reflector", "Learning Seeker", "Growth Mindset Practitioner"],
      strengths: ["Self-Reflection", "Continuous Learning", "Personal Growth"],
      growthAreas: ["Reflection time management", "Learning application"],
      stressResponses: ["Takes time to reflect", "Seeks learning opportunities"]
    },
    "4.2": {
      traits: ["Emotionally Intelligent", "Self-Aware", "Empathy Practitioner"],
      strengths: ["Emotional Intelligence", "Self-Awareness", "Empathy"],
      growthAreas: ["Emotional regulation under pressure", "Empathy boundaries"],
      stressResponses: ["Manages emotions effectively", "Seeks emotional understanding"]
    },
    "4.3": {
      traits: ["Mindful Leader", "Present Moment Focused", "Awareness Cultivator"],
      strengths: ["Mindfulness Practice", "Present Moment Awareness", "Conscious Leadership"],
      growthAreas: ["Mindfulness consistency", "Mindful decision making"],
      stressResponses: ["Practices mindful awareness", "Seeks present moment clarity"]
    },
    "4.4": {
      traits: ["Feedback Seeker", "Learning Oriented", "Growth Facilitator"],
      strengths: ["Feedback Reception", "Learning Agility", "Growth Mindset"],
      growthAreas: ["Difficult feedback processing", "Feedback application"],
      stressResponses: ["Seeks constructive feedback", "Focuses on growth opportunities"]
    },
    "4.5": {
      traits: ["Mentor", "Wisdom Sharer", "Experience Leverager"],
      strengths: ["Mentoring Skills", "Knowledge Transfer", "Wisdom Sharing"],
      growthAreas: ["Mentoring time allocation", "Generational mentoring"],
      stressResponses: ["Shares experience and wisdom", "Seeks mentoring opportunities"]
    },
    "4.6": {
      traits: ["Work-Life Integrator", "Balance Seeker", "Wellness Advocate"],
      strengths: ["Work-Life Integration", "Personal Wellness", "Balance Management"],
      growthAreas: ["Boundary setting", "Sustainable work practices"],
      stressResponses: ["Seeks work-life balance", "Prioritizes personal wellness"]
    },
    "4.7": {
      traits: ["Spiritual Leader", "Purpose Seeker", "Meaning Maker"],
      strengths: ["Spiritual Intelligence", "Purpose Clarity", "Meaning Creation"],
      growthAreas: ["Spiritual practice consistency", "Purpose communication"],
      stressResponses: ["Connects with deeper purpose", "Seeks spiritual guidance"]
    },
    "4.8": {
      traits: ["Wisdom Keeper", "Legacy Builder", "Life Long Learner"],
      strengths: ["Wisdom Integration", "Legacy Planning", "Continuous Learning"],
      growthAreas: ["Wisdom sharing", "Legacy action planning"],
      stressResponses: ["Draws on accumulated wisdom", "Focuses on meaningful legacy"]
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
 * ILP Module Completion Dispatcher
 * Routes module completion events to the appropriate profile evolution handler
 */
export async function handleModuleCompletion(
  moduleId: string, 
  userReflection: string, 
  insights: string[], 
  moduleTitle: string
): Promise<ProfileEvolutionResult> {
  const suggestions = getModuleEvolutionSuggestions(moduleId, '');
  const quadrant = getQuadrantFromModuleId(moduleId);
  
  return await evolveLeadershipProfile({
    moduleId,
    moduleTitle,
    moduleType: quadrant,
    reflectionContent: userReflection,
    insights: insights.join(", "),
    newTraits: suggestions.traits,
    newStrengths: suggestions.strengths,
    newGrowthAreas: suggestions.growthAreas,
    newStressResponses: suggestions.stressResponses
  });
}

/**
 * Determine the quadrant/competency type based on module ID
 */
function getQuadrantFromModuleId(moduleId: string): 'identity' | 'systems' | 'impact' | 'reflection' {
  const [quadrant] = moduleId.split('.');
  switch (quadrant) {
    case '1': return 'identity';     // North - Identity Competencies
    case '2': return 'systems';      // East - Systems Competencies
    case '3': return 'impact';       // South - Impact Competencies
    case '4': return 'reflection';   // West - Reflection Competencies
    default: return 'identity';
  }
}

/**
 * Get module title based on module ID
 */
export function getModuleTitle(moduleId: string): string {
  const moduleTitles: Record<string, string> = {
    // North Quadrant - Identity Competencies
    "1.1": "Self-Awareness and Authentic Leadership",
    "1.2": "Cultural Competence and Bias Recognition", 
    "1.3": "Growth Mindset and Learning Agility",
    "1.4": "Empathy and Perspective Taking",
    "1.5": "Authentic Communication",
    "1.6": "Personal Resilience and Stress Management",
    "1.7": "Leadership Presence and Confidence",
    "1.8": "Purpose and Vision",
    
    // East Quadrant - Systems Competencies
    "2.1": "Systems Thinking and Complexity",
    "2.2": "Strategic Planning and Future Focus",
    "2.3": "Team Building and Collaboration",
    "2.4": "Decision Making and Problem Solving",
    "2.5": "Leading Change and Innovation",
    "2.6": "Process Optimization and Excellence",
    "2.7": "Resource Management and Financial Acumen",
    "2.8": "Risk Management and Compliance",
    
    // South Quadrant - Impact Competencies
    "3.1": "Results Orientation and Achievement",
    "3.2": "Customer Focus and Service Excellence",
    "3.3": "Quality Focus and Continuous Improvement",
    "3.4": "Innovation and Creative Problem Solving",
    "3.5": "People Development and Talent Management",
    "3.6": "Communication Excellence and Information Sharing",
    "3.7": "Community Building and Relationship Management",
    "3.8": "Legacy Building and Sustainable Impact",
    
    // West Quadrant - Reflection Competencies
    "4.1": "Self-Reflection and Continuous Learning",
    "4.2": "Emotional Intelligence and Self-Awareness",
    "4.3": "Mindfulness and Present Moment Awareness",
    "4.4": "Feedback Reception and Learning Agility",
    "4.5": "Mentoring and Wisdom Sharing",
    "4.6": "Work-Life Integration and Personal Wellness",
    "4.7": "Spiritual Intelligence and Purpose",
    "4.8": "Wisdom Integration and Legacy Planning"
  };
  
  return moduleTitles[moduleId] || `Module ${moduleId}`;
}

/**
 * Comprehensive module completion handlers for all 32 ILP modules
 */

// North Quadrant Handlers (Identity Competencies 1.1-1.8)
export const handleModule1_1Completion = (userReflection: string, insights: string[]) => 
  handleModuleCompletion("1.1", userReflection, insights, getModuleTitle("1.1"));

export const handleModule1_2Completion = (userReflection: string, insights: string[]) => 
  handleModuleCompletion("1.2", userReflection, insights, getModuleTitle("1.2"));

export const handleModule1_3Completion = (userReflection: string, insights: string[]) => 
  handleModuleCompletion("1.3", userReflection, insights, getModuleTitle("1.3"));

export const handleModule1_4Completion = (userReflection: string, insights: string[]) => 
  handleModuleCompletion("1.4", userReflection, insights, getModuleTitle("1.4"));

export const handleModule1_5Completion = (userReflection: string, insights: string[]) => 
  handleModuleCompletion("1.5", userReflection, insights, getModuleTitle("1.5"));

export const handleModule1_6Completion = (userReflection: string, insights: string[]) => 
  handleModuleCompletion("1.6", userReflection, insights, getModuleTitle("1.6"));

export const handleModule1_7Completion = (userReflection: string, insights: string[]) => 
  handleModuleCompletion("1.7", userReflection, insights, getModuleTitle("1.7"));

export const handleModule1_8Completion = (userReflection: string, insights: string[]) => 
  handleModuleCompletion("1.8", userReflection, insights, getModuleTitle("1.8"));

// East Quadrant Handlers (Systems Competencies 2.1-2.8)
export const handleModule2_1Completion = (userReflection: string, insights: string[]) => 
  handleModuleCompletion("2.1", userReflection, insights, getModuleTitle("2.1"));

export const handleModule2_2Completion = (userReflection: string, insights: string[]) => 
  handleModuleCompletion("2.2", userReflection, insights, getModuleTitle("2.2"));

export const handleModule2_3Completion = (userReflection: string, insights: string[]) => 
  handleModuleCompletion("2.3", userReflection, insights, getModuleTitle("2.3"));

export const handleModule2_4Completion = (userReflection: string, insights: string[]) => 
  handleModuleCompletion("2.4", userReflection, insights, getModuleTitle("2.4"));

export const handleModule2_5Completion = (userReflection: string, insights: string[]) => 
  handleModuleCompletion("2.5", userReflection, insights, getModuleTitle("2.5"));

export const handleModule2_6Completion = (userReflection: string, insights: string[]) => 
  handleModuleCompletion("2.6", userReflection, insights, getModuleTitle("2.6"));

export const handleModule2_7Completion = (userReflection: string, insights: string[]) => 
  handleModuleCompletion("2.7", userReflection, insights, getModuleTitle("2.7"));

export const handleModule2_8Completion = (userReflection: string, insights: string[]) => 
  handleModuleCompletion("2.8", userReflection, insights, getModuleTitle("2.8"));

// South Quadrant Handlers (Impact Competencies 3.1-3.8)
export const handleModule3_1Completion = (userReflection: string, insights: string[]) => 
  handleModuleCompletion("3.1", userReflection, insights, getModuleTitle("3.1"));

export const handleModule3_2Completion = (userReflection: string, insights: string[]) => 
  handleModuleCompletion("3.2", userReflection, insights, getModuleTitle("3.2"));

export const handleModule3_3Completion = (userReflection: string, insights: string[]) => 
  handleModuleCompletion("3.3", userReflection, insights, getModuleTitle("3.3"));

export const handleModule3_4Completion = (userReflection: string, insights: string[]) => 
  handleModuleCompletion("3.4", userReflection, insights, getModuleTitle("3.4"));

export const handleModule3_5Completion = (userReflection: string, insights: string[]) => 
  handleModuleCompletion("3.5", userReflection, insights, getModuleTitle("3.5"));

export const handleModule3_6Completion = (userReflection: string, insights: string[]) => 
  handleModuleCompletion("3.6", userReflection, insights, getModuleTitle("3.6"));

export const handleModule3_7Completion = (userReflection: string, insights: string[]) => 
  handleModuleCompletion("3.7", userReflection, insights, getModuleTitle("3.7"));

export const handleModule3_8Completion = (userReflection: string, insights: string[]) => 
  handleModuleCompletion("3.8", userReflection, insights, getModuleTitle("3.8"));

// West Quadrant Handlers (Reflection Competencies 4.1-4.8)
export const handleModule4_1Completion = (userReflection: string, insights: string[]) => 
  handleModuleCompletion("4.1", userReflection, insights, getModuleTitle("4.1"));

export const handleModule4_2Completion = (userReflection: string, insights: string[]) => 
  handleModuleCompletion("4.2", userReflection, insights, getModuleTitle("4.2"));

export const handleModule4_3Completion = (userReflection: string, insights: string[]) => 
  handleModuleCompletion("4.3", userReflection, insights, getModuleTitle("4.3"));

export const handleModule4_4Completion = (userReflection: string, insights: string[]) => 
  handleModuleCompletion("4.4", userReflection, insights, getModuleTitle("4.4"));

export const handleModule4_5Completion = (userReflection: string, insights: string[]) => 
  handleModuleCompletion("4.5", userReflection, insights, getModuleTitle("4.5"));

export const handleModule4_6Completion = (userReflection: string, insights: string[]) => 
  handleModuleCompletion("4.6", userReflection, insights, getModuleTitle("4.6"));

export const handleModule4_7Completion = (userReflection: string, insights: string[]) => 
  handleModuleCompletion("4.7", userReflection, insights, getModuleTitle("4.7"));

export const handleModule4_8Completion = (userReflection: string, insights: string[]) => 
  handleModuleCompletion("4.8", userReflection, insights, getModuleTitle("4.8"));

/**
 * Example usage in any module component:
 * 
 * ```typescript
 * import { handleModule1_1Completion } from '@/lib/profileEvolution';
 * 
 * // On module completion
 * await handleModule1_1Completion(
 *   "I discovered my core values include integrity, innovation, and inclusion...",
 *   ["Self-awareness", "Values clarity", "Authentic leadership"]
 * );
 * ```
 */
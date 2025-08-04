/* ==========================================================================
   LEADERSHIP STYLES COMPARISON - Comprehensive Leadership Style Analysis
   ========================================================================== */

import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { Link } from "wouter";
import { ArrowLeft, Star, Users, Brain, Target, Compass, Lightbulb, Shield, Zap } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import Starfield from "@/components/starfield";
import UnitNavigationBanner from "@/components/unit-navigation-banner";

export default function LeadershipStylesComparison() {
  const { user, isLoading } = useAuth();
  const { toast } = useToast();

  // Redirect to home if not authenticated
  useEffect(() => {
    if (!isLoading && !user) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [user, isLoading, toast]);

  if (isLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-orange-400"></div>
      </div>
    );
  }

  const leadershipStyles = [
    {
      name: "Adaptive Leader",
      icon: Compass,
      color: "bg-blue-500",
      textColor: "text-blue-400",
      description: "Adjusts leadership style based on situations and team dynamics",
      strengths: [
        "Flexible approach to different situations",
        "Strong emotional intelligence",
        "Effective in diverse team environments",
        "Responsive to changing needs"
      ],
      challenges: [
        "May appear inconsistent to some team members",
        "Requires high self-awareness",
        "Can be energy-intensive"
      ],
      bestFor: "Dynamic environments, diverse teams, rapidly changing situations",
      communication: "Tailors communication style to individual and situational needs"
    },
    {
      name: "Visionary Leader",
      icon: Star,
      color: "bg-amber-500",
      textColor: "text-amber-400",
      description: "Inspires and motivates through compelling future vision",
      strengths: [
        "Creates inspiring organizational vision",
        "Motivates through purpose and meaning",
        "Strong strategic thinking",
        "Excellent at driving innovation"
      ],
      challenges: [
        "May neglect day-to-day operations",
        "Can be seen as disconnected from details",
        "Risk of over-promising"
      ],
      bestFor: "Organizational transformation, startup environments, innovation-driven teams",
      communication: "Inspiring, future-focused, big-picture oriented"
    },
    {
      name: "Collaborative Leader",
      icon: Users,
      color: "bg-green-500",
      textColor: "text-green-400",
      description: "Emphasizes teamwork, consensus, and shared decision-making",
      strengths: [
        "Builds strong team cohesion",
        "Encourages diverse perspectives",
        "Creates inclusive environments",
        "Develops team capabilities"
      ],
      challenges: [
        "Decision-making can be slow",
        "May struggle with unpopular decisions",
        "Can be challenging in crisis situations"
      ],
      bestFor: "Knowledge work, creative teams, consensus-driven organizations",
      communication: "Inclusive, consultative, empathetic listening"
    },
    {
      name: "Analytical Leader",
      icon: Brain,
      color: "bg-purple-500",
      textColor: "text-purple-400",
      description: "Makes decisions based on data, logic, and systematic analysis",
      strengths: [
        "Data-driven decision making",
        "Strong problem-solving skills",
        "Reduces bias in decisions",
        "Excellent at process optimization"
      ],
      challenges: [
        "May undervalue emotional factors",
        "Can be seen as cold or impersonal",
        "May suffer from analysis paralysis"
      ],
      bestFor: "Technical teams, process improvement, research environments",
      communication: "Fact-based, logical, structured presentations"
    },
    {
      name: "Results-Oriented Leader",
      icon: Target,
      color: "bg-red-500",
      textColor: "text-red-400",
      description: "Focuses intensely on achieving specific outcomes and goals",
      strengths: [
        "Strong goal achievement",
        "Clear performance expectations",
        "Drives accountability",
        "Effective in competitive environments"
      ],
      challenges: [
        "May neglect team development",
        "Risk of burnout in team",
        "Can create pressure-heavy environment"
      ],
      bestFor: "Sales teams, project delivery, turnaround situations",
      communication: "Direct, goal-focused, performance-oriented"
    },
    {
      name: "Coaching Leader",
      icon: Lightbulb,
      color: "bg-teal-500",
      textColor: "text-teal-400",
      description: "Develops team members through guidance and skill-building",
      strengths: [
        "Develops individual capabilities",
        "Builds long-term team strength",
        "Creates learning culture",
        "Strong at delegation"
      ],
      challenges: [
        "May be slow in fast-paced environments",
        "Requires significant time investment",
        "Not suitable for all team members"
      ],
      bestFor: "Development-focused roles, mentoring situations, growing teams",
      communication: "Supportive, questioning, development-focused"
    },
    {
      name: "Servant Leader",
      icon: Shield,
      color: "bg-indigo-500",
      textColor: "text-indigo-400",
      description: "Prioritizes serving team members and enabling their success",
      strengths: [
        "High team loyalty and trust",
        "Strong ethical foundation",
        "Empowers team members",
        "Creates psychologically safe environment"
      ],
      challenges: [
        "May be seen as lacking authority",
        "Can struggle with tough decisions",
        "May be taken advantage of"
      ],
      bestFor: "Values-driven organizations, non-profits, community-focused teams",
      communication: "Humble, supportive, service-oriented"
    },
    {
      name: "Transformational Leader",
      icon: Zap,
      color: "bg-orange-500",
      textColor: "text-orange-400",
      description: "Drives significant organizational and cultural change",
      strengths: [
        "Catalyzes major transformations",
        "Inspires extraordinary performance",
        "Creates lasting change",
        "Develops future leaders"
      ],
      challenges: [
        "Can create instability",
        "May overwhelm some team members",
        "Requires significant energy"
      ],
      bestFor: "Major change initiatives, crisis situations, cultural transformation",
      communication: "Inspiring, change-focused, transformation-oriented"
    }
  ];

  return (
    <div className="relative min-h-screen">
      <Starfield />
      
      {/* Unit Navigation Banner */}
      <UnitNavigationBanner />
      
      {/* Header */}
      <div className="relative z-10 py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <Link href="/">
            <button className="flex items-center gap-2 text-gray-300 hover:text-orange-400 transition-colors mb-8">
              <ArrowLeft className="h-5 w-5" />
              Back to Dashboard
            </button>
          </Link>

          <div className="content-card p-8 text-center mb-8">
            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-blue-400 to-purple-600 flex items-center justify-center">
              <Compass className="w-10 h-10 text-white" />
            </div>
            <h1 className="font-serif text-4xl font-bold gradient-text mb-2">Leadership Styles Comparison</h1>
            <p className="text-xl text-gray-300 mb-4">
              Explore different leadership approaches and discover which styles align with your context and goals
            </p>
          </div>
        </div>
      </div>

      {/* Leadership Styles Grid */}
      <div className="relative z-10 pb-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {leadershipStyles.map((style, index) => {
              const IconComponent = style.icon;
              
              return (
                <div key={index} className="content-card p-6 hover:shadow-xl transition-all duration-300">
                  <div className="flex items-center gap-4 mb-4">
                    <div className={`w-12 h-12 rounded-full ${style.color} flex items-center justify-center`}>
                      <IconComponent className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-serif text-xl font-bold text-white">{style.name}</h3>
                      <p className="text-gray-300 text-sm">{style.description}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h4 className={`font-semibold ${style.textColor} mb-2 text-sm`}>Key Strengths</h4>
                      <ul className="text-xs text-gray-300 space-y-1">
                        {style.strengths.map((strength, idx) => (
                          <li key={idx} className="flex items-start gap-1">
                            <span className={`${style.textColor} mt-1`}>•</span>
                            <span>{strength}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-semibold text-red-400 mb-2 text-sm">Potential Challenges</h4>
                      <ul className="text-xs text-gray-300 space-y-1">
                        {style.challenges.map((challenge, idx) => (
                          <li key={idx} className="flex items-start gap-1">
                            <span className="text-red-400 mt-1">•</span>
                            <span>{challenge}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-gray-600">
                    <div className="mb-2">
                      <span className="text-xs font-semibold text-gray-400">Best For: </span>
                      <span className="text-xs text-gray-200">{style.bestFor}</span>
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-gray-400">Communication Style: </span>
                      <span className="text-xs text-gray-200">{style.communication}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Comparison Matrix */}
          <div className="content-card p-8 mt-8">
            <h2 className="font-serif text-2xl font-bold text-white mb-6 text-center">Quick Comparison Matrix</h2>
            
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-600">
                    <th className="text-left py-3 px-2 text-gray-300 font-semibold">Leadership Style</th>
                    <th className="text-center py-3 px-2 text-gray-300 font-semibold">Flexibility</th>
                    <th className="text-center py-3 px-2 text-gray-300 font-semibold">Speed</th>
                    <th className="text-center py-3 px-2 text-gray-300 font-semibold">Team Development</th>
                    <th className="text-center py-3 px-2 text-gray-300 font-semibold">Innovation</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { name: "Adaptive", flexibility: "High", speed: "Medium", development: "High", innovation: "High" },
                    { name: "Visionary", flexibility: "Medium", speed: "Medium", development: "Medium", innovation: "Very High" },
                    { name: "Collaborative", flexibility: "High", speed: "Low", development: "Very High", innovation: "High" },
                    { name: "Analytical", flexibility: "Low", speed: "Low", development: "Medium", innovation: "Medium" },
                    { name: "Results-Oriented", flexibility: "Low", speed: "High", development: "Low", innovation: "Low" },
                    { name: "Coaching", flexibility: "Medium", speed: "Low", development: "Very High", innovation: "Medium" },
                    { name: "Servant", flexibility: "High", speed: "Medium", development: "High", innovation: "Medium" },
                    { name: "Transformational", flexibility: "Medium", speed: "Medium", development: "High", innovation: "Very High" }
                  ].map((row, idx) => (
                    <tr key={idx} className="border-b border-gray-700 hover:bg-gray-800/30">
                      <td className="py-3 px-2 text-white font-medium">{row.name}</td>
                      <td className="py-3 px-2 text-center text-gray-300">{row.flexibility}</td>
                      <td className="py-3 px-2 text-center text-gray-300">{row.speed}</td>
                      <td className="py-3 px-2 text-center text-gray-300">{row.development}</td>
                      <td className="py-3 px-2 text-center text-gray-300">{row.innovation}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Action Section */}
          <div className="content-card p-6 mt-8 text-center">
            <h3 className="font-serif text-xl font-bold text-white mb-4">Ready to Discover Your Leadership Style?</h3>
            <p className="text-gray-300 mb-6">
              Take our comprehensive leadership assessment to understand your unique approach and how to leverage it effectively.
            </p>
            <Link href="/">
              <button className="themed-btn px-8 py-3">
                Return to Assessment
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
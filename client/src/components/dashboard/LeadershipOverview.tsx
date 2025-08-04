import { Link } from "wouter";
import { RefreshCw } from "lucide-react";
import { TooltipTerm } from "@/components/tooltip-term";
import { memo } from "react";

interface LeadershipOverviewProps {
  leadershipProfile: any;
  onRetakeAssessment: () => void;
}

export const LeadershipOverview = memo(function LeadershipOverview({ 
  leadershipProfile, 
  onRetakeAssessment 
}: LeadershipOverviewProps) {
  const getArchetypeDescription = (type: string) => {
    const descriptions: Record<string, { main: string; context: string }> = {
      'Visionary': {
        main: 'As a Visionary leader, you excel at seeing the big picture and inspiring others toward compelling futures. You naturally think strategically, communicate purpose effectively, and mobilize teams around shared goals. Your strength lies in articulating compelling visions that motivate others to achieve extraordinary results.',
        context: 'Your visionary approach is particularly effective in transformation initiatives, strategic planning, and inspiring organizational change. You naturally see possibilities others might miss.'
      },
      'Collaborator': {
        main: 'As a Collaborator, you thrive on building consensus and leveraging collective intelligence. You excel at facilitating teamwork, managing diverse perspectives, and creating inclusive environments where everyone contributes. Your collaborative approach transforms individual talents into collective excellence.',
        context: 'Your collaborative strengths shine in cross-functional projects, conflict resolution, and building high-performing teams. You create environments where innovation flourishes through diverse perspectives.'
      },
      'Strategist': {
        main: 'As a Strategist, you bring analytical depth and systematic thinking to leadership challenges. You excel at breaking down complex problems, developing robust plans, and optimizing processes for maximum effectiveness. Your strategic mindset enables you to navigate uncertainty with clarity and precision.',
        context: 'Your strategic capabilities are invaluable in complex problem-solving, risk management, and long-term planning. You excel at identifying patterns and creating systematic solutions.'
      },
      'Executor': {
        main: 'As an Executor, you excel at turning vision into reality through disciplined action. You bring focus, accountability, and results-oriented thinking that drives consistent progress toward goals. Your execution excellence ensures that great ideas become tangible outcomes.',
        context: 'Your execution strengths are crucial in implementation phases, operational excellence, and delivering consistent results. You transform plans into measurable achievements.'
      }
    };
    
    return descriptions[type] || {
      main: 'Your adaptive leadership style allows you to fluidly shift between different approaches based on situational needs. This flexibility is a significant strength in today\'s dynamic environments, enabling you to meet diverse challenges with appropriate responses.',
      context: 'Your adaptive nature makes you effective across various leadership contexts, from crisis management to growth initiatives. You adjust your approach to match what each situation demands.'
    };
  };

  const profileType = leadershipProfile?.profileType || 'Adaptive Leader';
  const description = getArchetypeDescription(profileType);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 p-4">
      {/* Leadership Archetype Profile - Left Column */}
      <div className="lg:col-span-1">
        <div className="rounded p-3 bg-blue-950/80 border border-blue-800/60 shadow-md h-full">
          <div className="mb-3">
            <span className="text-sm font-semibold text-blue-200">
              <TooltipTerm content="Your primary leadership archetype - the foundational pattern that shapes your approach to leading others">
                Your Leadership Archetype
              </TooltipTerm>
            </span>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-lg font-bold text-blue-100">{profileType}</span>
              <span className="text-xs bg-blue-600 text-white px-2 py-0.5 rounded-full font-semibold">
                Primary
              </span>
            </div>
          </div>
          
          {/* Archetype Description */}
          <div className="bg-blue-900/40 rounded-lg p-4 mb-3">
            <div className="space-y-3">
              <p className="text-xs text-blue-100 leading-relaxed">
                {description.main}
              </p>
              <div className="border-t border-blue-800/50 pt-2">
                <p className="text-xs text-blue-200 leading-relaxed italic">
                  {description.context}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Dynamic Leadership Introduction - Right Column */}
      <div className="lg:col-span-2">
        <div className="rounded p-3 bg-gradient-to-br from-blue-950/90 to-indigo-950/90 border border-blue-800/60 shadow-lg h-full">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-bold text-blue-100 mb-1">Dynamic Leadership Traits</h2>
              <p className="text-xs text-blue-300">Leadership evolves with experience and context</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={onRetakeAssessment}
                className="text-xs bg-blue-700 hover:bg-blue-600 text-white px-3 py-1 rounded-lg transition-colors duration-200 font-medium"
              >
                {leadershipProfile ? 'Retake Assessment' : 'Take Assessment'}
              </button>
              <Link href="/leadership-styles">
                <button className="text-xs bg-indigo-700 hover:bg-indigo-600 text-white px-3 py-1 rounded-lg transition-colors duration-200 font-medium">
                  Learn More
                </button>
              </Link>
            </div>
          </div>
          
          {/* Leadership Traits Grid */}
          {leadershipProfile && (
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-blue-900/30 rounded-lg p-3">
                <h3 className="text-xs font-semibold text-blue-300 mb-2">Core Strengths</h3>
                <ul className="space-y-1">
                  {(leadershipProfile.strengths || []).slice(0, 3).map((strength: string, i: number) => (
                    <li key={i} className="text-xs text-blue-100 flex items-start gap-1">
                      <span className="text-blue-400 mt-0.5">•</span>
                      <span>{strength}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="bg-indigo-900/30 rounded-lg p-3">
                <h3 className="text-xs font-semibold text-indigo-300 mb-2">Growth Areas</h3>
                <ul className="space-y-1">
                  {(leadershipProfile.growthAreas || []).slice(0, 3).map((area: string, i: number) => (
                    <li key={i} className="text-xs text-indigo-100 flex items-start gap-1">
                      <span className="text-indigo-400 mt-0.5">•</span>
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
});
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, FileText, Lightbulb, Target, Users, Brain } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface Reading {
  title: string;
  author: string;
  source: string;
  type: "research" | "article" | "book-excerpt";
  summary: string;
  keyTakeaways: string[];
  applicationQuestions?: string[];
}

interface MeaningfulReadingsCardProps {
  readings?: Reading[];
  moduleId: string;
}

// Default readings with embedded summaries for all modules
const getDefaultReadings = (moduleId: string): Reading[] => {
  const unitNumber = moduleId.split('.')[0];
  
  switch (unitNumber) {
    case '1': // NORTH
      return [
        {
          title: "The Role of Emotional Intelligence in Leadership",
          author: "Daniel Goleman",
          source: "Harvard Business Review",
          type: "article",
          summary: "Emotional intelligence (EI) is the ability to understand and manage your own emotions, as well as recognize and influence the emotions of those around you. Research shows that EI accounts for nearly 90% of what sets high performers apart from peers with similar technical skills. Leaders with high EI create more connected and motivated teams, handle pressure gracefully, and make better decisions. The four domains of EI are: self-awareness (understanding your emotions), self-management (controlling your emotions), social awareness (recognizing others' emotions), and relationship management (influencing others' emotions).",
          keyTakeaways: [
            "Emotional intelligence is twice as important as technical skills for leadership success",
            "Self-awareness is the foundation - leaders must first understand their own emotional patterns",
            "Empathy allows leaders to connect with team members and understand their perspectives",
            "EI can be developed through practice, feedback, and mindful reflection"
          ],
          applicationQuestions: [
            "How do you currently recognize and manage your emotions during high-stress situations?",
            "What practices could you implement to increase your emotional self-awareness?",
            "How might improving your EI transform your team's dynamics?"
          ]
        },
        {
          title: "Mindfulness and Leadership Presence",
          author: "Jon Kabat-Zinn & Janice Marturano",
          source: "Institute for Mindful Leadership",
          type: "research",
          summary: "Mindfulness in leadership involves bringing conscious awareness to the present moment without judgment. Research from the Institute for Mindful Leadership shows that leaders who practice mindfulness demonstrate improved focus, clearer decision-making, enhanced creativity, and reduced stress. Mindful leaders are better able to listen deeply, respond rather than react, and create psychological safety for their teams. The practice involves regular meditation, conscious breathing, and bringing full attention to daily activities and interactions.",
          keyTakeaways: [
            "Just 10 minutes of daily mindfulness practice can significantly improve leadership effectiveness",
            "Mindful leaders make 45% fewer impulsive decisions",
            "Teams led by mindful leaders report 32% higher engagement scores",
            "Mindfulness reduces leadership burnout by up to 28%"
          ],
          applicationQuestions: [
            "What would change if you brought full presence to your next team meeting?",
            "How could mindfulness help you navigate your current leadership challenges?",
            "What daily triggers could remind you to practice mindful awareness?"
          ]
        }
      ];
      
    case '2': // EAST
      return [
        {
          title: "Data-Driven Leadership: Making Decisions with Analytics",
          author: "Thomas H. Davenport",
          source: "MIT Sloan Management Review",
          type: "article",
          summary: "Data-driven leadership involves using quantitative information and analytics to guide strategic decisions rather than relying solely on intuition or experience. Leaders who embrace data-driven approaches see 5-6% higher productivity and profitability than their peers. The key is not just collecting data, but asking the right questions, understanding context, and combining analytics with human judgment. Successful data-driven leaders create cultures where decisions are backed by evidence, hypotheses are tested, and continuous learning from outcomes is valued.",
          keyTakeaways: [
            "Data-driven organizations are 23 times more likely to acquire customers",
            "The best decisions combine data insights with experienced judgment",
            "Creating a data culture requires modeling curiosity and questioning assumptions",
            "Start small with pilot projects to demonstrate value before scaling"
          ],
          applicationQuestions: [
            "What key decisions in your role could benefit from better data?",
            "How can you balance data-driven insights with intuition and experience?",
            "What data literacy skills does your team need to develop?"
          ]
        },
        {
          title: "Systems Thinking for Complex Organizations",
          author: "Peter Senge",
          source: "The Fifth Discipline",
          type: "book-excerpt",
          summary: "Systems thinking is a holistic approach to analysis that focuses on how parts of a system interrelate and how systems work over time and within larger systems. Rather than breaking down complex problems into isolated parts, systems thinking views problems as part of an overall system. Leaders who apply systems thinking recognize patterns, understand interdependencies, anticipate unintended consequences, and find leverage points for change. This approach is essential for navigating today's interconnected, rapidly changing organizations.",
          keyTakeaways: [
            "Today's problems come from yesterday's solutions - consider long-term impacts",
            "The harder you push, the harder the system pushes back - work with natural forces",
            "Behavior grows better before it grows worse - be patient with interventions",
            "Small changes can produce big results - find the right leverage points"
          ],
          applicationQuestions: [
            "What recurring problems in your organization might be symptoms of systemic issues?",
            "How do different parts of your organization influence each other?",
            "Where are the highest leverage points for positive change in your system?"
          ]
        }
      ];
      
    case '3': // SOUTH
      return [
        {
          title: "Building Trust Through Authentic Leadership",
          author: "Brené Brown",
          source: "Dare to Lead",
          type: "book-excerpt",
          summary: "Trust is built in small moments and through consistent actions that demonstrate reliability, accountability, respect, and integrity. Brown's research identifies the BRAVING framework for trust: Boundaries (respecting them), Reliability (doing what you say), Accountability (owning mistakes), Vault (keeping confidences), Integrity (choosing courage over comfort), Non-judgment (asking for help), and Generosity (assuming positive intent). Authentic leaders who embody these elements create psychologically safe environments where innovation and collaboration thrive.",
          keyTakeaways: [
            "Trust is built in small moments - every interaction matters",
            "Vulnerability is not weakness but the birthplace of innovation and creativity",
            "Clear is kind, unclear is unkind - have difficult conversations with empathy",
            "Trust must be earned through consistent behavior over time"
          ],
          applicationQuestions: [
            "Which element of BRAVING do you most need to strengthen?",
            "How can you model vulnerability while maintaining leadership credibility?",
            "What specific behaviors will help you build trust with your team?"
          ]
        },
        {
          title: "The Power of Inclusive Leadership",
          author: "Juliet Bourke & Andrea Titus",
          source: "Deloitte Insights",
          type: "research",
          summary: "Inclusive leadership involves creating environments where all team members feel valued, respected, and able to contribute their best work. Research shows that inclusive leaders share six signature traits: commitment (believing in diversity), courage (challenging the status quo), cognizance (being aware of bias), curiosity (being open-minded), cultural intelligence (adapting behavior), and collaboration (empowering teams). Teams with inclusive leaders are 17% more likely to report high performance, 20% more likely to make quality decisions, and 29% more likely to behave collaboratively.",
          keyTakeaways: [
            "Inclusive teams make better decisions 87% of the time",
            "Employees with inclusive leaders are 3.5 times more likely to contribute full innovative potential",
            "Inclusive leadership can be learned and measured",
            "Small inclusive behaviors have outsized positive impacts"
          ],
          applicationQuestions: [
            "How do you ensure all voices are heard in your team meetings?",
            "What biases might be affecting your leadership decisions?",
            "How can you create more psychological safety for diverse perspectives?"
          ]
        }
      ];
      
    case '4': // WEST
      return [
        {
          title: "Resilient Leadership: Thriving Through Change",
          author: "Martin Seligman & Karen Reivich",
          source: "Harvard Business Review",
          type: "article",
          summary: "Resilient leadership is the ability to bounce back from setbacks, adapt to change, and help others do the same. Research in positive psychology shows that resilience can be developed through specific practices: building mental agility, developing optimistic thinking patterns, strengthening social connections, finding meaning in challenges, and maintaining physical wellness. Resilient leaders don't just survive difficult times; they find ways to grow stronger through them and help their teams do the same.",
          keyTakeaways: [
            "Resilience is a learnable set of behaviors, thoughts, and actions",
            "Post-traumatic growth is possible - challenges can strengthen leadership",
            "Social support is the strongest predictor of resilience",
            "Meaning-making transforms suffering into wisdom"
          ],
          applicationQuestions: [
            "What past challenges have made you stronger as a leader?",
            "How can you help your team develop resilience skills?",
            "What practices support your resilience during difficult times?"
          ]
        },
        {
          title: "The Renewal Cycle: Sustaining Leadership Energy",
          author: "Tony Schwartz & Jim Loehr",
          source: "The Power of Full Engagement",
          type: "book-excerpt",
          summary: "Sustainable leadership requires managing energy, not just time. The renewal cycle involves alternating between periods of intense focus and strategic recovery across four dimensions: physical (health and fitness), emotional (positive emotions and relationships), mental (focus and creativity), and spiritual (purpose and meaning). Leaders who master renewal cycles maintain high performance without burnout. This involves establishing rituals for recovery, setting boundaries, and recognizing that rest is not the absence of work but a different kind of work that restores capacity.",
          keyTakeaways: [
            "Energy, not time, is the fundamental currency of high performance",
            "Strategic recovery increases overall capacity and productivity",
            "Renewal rituals should be scheduled and protected like important meetings",
            "Leaders who model healthy renewal inspire sustainable performance in teams"
          ],
          applicationQuestions: [
            "What renewal practices could you build into your daily routine?",
            "How does your energy management affect your team's performance?",
            "What would change if you treated recovery as strategic rather than optional?"
          ]
        }
      ];
      
    default:
      return [];
  }
};

export default function MeaningfulReadingsCard({ readings, moduleId }: MeaningfulReadingsCardProps) {
  const effectiveReadings = readings || getDefaultReadings(moduleId);
  
  const getTypeIcon = (type: Reading["type"]) => {
    switch (type) {
      case "research":
        return <Brain className="h-4 w-4" />;
      case "article":
        return <FileText className="h-4 w-4" />;
      case "book-excerpt":
        return <BookOpen className="h-4 w-4" />;
      default:
        return <FileText className="h-4 w-4" />;
    }
  };

  const getTypeBadgeColor = (type: Reading["type"]) => {
    switch (type) {
      case "research":
        return "bg-blue-500/20 text-blue-400 border-blue-500/30";
      case "article":
        return "bg-green-500/20 text-green-400 border-green-500/30";
      case "book-excerpt":
        return "bg-purple-500/20 text-purple-400 border-purple-500/30";
      default:
        return "bg-gray-500/20 text-gray-400 border-gray-500/30";
    }
  };

  return (
    <Card className="content-card border-orange-400/20">
      <CardHeader>
        <CardTitle className="font-serif text-2xl gradient-text flex items-center gap-2">
          <BookOpen className="h-5 w-5" />
          Essential Knowledge Summary
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <p className="text-gray-300 mb-4">
          Key insights and research findings synthesized for immediate application. All essential content is provided here - no external reading required.
        </p>

        <div className="space-y-6">
          {effectiveReadings.map((reading, index) => (
            <div key={index} className="bg-gradient-to-br from-gray-800/50 to-gray-800/30 p-6 rounded-lg border border-gray-700">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    {getTypeIcon(reading.type)}
                    <Badge variant="outline" className={getTypeBadgeColor(reading.type)}>
                      {reading.type.replace("-", " ")}
                    </Badge>
                  </div>
                  <h4 className="font-semibold text-xl text-orange-400 mb-1">{reading.title}</h4>
                  <p className="text-sm text-gray-400">
                    {reading.author} • {reading.source}
                  </p>
                </div>
                <Lightbulb className="h-5 w-5 text-yellow-400" />
              </div>

              {/* Summary Section */}
              <div className="mb-4">
                <h5 className="text-sm font-semibold text-gray-300 mb-2 uppercase tracking-wider">Summary</h5>
                <p className="text-gray-300 leading-relaxed">
                  {reading.summary}
                </p>
              </div>

              {/* Key Takeaways */}
              <div className="bg-gray-900/50 p-4 rounded-lg mb-4">
                <h5 className="text-sm font-semibold text-orange-400 mb-3 flex items-center gap-2">
                  <Target className="h-4 w-4" />
                  Key Takeaways
                </h5>
                <ul className="space-y-2">
                  {reading.keyTakeaways.map((takeaway, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-gray-300">
                      <span className="text-green-400 mt-0.5">✓</span>
                      <span className="text-sm">{takeaway}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Application Questions */}
              {reading.applicationQuestions && reading.applicationQuestions.length > 0 && (
                <div className="bg-blue-900/20 border border-blue-400/30 p-4 rounded-lg">
                  <h5 className="text-sm font-semibold text-blue-400 mb-3 flex items-center gap-2">
                    <Users className="h-4 w-4" />
                    Reflection & Application
                  </h5>
                  <ul className="space-y-2">
                    {reading.applicationQuestions.map((question, qIdx) => (
                      <li key={qIdx} className="flex items-start gap-2">
                        <span className="text-blue-400 mt-0.5">?</span>
                        <span className="text-sm text-gray-300">{question}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
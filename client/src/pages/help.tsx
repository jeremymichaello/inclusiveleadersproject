import { Link } from "wouter";
import { ArrowLeft, BookOpen, Users, Target, Brain, Star, Eye, Volume2 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function Help() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-gray-100">
      {/* Header */}
      <div className="bg-gray-800/50 backdrop-blur-sm border-b border-gray-700 sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link href="/dashboard">
              <button className="flex items-center gap-2 text-orange-300 hover:text-orange-200 transition-colors">
                <ArrowLeft className="h-5 w-5" />
                Back to Dashboard
              </button>
            </Link>
            <h1 className="text-xl font-bold text-orange-300">ILP Help Center</h1>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Welcome Section */}
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 gradient-text">
              Welcome to the Inclusive Leaders Project
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Your comprehensive guide to navigating and maximizing your leadership development journey.
            </p>
          </div>

          {/* Navigation Guide */}
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <Card className="bg-gray-800/50 border-gray-700">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-orange-300">
                  <Star className="h-5 w-5" />
                  The Compass Dashboard
                </CardTitle>
              </CardHeader>
              <CardContent className="text-gray-300">
                <p className="mb-4">
                  The central compass represents your leadership journey with four key directions:
                </p>
                <ul className="space-y-2 text-sm">
                  <li><strong>NORTH (Sense):</strong> Develop your awareness and perception skills</li>
                  <li><strong>EAST (Track):</strong> Monitor progress and set goals</li>
                  <li><strong>SOUTH (Align):</strong> Harmonize values and actions</li>
                  <li><strong>WEST (Repair, Restore, Rejoice):</strong> Build resilience and celebrate growth</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-gray-800/50 border-gray-700">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-orange-300">
                  <BookOpen className="h-5 w-5" />
                  Learning Modules
                </CardTitle>
              </CardHeader>
              <CardContent className="text-gray-300">
                <p className="mb-4">
                  Each compass direction contains structured learning modules with:
                </p>
                <ul className="space-y-2 text-sm">
                  <li>• Interactive lessons and activities</li>
                  <li>• Progress tracking and assessments</li>
                  <li>• Reflection exercises and note-taking</li>
                  <li>• Practical application opportunities</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-gray-800/50 border-gray-700">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-orange-300">
                  <Users className="h-5 w-5" />
                  Team Collaboration
                </CardTitle>
              </CardHeader>
              <CardContent className="text-gray-300">
                <p className="mb-4">
                  Connect with your learning team to enhance your experience:
                </p>
                <ul className="space-y-2 text-sm">
                  <li>• Join or create a team using team codes</li>
                  <li>• Share insights and discuss modules</li>
                  <li>• Participate in group activities</li>
                  <li>• Support each other's growth journey</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-gray-800/50 border-gray-700">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-orange-300">
                  <Target className="h-5 w-5" />
                  Progress Tracking
                </CardTitle>
              </CardHeader>
              <CardContent className="text-gray-300">
                <p className="mb-4">
                  Monitor your development with comprehensive tracking:
                </p>
                <ul className="space-y-2 text-sm">
                  <li>• Module completion percentages</li>
                  <li>• Skill assessment scores</li>
                  <li>• Learning streaks and achievements</li>
                  <li>• Personal notes and reflections</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Accessibility Features */}
          <Card className="bg-gray-800/50 border-gray-700 mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-orange-300">
                <Eye className="h-5 w-5" />
                Accessibility & Wellness Tools
              </CardTitle>
            </CardHeader>
            <CardContent className="text-gray-300">
              <p className="mb-4">
                The platform includes tools to support all learners:
              </p>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div>
                  <h4 className="font-semibold mb-2">Accessibility Features:</h4>
                  <ul className="space-y-1">
                    <li>• Adjustable font sizes</li>
                    <li>• High contrast modes</li>
                    <li>• Keyboard navigation</li>
                    <li>• Screen reader support</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Mindfulness Tools:</h4>
                  <ul className="space-y-1">
                    <li>• Breathing exercises</li>
                    <li>• Stress regulation lessons</li>
                    <li>• Sensory break activities</li>
                    <li>• Focus enhancement techniques</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Getting Started */}
          <Card className="bg-gray-800/50 border-gray-700">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-orange-300">
                <Brain className="h-5 w-5" />
                Getting Started
              </CardTitle>
            </CardHeader>
            <CardContent className="text-gray-300">
              <ol className="space-y-3 text-sm">
                <li><strong>1. Explore the Compass:</strong> Click on each direction (North, East, South, West) to discover available modules</li>
                <li><strong>2. Start with Assessment:</strong> Complete the leadership assessment to understand your current profile</li>
                <li><strong>3. Join a Team:</strong> Connect with colleagues or create a learning group</li>
                <li><strong>4. Set Your Pace:</strong> Choose modules that align with your goals and schedule</li>
                <li><strong>5. Use Support Tools:</strong> Access mindfulness and accessibility features as needed</li>
                <li><strong>6. Track Progress:</strong> Regularly check your development and celebrate milestones</li>
              </ol>
            </CardContent>
          </Card>

          {/* Support */}
          <div className="text-center mt-12 p-6 bg-gray-800/30 rounded-lg">
            <h3 className="text-xl font-semibold mb-2 text-orange-300">Need Additional Support?</h3>
            <p className="text-gray-300 mb-4">
              Our platform is designed to be intuitive, but we're here to help if you have questions.
            </p>
            <p className="text-sm text-gray-400">
              Contact your program coordinator or administrator for personalized assistance.
            </p>
          </div>
        </div>
      </div>

      {/* Gradient Text Styling */}
      <style dangerouslySetInnerHTML={{
        __html: `
          .gradient-text {
            background: linear-gradient(135deg, #f97316 0%, #fb923c 50%, #fdba74 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
          }
        `
      }} />
    </div>
  );
}
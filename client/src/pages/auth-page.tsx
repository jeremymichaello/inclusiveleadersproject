import { useLocation } from "wouter";
import { AuthForm } from "@/components/auth/auth-form";
import { Star, Users, Target, TrendingUp } from "lucide-react";

export default function AuthPage() {
  const [, setLocation] = useLocation();

  const handleAuthSuccess = () => {
    setLocation("/dashboard");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-screen">
          {/* Left side - Auth Form */}
          <div className="flex items-center justify-center">
            <AuthForm onSuccess={handleAuthSuccess} />
          </div>

          {/* Right side - Hero Section */}
          <div className="space-y-8 text-center lg:text-left">
            <div className="space-y-4">
              <div className="flex items-center justify-center lg:justify-start space-x-2">
                <Star className="h-8 w-8 text-yellow-500" />
                <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
                  Inclusive Leaders
                </h1>
              </div>
              <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
                Discover your unique leadership style with our STAR Compass assessment. 
                Build authentic leadership capabilities through personalized learning experiences.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
                <div className="flex items-center space-x-3 mb-3">
                  <Target className="h-6 w-6 text-blue-500" />
                  <h3 className="font-semibold text-gray-900 dark:text-white">Personalized Assessment</h3>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Take our comprehensive STAR Compass assessment to understand your natural leadership tendencies and growth areas.
                </p>
              </div>

              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
                <div className="flex items-center space-x-3 mb-3">
                  <Users className="h-6 w-6 text-green-500" />
                  <h3 className="font-semibold text-gray-900 dark:text-white">Community Learning</h3>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Connect with like-minded leaders and participate in collaborative learning experiences and rituals.
                </p>
              </div>

              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
                <div className="flex items-center space-x-3 mb-3">
                  <TrendingUp className="h-6 w-6 text-purple-500" />
                  <h3 className="font-semibold text-gray-900 dark:text-white">Continuous Growth</h3>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Track your leadership development journey with personalized insights and actionable recommendations.
                </p>
              </div>

              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
                <div className="flex items-center space-x-3 mb-3">
                  <Star className="h-6 w-6 text-yellow-500" />
                  <h3 className="font-semibold text-gray-900 dark:text-white">STAR Framework</h3>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Learn through our proven STAR methodology: Spiritual awareness, Tactical skills, Adaptive thinking, and Relational intelligence.
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-6 rounded-lg">
              <h3 className="text-lg font-semibold mb-2">Ready to Begin Your Leadership Journey?</h3>
              <p className="text-sm opacity-90">
                Join thousands of leaders who have discovered their authentic leadership style through our comprehensive assessment and development platform.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
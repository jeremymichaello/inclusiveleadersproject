import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import leadershipCompass from '@assets/generated_images/Leadership_compass_infographic_472f7885.png';

export default function LeadershipFrameworkVisual() {
  return (
    <Card className="content-card border-orange-400/20">
      <CardHeader>
        <CardTitle className="font-serif text-2xl gradient-text">
          The Inclusive Leadership Journey
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-gray-300 mb-4">
          Your leadership development follows a holistic path through four interconnected directions, 
          each building upon the others to create sustainable, inclusive leadership excellence.
        </p>
        
        {/* Leadership Compass Visual */}
        <div className="flex justify-center my-6">
          <img 
            src={leadershipCompass}
            alt="Inclusive Leadership Compass - Four Directions Framework"
            className="w-full max-w-md rounded-lg shadow-lg"
            style={{
              filter: 'drop-shadow(0 4px 8px rgba(139,69,19,0.3))',
              backgroundColor: 'transparent'
            }}
          />
        </div>
        
        {/* Direction Descriptions */}
        <div className="grid md:grid-cols-2 gap-4 mt-6">
          <div className="bg-blue-900/20 border border-blue-400/30 p-4 rounded-lg">
            <h4 className="text-blue-400 font-bold mb-2 flex items-center gap-2">
              <span className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs">N</span>
              NORTH - Sensing
            </h4>
            <p className="text-gray-300 text-sm">
              Develop self-awareness and emotional intelligence. Ground yourself in mindfulness 
              and understand your leadership purpose.
            </p>
          </div>
          
          <div className="bg-green-900/20 border border-green-400/30 p-4 rounded-lg">
            <h4 className="text-green-400 font-bold mb-2 flex items-center gap-2">
              <span className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white text-xs">E</span>
              EAST - Tracking
            </h4>
            <p className="text-gray-300 text-sm">
              Master data-driven decision making and systems thinking. Track progress and 
              measure impact through analytics.
            </p>
          </div>
          
          <div className="bg-orange-900/20 border border-orange-400/30 p-4 rounded-lg">
            <h4 className="text-orange-400 font-bold mb-2 flex items-center gap-2">
              <span className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center text-white text-xs">S</span>
              SOUTH - Aligning
            </h4>
            <p className="text-gray-300 text-sm">
              Build authentic relationships and foster inclusion. Align teams through trust, 
              empathy, and collaborative leadership.
            </p>
          </div>
          
          <div className="bg-purple-900/20 border border-purple-400/30 p-4 rounded-lg">
            <h4 className="text-purple-400 font-bold mb-2 flex items-center gap-2">
              <span className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center text-white text-xs">W</span>
              WEST - Restoring
            </h4>
            <p className="text-gray-300 text-sm">
              Cultivate resilience and sustainable practices. Restore energy through renewal 
              rituals and celebrate growth.
            </p>
          </div>
        </div>
        
        {/* Integration Note */}
        <div className="bg-gradient-to-r from-orange-900/30 to-red-900/30 border border-orange-400/50 p-4 rounded-lg text-center mt-6">
          <p className="text-gray-200 italic">
            "True leadership emerges at the center, where all four directions converge - 
            creating a balanced, inclusive, and sustainable approach to leading others."
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
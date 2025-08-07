import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { User, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

interface EducatorSpotlightCardProps {
  educator: {
    name: string;
    title: string;
    school: string;
    bio: string;
    videoUrl: string;
    imageUrl?: string;
    imageCitation?: string;
    relevance?: string;
  };
  moduleId: string;
}

export default function EducatorSpotlightCard({ educator, moduleId }: EducatorSpotlightCardProps) {
  const [currentPage, setCurrentPage] = useState(0);

  const nextPage = () => setCurrentPage(1);
  const prevPage = () => setCurrentPage(0);

  return (
    <Card className="content-card border-orange-400/20 relative overflow-hidden">
      <CardHeader>
        <CardTitle className="font-serif text-2xl gradient-text flex items-center gap-2">
          <User className="h-5 w-5" />
          Educator Spotlight {currentPage === 0 ? "- Part 1" : "- Part 2"}
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Page Navigation Indicators */}
        <div className="flex justify-center gap-2 mb-4">
          <div 
            className={`w-3 h-3 rounded-full transition-colors ${
              currentPage === 0 ? 'bg-orange-400' : 'bg-gray-600'
            }`}
          />
          <div 
            className={`w-3 h-3 rounded-full transition-colors ${
              currentPage === 1 ? 'bg-orange-400' : 'bg-gray-600'
            }`}
          />
        </div>

        {/* Page 1: Basic Info & Image */}
        {currentPage === 0 && (
          <div className="space-y-4">
            <div className="text-center">
              <h3 className="text-3xl font-bold text-orange-400 mb-3">{educator.name}</h3>
              <p className="text-gray-400 text-xl">{educator.title}</p>
              <p className="text-gray-400 text-lg">{educator.school}</p>
            </div>

            {educator.imageUrl && (
              <div className="flex justify-center">
                <div className="rounded-lg overflow-hidden bg-gray-800 max-w-2xl w-full">
                  <img 
                    src={educator.imageUrl} 
                    alt={educator.name}
                    className="w-full h-auto object-cover"
                  />
                  {educator.imageCitation && (
                    <div className="p-3 bg-gray-900 text-sm text-gray-400">
                      <span className="italic">Source: {educator.imageCitation}</span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Page 2: Bio, Relevance & Video */}
        {currentPage === 1 && (
          <div className="space-y-6">
            <div>
              <h4 className="text-xl font-bold text-orange-400 mb-4">Biography</h4>
              <p className="text-gray-300 text-lg leading-relaxed">{educator.bio}</p>
            </div>

            {educator.relevance && (
              <div>
                <h4 className="text-xl font-bold text-orange-400 mb-4">Relevance to This Module</h4>
                <p className="text-gray-300 text-lg leading-relaxed">{educator.relevance}</p>
              </div>
            )}

            <div>
              <h4 className="text-xl font-bold text-orange-400 mb-4">Featured Video</h4>
              <div className="text-center">
                <a 
                  href={educator.videoUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-block px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-lg transition-colors font-medium"
                >
                  🎬 Watch Video
                </a>
                <p className="text-gray-400 text-sm mt-2">Opens in new tab</p>
              </div>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex justify-between items-center pt-4 border-t border-gray-700">
          <button
            onClick={prevPage}
            disabled={currentPage === 0}
            className={`flex items-center gap-2 px-4 py-2 rounded transition-colors ${
              currentPage === 0 
                ? 'text-gray-600 cursor-not-allowed' 
                : 'text-orange-400 hover:text-orange-300'
            }`}
          >
            <ChevronLeft className="h-4 w-4" />
            Previous
          </button>
          
          <span className="text-gray-400 text-sm">
            Page {currentPage + 1} of 2
          </span>
          
          <button
            onClick={nextPage}
            disabled={currentPage === 1}
            className={`flex items-center gap-2 px-4 py-2 rounded transition-colors ${
              currentPage === 1 
                ? 'text-gray-600 cursor-not-allowed' 
                : 'text-orange-400 hover:text-orange-300'
            }`}
          >
            Next
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </CardContent>
    </Card>
  );
}
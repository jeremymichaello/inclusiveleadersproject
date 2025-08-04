import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Briefcase, Video } from "lucide-react";

interface ProfessionalSpotlightCardProps {
  professional: {
    name: string;
    title: string;
    expertise: string;
    description: string;
    videoUrl: string;
    videoTitle: string;
  };
  moduleId: string;
}

export default function ProfessionalSpotlightCard({ professional, moduleId }: ProfessionalSpotlightCardProps) {
  const getVideoEmbedUrl = (url: string) => {
    // Support YouTube and TED Talk embeds
    if (url.includes('youtube.com') || url.includes('youtu.be')) {
      const videoId = url.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/)?.[1];
      return videoId ? `https://www.youtube.com/embed/${videoId}` : null;
    } else if (url.includes('ted.com')) {
      // Convert TED talk URL to embed format
      return url.replace('/talks/', '/talks/').replace('?', '/embed?');
    }
    return null;
  };

  const embedUrl = getVideoEmbedUrl(professional.videoUrl);

  return (
    <Card className="content-card border-orange-400/20">
      <CardHeader>
        <CardTitle className="font-serif text-2xl gradient-text flex items-center gap-2">
          <Briefcase className="h-5 w-5" />
          Professional Spotlight
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <h3 className="text-xl font-semibold text-orange-400 mb-1">{professional.name}</h3>
          <p className="text-gray-400 mb-3">{professional.title} • {professional.expertise}</p>
          <p className="text-gray-300 leading-relaxed mb-4">{professional.description}</p>
        </div>

        <div className="bg-gray-800/50 p-4 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <Video className="h-4 w-4 text-orange-400" />
            <span className="font-semibold text-orange-400">Featured Video</span>
          </div>
          <p className="text-gray-300 text-sm mb-4">{professional.videoTitle}</p>
          
          {embedUrl ? (
            <div className="aspect-video bg-gray-900 rounded-lg overflow-hidden">
              <iframe
                src={embedUrl}
                title={professional.videoTitle}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : (
            <a 
              href={professional.videoUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-orange-400 hover:text-orange-300 underline"
            >
              Watch: {professional.videoTitle}
            </a>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
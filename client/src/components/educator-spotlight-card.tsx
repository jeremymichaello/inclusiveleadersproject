import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { User, Video } from "lucide-react";

interface EducatorSpotlightCardProps {
  educator: {
    name: string;
    title: string;
    school: string;
    bio: string;
    videoUrl: string;
    imageUrl?: string;
  };
  moduleId: string;
}

export default function EducatorSpotlightCard({ educator, moduleId }: EducatorSpotlightCardProps) {
  const getYouTubeEmbedUrl = (url: string) => {
    const videoId = url.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/)?.[1];
    return videoId ? `https://www.youtube.com/embed/${videoId}` : null;
  };

  const embedUrl = getYouTubeEmbedUrl(educator.videoUrl);

  return (
    <Card className="content-card border-orange-400/20">
      <CardHeader>
        <CardTitle className="font-serif text-2xl gradient-text flex items-center gap-2">
          <User className="h-5 w-5" />
          Educator Spotlight
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-col md:flex-row gap-6">
          <div className="flex-1">
            <h3 className="text-xl font-semibold text-orange-400 mb-1">{educator.name}</h3>
            <p className="text-gray-400 mb-3">{educator.title} • {educator.school}</p>
            <p className="text-gray-300 leading-relaxed">{educator.bio}</p>
          </div>
          {educator.imageUrl && (
            <div className="w-32 h-32 rounded-lg overflow-hidden bg-gray-800 flex-shrink-0">
              <img 
                src={educator.imageUrl} 
                alt={educator.name}
                className="w-full h-full object-cover"
              />
            </div>
          )}
        </div>

        {embedUrl && (
          <div className="mt-6">
            <div className="aspect-video bg-gray-800 rounded-lg overflow-hidden">
              <iframe
                src={embedUrl}
                title={`${educator.name} discusses module themes`}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
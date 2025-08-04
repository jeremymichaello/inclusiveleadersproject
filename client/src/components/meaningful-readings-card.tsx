import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, ExternalLink, FileText } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface Reading {
  title: string;
  author: string;
  source: string;
  type: "research" | "article" | "book-excerpt";
  url: string;
  description: string;
  discussionPrompts?: string[];
}

interface MeaningfulReadingsCardProps {
  readings: Reading[];
  moduleId: string;
}

export default function MeaningfulReadingsCard({ readings, moduleId }: MeaningfulReadingsCardProps) {
  const getTypeIcon = (type: Reading["type"]) => {
    switch (type) {
      case "research":
        return <FileText className="h-4 w-4" />;
      case "article":
        return <BookOpen className="h-4 w-4" />;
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
          Meaningful Readings
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-gray-300 mb-4">
          Curated resources from respected sources to deepen your understanding and spark meaningful discussions.
        </p>

        <div className="space-y-4">
          {readings.map((reading, index) => (
            <div key={index} className="bg-gray-800/50 p-4 rounded-lg space-y-3">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    {getTypeIcon(reading.type)}
                    <Badge variant="outline" className={getTypeBadgeColor(reading.type)}>
                      {reading.type.replace("-", " ")}
                    </Badge>
                  </div>
                  
                  <h4 className="font-semibold text-orange-400 mb-1">{reading.title}</h4>
                  <p className="text-sm text-gray-400 mb-2">
                    by {reading.author} • {reading.source}
                  </p>
                  <p className="text-gray-300 text-sm leading-relaxed mb-3">
                    {reading.description}
                  </p>

                  {reading.discussionPrompts && reading.discussionPrompts.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-gray-700">
                      <p className="text-sm font-medium text-gray-400 mb-2">Discussion prompts:</p>
                      <ul className="space-y-1">
                        {reading.discussionPrompts.map((prompt, promptIndex) => (
                          <li key={promptIndex} className="text-sm text-gray-300 flex items-start gap-2">
                            <span className="text-orange-400 mt-0.5">•</span>
                            <span>{prompt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <a
                  href={reading.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-4 flex-shrink-0 p-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
                  title={`Read: ${reading.title}`}
                >
                  <ExternalLink className="h-4 w-4 text-orange-400" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
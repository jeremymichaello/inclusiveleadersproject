import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { BookOpen } from "lucide-react";

interface ModuleNarrativeCardProps {
  narrativeContent: string[];
  moduleId: string;
}

export default function ModuleNarrativeCard({ narrativeContent, moduleId }: ModuleNarrativeCardProps) {
  if (!narrativeContent || narrativeContent.length === 0) {
    return null;
  }

  return (
    <Card className="content-card border-orange-400/20">
      <CardHeader>
        <CardTitle className="font-serif text-2xl gradient-text flex items-center gap-2">
          <BookOpen className="h-5 w-5" />
          Module Overview & Objectives
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[600px] pr-4">
          <div className="space-y-4">
            {narrativeContent.map((paragraph, index) => (
              <p 
                key={index}
                className="text-gray-300 leading-relaxed text-justify"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </ScrollArea>
        <div className="mt-4 pt-4 border-t border-gray-700">
          <p className="text-sm text-gray-400 italic">
            Take your time to thoroughly read and reflect on these objectives before proceeding with the module activities.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
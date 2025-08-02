import { useState, memo } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Save, Edit3 } from "lucide-react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

interface Note {
  id: string;
  moduleId: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

interface NoteTakingProps {
  moduleId: string;
  userId: string;
}

const NoteTaking = memo(({ moduleId, userId }: NoteTakingProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [noteContent, setNoteContent] = useState("");
  const queryClient = useQueryClient();

  const { data: notes = [] } = useQuery<Note[]>({
    queryKey: ["/api/notes", moduleId],
    retry: false,
  });

  const saveNoteMutation = useMutation({
    mutationFn: async (content: string) => {
      return apiRequest(`/api/notes`, {
        method: "POST",
        body: JSON.stringify({
          moduleId,
          content,
        }),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/notes", moduleId] });
      setIsEditing(false);
      setNoteContent("");
    },
  });

  const updateNoteMutation = useMutation({
    mutationFn: async ({ noteId, content }: { noteId: string; content: string }) => {
      return apiRequest(`/api/notes/${noteId}`, {
        method: "PATCH",
        body: JSON.stringify({ content }),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/notes", moduleId] });
      setIsEditing(false);
    },
  });

  const handleSave = () => {
    if (noteContent.trim()) {
      saveNoteMutation.mutate(noteContent);
    }
  };

  return (
    <Card className="mt-6 bg-gray-800/50 border-gray-700">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-orange-400">
          <BookOpen className="h-4 w-4" />
          My Notes & Reflections
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Existing Notes */}
        {notes.length > 0 && (
          <div className="space-y-3">
            {notes.map((note) => (
              <div key={note.id} className="p-3 bg-gray-700/50 rounded-lg">
                <p className="text-gray-300 text-sm leading-relaxed">{note.content}</p>
                <div className="flex justify-between items-center mt-2">
                  <span className="text-xs text-gray-500">
                    {new Date(note.updatedAt).toLocaleDateString()}
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setNoteContent(note.content);
                      setIsEditing(true);
                    }}
                    className="text-gray-400 hover:text-orange-400"
                  >
                    <Edit3 className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Add New Note */}
        {isEditing ? (
          <div className="space-y-3">
            <Textarea
              value={noteContent}
              onChange={(e) => setNoteContent(e.target.value)}
              placeholder="Write your thoughts, insights, or questions about this module..."
              className="min-h-[100px] bg-gray-700 border-gray-600 text-gray-300 placeholder-gray-500"
            />
            <div className="flex gap-2">
              <Button
                onClick={handleSave}
                disabled={!noteContent.trim() || saveNoteMutation.isPending}
                size="sm"
                className="themed-btn"
              >
                <Save className="h-3 w-3 mr-1" />
                {saveNoteMutation.isPending ? "Saving..." : "Save Note"}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setIsEditing(false);
                  setNoteContent("");
                }}
                className="text-gray-400"
              >
                Cancel
              </Button>
            </div>
          </div>
        ) : (
          <Button
            onClick={() => setIsEditing(true)}
            variant="outline"
            size="sm"
            className="w-full border-gray-600 text-gray-300 hover:bg-gray-700"
          >
            <Edit3 className="h-3 w-3 mr-2" />
            Add New Note
          </Button>
        )}
      </CardContent>
    </Card>
  );
});

NoteTaking.displayName = "NoteTaking";

export default NoteTaking;
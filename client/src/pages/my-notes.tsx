import { useState, memo } from "react";
import { useAuth } from "@/hooks/use-auth";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { ArrowLeft, BookOpen, Search, Filter, ExternalLink, Calendar } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface NoteWithModule {
  id: string;
  content: string;
  createdAt: string;
  updatedAt: string;
  moduleId: string;
  moduleTitle: string;
  unitId: string;
  unitName: string;
}

const MyNotes = memo(() => {
  const { user, isLoading } = useAuth();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedUnit, setSelectedUnit] = useState<string>("all");

  const { data: allNotes = [] } = useQuery<NoteWithModule[]>({
    queryKey: ["/api/notes/all"],
    retry: false,
  });

  // Mock data for demonstration since we don't have the backend endpoint yet
  const mockNotes: NoteWithModule[] = [
    {
      id: "1",
      content: "This module really helped me understand the importance of self-awareness in leadership. The reflection exercises were particularly powerful.",
      createdAt: "2024-01-15T10:30:00Z",
      updatedAt: "2024-01-15T10:30:00Z",
      moduleId: "1.1",
      moduleTitle: "Module 1.1: Awareness Building",
      unitId: "north",
      unitName: "NORTH: Sense"
    },
    {
      id: "2", 
      content: "The narrative memory exercise brought up some interesting insights about my leadership journey. I need to reflect more on how my past experiences shape my current approach.",
      createdAt: "2024-01-16T14:20:00Z",
      updatedAt: "2024-01-16T14:20:00Z",
      moduleId: "1.2",
      moduleTitle: "Module 1.2: Narrative Memory",
      unitId: "north",
      unitName: "NORTH: Sense"
    },
    {
      id: "3",
      content: "Working with my team on this module showed me different perspectives on collaboration. We had great discussions about inclusive practices.",
      createdAt: "2024-01-17T09:15:00Z",
      updatedAt: "2024-01-17T09:15:00Z",
      moduleId: "2.1",
      moduleTitle: "Module 2.1: Systems Thinking",
      unitId: "east",
      unitName: "EAST: Track"
    }
  ];

  const notes = allNotes.length > 0 ? allNotes : mockNotes;

  // Filter notes based on search and unit selection
  const filteredNotes = notes.filter(note => {
    const matchesSearch = note.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         note.moduleTitle.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesUnit = selectedUnit === "all" || note.unitId === selectedUnit;
    return matchesSearch && matchesUnit;
  });

  // Group notes by unit
  const notesByUnit = filteredNotes.reduce((acc, note) => {
    if (!acc[note.unitName]) {
      acc[note.unitName] = [];
    }
    acc[note.unitName].push(note);
    return acc;
  }, {} as Record<string, NoteWithModule[]>);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getUnitColor = (unitId: string) => {
    const colors = {
      north: "bg-orange-500/20 text-orange-400 border-orange-500/30",
      east: "bg-green-500/20 text-green-400 border-green-500/30", 
      south: "bg-orange-500/20 text-orange-400 border-orange-500/30",
      west: "bg-purple-500/20 text-purple-400 border-purple-500/30"
    };
    return colors[unitId as keyof typeof colors] || colors.north;
  };

  if (isLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-orange-400"></div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen overflow-auto custom-vertical-scrollbar bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      {/* Header */}
      <div className="relative z-10 py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <Link href="/">
            <button className="flex items-center gap-2 text-gray-300 hover:text-orange-400 transition-colors mb-8">
              <ArrowLeft className="h-5 w-5" />
              Back to Dashboard
            </button>
          </Link>

          <div className="content-card p-8 mb-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="font-serif text-4xl font-bold gradient-text mb-2">My Notes</h1>
                <p className="text-xl text-gray-300">All your learning reflections in one place</p>
              </div>
              <div className="flex items-center gap-2">
                <BookOpen className="h-8 w-8 text-orange-400" />
                <span className="text-2xl font-bold text-orange-400">{notes.length}</span>
              </div>
            </div>

            {/* Search and Filter Controls */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Search your notes and modules..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-gray-700 border-gray-600 text-gray-300"
                />
              </div>
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4 text-gray-400" />
                <Select value={selectedUnit} onValueChange={setSelectedUnit}>
                  <SelectTrigger className="w-48 bg-gray-700 border-gray-600 text-gray-300">
                    <SelectValue placeholder="Filter by unit" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-700 border-gray-600">
                    <SelectItem value="all">All Units</SelectItem>
                    <SelectItem value="north">NORTH: Sense</SelectItem>
                    <SelectItem value="east">EAST: Track</SelectItem>
                    <SelectItem value="south">SOUTH: Align</SelectItem>
                    <SelectItem value="west">WEST: Repair, Restore, Rejoice</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
              <Card className="bg-gray-800/50 border-gray-700">
                <CardContent className="p-4 text-center">
                  <p className="text-2xl font-bold text-orange-400">{notes.length}</p>
                  <p className="text-sm text-gray-400">Total Notes</p>
                </CardContent>
              </Card>
              <Card className="bg-gray-800/50 border-gray-700">
                <CardContent className="p-4 text-center">
                  <p className="text-2xl font-bold text-blue-400">{Object.keys(notesByUnit).length}</p>
                  <p className="text-sm text-gray-400">Units Explored</p>
                </CardContent>
              </Card>
              <Card className="bg-gray-800/50 border-gray-700">
                <CardContent className="p-4 text-center">
                  <p className="text-2xl font-bold text-green-400">{new Set(notes.map(n => n.moduleId)).size}</p>
                  <p className="text-sm text-gray-400">Modules with Notes</p>
                </CardContent>
              </Card>
              <Card className="bg-gray-800/50 border-gray-700">
                <CardContent className="p-4 text-center">
                  <p className="text-2xl font-bold text-purple-400">
                    {Math.round(notes.reduce((sum, note) => sum + note.content.length, 0) / notes.length) || 0}
                  </p>
                  <p className="text-sm text-gray-400">Avg Note Length</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Notes Content */}
      <div className="relative z-10 pb-12 px-4">
        <div className="max-w-6xl mx-auto">
          {filteredNotes.length === 0 ? (
            <Card className="bg-gray-800/50 border-gray-700">
              <CardContent className="p-12 text-center">
                <BookOpen className="h-16 w-16 mx-auto mb-4 text-gray-500" />
                <h3 className="text-xl font-semibold text-gray-300 mb-2">
                  {searchTerm || selectedUnit !== "all" ? "No matching notes found" : "No notes yet"}
                </h3>
                <p className="text-gray-400 mb-6">
                  {searchTerm || selectedUnit !== "all" 
                    ? "Try adjusting your search or filter criteria"
                    : "Start your learning journey and add notes to modules to see them here"
                  }
                </p>
                {!searchTerm && selectedUnit === "all" && (
                  <Link href="/">
                    <Button className="themed-btn">
                      Explore Modules
                    </Button>
                  </Link>
                )}
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-8">
              {Object.entries(notesByUnit).map(([unitName, unitNotes]) => (
                <div key={unitName}>
                  <h2 className="font-serif text-2xl font-bold text-gray-300 mb-4 flex items-center gap-3">
                    <div className="w-8 h-1 bg-orange-400 rounded-full"></div>
                    {unitName}
                    <Badge variant="outline" className="ml-2">
                      {unitNotes.length} {unitNotes.length === 1 ? 'note' : 'notes'}
                    </Badge>
                  </h2>
                  
                  <div className="grid gap-4">
                    {unitNotes.map((note) => (
                      <Card key={note.id} className="bg-gray-800/50 border-gray-700 hover:border-orange-400/30 transition-colors">
                        <CardHeader className="pb-3">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <CardTitle className="text-lg text-gray-300 mb-2">
                                {note.moduleTitle}
                              </CardTitle>
                              <div className="flex items-center gap-4 text-sm text-gray-500">
                                <div className="flex items-center gap-1">
                                  <Calendar className="h-3 w-3" />
                                  {formatDate(note.createdAt)}
                                </div>
                                {note.updatedAt !== note.createdAt && (
                                  <span>• Updated {formatDate(note.updatedAt)}</span>
                                )}
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <Badge className={`${getUnitColor(note.unitId)} border text-xs`}>
                                {note.unitId.toUpperCase()}
                              </Badge>
                              <Link href={`/module/${note.moduleId}`}>
                                <Button variant="ghost" size="sm" className="text-gray-400 hover:text-orange-400">
                                  <ExternalLink className="h-3 w-3" />
                                </Button>
                              </Link>
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <p className="text-gray-300 leading-relaxed">
                            {note.content}
                          </p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
});

MyNotes.displayName = "MyNotes";
export default MyNotes;
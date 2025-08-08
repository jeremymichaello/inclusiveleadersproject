import { useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { ArrowLeft, Users, MessageSquare, BarChart3, Award, Wand2, UserCheck, Plus } from "lucide-react";
// Authentication utilities removed
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Team as TeamType, TeamMember } from '@shared/schema';
import { Badge } from "@/components/ui/badge";
import TeamDiscussions from "@/components/team-discussions";
import TeamPolls from "@/components/team-polls";
import PeerRecognition from "@/components/peer-recognition";
import TeamRitualDesigner from "@/components/team-ritual-designer";
import Feedback360 from "@/components/360-feedback";

interface User {
  firstName?: string;
  lastName?: string;
  email?: string;
  id?: string;
  profileImageUrl?: string;
}

export default function Team() {
  const { user, isLoading } = useAuth() as { user: User | null; isLoading: boolean };
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("overview");
  const [showRitualDesigner, setShowRitualDesigner] = useState(false);
  const [show360Feedback, setShow360Feedback] = useState(false);

  const { data: teams = [] } = useQuery<TeamType[]>({
    queryKey: ["/api/teams/my"],
    retry: false,
    meta: {
      onError: (error: Error) => {
        // Authentication checks removed - public access
      }
    }
  });

  const { data: teamMembers = [] } = useQuery<TeamMember[]>({
    queryKey: ["/api/teams", teams[0]?.id, "members"],
    enabled: !!teams[0]?.id,
    retry: false,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-orange-500"></div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  if (teams.length === 0) {
    return (
      <div className="min-h-screen bg-gray-900 overflow-auto custom-vertical-scrollbar">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center gap-4 mb-8">
            <Link href="/">
              <Button variant="ghost" size="sm" className="text-gray-400 hover:text-gray-300">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Button>
            </Link>
          </div>

          <div className="max-w-2xl mx-auto text-center py-16">
            <Users className="h-16 w-16 mx-auto mb-6 text-gray-500" />
            <h1 className="text-3xl font-bold text-gray-200 mb-4">No Team Found</h1>
            <p className="text-gray-400 mb-8">
              You're not part of any teams yet. Ask your facilitator for a team code to join your group.
            </p>
            <Link href="/">
              <Button className="themed-btn">
                Return to Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const currentTeam = teams[0];

  return (
    <div className="min-h-screen bg-gray-900 overflow-auto custom-vertical-scrollbar">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="sm" className="text-gray-400 hover:text-gray-300">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Dashboard
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold gradient-text">Team Workspace</h1>
              <p className="text-gray-400">
                {currentTeam.name} • Code: <span className="text-orange-400 font-mono">{currentTeam.code}</span>
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Button
              onClick={() => setShow360Feedback(true)}
              size="sm"
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              <UserCheck className="h-4 w-4 mr-1" />
              360° Feedback
            </Button>
            <Button
              onClick={() => setShowRitualDesigner(true)}
              size="sm"
              className="bg-purple-600 hover:bg-purple-700 text-white"
            >
              <Wand2 className="h-4 w-4 mr-1" />
              Design Ritual
            </Button>
          </div>
        </div>

        {/* Team Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="bg-gray-800/50 border-gray-700">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <Users className="h-8 w-8 text-blue-400" />
                <div>
                  <p className="text-2xl font-bold text-gray-200">{teamMembers.length}</p>
                  <p className="text-sm text-gray-400">Team Members</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-gray-800/50 border-gray-700">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <MessageSquare className="h-8 w-8 text-green-400" />
                <div>
                  <p className="text-2xl font-bold text-gray-200">Active</p>
                  <p className="text-sm text-gray-400">Discussions</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-gray-800/50 border-gray-700">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <BarChart3 className="h-8 w-8 text-purple-400" />
                <div>
                  <p className="text-2xl font-bold text-gray-200">Live</p>
                  <p className="text-sm text-gray-400">Polls</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-gray-800/50 border-gray-700">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <Award className="h-8 w-8 text-yellow-400" />
                <div>
                  <p className="text-2xl font-bold text-gray-200">Recognition</p>
                  <p className="text-sm text-gray-400">System</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Team Collaboration Features */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-gray-800">
            <TabsTrigger value="discussions" className="flex items-center gap-2">
              <MessageSquare className="h-4 w-4" />
              Discussions
            </TabsTrigger>
            <TabsTrigger value="polls" className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4" />
              Polls
            </TabsTrigger>
            <TabsTrigger value="recognition" className="flex items-center gap-2">
              <Award className="h-4 w-4" />
              Recognition
            </TabsTrigger>
            <TabsTrigger value="members" className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              Members
            </TabsTrigger>
          </TabsList>

          <TabsContent value="discussions" className="space-y-6 max-h-[60vh] overflow-y-auto custom-vertical-scrollbar p-2">
            <TeamDiscussions 
              moduleId="team-general" 
              teamId={currentTeam.id} 
            />
          </TabsContent>

          <TabsContent value="polls" className="space-y-6 max-h-[60vh] overflow-y-auto custom-vertical-scrollbar p-2">
            <TeamPolls 
              moduleId="team-general" 
              teamId={currentTeam.id} 
            />
          </TabsContent>

          <TabsContent value="recognition" className="space-y-6 max-h-[60vh] overflow-y-auto custom-vertical-scrollbar p-2">
            <PeerRecognition 
              teamId={currentTeam.id} 
              moduleId="team-general" 
            />
          </TabsContent>

          <TabsContent value="members" className="space-y-6 max-h-[60vh] overflow-y-auto custom-vertical-scrollbar p-2">
            <Card className="bg-gray-800/50 border-gray-700">
              <CardHeader>
                <CardTitle className="text-orange-400 flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Team Members
                  <Badge variant="outline" className="ml-2">
                    {teamMembers.length} members
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 max-h-[50vh] overflow-y-auto custom-vertical-scrollbar pr-2">
                  {teamMembers.map((member: any) => (
                    <div key={member.id} className="flex items-center gap-3 p-3 bg-gray-700/30 rounded-lg">
                      <div className="w-10 h-10 bg-orange-400 rounded-full flex items-center justify-center">
                        {member.user.profileImageUrl ? (
                          <img
                            src={member.user.profileImageUrl}
                            alt={`${member.user.firstName} ${member.user.lastName}`}
                            className="w-10 h-10 rounded-full object-cover"
                          />
                        ) : (
                          <span className="font-bold text-gray-900">
                            {member.user.firstName?.[0]}{member.user.lastName?.[0]}
                          </span>
                        )}
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-gray-200">
                          {member.user.firstName} {member.user.lastName}
                        </p>
                        <p className="text-sm text-gray-400">{member.user.email}</p>
                      </div>
                      <Badge 
                        className={member.role === 'admin' 
                          ? 'bg-purple-500/20 text-purple-300 border-purple-500/30' 
                          : 'bg-gray-500/20 text-gray-300 border-gray-500/30'
                        }
                      >
                        {member.role}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Ritual Designer Modal */}
        {showRitualDesigner && (
          <TeamRitualDesigner
            teamId={currentTeam.id}
            onComplete={() => setShowRitualDesigner(false)}
            onCancel={() => setShowRitualDesigner(false)}
          />
        )}

        {/* 360 Feedback Modal */}
        {show360Feedback && (
          <Feedback360
            onComplete={() => setShow360Feedback(false)}
            onCancel={() => setShow360Feedback(false)}
          />
        )}
      </div>
    </div>
  );
}
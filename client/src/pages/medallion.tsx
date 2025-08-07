import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Link } from "wouter";
import { Users, Plus, Shield, Crown, UserPlus, Copy, CheckCircle, ArrowLeft, Settings, LogOut, Trash2, Star, Heart, Handshake, Target } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Team, User } from '@shared/schema';
import parchmentBackground from '@assets/10c3f30c-3075-42e0-823c-1916d43780e3_1754433381841.png';
import leatherTexture from '@assets/image_1754388545134.png';
import ilpLogo from '@assets/0e4e55e8-5a75-4756-b9ab-d000f5b7ff9b_1754412669526.png';
import compassRoseImage from '@assets/image_1754383520211.png';

export default function Medallion() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const [showCreateTeam, setShowCreateTeam] = useState(false);
  const [showJoinTeam, setShowJoinTeam] = useState(false);
  const [teamName, setTeamName] = useState("");
  const [teamCode, setTeamCode] = useState("");
  const [copiedCode, setCopiedCode] = useState("");
  const [selectedTeam, setSelectedTeam] = useState<Team | null>(null);
  
  // Check authentication status
  const { data: user } = useQuery<User>({
    queryKey: ["/api/user"],
    retry: false,
  });
  const isAuthenticated = !!user;
  
  // Get user's teams
  const { data: userTeams = [] } = useQuery<Team[]>({
    queryKey: ["/api/teams/my"],
    enabled: isAuthenticated,
    retry: false,
  });
  
  // Create team mutation
  const createTeamMutation = useMutation({
    mutationFn: async (name: string) => {
      return await apiRequest("/api/teams", {
        method: "POST",
        body: JSON.stringify({ name }),
      });
    },
    onSuccess: (newTeam) => {
      queryClient.invalidateQueries({ queryKey: ["/api/teams/my"] });
      toast({
        title: "Team Created!",
        description: `Team "${newTeam.name}" has been created successfully. Share code: ${newTeam.code}`,
      });
      setTeamName("");
      setShowCreateTeam(false);
      setCopiedCode(newTeam.code);
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to create team. Please try again.",
        variant: "destructive",
      });
    },
  });
  
  // Join team mutation
  const joinTeamMutation = useMutation({
    mutationFn: async (code: string) => {
      return await apiRequest("/api/teams/join", {
        method: "POST",
        body: JSON.stringify({ code }),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/teams/my"] });
      toast({
        title: "Team Joined!",
        description: "You have successfully joined the team.",
      });
      setTeamCode("");
      setShowJoinTeam(false);
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Invalid team code or unable to join team.",
        variant: "destructive",
      });
    },
  });
  
  // Leave team mutation
  const leaveTeamMutation = useMutation({
    mutationFn: async (teamId: string) => {
      return await apiRequest(`/api/teams/${teamId}/leave`, {
        method: "POST",
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/teams/my"] });
      toast({
        title: "Left Team",
        description: "You have left the team.",
      });
      setSelectedTeam(null);
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to leave team. Please try again.",
        variant: "destructive",
      });
    },
  });
  
  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    toast({
      title: "Copied!",
      description: "Team code copied to clipboard.",
    });
    setTimeout(() => setCopiedCode(""), 3000);
  };
  
  return (
    <div className="min-h-screen overflow-auto"
         style={{
           backgroundImage: `url(${parchmentBackground})`,
           backgroundSize: 'cover',
           backgroundPosition: 'center',
           backgroundAttachment: 'fixed'
         }}>
      {/* Top Banner */}
      <div className="relative z-20 w-full"
           style={{ 
             background: `url(${leatherTexture}) center center / cover no-repeat`,
             borderBottom: '3px solid #8B4513',
             boxShadow: '0 4px 12px rgba(139, 69, 19, 0.4)',
             padding: '1.5rem 0'
           }}>
        <div className="max-w-6xl mx-auto px-4 flex items-center justify-between">
          <Link href="/dashboard">
            <button className="px-4 py-2 rounded-lg transition-all hover:scale-105 flex items-center gap-2"
                    style={{ 
                      backgroundColor: 'rgba(255, 243, 210, 0.9)',
                      border: '2px solid #8B4513',
                      color: '#5D2E0F',
                      fontFamily: 'Playfair Display, serif',
                      fontWeight: 600,
                      boxShadow: '0 2px 8px rgba(139, 69, 19, 0.2)'
                    }}>
              <ArrowLeft className="h-4 w-4" />
              Back to Dashboard
            </button>
          </Link>
          
          <h1 style={{ 
            fontFamily: 'Playfair Display, serif',
            fontSize: '2.5rem',
            fontWeight: 700,
            color: '#FFF8E6',
            textShadow: '2px 2px 4px rgba(93, 46, 15, 0.8)',
            letterSpacing: '0.05em'
          }}>ILP Medallion</h1>
          
          <div className="w-32" /> {/* Spacer for centering */}
        </div>
      </div>
      
      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* SSD Star and Core Values Section */}
        <div className="mb-8 p-8 rounded-lg"
             style={{
               backgroundColor: 'rgba(255, 248, 230, 0.95)',
               border: '3px solid #8B4513',
               boxShadow: '0 8px 24px rgba(139, 69, 19, 0.3)'
             }}>
          <div className="text-center mb-8">
            <h2 style={{ 
              fontFamily: 'Playfair Display, serif',
              fontSize: '2.5rem',
              fontWeight: 700,
              color: '#5D2E0F',
              marginBottom: '1rem'
            }}>The SSD Star Framework</h2>
            <p style={{
              fontFamily: 'serif',
              color: '#8B4513',
              fontSize: '1.2rem',
              lineHeight: '1.8',
              maxWidth: '800px',
              margin: '0 auto'
            }}>
              The Student Success Department (SSD) Star represents a transformative approach to inclusive leadership,
              built upon the foundational pillars of our district's core values.
            </p>
          </div>

          {/* Core Values Grid */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {/* Equity */}
            <div className="p-6 rounded-lg text-center"
                 style={{ backgroundColor: 'rgba(139, 69, 19, 0.05)', border: '2px solid rgba(139, 69, 19, 0.2)' }}>
              <Heart className="h-12 w-12 mx-auto mb-3" style={{ color: '#8B4513' }} />
              <h3 style={{ 
                fontFamily: 'Playfair Display, serif',
                fontSize: '1.5rem',
                fontWeight: 600,
                color: '#5D2E0F',
                marginBottom: '0.5rem'
              }}>Equity</h3>
              <p style={{
                fontFamily: 'serif',
                color: '#8B4513',
                fontSize: '1rem',
                lineHeight: '1.6'
              }}>
                Ensuring every individual has access to the resources, opportunities, and support they need to succeed.
                The SSD Star framework recognizes that true leadership means understanding and addressing the unique 
                needs of each team member, creating pathways for all to thrive regardless of their starting point.
              </p>
            </div>

            {/* Commitment */}
            <div className="p-6 rounded-lg text-center"
                 style={{ backgroundColor: 'rgba(139, 69, 19, 0.05)', border: '2px solid rgba(139, 69, 19, 0.2)' }}>
              <Target className="h-12 w-12 mx-auto mb-3" style={{ color: '#8B4513' }} />
              <h3 style={{ 
                fontFamily: 'Playfair Display, serif',
                fontSize: '1.5rem',
                fontWeight: 600,
                color: '#5D2E0F',
                marginBottom: '0.5rem'
              }}>Commitment</h3>
              <p style={{
                fontFamily: 'serif',
                color: '#8B4513',
                fontSize: '1rem',
                lineHeight: '1.6'
              }}>
                Dedication to continuous growth and unwavering support for our community's success. Through the 
                ILP program, we foster leaders who persist through challenges, honor their responsibilities, and 
                maintain steadfast dedication to inclusive excellence.
              </p>
            </div>

            {/* Collaboration */}
            <div className="p-6 rounded-lg text-center"
                 style={{ backgroundColor: 'rgba(139, 69, 19, 0.05)', border: '2px solid rgba(139, 69, 19, 0.2)' }}>
              <Handshake className="h-12 w-12 mx-auto mb-3" style={{ color: '#8B4513' }} />
              <h3 style={{ 
                fontFamily: 'Playfair Display, serif',
                fontSize: '1.5rem',
                fontWeight: 600,
                color: '#5D2E0F',
                marginBottom: '0.5rem'
              }}>Collaboration</h3>
              <p style={{
                fontFamily: 'serif',
                color: '#8B4513',
                fontSize: '1rem',
                lineHeight: '1.6'
              }}>
                Working together across differences to achieve shared goals. The SSD Star emphasizes that 
                inclusive leadership emerges through collective wisdom, shared experiences, and the synergy 
                created when diverse perspectives unite in common purpose.
              </p>
            </div>
          </div>

          {/* The SSD Star Detailed Explanation */}
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 style={{ 
                fontFamily: 'Playfair Display, serif',
                fontSize: '2rem',
                fontWeight: 600,
                color: '#5D2E0F',
                marginBottom: '1rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}>
                <Star className="h-8 w-8" style={{ color: '#FFD700' }} />
                The Four Directions of Leadership
              </h3>
              
              <div className="space-y-4">
                <div className="p-4 rounded-lg" style={{ backgroundColor: 'rgba(139, 69, 19, 0.05)' }}>
                  <h4 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', marginBottom: '0.5rem' }}>
                    NORTH - Sense (Spiritual Leadership)
                  </h4>
                  <p style={{ fontFamily: 'serif', color: '#8B4513', fontSize: '0.95rem', lineHeight: '1.6' }}>
                    Embodies <strong>Equity</strong> through deep awareness and understanding. Leaders develop intuition,
                    cultural responsiveness, and the ability to sense unspoken needs within their communities.
                  </p>
                </div>

                <div className="p-4 rounded-lg" style={{ backgroundColor: 'rgba(139, 69, 19, 0.05)' }}>
                  <h4 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', marginBottom: '0.5rem' }}>
                    EAST - Track (Tactical Leadership)
                  </h4>
                  <p style={{ fontFamily: 'serif', color: '#8B4513', fontSize: '0.95rem', lineHeight: '1.6' }}>
                    Demonstrates <strong>Commitment</strong> through systematic progress monitoring. Leaders master 
                    data-driven decision making, goal setting, and strategic planning to ensure measurable outcomes.
                  </p>
                </div>

                <div className="p-4 rounded-lg" style={{ backgroundColor: 'rgba(139, 69, 19, 0.05)' }}>
                  <h4 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', marginBottom: '0.5rem' }}>
                    SOUTH - Align (Adaptive Leadership)
                  </h4>
                  <p style={{ fontFamily: 'serif', color: '#8B4513', fontSize: '0.95rem', lineHeight: '1.6' }}>
                    Manifests <strong>Collaboration</strong> through flexibility and responsiveness. Leaders learn to 
                    navigate change, align diverse perspectives, and create harmony amidst complexity.
                  </p>
                </div>

                <div className="p-4 rounded-lg" style={{ backgroundColor: 'rgba(139, 69, 19, 0.05)' }}>
                  <h4 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', marginBottom: '0.5rem' }}>
                    WEST - Repair, Restore, Rejoice (Relational Leadership)
                  </h4>
                  <p style={{ fontFamily: 'serif', color: '#8B4513', fontSize: '0.95rem', lineHeight: '1.6' }}>
                    Integrates all three values through healing and celebration. Leaders foster <strong>Equity</strong> 
                    by repairing harm, show <strong>Commitment</strong> through restorative practices, and build 
                    <strong>Collaboration</strong> through shared joy and community building.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative flex items-center justify-center">
              {/* SSD Star Visual */}
              <div className="relative" style={{ width: '300px', height: '300px' }}>
                <img 
                  src={compassRoseImage} 
                  alt="SSD Star Compass" 
                  className="w-full h-full object-contain"
                  style={{
                    filter: 'drop-shadow(0 4px 12px rgba(139,69,19,0.6))'
                  }}
                />
                
                {/* Core Values Labels */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <p style={{
                      fontFamily: 'Playfair Display, serif',
                      fontSize: '1.2rem',
                      fontWeight: 700,
                      color: '#5D2E0F',
                      textShadow: '2px 2px 4px rgba(255,248,230,0.8)'
                    }}>Core Values</p>
                    <p style={{
                      fontFamily: 'serif',
                      fontSize: '0.9rem',
                      color: '#8B4513',
                      marginTop: '0.25rem'
                    }}>United in Purpose</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Implementation in ILP */}
          <div className="mt-8 p-6 rounded-lg" 
               style={{ backgroundColor: 'rgba(255, 215, 0, 0.05)', border: '2px solid rgba(255, 215, 0, 0.3)' }}>
            <h3 style={{ 
              fontFamily: 'Playfair Display, serif',
              fontSize: '1.75rem',
              fontWeight: 600,
              color: '#5D2E0F',
              marginBottom: '1rem'
            }}>How the ILP Embodies These Values</h3>
            
            <div className="space-y-3">
              <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.8' }}>
                <strong>Through Equity:</strong> Every module is designed with accessibility at its core, featuring 
                multiple learning modalities, sensory regulation tools, and adaptable pacing. No learner is left behind.
              </p>
              
              <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.8' }}>
                <strong>Through Commitment:</strong> The program's structured progression through 16 comprehensive modules 
                ensures sustained engagement and continuous development. Each participant's journey is tracked, celebrated, 
                and supported from beginning to end.
              </p>
              
              <p style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.8' }}>
                <strong>Through Collaboration:</strong> Team-based learning is woven throughout the experience. From shared 
                reflections to collaborative activities, participants learn that inclusive leadership is never a solitary journey. 
                The team management system enables real-time collaboration, ensuring collective growth and shared wisdom.
              </p>
            </div>

            <div className="mt-6 p-4 rounded-lg text-center" 
                 style={{ backgroundColor: 'rgba(139, 69, 19, 0.05)' }}>
              <p style={{ 
                fontFamily: 'Playfair Display, serif',
                fontSize: '1.1rem',
                fontStyle: 'italic',
                color: '#5D2E0F',
                lineHeight: '1.8'
              }}>
                "The SSD Star illuminates the path where Equity, Commitment, and Collaboration converge, 
                creating leaders who not only understand diversity but champion it, who not only see differences 
                but celebrate them, and who not only lead teams but elevate every member within them."
              </p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          
          {/* Left Column - Medallion and Info */}
          <div className="space-y-6">
            {/* Medallion Display */}
            <div className="p-8 rounded-lg text-center"
                 style={{
                   backgroundColor: 'rgba(255, 248, 230, 0.95)',
                   border: '3px solid #8B4513',
                   boxShadow: '0 8px 24px rgba(139, 69, 19, 0.3)'
                 }}>
              {/* Glowing Medallion */}
              <div className="relative inline-block mb-6">
                <div className="absolute inset-0 rounded-full animate-pulse"
                     style={{
                       background: 'radial-gradient(circle, rgba(255,215,0,0.3) 0%, rgba(255,165,0,0.15) 50%, transparent 70%)',
                       filter: 'blur(12px)',
                       transform: 'scale(1.6)',
                     }}
                />
                <img 
                  src={ilpLogo}
                  alt="ILP Medallion" 
                  className="relative z-10"
                  style={{
                    width: '12rem',
                    height: '12rem',
                    filter: 'drop-shadow(0 4px 12px rgba(139,69,19,0.8)) brightness(1.1)',
                  }}
                />
              </div>
              
              <h2 style={{ 
                fontFamily: 'Playfair Display, serif',
                fontSize: '2rem',
                fontWeight: 700,
                color: '#5D2E0F',
                marginBottom: '1rem'
              }}>Your Leadership Medallion</h2>
              
              <p style={{
                fontFamily: 'serif',
                color: '#8B4513',
                lineHeight: '1.8',
                fontSize: '1.1rem'
              }}>
                The ILP Medallion represents your journey through the Inclusive Leaders Project. 
                As you complete modules and collaborate with your team, your medallion grows in prestige 
                and recognition, symbolizing your commitment to inclusive leadership.
              </p>
            </div>
            
            {/* User Stats */}
            {isAuthenticated && (
              <div className="p-6 rounded-lg"
                   style={{
                     backgroundColor: 'rgba(255, 248, 230, 0.95)',
                     border: '3px solid #8B4513',
                     boxShadow: '0 4px 12px rgba(139, 69, 19, 0.3)'
                   }}>
                <h3 style={{ 
                  fontFamily: 'Playfair Display, serif',
                  fontSize: '1.5rem',
                  fontWeight: 600,
                  color: '#5D2E0F',
                  marginBottom: '1rem'
                }}>Your Progress</h3>
                
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 rounded"
                       style={{ backgroundColor: 'rgba(139, 69, 19, 0.1)' }}>
                    <span style={{ fontFamily: 'serif', color: '#8B4513' }}>Member Since</span>
                    <span style={{ fontFamily: 'serif', color: '#5D2E0F', fontWeight: 600 }}>
                      {new Date().toLocaleDateString()}
                    </span>
                  </div>
                  
                  <div className="flex justify-between items-center p-3 rounded"
                       style={{ backgroundColor: 'rgba(139, 69, 19, 0.1)' }}>
                    <span style={{ fontFamily: 'serif', color: '#8B4513' }}>Teams Joined</span>
                    <span style={{ fontFamily: 'serif', color: '#5D2E0F', fontWeight: 600 }}>
                      {userTeams.length}
                    </span>
                  </div>
                  
                  <div className="flex justify-between items-center p-3 rounded"
                       style={{ backgroundColor: 'rgba(139, 69, 19, 0.1)' }}>
                    <span style={{ fontFamily: 'serif', color: '#8B4513' }}>Leadership Level</span>
                    <span style={{ fontFamily: 'serif', color: '#5D2E0F', fontWeight: 600 }}>
                      Emerging Leader
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
          
          {/* Right Column - Team Management */}
          <div className="space-y-6">
            {/* Team Creation Section */}
            <div className="p-6 rounded-lg"
                 style={{
                   backgroundColor: 'rgba(255, 248, 230, 0.95)',
                   border: '3px solid #8B4513',
                   boxShadow: '0 4px 12px rgba(139, 69, 19, 0.3)'
                 }}>
              <h3 style={{ 
                fontFamily: 'Playfair Display, serif',
                fontSize: '1.75rem',
                fontWeight: 600,
                color: '#5D2E0F',
                marginBottom: '1.5rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}>
                <Users className="h-6 w-6" />
                Team Management
              </h3>
              
              {!isAuthenticated ? (
                <div className="text-center py-8">
                  <Shield className="h-12 w-12 mx-auto mb-4" style={{ color: '#8B4513' }} />
                  <p style={{ fontFamily: 'serif', color: '#8B4513', marginBottom: '1rem' }}>
                    Sign in to create and manage teams
                  </p>
                  <Link href="/">
                    <button className="px-6 py-3 rounded-lg transition-all hover:scale-105"
                            style={{
                              backgroundColor: '#8B4513',
                              color: '#FFF8E6',
                              fontFamily: 'Playfair Display, serif',
                              fontWeight: 600,
                              border: '2px solid #5D2E0F',
                              boxShadow: '0 2px 8px rgba(139, 69, 19, 0.2)'
                            }}>
                      Sign In
                    </button>
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Create Team Button */}
                  {!showCreateTeam && !showJoinTeam && (
                    <div className="grid grid-cols-2 gap-4">
                      <button
                        onClick={() => setShowCreateTeam(true)}
                        className="p-4 rounded-lg transition-all hover:scale-105 flex flex-col items-center gap-2"
                        style={{
                          backgroundColor: '#8B4513',
                          color: '#FFF8E6',
                          fontFamily: 'Playfair Display, serif',
                          border: '2px solid #5D2E0F',
                          boxShadow: '0 2px 8px rgba(139, 69, 19, 0.2)'
                        }}
                      >
                        <Plus className="h-6 w-6" />
                        <span className="font-semibold">Create Team</span>
                      </button>
                      
                      <button
                        onClick={() => setShowJoinTeam(true)}
                        className="p-4 rounded-lg transition-all hover:scale-105 flex flex-col items-center gap-2"
                        style={{
                          backgroundColor: 'rgba(139, 69, 19, 0.1)',
                          color: '#5D2E0F',
                          fontFamily: 'Playfair Display, serif',
                          border: '2px solid #8B4513',
                          boxShadow: '0 2px 8px rgba(139, 69, 19, 0.1)'
                        }}
                      >
                        <UserPlus className="h-6 w-6" />
                        <span className="font-semibold">Join Team</span>
                      </button>
                    </div>
                  )}
                  
                  {/* Create Team Form */}
                  {showCreateTeam && (
                    <div className="space-y-4 p-4 rounded-lg"
                         style={{ backgroundColor: 'rgba(139, 69, 19, 0.05)', border: '1px solid rgba(139, 69, 19, 0.2)' }}>
                      <h4 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F' }}>Create New Team</h4>
                      <input
                        type="text"
                        placeholder="Enter team name..."
                        value={teamName}
                        onChange={(e) => setTeamName(e.target.value)}
                        className="w-full p-3 rounded-lg"
                        style={{
                          backgroundColor: 'rgba(255, 248, 230, 0.9)',
                          border: '2px solid #8B4513',
                          color: '#5D2E0F',
                          fontFamily: 'serif'
                        }}
                      />
                      <div className="flex gap-3">
                        <button
                          onClick={() => teamName && createTeamMutation.mutate(teamName)}
                          disabled={!teamName || createTeamMutation.isPending}
                          className="flex-1 px-4 py-2 rounded-lg transition-all hover:scale-105"
                          style={{
                            backgroundColor: '#8B4513',
                            color: '#FFF8E6',
                            fontFamily: 'serif',
                            fontWeight: 600,
                            opacity: (!teamName || createTeamMutation.isPending) ? 0.6 : 1
                          }}
                        >
                          {createTeamMutation.isPending ? 'Creating...' : 'Create'}
                        </button>
                        <button
                          onClick={() => {
                            setShowCreateTeam(false);
                            setTeamName("");
                          }}
                          className="px-4 py-2 rounded-lg transition-all hover:scale-105"
                          style={{
                            backgroundColor: 'rgba(139, 69, 19, 0.2)',
                            color: '#5D2E0F',
                            fontFamily: 'serif'
                          }}
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}
                  
                  {/* Join Team Form */}
                  {showJoinTeam && (
                    <div className="space-y-4 p-4 rounded-lg"
                         style={{ backgroundColor: 'rgba(139, 69, 19, 0.05)', border: '1px solid rgba(139, 69, 19, 0.2)' }}>
                      <h4 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F' }}>Join Existing Team</h4>
                      <input
                        type="text"
                        placeholder="Enter team code..."
                        value={teamCode}
                        onChange={(e) => setTeamCode(e.target.value.toUpperCase())}
                        className="w-full p-3 rounded-lg font-mono text-center text-xl"
                        style={{
                          backgroundColor: 'rgba(255, 248, 230, 0.9)',
                          border: '2px solid #8B4513',
                          color: '#5D2E0F',
                          letterSpacing: '0.2em'
                        }}
                      />
                      <div className="flex gap-3">
                        <button
                          onClick={() => teamCode && joinTeamMutation.mutate(teamCode)}
                          disabled={!teamCode || joinTeamMutation.isPending}
                          className="flex-1 px-4 py-2 rounded-lg transition-all hover:scale-105"
                          style={{
                            backgroundColor: '#8B4513',
                            color: '#FFF8E6',
                            fontFamily: 'serif',
                            fontWeight: 600,
                            opacity: (!teamCode || joinTeamMutation.isPending) ? 0.6 : 1
                          }}
                        >
                          {joinTeamMutation.isPending ? 'Joining...' : 'Join'}
                        </button>
                        <button
                          onClick={() => {
                            setShowJoinTeam(false);
                            setTeamCode("");
                          }}
                          className="px-4 py-2 rounded-lg transition-all hover:scale-105"
                          style={{
                            backgroundColor: 'rgba(139, 69, 19, 0.2)',
                            color: '#5D2E0F',
                            fontFamily: 'serif'
                          }}
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}
                  
                  {/* Success Message with Code */}
                  {copiedCode && (
                    <div className="p-4 rounded-lg flex items-center justify-between"
                         style={{ backgroundColor: 'rgba(46, 204, 64, 0.1)', border: '2px solid #2ECC40' }}>
                      <div>
                        <p style={{ fontFamily: 'serif', color: '#2ECC40', fontWeight: 600 }}>Team Created!</p>
                        <p style={{ fontFamily: 'serif', color: '#5D2E0F', fontSize: '0.9rem' }}>
                          Share this code: <span className="font-mono font-bold">{copiedCode}</span>
                        </p>
                      </div>
                      <CheckCircle className="h-6 w-6" style={{ color: '#2ECC40' }} />
                    </div>
                  )}
                </div>
              )}
            </div>
            
            {/* My Teams List */}
            {isAuthenticated && userTeams.length > 0 && (
              <div className="p-6 rounded-lg"
                   style={{
                     backgroundColor: 'rgba(255, 248, 230, 0.95)',
                     border: '3px solid #8B4513',
                     boxShadow: '0 4px 12px rgba(139, 69, 19, 0.3)'
                   }}>
                <h3 style={{ 
                  fontFamily: 'Playfair Display, serif',
                  fontSize: '1.5rem',
                  fontWeight: 600,
                  color: '#5D2E0F',
                  marginBottom: '1rem'
                }}>My Teams</h3>
                
                <div className="space-y-3">
                  {userTeams.map((team) => (
                    <div key={team.id} 
                         className="p-4 rounded-lg transition-all hover:shadow-lg cursor-pointer"
                         style={{ 
                           backgroundColor: selectedTeam?.id === team.id ? 'rgba(139, 69, 19, 0.15)' : 'rgba(139, 69, 19, 0.05)',
                           border: '1px solid rgba(139, 69, 19, 0.3)'
                         }}
                         onClick={() => setSelectedTeam(team)}>
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', fontSize: '1.1rem' }}>
                            {team.createdBy === user.id && <Crown className="inline h-4 w-4 mr-1" style={{ color: '#FFD700' }} />}
                            {team.name}
                          </h4>
                          <p style={{ fontFamily: 'serif', color: '#8B4513', fontSize: '0.85rem' }}>
                            Code: <span className="font-mono font-bold">{team.code}</span>
                          </p>
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleCopyCode(team.code);
                          }}
                          className="p-2 rounded transition-all hover:scale-110"
                          style={{ backgroundColor: 'rgba(139, 69, 19, 0.1)' }}
                        >
                          {copiedCode === team.code ? (
                            <CheckCircle className="h-4 w-4" style={{ color: '#2ECC40' }} />
                          ) : (
                            <Copy className="h-4 w-4" style={{ color: '#8B4513' }} />
                          )}
                        </button>
                      </div>
                      
                      {selectedTeam?.id === team.id && (
                        <div className="mt-3 pt-3 border-t" style={{ borderColor: 'rgba(139, 69, 19, 0.2)' }}>
                          <div className="flex gap-2">
                            <Link href={`/team/${team.id}`}>
                              <button className="flex-1 px-3 py-1 rounded text-sm transition-all hover:scale-105"
                                      style={{ backgroundColor: '#8B4513', color: '#FFF8E6', fontFamily: 'serif' }}>
                                <Settings className="inline h-3 w-3 mr-1" />
                                View Team
                              </button>
                            </Link>
                            {team.createdBy !== user.id && (
                              <button 
                                onClick={(e) => {
                                  e.stopPropagation();
                                  if (confirm('Are you sure you want to leave this team?')) {
                                    leaveTeamMutation.mutate(team.id);
                                  }
                                }}
                                className="px-3 py-1 rounded text-sm transition-all hover:scale-105"
                                style={{ backgroundColor: 'rgba(255, 0, 0, 0.1)', color: '#8B0000', fontFamily: 'serif' }}>
                                <LogOut className="inline h-3 w-3 mr-1" />
                                Leave
                              </button>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
        
        {/* How Teams Work Section */}
        <div className="mt-12 p-8 rounded-lg"
             style={{
               backgroundColor: 'rgba(255, 248, 230, 0.95)',
               border: '3px solid #8B4513',
               boxShadow: '0 8px 24px rgba(139, 69, 19, 0.3)'
             }}>
          <h2 style={{ 
            fontFamily: 'Playfair Display, serif',
            fontSize: '2rem',
            fontWeight: 700,
            color: '#5D2E0F',
            marginBottom: '2rem',
            textAlign: 'center'
          }}>How Team Collaboration Works</h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="mb-4 mx-auto w-16 h-16 rounded-full flex items-center justify-center"
                   style={{ backgroundColor: 'rgba(139, 69, 19, 0.2)' }}>
                <Plus className="h-8 w-8" style={{ color: '#8B4513' }} />
              </div>
              <h3 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', marginBottom: '0.5rem' }}>
                1. Create or Join
              </h3>
              <p style={{ fontFamily: 'serif', color: '#8B4513', fontSize: '0.95rem', lineHeight: '1.6' }}>
                Create a new team and receive a unique code, or join an existing team using a code shared by team leaders.
              </p>
            </div>
            
            <div className="text-center">
              <div className="mb-4 mx-auto w-16 h-16 rounded-full flex items-center justify-center"
                   style={{ backgroundColor: 'rgba(139, 69, 19, 0.2)' }}>
                <Users className="h-8 w-8" style={{ color: '#8B4513' }} />
              </div>
              <h3 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', marginBottom: '0.5rem' }}>
                2. Collaborate
              </h3>
              <p style={{ fontFamily: 'serif', color: '#8B4513', fontSize: '0.95rem', lineHeight: '1.6' }}>
                Work together on modules with shared workspaces. All team members can view and contribute to team activities in real-time.
              </p>
            </div>
            
            <div className="text-center">
              <div className="mb-4 mx-auto w-16 h-16 rounded-full flex items-center justify-center"
                   style={{ backgroundColor: 'rgba(139, 69, 19, 0.2)' }}>
                <Crown className="h-8 w-8" style={{ color: '#8B4513' }} />
              </div>
              <h3 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', marginBottom: '0.5rem' }}>
                3. Achieve Together
              </h3>
              <p style={{ fontFamily: 'serif', color: '#8B4513', fontSize: '0.95rem', lineHeight: '1.6' }}>
                Complete modules as a team, track collective progress, and celebrate shared achievements on your leadership journey.
              </p>
            </div>
          </div>
          
          <div className="mt-8 p-6 rounded-lg"
               style={{ backgroundColor: 'rgba(139, 69, 19, 0.1)', border: '1px solid rgba(139, 69, 19, 0.3)' }}>
            <h3 style={{ fontFamily: 'serif', fontWeight: 600, color: '#5D2E0F', marginBottom: '1rem' }}>
              Team Features
            </h3>
            <ul className="space-y-2" style={{ fontFamily: 'serif', color: '#8B4513', lineHeight: '1.8' }}>
              <li>• <strong>Shared Workspaces:</strong> All team contributions in modules are saved to the database and visible to all members</li>
              <li>• <strong>Real-time Collaboration:</strong> Changes made by any team member are automatically saved and synchronized</li>
              <li>• <strong>Team Artifacts:</strong> Module work summaries display collective team contributions</li>
              <li>• <strong>Progress Tracking:</strong> Monitor team completion rates and individual contributions</li>
              <li>• <strong>Team Codes:</strong> Simple 6-character codes make it easy to invite new members</li>
              <li>• <strong>Leadership Roles:</strong> Team creators have administrative privileges marked with a crown icon</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
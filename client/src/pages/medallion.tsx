import { useState, useEffect, useRef } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Link } from "wouter";
import { Users, Plus, Shield, Crown, UserPlus, Copy, CheckCircle, ArrowLeft, Settings, LogOut, Trash2, Star, Heart, Handshake, Target, BookOpen, Compass, Award } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Team, User } from '@shared/schema';
import parchmentBackground from '@assets/10c3f30c-3075-42e0-823c-1916d43780e3_1754433381841.png';
import leatherTexture from '@assets/image_1754388545134.png';
import ilpLogo from '@assets/0e4e55e8-5a75-4756-b9ab-d000f5b7ff9b_1754412669526.png';
import compassRoseImage from '@assets/image_1754383520211.png';
import drMaclinImage from '../assets/dr-maclin.jpg';
import HorizontalVictorianScrollbar from "@/components/horizontal-victorian-scrollbar";

export default function Medallion() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const [showCreateTeam, setShowCreateTeam] = useState(false);
  const [showJoinTeam, setShowJoinTeam] = useState(false);
  const [teamName, setTeamName] = useState("");
  const [teamCode, setTeamCode] = useState("");
  const [copiedCode, setCopiedCode] = useState("");
  const [selectedTeam, setSelectedTeam] = useState<Team | null>(null);
  const [currentPageIndex, setCurrentPageIndex] = useState(0);
  
  const containerRef = useRef<HTMLDivElement>(null);
  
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
  
  // Pages (formerly sections)
  const pages = [
    { id: 'dr-maclin', title: 'Dr. Maclin on Granitification™', icon: Star },
    { id: 'medallion', title: 'Your Leadership Badge', icon: Award },
    { id: 'ssd-star', title: 'The SSD Star Framework', icon: Star },
    { id: 'core-values', title: 'District Core Values', icon: Heart },
    { id: 'four-directions', title: 'Four Directions of Leadership', icon: Compass },
    { id: 'implementation', title: 'ILP Implementation', icon: BookOpen },
    { id: 'team-management', title: 'Team Management', icon: Users },
  ];
  
  // Handle horizontal scroll for page navigation
  const handleScroll = (index: number) => {
    setCurrentPageIndex(index);
    if (containerRef.current) {
      const pageWidth = window.innerWidth;
      containerRef.current.scrollTo({
        left: pageWidth * index,
        behavior: 'smooth'
      });
    }
  };
  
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
    <div className="relative h-screen overflow-hidden flex flex-col"
         style={{
           backgroundImage: `url(${parchmentBackground})`,
           backgroundSize: 'cover',
           backgroundPosition: 'center',
           backgroundAttachment: 'fixed'
         }}>
      
      {/* Victorian Header */}
      <div className="relative z-20 w-full flex-shrink-0"
           style={{ 
             background: `linear-gradient(rgba(20, 15, 10, 0.95), rgba(20, 15, 10, 0.95)), url(${leatherTexture}) center center / cover no-repeat`,
             borderBottom: '3px solid #8B4513',
             boxShadow: '0 4px 12px rgba(139, 69, 19, 0.4)',
             minHeight: 'clamp(80px, 15vw, 120px)',
             paddingTop: '12px',
             paddingBottom: '12px'
           }}>
        <div className="max-w-6xl mx-auto px-4 h-full flex items-center justify-between">
          <Link href="/dashboard">
            <button className="px-3 py-2 rounded-lg transition-all hover:scale-105 flex items-center gap-2"
                    style={{ 
                      backgroundColor: 'rgba(255, 243, 210, 0.9)',
                      border: '2px solid #8B4513',
                      color: '#5D2E0F',
                      fontFamily: 'Playfair Display, serif',
                      fontWeight: 600,
                      boxShadow: '0 2px 8px rgba(139, 69, 19, 0.2)'
                    }}>
              <ArrowLeft className="h-4 w-4" />
              Dashboard
            </button>
          </Link>
          
          {/* Table of Contents Navigation */}
          <div className="flex-1 px-2 md:px-4 overflow-x-auto">
            <nav className="flex items-center justify-center gap-1 sm:gap-2 lg:gap-3 min-w-max py-1">
              {pages.map((page, index) => {
                const IconComponent = page.icon;
                const isActive = currentPageIndex === index;
                return (
                  <button
                    key={page.id}
                    onClick={() => handleScroll(index)}
                    className="flex flex-col sm:flex-row items-center gap-0 sm:gap-1 px-1 sm:px-2 lg:px-3 py-1 sm:py-2 rounded-lg transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-amber-400/50 flex-shrink-0"
                    title={page.title}
                    style={{
                      backgroundColor: isActive 
                        ? 'rgba(255, 215, 0, 0.2)' 
                        : 'rgba(255, 243, 210, 0.9)',
                      border: isActive 
                        ? '2px solid #FFD700' 
                        : '2px solid #8B4513',
                      color: isActive ? '#FFD700' : '#5D2E0F',
                      fontFamily: 'Playfair Display, serif',
                      fontWeight: 600,
                      boxShadow: isActive 
                        ? '0 4px 12px rgba(255, 215, 0, 0.4)' 
                        : '0 2px 8px rgba(139, 69, 19, 0.2)',
                      fontSize: 'clamp(0.6rem, 1.2vw, 0.8rem)',
                      textShadow: isActive ? '1px 1px 2px rgba(0, 0, 0, 0.5)' : 'none',
                      minWidth: 'clamp(28px, 6vw, 48px)',
                      maxWidth: 'clamp(100px, 12vw, 160px)'
                    }}
                  >
                    <IconComponent className="h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />
                    {/* Get custom button label */}
                    {(() => {
                      const buttonLabels = [
                        'Dr. Maclin',
                        'Leadership', 
                        'STAR',
                        'Values',
                        'NESW',
                        'ILP',
                        'Team Management'
                      ];
                      const label = buttonLabels[index] || `Page ${index + 1}`;
                      
                      return (
                        <>
                          {/* Desktop: Show full custom label */}
                          <span className="hidden lg:inline whitespace-nowrap text-xs leading-tight">
                            {label}
                          </span>
                          {/* Mobile/Tablet: Show abbreviated label or page number */}
                          <span className="inline sm:hidden text-xs leading-none" style={{ fontSize: '10px' }}>
                            {index + 1}
                          </span>
                          <span className="hidden sm:inline lg:hidden text-xs">
                            {label.length <= 4 ? label : (index + 1)}
                          </span>
                        </>
                      );
                    })()}
                  </button>
                );
              })}
            </nav>
          </div>
          
          <div style={{ width: '140px' }} /> {/* Spacer for centering */}
        </div>
      </div>
      
      {/* Horizontal Pages Container */}
      <div 
        ref={containerRef}
        className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide relative"
        style={{
          height: 'calc(100vh - clamp(180px, 25vw, 240px))',
          scrollBehavior: 'smooth',
          perspective: '2000px',
          perspectiveOrigin: 'center center'
        }}
        onScroll={(e) => {
          const scrollLeft = e.currentTarget.scrollLeft;
          const pageWidth = e.currentTarget.offsetWidth;
          const newIndex = Math.round(scrollLeft / pageWidth);
          setCurrentPageIndex(newIndex);
        }}
      >
        {/* Page 1: Dr. Maclin on Granitification™ */}
        <div
          key="dr-maclin"
          data-module-index={0}
          className="min-w-full snap-center flex items-center justify-center p-8"
          style={{ perspective: '1000px' }}
        >
          <div
            className="relative transition-all transform-gpu"
            style={{
              width: '90%',
              maxWidth: '800px',
              height: '75vh',
              transformStyle: 'preserve-3d',
              transform: currentPageIndex === 0 
                ? 'rotateY(0deg) scale(1) translateZ(0)' 
                : currentPageIndex < 0 
                  ? 'rotateY(90deg) scale(0.85) translateX(100px) translateZ(-50px)' 
                  : 'rotateY(-90deg) scale(0.85) translateX(-100px) translateZ(-50px)',
              opacity: currentPageIndex === 0 ? 1 : 0.5,
              transition: 'all 0.8s cubic-bezier(0.645, 0.045, 0.355, 1)'
            }}
          >
            <div className="absolute inset-0 rounded-lg p-8 flex flex-col overflow-y-auto"
                 style={{
                   backgroundColor: 'rgba(255, 248, 230, 0.95)',
                   border: '3px solid #8B4513',
                   boxShadow: currentPageIndex === 0 ? '0 20px 40px rgba(139, 69, 19, 0.6)' : '0 10px 20px rgba(139, 69, 19, 0.4)',
                   backfaceVisibility: 'hidden'
                 }}>
              <div className="text-center">
                {/* Dr. Maclin's Image */}
                <div className="relative inline-block mb-6">
                  <img 
                    src={drMaclinImage}
                    alt="Dr. Michael Maclin, Superintendent of SSD" 
                    className="rounded-full"
                    style={{
                      width: '12rem',
                      height: '12rem',
                      objectFit: 'cover',
                      border: '4px solid #8B4513',
                      boxShadow: '0 8px 16px rgba(139,69,19,0.4)'
                    }}
                  />
                </div>
                
                <h2 style={{ 
                  fontFamily: 'Playfair Display, serif',
                  fontSize: '2rem',
                  fontWeight: 700,
                  color: '#5D2E0F',
                  marginBottom: '0.5rem'
                }}>Dr. Michael Maclin</h2>
                
                <p style={{
                  fontFamily: 'serif',
                  color: '#8B4513',
                  fontSize: '1.1rem',
                  marginBottom: '1.5rem'
                }}>
                  Superintendent of Special School District
                </p>
                
                {/* Granitification Quote */}
                <div className="p-6 rounded-lg"
                     style={{ 
                       backgroundColor: 'rgba(255, 215, 0, 0.08)', 
                       border: '2px solid rgba(255, 215, 0, 0.3)',
                       boxShadow: '0 4px 12px rgba(255, 215, 0, 0.2)',
                       marginBottom: '1.5rem'
                     }}>
                  <p style={{
                    fontFamily: 'Playfair Display, serif',
                    fontSize: '1.3rem',
                    fontStyle: 'italic',
                    color: '#5D2E0F',
                    lineHeight: '1.8',
                    marginBottom: '0.5rem'
                  }}>
                    "Our organizational systems are missing an essential process ... They do not have Granitification™ – 
                    the process of creating a composite group of synergistic people in which individuals retain their identities."
                  </p>
                  <p style={{
                    fontFamily: 'serif',
                    color: '#8B4513',
                    fontSize: '1rem',
                    fontWeight: 600
                  }}>
                    — Dr. Michael Maclin
                  </p>
                </div>
                
                {/* About Dr. Maclin */}
                <div className="text-left space-y-3">
                  <p style={{
                    fontFamily: 'serif',
                    color: '#8B4513',
                    lineHeight: '1.8',
                    fontSize: '1rem'
                  }}>
                    Dr. Michael Maclin was appointed as Superintendent of Schools by SSD's Board of Education effective January 1, 2024.
                    He brings a wealth of knowledge and experience in leading instructional innovation, organizational and leadership 
                    development, implementation of technology initiatives, development of interventions and support programs for diverse 
                    populations, maximization of resources, and strategic planning.
                  </p>
                  
                  <p style={{
                    fontFamily: 'serif',
                    color: '#8B4513',
                    lineHeight: '1.8',
                    fontSize: '1rem'
                  }}>
                    Dr. Maclin is highly regarded as an inclusive, collaborative leader and has served the SSD community as the 
                    executive director of diversity, equity, inclusion, and accessibility (DEIA) and as a key member of the 
                    District's leadership team.
                  </p>
                  
                  {/* Citation */}
                  <p style={{
                    fontFamily: 'serif',
                    color: '#8B4513',
                    fontSize: '0.9rem',
                    fontStyle: 'italic',
                    marginTop: '1rem',
                    paddingTop: '1rem',
                    borderTop: '1px solid rgba(139, 69, 19, 0.2)'
                  }}>
                    Source: <a href="https://www.ssdmo.org/leadership/administration" 
                              target="_blank" 
                              rel="noopener noreferrer"
                              style={{ color: '#8B4513', textDecoration: 'underline' }}>
                      SSD Leadership & Administration
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Page 2: Your Leadership Badge */}
        <div
          key="medallion"
          data-module-index={1}
          className="min-w-full snap-center flex items-center justify-center p-8"
          style={{ perspective: '1000px' }}
        >
          <div
            className="relative transition-all transform-gpu"
            style={{
              width: '90%',
              maxWidth: '800px',
              height: '75vh',
              transformStyle: 'preserve-3d',
              transform: currentPageIndex === 1 
                ? 'rotateY(0deg) scale(1) translateZ(0)' 
                : currentPageIndex < 1 
                  ? 'rotateY(90deg) scale(0.85) translateX(100px) translateZ(-50px)' 
                  : 'rotateY(-90deg) scale(0.85) translateX(-100px) translateZ(-50px)',
              opacity: currentPageIndex === 1 ? 1 : 0.5,
              transition: 'all 0.8s cubic-bezier(0.645, 0.045, 0.355, 1)'
            }}
          >
            <div className="absolute inset-0 rounded-lg p-8 flex flex-col overflow-y-auto"
                 style={{
                   backgroundColor: 'rgba(255, 248, 230, 0.95)',
                   border: '3px solid #8B4513',
                   boxShadow: currentPageIndex === 1 ? '0 20px 40px rgba(139, 69, 19, 0.6)' : '0 10px 20px rgba(139, 69, 19, 0.4)',
                   backfaceVisibility: 'hidden'
                 }}>
              <div className="text-center">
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
                    alt="ILP Badge" 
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
                }}>Your Leadership Badge</h2>
                
                <p style={{
                  fontFamily: 'serif',
                  color: '#8B4513',
                  lineHeight: '1.8',
                  fontSize: '1.1rem',
                  maxWidth: '800px',
                  margin: '0 auto'
                }}>
                  The ILP Badge represents your journey through the Inclusive Leaders Project. 
                  As you complete modules and collaborate with your team, your badge grows in prestige 
                  and recognition, symbolizing your commitment to inclusive leadership rooted in equity, 
                  commitment, and collaboration.
                </p>
                
                {/* User Stats */}
                {isAuthenticated && (
                  <div className="grid md:grid-cols-3 gap-4 mt-6">
                    <div className="p-4 rounded-lg" style={{ backgroundColor: 'rgba(139, 69, 19, 0.1)' }}>
                      <span style={{ fontFamily: 'serif', color: '#8B4513', display: 'block' }}>Member Since</span>
                      <span style={{ fontFamily: 'serif', color: '#5D2E0F', fontWeight: 600, fontSize: '1.2rem' }}>
                        {new Date().toLocaleDateString()}
                      </span>
                    </div>
                    
                    <div className="p-4 rounded-lg" style={{ backgroundColor: 'rgba(139, 69, 19, 0.1)' }}>
                      <span style={{ fontFamily: 'serif', color: '#8B4513', display: 'block' }}>Teams Joined</span>
                      <span style={{ fontFamily: 'serif', color: '#5D2E0F', fontWeight: 600, fontSize: '1.2rem' }}>
                        {userTeams.length}
                      </span>
                    </div>
                    
                    <div className="p-4 rounded-lg" style={{ backgroundColor: 'rgba(139, 69, 19, 0.1)' }}>
                      <span style={{ fontFamily: 'serif', color: '#8B4513', display: 'block' }}>Leadership Level</span>
                      <span style={{ fontFamily: 'serif', color: '#5D2E0F', fontWeight: 600, fontSize: '1.2rem' }}>
                        Emerging Leader
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
        
        {/* Page 3: The SSD Star Framework */}
        <div
          key="ssd-star"
          data-module-index={2}
          className="min-w-full snap-center flex items-center justify-center p-8"
          style={{ perspective: '1000px' }}
        >
          <div
            className="relative transition-all transform-gpu"
            style={{
              width: '90%',
              maxWidth: '800px',
              height: '75vh',
              transformStyle: 'preserve-3d',
              transform: currentPageIndex === 2 
                ? 'rotateY(0deg) scale(1) translateZ(0)' 
                : currentPageIndex < 2 
                  ? 'rotateY(90deg) scale(0.85) translateX(100px) translateZ(-50px)' 
                  : 'rotateY(-90deg) scale(0.85) translateX(-100px) translateZ(-50px)',
              opacity: currentPageIndex === 2 ? 1 : 0.5,
              transition: 'all 0.8s cubic-bezier(0.645, 0.045, 0.355, 1)'
            }}
          >
            <div className="absolute inset-0 rounded-lg p-8 flex flex-col overflow-y-auto"
                 style={{
                   backgroundColor: 'rgba(255, 248, 230, 0.95)',
                   border: '3px solid #8B4513',
                   boxShadow: currentPageIndex === 2 ? '0 20px 40px rgba(139, 69, 19, 0.6)' : '0 10px 20px rgba(139, 69, 19, 0.4)',
                   backfaceVisibility: 'hidden'
                 }}>
              <div className="text-center">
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
                  margin: '0 auto 2rem'
                }}>
                  The Special School District (SSD) Star represents a transformative approach to inclusive leadership,
                  built upon the foundational pillars of our district's core values. This framework guides every aspect
                  of the Inclusive Leaders Project, ensuring that participants develop skills aligned with our mission
                  of creating equitable, committed, and collaborative educational environments.
                </p>
                
                <div className="relative flex items-center justify-center mb-4">
                  <img 
                    src={compassRoseImage} 
                    alt="SSD Star Compass" 
                    className="object-contain"
                    style={{
                      width: 'min(90vw, 400px)',
                      height: 'min(90vw, 400px)',
                      filter: 'drop-shadow(0 4px 12px rgba(139,69,19,0.6))'
                    }}
                  />
                </div>
                
                <p style={{
                  fontFamily: 'serif',
                  color: '#8B4513',
                  fontSize: '1.1rem',
                  lineHeight: '1.8',
                  textAlign: 'center'
                }}>
                  The SSD Star serves as both a compass and a guide, with each direction representing a unique
                  leadership dimension that, when integrated, creates a holistic approach to inclusive excellence.
                </p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Page 4: District Core Values */}
        <div
          key="core-values"
          data-module-index={3}
          className="min-w-full snap-center flex items-center justify-center p-8"
          style={{ perspective: '1000px' }}
        >
          <div
            className="relative transition-all transform-gpu"
            style={{
              width: '90%',
              maxWidth: '800px',
              height: '75vh',
              transformStyle: 'preserve-3d',
              transform: currentPageIndex === 3 
                ? 'rotateY(0deg) scale(1) translateZ(0)' 
                : currentPageIndex < 3 
                  ? 'rotateY(90deg) scale(0.85) translateX(100px) translateZ(-50px)' 
                  : 'rotateY(-90deg) scale(0.85) translateX(-100px) translateZ(-50px)',
              opacity: currentPageIndex === 3 ? 1 : 0.5,
              transition: 'all 0.8s cubic-bezier(0.645, 0.045, 0.355, 1)'
            }}
          >
            <div className="absolute inset-0 rounded-lg p-8 flex flex-col overflow-y-auto"
                 style={{
                   backgroundColor: 'rgba(255, 248, 230, 0.95)',
                   border: '3px solid #8B4513',
                   boxShadow: currentPageIndex === 3 ? '0 20px 40px rgba(139, 69, 19, 0.6)' : '0 10px 20px rgba(139, 69, 19, 0.4)',
                   backfaceVisibility: 'hidden'
                 }}>
              <h2 style={{ 
                fontFamily: 'Playfair Display, serif',
                fontSize: '2.5rem',
                fontWeight: 700,
                color: '#5D2E0F',
                marginBottom: '2rem',
                textAlign: 'center'
              }}>District Core Values</h2>
              
              <div className="grid md:grid-cols-3 gap-6">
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
            </div>
          </div>
        </div>
        
        {/* Page 5: Four Directions of Leadership */}
        <div
          key="four-directions"
          data-module-index={4}
          className="min-w-full snap-center flex items-center justify-center p-8"
          style={{ perspective: '1000px' }}
        >
          <div
            className="relative transition-all transform-gpu"
            style={{
              width: '90%',
              maxWidth: '800px',
              height: '75vh',
              transformStyle: 'preserve-3d',
              transform: currentPageIndex === 4 
                ? 'rotateY(0deg) scale(1) translateZ(0)' 
                : currentPageIndex < 4 
                  ? 'rotateY(90deg) scale(0.85) translateX(100px) translateZ(-50px)' 
                  : 'rotateY(-90deg) scale(0.85) translateX(-100px) translateZ(-50px)',
              opacity: currentPageIndex === 4 ? 1 : 0.5,
              transition: 'all 0.8s cubic-bezier(0.645, 0.045, 0.355, 1)'
            }}
          >
            <div className="absolute inset-0 rounded-lg p-8 flex flex-col overflow-y-auto"
                 style={{
                   backgroundColor: 'rgba(255, 248, 230, 0.95)',
                   border: '3px solid #8B4513',
                   boxShadow: currentPageIndex === 4 ? '0 20px 40px rgba(139, 69, 19, 0.6)' : '0 10px 20px rgba(139, 69, 19, 0.4)',
                   backfaceVisibility: 'hidden'
                 }}>
              <h2 style={{ 
                fontFamily: 'Playfair Display, serif',
                fontSize: '2.5rem',
                fontWeight: 700,
                color: '#5D2E0F',
                marginBottom: '2rem',
                textAlign: 'center',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem'
              }}>
                <Star className="h-10 w-10" style={{ color: '#FFD700' }} />
                The Four Directions of Leadership
              </h2>
              
              <div className="space-y-4">
                <div className="p-6 rounded-lg" style={{ backgroundColor: 'rgba(139, 69, 19, 0.05)', border: '2px solid rgba(139, 69, 19, 0.2)' }}>
                  <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.5rem', fontWeight: 600, color: '#5D2E0F', marginBottom: '0.5rem' }}>
                    NORTH - Sense (Relational Leadership)
                  </h3>
                  <p style={{ fontFamily: 'serif', color: '#8B4513', fontSize: '1rem', lineHeight: '1.6' }}>
                    Embodies <strong>Equity</strong> through deep awareness and understanding. Leaders develop intuition,
                    cultural responsiveness, and the ability to sense unspoken needs within their communities. This direction
                    teaches us to look beyond surface-level interactions and perceive the deeper currents that shape our
                    educational environments.
                  </p>
                </div>

                <div className="p-6 rounded-lg" style={{ backgroundColor: 'rgba(139, 69, 19, 0.05)', border: '2px solid rgba(139, 69, 19, 0.2)' }}>
                  <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.5rem', fontWeight: 600, color: '#5D2E0F', marginBottom: '0.5rem' }}>
                    EAST - Track (Systems Thinking Leadership)
                  </h3>
                  <p style={{ fontFamily: 'serif', color: '#8B4513', fontSize: '1rem', lineHeight: '1.6' }}>
                    Demonstrates <strong>Commitment</strong> through systematic progress monitoring. Leaders master 
                    data-driven decision making, goal setting, and strategic planning to ensure measurable outcomes.
                    This direction provides the practical tools and methodologies needed to transform vision into reality.
                  </p>
                </div>

                <div className="p-6 rounded-lg" style={{ backgroundColor: 'rgba(139, 69, 19, 0.05)', border: '2px solid rgba(139, 69, 19, 0.2)' }}>
                  <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.5rem', fontWeight: 600, color: '#5D2E0F', marginBottom: '0.5rem' }}>
                    SOUTH - Align (Adaptive Leadership)
                  </h3>
                  <p style={{ fontFamily: 'serif', color: '#8B4513', fontSize: '1rem', lineHeight: '1.6' }}>
                    Manifests <strong>Collaboration</strong> through flexibility and responsiveness. Leaders learn to 
                    harmonize diverse perspectives, align team goals with organizational vision, and adapt strategies
                    to meet evolving challenges. This direction fosters unity while respecting individual contributions.
                  </p>
                </div>

                <div className="p-6 rounded-lg" style={{ backgroundColor: 'rgba(139, 69, 19, 0.05)', border: '2px solid rgba(139, 69, 19, 0.2)' }}>
                  <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.5rem', fontWeight: 600, color: '#5D2E0F', marginBottom: '0.5rem' }}>
                    WEST - Repair, Restore, Rejoice (Transformative Leadership)
                  </h3>
                  <p style={{ fontFamily: 'serif', color: '#8B4513', fontSize: '1rem', lineHeight: '1.6' }}>
                    Integrates all core values through healing and celebration. Leaders develop skills in conflict resolution,
                    restorative practices, and creating inclusive celebrations that honor achievements while addressing
                    systemic barriers. This direction completes the compass by ensuring sustainable, joy-filled leadership.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Page 6: ILP Implementation Philosophy */}
        <div
          key="implementation"
          data-module-index={5}
          className="min-w-full snap-center flex items-center justify-center p-8"
          style={{ perspective: '1000px' }}
        >
          <div
            className="relative transition-all transform-gpu"
            style={{
              width: '90%',
              maxWidth: '800px',
              height: '75vh',
              transformStyle: 'preserve-3d',
              transform: currentPageIndex === 5 
                ? 'rotateY(0deg) scale(1) translateZ(0)' 
                : currentPageIndex < 5 
                  ? 'rotateY(90deg) scale(0.85) translateX(100px) translateZ(-50px)' 
                  : 'rotateY(-90deg) scale(0.85) translateX(-100px) translateZ(-50px)',
              opacity: currentPageIndex === 5 ? 1 : 0.5,
              transition: 'all 0.8s cubic-bezier(0.645, 0.045, 0.355, 1)'
            }}
          >
            <div className="absolute inset-0 rounded-lg p-8 flex flex-col overflow-y-auto"
                 style={{
                   backgroundColor: 'rgba(255, 248, 230, 0.95)',
                   border: '3px solid #8B4513',
                   boxShadow: currentPageIndex === 5 ? '0 20px 40px rgba(139, 69, 19, 0.6)' : '0 10px 20px rgba(139, 69, 19, 0.4)',
                   backfaceVisibility: 'hidden'
                 }}>
              <h2 style={{ 
                fontFamily: 'Playfair Display, serif',
                fontSize: '2.5rem',
                fontWeight: 700,
                color: '#5D2E0F',
                marginBottom: '2rem',
                textAlign: 'center'
              }}>ILP Implementation Philosophy</h2>
              
              <div>
                <div className="mb-6">
                  <h3 style={{ 
                    fontFamily: 'Playfair Display, serif',
                    fontSize: '1.8rem',
                    fontWeight: 600,
                    color: '#5D2E0F',
                    marginBottom: '1rem'
                  }}>Journey-Based Learning</h3>
                  <p style={{
                    fontFamily: 'serif',
                    color: '#8B4513',
                    fontSize: '1.1rem',
                    lineHeight: '1.8'
                  }}>
                    The ILP follows a carefully orchestrated progression through 32 modules across four compass directions.
                    Each module builds upon previous learning while introducing new concepts that challenge and expand
                    leadership capacity. This journey-based approach ensures sustainable growth and deep integration
                    of inclusive leadership principles.
                  </p>
                </div>
                
                <div className="mb-6">
                  <h3 style={{ 
                    fontFamily: 'Playfair Display, serif',
                    fontSize: '1.8rem',
                    fontWeight: 600,
                    color: '#5D2E0F',
                    marginBottom: '1rem'
                  }}>Team-Centered Approach</h3>
                  <p style={{
                    fontFamily: 'serif',
                    color: '#8B4513',
                    fontSize: '1.1rem',
                    lineHeight: '1.8'
                  }}>
                    While individual growth is important, the ILP emphasizes collective development. Our team
                    management system enables real-time collaboration, ensuring collective growth and shared wisdom. 
                    Teams work together through each module, supporting one another's development and celebrating 
                    collective achievements.
                  </p>
                </div>
                
                <div className="mt-8 p-6 rounded-lg text-center" 
                     style={{ backgroundColor: 'rgba(139, 69, 19, 0.05)', border: '2px solid rgba(139, 69, 19, 0.3)' }}>
                  <p style={{ 
                    fontFamily: 'Playfair Display, serif',
                    fontSize: '1.2rem',
                    fontStyle: 'italic',
                    color: '#5D2E0F',
                    lineHeight: '1.8'
                  }}>
                    "The SSD Star illuminates the path where Equity, Commitment, and Collaboration converge, 
                    creating leaders who not only understand diversity but champion it, who not only see differences 
                    but celebrate them, and who not only lead teams but elevate every member within them."
                  </p>
                </div>
                
                {/* Dr. Maclin Quote on Granitification */}
                <div className="mt-8 p-6 rounded-lg text-center"
                     style={{ 
                       backgroundColor: 'rgba(255, 215, 0, 0.08)', 
                       border: '2px solid rgba(255, 215, 0, 0.3)',
                       boxShadow: '0 4px 12px rgba(255, 215, 0, 0.2)'
                     }}>
                  <p style={{
                    fontFamily: 'Playfair Display, serif',
                    fontSize: '1.2rem',
                    fontStyle: 'italic',
                    color: '#5D2E0F',
                    lineHeight: '1.8',
                    marginBottom: '0.5rem'
                  }}>
                    "Our organizational systems are missing an essential process ... They do not have Granitification™ – 
                    the process of creating a composite group of synergistic people in which individuals retain their identities."
                  </p>
                  <p style={{
                    fontFamily: 'serif',
                    color: '#8B4513',
                    fontSize: '1rem',
                    fontWeight: 600
                  }}>
                    — Dr. Maclin
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Page 7: Team Management */}
        <div
          key="team-management"
          data-module-index={6}
          className="min-w-full snap-center flex items-center justify-center p-8"
          style={{ perspective: '1000px' }}
        >
          <div
            className="relative transition-all transform-gpu"
            style={{
              width: '90%',
              maxWidth: '800px',
              height: '75vh',
              transformStyle: 'preserve-3d',
              transform: currentPageIndex === 6 
                ? 'rotateY(0deg) scale(1) translateZ(0)' 
                : currentPageIndex < 6 
                  ? 'rotateY(90deg) scale(0.85) translateX(100px) translateZ(-50px)' 
                  : 'rotateY(-90deg) scale(0.85) translateX(-100px) translateZ(-50px)',
              opacity: currentPageIndex === 6 ? 1 : 0.5,
              transition: 'all 0.8s cubic-bezier(0.645, 0.045, 0.355, 1)'
            }}
          >
            <div className="absolute inset-0 rounded-lg p-8 flex flex-col overflow-y-auto"
                 style={{
                   backgroundColor: 'rgba(255, 248, 230, 0.95)',
                   border: '3px solid #8B4513',
                   boxShadow: currentPageIndex === 6 ? '0 20px 40px rgba(139, 69, 19, 0.6)' : '0 10px 20px rgba(139, 69, 19, 0.4)',
                   backfaceVisibility: 'hidden'
                 }}>
              <h2 style={{ 
                fontFamily: 'Playfair Display, serif',
                fontSize: '2.5rem',
                fontWeight: 700,
                color: '#5D2E0F',
                marginBottom: '2rem',
                textAlign: 'center',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem'
              }}>
                <Users className="h-10 w-10" style={{ color: '#8B4513' }} />
                Team Management
              </h2>
              
              {isAuthenticated ? (
                <div className="space-y-6">
                  {/* Create/Join Team Actions */}
                  <div className="flex gap-4 justify-center">
                    <button
                      onClick={() => setShowCreateTeam(true)}
                      className="px-6 py-3 rounded-lg transition-all hover:scale-105 flex items-center gap-2"
                      style={{
                        backgroundColor: '#8B4513',
                        color: '#FFF8E6',
                        fontFamily: 'Playfair Display, serif',
                        fontWeight: 600,
                        border: '2px solid #5D2E0F',
                        boxShadow: '0 4px 8px rgba(139, 69, 19, 0.3)'
                      }}
                    >
                      <Plus className="h-5 w-5" />
                      Create Team
                    </button>
                    
                    <button
                      onClick={() => setShowJoinTeam(true)}
                      className="px-6 py-3 rounded-lg transition-all hover:scale-105 flex items-center gap-2"
                      style={{
                        backgroundColor: 'rgba(139, 69, 19, 0.1)',
                        color: '#5D2E0F',
                        fontFamily: 'Playfair Display, serif',
                        fontWeight: 600,
                        border: '2px solid #8B4513',
                        boxShadow: '0 4px 8px rgba(139, 69, 19, 0.2)'
                      }}
                    >
                      <UserPlus className="h-5 w-5" />
                      Join Team
                    </button>
                  </div>
                  
                  {/* Your Teams */}
                  <div>
                    <h3 style={{
                      fontFamily: 'Playfair Display, serif',
                      fontSize: '1.5rem',
                      fontWeight: 600,
                      color: '#5D2E0F',
                      marginBottom: '1rem'
                    }}>Your Teams</h3>
                    
                    {userTeams.length > 0 ? (
                      <div className="space-y-4">
                        {userTeams.map((team) => (
                          <div
                            key={team.id}
                            className="p-4 rounded-lg flex items-center justify-between"
                            style={{
                              backgroundColor: 'rgba(139, 69, 19, 0.05)',
                              border: '2px solid rgba(139, 69, 19, 0.2)'
                            }}
                          >
                            <div>
                              <h4 style={{
                                fontFamily: 'Playfair Display, serif',
                                fontSize: '1.2rem',
                                fontWeight: 600,
                                color: '#5D2E0F'
                              }}>{team.name}</h4>
                              <div className="flex items-center gap-4 mt-2">
                                <span style={{ fontFamily: 'serif', color: '#8B4513', fontSize: '0.9rem' }}>
                                  Code: {team.code}
                                </span>
                                <button
                                  onClick={() => handleCopyCode(team.code)}
                                  className="flex items-center gap-1 text-sm hover:scale-105 transition-all"
                                  style={{ color: '#8B4513' }}
                                >
                                  {copiedCode === team.code ? (
                                    <>
                                      <CheckCircle className="h-4 w-4" />
                                      Copied!
                                    </>
                                  ) : (
                                    <>
                                      <Copy className="h-4 w-4" />
                                      Copy
                                    </>
                                  )}
                                </button>
                              </div>
                            </div>
                            
                            <div className="flex gap-2">
                              <Link href={`/team/${team.id}`}>
                                <button
                                  className="px-3 py-1 rounded-lg transition-all hover:scale-105"
                                  style={{
                                    backgroundColor: 'rgba(139, 69, 19, 0.1)',
                                    color: '#5D2E0F',
                                    fontFamily: 'serif',
                                    fontWeight: 600,
                                    border: '1px solid #8B4513'
                                  }}
                                >
                                  View
                                </button>
                              </Link>
                              
                              <button
                                onClick={() => {
                                  setSelectedTeam(team);
                                  leaveTeamMutation.mutate(team.id);
                                }}
                                className="px-3 py-1 rounded-lg transition-all hover:scale-105"
                                style={{
                                  backgroundColor: 'rgba(220, 38, 38, 0.1)',
                                  color: '#DC2626',
                                  fontFamily: 'serif',
                                  fontWeight: 600,
                                  border: '1px solid #DC2626'
                                }}
                              >
                                Leave
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p style={{
                        fontFamily: 'serif',
                        color: '#8B4513',
                        fontStyle: 'italic',
                        textAlign: 'center',
                        padding: '2rem'
                      }}>
                        You haven't joined any teams yet. Create a new team or join an existing one to start collaborating!
                      </p>
                    )}
                  </div>
                </div>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center">
                  <Shield className="h-16 w-16 mb-4" style={{ color: '#8B4513' }} />
                  <h3 style={{
                    fontFamily: 'Playfair Display, serif',
                    fontSize: '1.5rem',
                    fontWeight: 600,
                    color: '#5D2E0F',
                    marginBottom: '0.5rem'
                  }}>Sign In Required</h3>
                  <p style={{
                    fontFamily: 'serif',
                    color: '#8B4513',
                    marginBottom: '1.5rem',
                    textAlign: 'center'
                  }}>
                    Please sign in to create or join teams and collaborate with other leaders.
                  </p>
                  <Link href="/auth">
                    <button
                      className="px-6 py-3 rounded-lg transition-all hover:scale-105"
                      style={{
                        backgroundColor: '#8B4513',
                        color: '#FFF8E6',
                        fontFamily: 'Playfair Display, serif',
                        fontWeight: 600,
                        border: '2px solid #5D2E0F',
                        boxShadow: '0 4px 8px rgba(139, 69, 19, 0.3)'
                      }}
                    >
                      Sign In to Continue
                    </button>
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      
      {/* Horizontal Victorian Scrollbar */}
      <HorizontalVictorianScrollbar 
        totalModules={pages.length}
        currentModule={currentPageIndex}
        onModuleChange={handleScroll}
        modulePrefix="page"
      />
      
      {/* Create Team Modal */}
      {showCreateTeam && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="rounded-lg p-6 max-w-md w-full"
               style={{
                 backgroundColor: 'rgba(255, 248, 230, 0.98)',
                 border: '3px solid #8B4513',
                 boxShadow: '0 20px 40px rgba(139, 69, 19, 0.6)'
               }}>
            <h3 style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: '1.8rem',
              fontWeight: 700,
              color: '#5D2E0F',
              marginBottom: '1rem'
            }}>Create New Team</h3>
            
            <input
              type="text"
              placeholder="Enter team name..."
              value={teamName}
              onChange={(e) => setTeamName(e.target.value)}
              className="w-full p-3 rounded-lg mb-4"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.9)',
                border: '2px solid #8B4513',
                fontFamily: 'serif',
                color: '#5D2E0F'
              }}
            />
            
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setShowCreateTeam(false)}
                className="px-4 py-2 rounded-lg transition-all hover:scale-105"
                style={{
                  backgroundColor: 'rgba(139, 69, 19, 0.1)',
                  color: '#5D2E0F',
                  fontFamily: 'serif',
                  fontWeight: 600,
                  border: '2px solid #8B4513'
                }}
              >
                Cancel
              </button>
              <button
                onClick={() => teamName && createTeamMutation.mutate(teamName)}
                disabled={!teamName || createTeamMutation.isPending}
                className="px-4 py-2 rounded-lg transition-all hover:scale-105"
                style={{
                  backgroundColor: teamName ? '#8B4513' : '#D3D3D3',
                  color: '#FFF8E6',
                  fontFamily: 'serif',
                  fontWeight: 600,
                  border: '2px solid #5D2E0F',
                  cursor: teamName ? 'pointer' : 'not-allowed'
                }}
              >
                {createTeamMutation.isPending ? 'Creating...' : 'Create Team'}
              </button>
            </div>
          </div>
        </div>
      )}
      
      {/* Join Team Modal */}
      {showJoinTeam && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="rounded-lg p-6 max-w-md w-full"
               style={{
                 backgroundColor: 'rgba(255, 248, 230, 0.98)',
                 border: '3px solid #8B4513',
                 boxShadow: '0 20px 40px rgba(139, 69, 19, 0.6)'
               }}>
            <h3 style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: '1.8rem',
              fontWeight: 700,
              color: '#5D2E0F',
              marginBottom: '1rem'
            }}>Join Team</h3>
            
            <input
              type="text"
              placeholder="Enter team code..."
              value={teamCode}
              onChange={(e) => setTeamCode(e.target.value.toUpperCase())}
              className="w-full p-3 rounded-lg mb-4"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.9)',
                border: '2px solid #8B4513',
                fontFamily: 'serif',
                color: '#5D2E0F',
                textTransform: 'uppercase'
              }}
            />
            
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setShowJoinTeam(false)}
                className="px-4 py-2 rounded-lg transition-all hover:scale-105"
                style={{
                  backgroundColor: 'rgba(139, 69, 19, 0.1)',
                  color: '#5D2E0F',
                  fontFamily: 'serif',
                  fontWeight: 600,
                  border: '2px solid #8B4513'
                }}
              >
                Cancel
              </button>
              <button
                onClick={() => teamCode && joinTeamMutation.mutate(teamCode)}
                disabled={!teamCode || joinTeamMutation.isPending}
                className="px-4 py-2 rounded-lg transition-all hover:scale-105"
                style={{
                  backgroundColor: teamCode ? '#8B4513' : '#D3D3D3',
                  color: '#FFF8E6',
                  fontFamily: 'serif',
                  fontWeight: 600,
                  border: '2px solid #5D2E0F',
                  cursor: teamCode ? 'pointer' : 'not-allowed'
                }}
              >
                {joinTeamMutation.isPending ? 'Joining...' : 'Join Team'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
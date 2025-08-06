import { Link, useLocation } from "wouter";
import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { Home, Users, BookOpen, User, FileText, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import headerOverlayImage from '@assets/25d23e3e-f6a1-4823-891e-8861de7d01f4_1754515515242.png';

interface User {
  firstName?: string;
  lastName?: string;
  email?: string;
  id?: string;
  profileImageUrl?: string;
}

export default function NavigationHeader() {
  const { user } = useAuth() as { user: User | null; isLoading: boolean };
  const [location] = useLocation();

  const { data: teams = [] } = useQuery<any[]>({
    queryKey: ["/api/teams/my"],
    retry: false,
  });

  if (!user) return null;

  const navItems = [
    { href: "/", label: "Dashboard", icon: Home },
    { href: "/gamification", label: "Gamification", icon: Trophy },
    { href: "/my-notes", label: "My Notes", icon: FileText },
    { href: "/profile", label: "Profile", icon: User },
  ];

  // Add team navigation if user is part of a team
  if (teams.length > 0) {
    navItems.splice(1, 0, { href: "/team", label: "Team", icon: Users });
  }

  return (
    <nav className="relative sticky top-0 z-50 overflow-hidden border-b-2 border-amber-700/50">
      {/* Leather background layer - bottom most */}
      <div className="absolute inset-0 z-[0]" 
           style={{
             background: 'linear-gradient(135deg, rgba(46, 25, 11, 0.98) 0%, rgba(74, 41, 13, 0.95) 50%, rgba(46, 25, 11, 0.98) 100%)',
             boxShadow: 'inset 0 2px 10px rgba(0,0,0,0.7)'
           }} />
      
      {/* Content container */}
      <div className="container mx-auto px-4 relative z-[10]">
        <div className="flex items-center justify-between h-16">
          {/* Logo/Brand */}
          <Link href="/">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-yellow-400 rounded-lg flex items-center justify-center">
                <BookOpen className="h-5 w-5 text-gray-900" />
              </div>
              <span className="font-serif text-xl font-bold text-amber-100 drop-shadow-lg">
                Inclusive Leader
              </span>
            </div>
          </Link>

          {/* Navigation Items */}
          <div className="flex items-center gap-2">
            {navItems.map(({ href, label, icon: Icon }) => (
              <Link key={href} href={href}>
                <Button
                  variant={location === href ? "secondary" : "ghost"}
                  size="sm"
                  className={`flex items-center gap-2 ${
                    location === href 
                      ? "bg-amber-200/20 text-amber-200 border-amber-300/40 shadow-lg" 
                      : "text-amber-100 hover:text-amber-50 hover:bg-amber-800/30"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {label}
                  {label === "Team" && teams.length > 0 && (
                    <Badge className="bg-amber-300/30 text-amber-200 text-xs border-amber-400/30">
                      {teams[0].code}
                    </Badge>
                  )}
                </Button>
              </Link>
            ))}
          </div>

          {/* User Profile */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center ring-2 ring-amber-300/50">
              {user.profileImageUrl ? (
                <img
                  src={user.profileImageUrl}
                  alt={`${user.firstName} ${user.lastName}`}
                  className="w-8 h-8 rounded-full object-cover"
                />
              ) : (
                <span className="text-sm font-bold text-amber-900">
                  {user.firstName?.[0]}{user.lastName?.[0]}
                </span>
              )}
            </div>
            <Button
              onClick={() => {
                // Use Replit's logout endpoint which now redirects to exit page
                window.location.href = '/api/logout';
              }}
              variant="ghost"
              size="sm"
              className="text-amber-200 hover:text-amber-100 hover:bg-amber-800/30"
            >
              Logout
            </Button>
          </div>
        </div>
      </div>
      
      {/* ILP ornamental overlay - SVG version */}
      <div className="absolute inset-0 z-[5] pointer-events-none flex items-center justify-center">
        <svg width="400" height="60" viewBox="0 0 400 60" className="opacity-80">
          {/* Ornamental border */}
          <rect x="10" y="25" width="380" height="10" fill="none" stroke="#D4AF37" strokeWidth="2" rx="5"/>
          
          {/* Central circle with ILP */}
          <circle cx="200" cy="30" r="25" fill="#D4AF37" stroke="#B8860B" strokeWidth="2"/>
          <text x="200" y="38" textAnchor="middle" fill="#8B4513" fontSize="14" fontWeight="bold" fontFamily="serif">ILP</text>
          
          {/* Left flourishes */}
          <path d="M50 30 Q30 15 10 30 Q30 45 50 30" fill="none" stroke="#D4AF37" strokeWidth="2"/>
          <path d="M80 30 Q60 20 50 30 Q60 40 80 30" fill="none" stroke="#D4AF37" strokeWidth="1.5"/>
          <path d="M120 30 Q100 22 90 30 Q100 38 120 30" fill="none" stroke="#D4AF37" strokeWidth="1.5"/>
          
          {/* Right flourishes */}
          <path d="M350 30 Q370 15 390 30 Q370 45 350 30" fill="none" stroke="#D4AF37" strokeWidth="2"/>
          <path d="M320 30 Q340 20 350 30 Q340 40 320 30" fill="none" stroke="#D4AF37" strokeWidth="1.5"/>
          <path d="M280 30 Q300 22 310 30 Q300 38 280 30" fill="none" stroke="#D4AF37" strokeWidth="1.5"/>
          
          {/* Connecting elements */}
          <line x1="145" y1="30" x2="175" y2="30" stroke="#D4AF37" strokeWidth="2"/>
          <line x1="225" y1="30" x2="255" y2="30" stroke="#D4AF37" strokeWidth="2"/>
        </svg>
      </div>
    </nav>
  );
}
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
    <nav className="relative bg-gray-800/50 backdrop-blur-sm border-b border-gray-700 sticky top-0 z-50 overflow-hidden">
      {/* Background overlay image */}
      <div 
        className="absolute inset-0 z-0 opacity-30"
        style={{
          backgroundImage: `url(${headerOverlayImage})`,
          backgroundPosition: 'center',
          backgroundSize: 'cover',
          backgroundRepeat: 'no-repeat'
        }}
      />
      
      {/* Content container with higher z-index */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex items-center justify-between h-16">
          {/* Logo/Brand */}
          <Link href="/">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-yellow-400 rounded-lg flex items-center justify-center">
                <BookOpen className="h-5 w-5 text-gray-900" />
              </div>
              <span className="font-serif text-xl font-bold gradient-text">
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
                      ? "bg-orange-500/20 text-orange-300 border-orange-500/30" 
                      : "text-gray-300 hover:text-gray-200"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {label}
                  {label === "Team" && teams.length > 0 && (
                    <Badge className="bg-orange-500/20 text-orange-300 text-xs">
                      {teams[0].code}
                    </Badge>
                  )}
                </Button>
              </Link>
            ))}
          </div>

          {/* User Profile */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-orange-400 rounded-full flex items-center justify-center">
              {user.profileImageUrl ? (
                <img
                  src={user.profileImageUrl}
                  alt={`${user.firstName} ${user.lastName}`}
                  className="w-8 h-8 rounded-full object-cover"
                />
              ) : (
                <span className="text-sm font-bold text-gray-900">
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
              className="text-gray-400 hover:text-gray-300"
            >
              Logout
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
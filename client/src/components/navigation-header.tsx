import { Link, useLocation } from "wouter";
import { useAuth } from "@/hooks/use-auth";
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
      <div className="container mx-auto px-2 md:px-4 relative z-[10]">
        <div className="flex items-center justify-between h-12 md:h-16">
          {/* Logo/Brand */}
          <Link href="/">
            <div className="flex items-center gap-2 md:gap-3">
              <div className="w-6 h-6 md:w-8 md:h-8 bg-gradient-to-br from-orange-400 to-yellow-400 rounded-lg flex items-center justify-center">
                <BookOpen className="h-3 w-3 md:h-5 md:w-5 text-gray-900" />
              </div>
              <span className="font-serif text-sm md:text-xl font-bold text-amber-100 drop-shadow-lg">
                <span className="hidden md:inline">Inclusive Leader</span>
                <span className="md:hidden">ILP</span>
              </span>
            </div>
          </Link>

          {/* Navigation Items */}
          <div className="flex items-center gap-1 md:gap-2">
            {navItems.map(({ href, label, icon: Icon }) => (
              <Link key={href} href={href}>
                <Button
                  variant={location === href ? "secondary" : "ghost"}
                  size="sm"
                  className={`flex items-center gap-1 md:gap-2 px-1 md:px-3 py-1 md:py-2 text-xs md:text-sm ${
                    location === href 
                      ? "bg-amber-200/20 text-amber-200 border-amber-300/40 shadow-lg" 
                      : "text-amber-100 hover:text-amber-50 hover:bg-amber-800/30"
                  }`}
                >
                  <Icon className="h-3 w-3 md:h-4 md:w-4" />
                  <span className="hidden lg:inline">{label}</span>
                  <span className="lg:hidden">{label.charAt(0)}</span>
                  {label === "Team" && teams.length > 0 && (
                    <Badge className="bg-amber-300/30 text-amber-200 text-xs border-amber-400/30 hidden md:inline-block">
                      {teams[0].code}
                    </Badge>
                  )}
                </Button>
              </Link>
            ))}
          </div>

          {/* User Profile */}
          <div className="flex items-center gap-1 md:gap-3">
            <div className="w-6 h-6 md:w-8 md:h-8 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center ring-2 ring-amber-300/50">
              {user.profileImageUrl ? (
                <img
                  src={user.profileImageUrl}
                  alt={`${user.firstName} ${user.lastName}`}
                  className="w-6 h-6 md:w-8 md:h-8 rounded-full object-cover"
                />
              ) : (
                <span className="text-xs md:text-sm font-bold text-amber-900">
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
              className="text-amber-200 hover:text-amber-100 hover:bg-amber-800/30 px-1 md:px-3 py-1 md:py-2 text-xs md:text-sm"
            >
              <span className="hidden md:inline">Logout</span>
              <span className="md:hidden">×</span>
            </Button>
          </div>
        </div>
      </div>
      

    </nav>
  );
}
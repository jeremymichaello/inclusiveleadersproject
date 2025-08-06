import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";

export function useAuth() {
  const { data: user, isLoading, isSuccess } = useQuery({
    queryKey: ["/api/auth/user"],
    retry: false,
  });

  // Dispatch login event when user becomes authenticated
  useEffect(() => {
    if (isSuccess && user && !isLoading) {
      // Check if this is a fresh login (avoid firing on every page load)
      const lastLoginEvent = localStorage.getItem('lastLoginEventTime');
      const currentTime = Date.now().toString();
      
      // Only fire if it's been more than 1 minute since last login event
      if (!lastLoginEvent || (parseInt(currentTime) - parseInt(lastLoginEvent)) > 60000) {
        // Dispatch custom login event for video rotation
        const loginEvent = new CustomEvent('userLogin', { detail: { user } });
        window.dispatchEvent(loginEvent);
        
        // Store timestamp to prevent excessive firing
        localStorage.setItem('lastLoginEventTime', currentTime);
        localStorage.setItem('userLoginEvent', currentTime);
      }
    }
  }, [user, isLoading, isSuccess]);

  return {
    user,
    isLoading,
    isAuthenticated: !!user,
  };
}
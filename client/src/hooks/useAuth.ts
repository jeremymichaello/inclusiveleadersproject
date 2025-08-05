// Authentication completely removed - public access only

interface User {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  profileImageUrl?: string;
}

export function useAuth() {
  // Return mock values for compatibility - no actual authentication
  return {
    user: null,
    isLoading: false,
    isAuthenticated: false,
  };
}

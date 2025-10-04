import { type AuthUser,signOut, getCurrentUser } from "aws-amplify/auth";
import { useEffect, useState } from "react";

export function useAuth() {
   const [user, setUser] = useState<AuthUser | null>(null);


   useEffect(() => {

    getCurrentUser().then(u => {
      setUser(u);
    }).catch(error => {
      console.error("Error fetching current user:", error);
    });
  }, []);



  return {
    isAuthenticated: !!user,
    user,
    signOut
  };
}

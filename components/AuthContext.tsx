import React, { createContext, useContext, useState, useEffect } from "react";
import { authService, User } from "../services/authService";
import { auth, db, googleProvider } from "../services/firebase";
import { onAuthStateChanged, signInWithPopup, signOut as firebaseSignOut } from "firebase/auth";
import { doc, getDoc, setDoc, updateDoc } from "firebase/firestore";

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (data: any) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  register: (data: any) => Promise<void>;
  logout: () => Promise<void>;
  updateProfile: (data: Partial<User>) => Promise<void>;
  forgotPassword: (email: string) => Promise<void>;
  checkAuth: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const checkAuth = async () => {
    try {
      const data = await authService.getMe();
      setUser(data.user);
    } catch (error) {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // 1. Firebase Real-time Auth Listener (Primary Identity Source)
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        setLoading(true);
        try {
          // Sync with Firestore (Pillar 8: No delays, no undefined states)
          const userRef = doc(db, "users", firebaseUser.uid);
          const userSnap = await getDoc(userRef);

          let userData: User;

          if (!userSnap.exists()) {
            // First time Google Entry: Provision secure Firestore profile
            userData = {
              id: firebaseUser.uid,
              email: firebaseUser.email || "",
              name: firebaseUser.displayName || "Premium Traveler",
              role: "user",
              stats: { tripsTaken: 0, destinations: 0, loyaltyPoints: 0 },
              activity: [{ title: "Profile Integration", date: new Date().toISOString(), desc: "Google account successfully linked" }],
              settings: { notifications: true, newsletter: false, twoFactor: false },
              paymentMethods: []
            };
            await setDoc(userRef, userData);
          } else {
            userData = userSnap.data() as User;
          }

          // Force UI Update instantly
          setUser(userData);
        } catch (error) {
          console.error("Inbound Firebase Sync Failed:", error);
        } finally {
          setLoading(false);
        }
      } else {
        // If not authenticated via Firebase, check legacy session
        checkAuth();
      }
    });

    return () => unsubscribe();
  }, []);

  const loginWithGoogle = async () => {
    try {
      setLoading(true);
      // Firebase standard popup ensures iframe compatibility
      await signInWithPopup(auth, googleProvider);
    } catch (error: any) {
      console.error("Google Authentication Interrupted:", error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const login = async (data: any) => {
    const res = await authService.login(data);
    setUser(res.user);
  };

  const register = async (data: any) => {
    const res = await authService.register(data);
    setUser(res.user);
  };

  const logout = async () => {
    try {
      await authService.logout();
      await firebaseSignOut(auth);
      setUser(null);
    } catch (error) {
      console.error("Global Logout Sequence Interrupted:", error);
    }
  };

  const updateProfile = async (data: Partial<User>) => {
    if (auth.currentUser) {
      // Sync Firestore first for Firebase users
      const userRef = doc(db, "users", auth.currentUser.uid);
      await updateDoc(userRef, data);
      
      const updatedSnap = await getDoc(userRef);
      setUser(updatedSnap.data() as User);
    } else {
      const res = await authService.updateProfile(data);
      setUser(res.user);
    }
  };

  const forgotPassword = async (email: string) => {
    await authService.forgotPassword(email);
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      loading, 
      login, 
      loginWithGoogle,
      register, 
      logout, 
      updateProfile, 
      forgotPassword, 
      checkAuth 
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
};

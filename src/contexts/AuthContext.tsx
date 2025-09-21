import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
  sendPasswordResetEmail,
  User as FirebaseUser
} from 'firebase/auth';
import { auth } from '../firebase';
import { validatePassword, validateEmail, sanitizeInput } from '@/lib/security';
import { createUserProfile, getUserProfile, UserProfile } from '@/lib/firebaseServices';

type User = {
  id: string;
  name: string;
  email: string;
  points: number;
  level: number;
  badges: any[];
  streak: number;
};

type AuthContextType = {
  user: User | null;
  userProfile: UserProfile | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  refreshUserProfile: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const loadUserProfile = async (firebaseUser: FirebaseUser) => {
    try {
      const profile = await getUserProfile(firebaseUser.uid);
      if (profile) {
        setUserProfile(profile);
        setUser({
          id: profile.uid,
          name: profile.name,
          email: profile.email,
          points: profile.totalPoints,
          level: profile.level,
          badges: profile.badges,
          streak: profile.streak
        });
      } else {
        // Create profile if it doesn't exist
        await createUserProfile(
          firebaseUser.uid,
          firebaseUser.displayName || 'User',
          firebaseUser.email || ''
        );
        // Reload profile
        const newProfile = await getUserProfile(firebaseUser.uid);
        if (newProfile) {
          setUserProfile(newProfile);
          setUser({
            id: newProfile.uid,
            name: newProfile.name,
            email: newProfile.email,
            points: newProfile.totalPoints,
            level: newProfile.level,
            badges: newProfile.badges,
            streak: newProfile.streak
          });
        }
      }
    } catch (error) {
      console.error('Error loading user profile:', error);
      // Fallback to basic user data
      setUser({
        id: firebaseUser.uid,
        name: firebaseUser.displayName || 'User',
        email: firebaseUser.email || '',
        points: 0,
        level: 1,
        badges: [],
        streak: 0
      });
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser: FirebaseUser | null) => {
      if (firebaseUser) {
        await loadUserProfile(firebaseUser);
      } else {
        setUser(null);
        setUserProfile(null);
      }
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const refreshUserProfile = async () => {
    if (auth.currentUser) {
      await loadUserProfile(auth.currentUser);
    }
  };

  const login = async (email: string, password: string) => {
    const sanitizedEmail = sanitizeInput(email).toLowerCase();
    const sanitizedPassword = sanitizeInput(password);
    
    if (!validateEmail(sanitizedEmail)) {
      throw new Error('Invalid email format');
    }
    
    await signInWithEmailAndPassword(auth, sanitizedEmail, sanitizedPassword);
  };

  const signup = async (name: string, email: string, password: string) => {
    const sanitizedName = sanitizeInput(name);
    const sanitizedEmail = sanitizeInput(email).toLowerCase();
    const sanitizedPassword = sanitizeInput(password);
    
    if (!validateEmail(sanitizedEmail)) {
      throw new Error('Invalid email format');
    }
    
    const passwordValidation = validatePassword(sanitizedPassword);
    if (!passwordValidation.isValid) {
      throw new Error(`Password requirements not met: ${passwordValidation.errors.join(', ')}`);
    }
    
    if (sanitizedName.length < 2) {
      throw new Error('Name must be at least 2 characters long');
    }
    
    const userCredential = await createUserWithEmailAndPassword(auth, sanitizedEmail, sanitizedPassword);
    await updateProfile(userCredential.user, { displayName: sanitizedName });
    
    // Create user profile in Firestore
    await createUserProfile(userCredential.user.uid, sanitizedName, sanitizedEmail);
    
    // Send welcome email
    try {
      if ((window as any).emailjs) {
        await (window as any).emailjs.send("service_rbhfujj", "template_vo0h1c8", {
          name: sanitizedName,
          to_email: sanitizedEmail
        });
      }
    } catch (emailError) {
      console.log('Welcome email failed:', emailError);
    }
  };

  const resetPassword = async (email: string) => {
    const sanitizedEmail = sanitizeInput(email).toLowerCase();
    
    if (!validateEmail(sanitizedEmail)) {
      throw new Error('Invalid email format');
    }
    
    await sendPasswordResetEmail(auth, sanitizedEmail);
  };

  const logout = async () => {
    await signOut(auth);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        userProfile,
        isAuthenticated: !!user,
        isLoading,
        login,
        signup,
        logout,
        resetPassword,
        refreshUserProfile
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
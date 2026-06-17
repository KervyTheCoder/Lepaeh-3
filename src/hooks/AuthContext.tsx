import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { auth, db } from '../firebase';
import { onAuthStateChanged, User as FirebaseUser, signOut } from 'firebase/auth';
import { doc, getDoc, onSnapshot, collection, query, where, getDocs } from 'firebase/firestore';

interface AuthContextType {
  isAuthenticated: boolean;
  currentUser: FirebaseUser | null;
  username: string;
  avatarUrl: string;
  department: string;
  role: string;
  isProfileOpen: boolean;
  activeDashboardTab: string;
  loading: boolean;
  login: () => void; // Keeping for compatibility, but we use Firebase login
  logout: () => void;
  updateProfile: (newUsername: string, newAvatarUrl: string, newDepartment?: string) => void;
  setIsProfileOpen: (isOpen: boolean) => void;
  setActiveDashboardTab: (tab: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<FirebaseUser | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);
  
  const [username, setUsername] = useState<string>('Membre LEPAEH');
  const [avatarUrl, setAvatarUrl] = useState<string>('');
  const [department, setDepartment] = useState<string>('Département Éducatif et Culturel');
  const [role, setRole] = useState<string>('user');

  const [isProfileOpen, setIsProfileOpen] = useState<boolean>(false);
  const [activeDashboardTab, setActiveDashboardTab] = useState<string>('tasks');

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setIsAuthenticated(!!user);
      
      if (user) {
        // Fetch user data from Firestore
        const userDocRef = doc(db, 'users', user.uid);
        
        let unsubscribeDoc: (() => void) | undefined;

        // Optimization: Run admin check in parallel or after user doc
        const checkAdminStatus = async () => {
          try {
            const adminsRef = collection(db, 'admins');
            const q = query(adminsRef, where('email', '==', user.email));
            const adminSnap = await getDocs(q);
            
            if (!adminSnap.empty) {
              setRole('admin');
            }
          } catch (adminErr) {
            console.error("Error checking admin status:", adminErr);
          }
        };

        checkAdminStatus();

        unsubscribeDoc = onSnapshot(userDocRef, (docSnap) => {
          if (docSnap.exists()) {
            const data = docSnap.data();
            setUsername(`${data.firstName} ${data.lastName}`);
            setDepartment(data.department || 'Département Éducatif et Culturel');
            
            // Set role from user doc, but don't overwrite 'admin' if already set by checkAdminStatus
            setRole(prevRole => prevRole === 'admin' ? 'admin' : (data.role || 'user'));
            setAvatarUrl(data.avatarUrl || '');
          }
          setLoading(false);
        }, (err) => {
          console.error("User doc snapshot error:", err);
          setLoading(false);
        });
        
        return () => {
          if (unsubscribeDoc) unsubscribeDoc();
        };
      } else {
        setRole('user');
        setUsername('Membre LEPAEH');
        setAvatarUrl('');
        setDepartment('Département Éducatif et Culturel');
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const login = () => {
    // This is now handled by Firebase internally via LoginPage
  };

  const logout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  const updateProfile = (newUsername: string, newAvatarUrl: string, newDepartment?: string) => {
    // In a real app, this would also update Firestore
    setUsername(newUsername);
    setAvatarUrl(newAvatarUrl);
    if (newDepartment) {
      setDepartment(newDepartment);
    }
  };

  return (
    <AuthContext.Provider value={{ 
      isAuthenticated, 
      currentUser,
      username, 
      avatarUrl, 
      department,
      role,
      isProfileOpen, 
      activeDashboardTab,
      loading,
      login, 
      logout, 
      updateProfile, 
      setIsProfileOpen,
      setActiveDashboardTab
    }}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

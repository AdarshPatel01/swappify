import { createContext, useContext, useState, useEffect } from 'react';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  GoogleAuthProvider,
  signInWithPopup
} from 'firebase/auth';
import { doc, setDoc, getDoc, updateDoc } from 'firebase/firestore';
import { auth, db } from '../config/firebase';
import { INITIAL_BALANCE, addTransaction } from '../utils/swapCoinConfig';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(undefined); // undefined = checking, null = no user
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  // Signup with email and password
  const signup = async (email, password, name) => {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // Create user profile in Firestore
    const userProfile = {
      uid: user.uid,
      email: user.email,
      name: name,
      swapCoinBalance: INITIAL_BALANCE,
      aadhaarVerified: false,
      ekycVideoVerified: false,
      aadhaarNumber: null,
      ekycVideoUrl: null,
      createdAt: new Date().toISOString(),
    };

    await setDoc(doc(db, 'users', user.uid), userProfile);

    // Add welcome bonus transaction
    await addTransaction(user.uid, 'initial', INITIAL_BALANCE, 'Welcome Bonus', null);

    // Also store in localStorage for backward compatibility
    const localUsers = JSON.parse(localStorage.getItem('swapCircleUsers') || '[]');
    localUsers.push({
      id: user.uid,
      ...userProfile
    });
    localStorage.setItem('swapCircleUsers', JSON.stringify(localUsers));
    localStorage.setItem('swapCircleCurrentUser', JSON.stringify({ id: user.uid, ...userProfile }));

    return userCredential;
  };

  // Login with email and password
  const login = async (email, password) => {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // Fetch user profile from Firestore
    const userDoc = await getDoc(doc(db, 'users', user.uid));
    if (userDoc.exists()) {
      const profile = userDoc.data();
      setUserProfile(profile);
      
      // Store in localStorage
      localStorage.setItem('swapCircleCurrentUser', JSON.stringify({ id: user.uid, ...profile }));
    }

    return userCredential;
  };

  // Login with Google
  const loginWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    const userCredential = await signInWithPopup(auth, provider);
    const user = userCredential.user;

    // Check if user profile exists
    const userDoc = await getDoc(doc(db, 'users', user.uid));
    
    if (!userDoc.exists()) {
      // Create new profile for Google user
      const userProfile = {
        uid: user.uid,
        email: user.email,
        name: user.displayName || 'User',
        swapCoinBalance: INITIAL_BALANCE,
        aadhaarVerified: false,
        ekycVideoVerified: false,
        aadhaarNumber: null,
        ekycVideoUrl: null,
        createdAt: new Date().toISOString(),
      };

      await setDoc(doc(db, 'users', user.uid), userProfile);
      await addTransaction(user.uid, 'initial', INITIAL_BALANCE, 'Welcome Bonus', null);
    }

    return userCredential;
  };

  // Logout
  const logout = async () => {
    await signOut(auth);
    setUserProfile(null);
    localStorage.removeItem('swapCircleCurrentUser');
  };

  // Update user profile
  const updateUserProfile = async (updates) => {
    if (!currentUser) return;

    await updateDoc(doc(db, 'users', currentUser.uid), updates);
    
    const updatedProfile = { ...userProfile, ...updates };
    setUserProfile(updatedProfile);
    
    // Update localStorage
    localStorage.setItem('swapCircleCurrentUser', JSON.stringify({ id: currentUser.uid, ...updatedProfile }));
  };

  // Fetch user profile
  const fetchUserProfile = async (uid) => {
    const userDoc = await getDoc(doc(db, 'users', uid));
    if (userDoc.exists()) {
      return userDoc.data();
    }
    return null;
  };

  // Listen to auth state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      
      if (user) {
        const profile = await fetchUserProfile(user.uid);
        setUserProfile(profile);
        
        if (profile) {
          localStorage.setItem('swapCircleCurrentUser', JSON.stringify({ id: user.uid, ...profile }));
        }
      } else {
        setUserProfile(null);
      }
      
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const value = {
    currentUser,
    userProfile,
    signup,
    login,
    loginWithGoogle,
    logout,
    updateUserProfile,
    fetchUserProfile,
  };

  return (
    <AuthContext.Provider value={value}>
      {loading ? (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 via-white to-teal-50">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-600 font-medium">Loading...</p>
          </div>
        </div>
      ) : (
        children
      )}
    </AuthContext.Provider>
  );
}

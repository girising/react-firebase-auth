/**
 * useAuth — React hook that wraps Firebase Auth state.
 *
 * Returns:
 *   user        — Firebase User object, or null if signed out
 *   loading     — true while Firebase is initialising (prevents flash of login screen)
 *   signInWithGoogle — triggers Google OAuth popup
 *   signOut     — signs the user out
 *
 * How Firebase auth state works:
 *   onAuthStateChanged fires once on mount with the persisted session (if any),
 *   then again whenever the user signs in or out. The `loading` flag prevents
 *   the app from rendering a login screen while Firebase checks localStorage.
 */
import { useEffect, useState } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut as firebaseSignOut,
} from 'firebase/auth';
import { auth, googleProvider } from '../lib/firebase';

export function useAuth() {
  const [user, setUser]       = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Subscribe to auth state changes
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setLoading(false);
    });

    // Cleanup subscription on unmount
    return unsubscribe;
  }, []);

  const signInWithGoogle = () => signInWithPopup(auth, googleProvider);

  const signOut = () => firebaseSignOut(auth);

  return { user, loading, signInWithGoogle, signOut };
}

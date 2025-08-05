"use client";

import {
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    sendPasswordResetEmail,
    User
} from "firebase/auth";
import { app } from "./client";
import {useEffect, useState} from "react";

export const auth = getAuth(app);

export function signUpWithEmail(email: string, password: string): Promise<any> {
    return createUserWithEmailAndPassword(auth, email, password);
}

export function signInWithEmail(email: string, password: string): Promise<any> {
    return signInWithEmailAndPassword(auth, email, password);
}

export function logout(): Promise<void> {
    return signOut(auth);
}

export function resetPassword(email: string): Promise<void> {
    return sendPasswordResetEmail(auth, email);
}

export function useUser() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  return { user, loading };
}

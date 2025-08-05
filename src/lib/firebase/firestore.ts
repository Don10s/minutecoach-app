import { doc, setDoc, serverTimestamp } from "firebase/firestore"; 
import { db } from "./client";
import type { User } from "firebase/auth";

export async function createUserProfile(user: User, additionalData?: Record<string, any>) {
  if (!user) return;

  const userRef = doc(db, `users/${user.uid}`);
  
  const userData = {
    uid: user.uid,
    email: user.email,
    displayName: user.displayName || additionalData?.displayName,
    photoURL: user.photoURL,
    createdAt: serverTimestamp(),
    ...additionalData,
  };

  return await setDoc(userRef, userData, { merge: true });
}

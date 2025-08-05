'use server';

import {auth} from '@/lib/firebase/auth';
import {db} from '@/lib/firebase/client';
import {doc, updateDoc} from 'firebase/firestore';

export async function updateUserProfile(data: {
  displayName?: string;
  phone?: string;
  autoTopUp?: boolean;
}) {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('You must be logged in to update your profile.');
  }

  const userRef = doc(db, 'users', user.uid);

  try {
    await updateDoc(userRef, data);
    return {success: true, message: 'Profile updated successfully.'};
  } catch (error: any) {
    return {success: false, message: error.message};
  }
}

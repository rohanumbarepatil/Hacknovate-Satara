import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  signInWithPopup,
  GoogleAuthProvider,
  updateProfile,
  sendPasswordResetEmail,
  type UserCredential
} from "firebase/auth";
import { auth } from "@/firebase";

const googleProvider = new GoogleAuthProvider();

export const authService = {
  login: (email: string, password: string): Promise<UserCredential> =>
    signInWithEmailAndPassword(auth, email, password),

  register: async (email: string, password: string, name: string): Promise<UserCredential> => {
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(cred.user, { displayName: name });
    return cred;
  },

  loginWithGoogle: (): Promise<UserCredential> =>
    signInWithPopup(auth, googleProvider),

  resetPassword: (email: string): Promise<void> =>
    sendPasswordResetEmail(auth, email),

  logout: (): Promise<void> => signOut(auth)
};


import { getApp, getApps, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';
import { headers } from 'next/headers';

import { firebaseConfig } from './config';

async function getAuthenticatedAppForUser() {
  const idToken = headers().get('Authorization')?.split('Bearer ')[1];

  const firebaseServerApp =
    getApps().find((app) => app.name === 'server-app') ||
    initializeApp(
      {
        projectId: firebaseConfig.projectId,
      },
      'server-app'
    );

  const auth = getAuth(firebaseServerApp);
  const firestore = getFirestore(firebaseServerApp);

  if (!idToken) {
    return { app: firebaseServerApp, auth, firestore, user: null };
  }

  const decodedToken = await auth.verifyIdToken(idToken);
  const user = await auth.getUser(decodedToken.uid);

  return { app: firebaseServerApp, auth, firestore, user };
}

export { getAuthenticatedAppForUser };

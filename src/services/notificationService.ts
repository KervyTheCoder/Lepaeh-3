import { db } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export type NotificationCategory = 'articles' | 'annonces officielles' | 'formations' | 'activités';

export interface NotificationData {
  title: string;
  description: string;
  category: NotificationCategory;
  targetId: string;
}

/**
 * Creates a notification in the Firestore 'notifications' collection.
 * This is used to notify members when an admin adds or updates content.
 */
export async function createNotification(data: NotificationData) {
  try {
    await addDoc(collection(db, 'notifications'), {
      ...data,
      isRead: false,
      createdAt: serverTimestamp(),
    });
    console.log('Notification created successfully');
  } catch (error) {
    console.error('Error creating notification:', error);
  }
}

import {
  collection,
  doc,
  getDocs,
  setDoc,
  deleteDoc,
  addDoc,
  onSnapshot,
  query,
  orderBy,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from './firebase';
import { Skill, Project } from '../types';
import { SKILLS_DATA, PROJECTS_DATA } from '../data/portfolioData';

export interface ContactMessage {
  id?: string;
  name: string;
  email: string;
  subject?: string;
  message: string;
  createdAt?: any;
  status?: 'new' | 'read' | 'replied';
  reply?: string;
}

const SKILLS_COLLECTION = 'skills';
const PROJECTS_COLLECTION = 'projects';
const MESSAGES_COLLECTION = 'messages';

/**
 * Initialize Firestore with default portfolio data if empty
 */
export const initializePortfolioData = async () => {
  try {
    const skillsSnapshot = await getDocs(collection(db, SKILLS_COLLECTION));
    if (skillsSnapshot.empty) {
      console.log('Seeding initial skills into Firestore...');
      for (const skill of SKILLS_DATA) {
        await setDoc(doc(db, SKILLS_COLLECTION, skill.id), {
          ...skill,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        });
      }
    }

    const projectsSnapshot = await getDocs(collection(db, PROJECTS_COLLECTION));
    if (projectsSnapshot.empty) {
      console.log('Seeding initial projects into Firestore...');
      for (const project of PROJECTS_DATA) {
        await setDoc(doc(db, PROJECTS_COLLECTION, project.id), {
          ...project,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        });
      }
    }
  } catch (error) {
    console.error('Error seeding initial Firestore data:', error);
  }
};

/**
 * Subscribe to real-time skills updates
 */
export const subscribeToSkills = (onUpdate: (skills: Skill[]) => void) => {
  try {
    const q = collection(db, SKILLS_COLLECTION);
    return onSnapshot(
      q,
      (snapshot) => {
        const list: Skill[] = [];
        snapshot.forEach((docSnap) => {
          list.push({ id: docSnap.id, ...docSnap.data() } as Skill);
        });
        if (list.length > 0) {
          onUpdate(list);
        } else {
          const hasSeeded = localStorage.getItem('kundan_portfolio_skills_seeded_v2');
          if (!hasSeeded) {
            initializePortfolioData();
            localStorage.setItem('kundan_portfolio_skills_seeded_v2', 'true');
            onUpdate(SKILLS_DATA);
          } else {
            onUpdate(SKILLS_DATA); // Always keep default robust fallback
          }
        }
      },
      (error) => {
        console.error('Error subscribing to skills:', error);
      }
    );
  } catch (err) {
    console.error('Firestore subscribe error:', err);
    return () => {};
  }
};

/**
 * Subscribe to real-time projects updates
 */
export const subscribeToProjects = (onUpdate: (projects: Project[]) => void) => {
  try {
    const q = collection(db, PROJECTS_COLLECTION);
    return onSnapshot(
      q,
      (snapshot) => {
        const list: Project[] = [];
        snapshot.forEach((docSnap) => {
          list.push({ id: docSnap.id, ...docSnap.data() } as Project);
        });
        if (list.length > 0) {
          onUpdate(list);
        } else {
          const hasSeeded = localStorage.getItem('kundan_portfolio_projects_seeded_v2');
          if (!hasSeeded) {
            initializePortfolioData();
            localStorage.setItem('kundan_portfolio_projects_seeded_v2', 'true');
            onUpdate(PROJECTS_DATA);
          } else {
            onUpdate(PROJECTS_DATA);
          }
        }
      },
      (error) => {
        console.error('Error subscribing to projects:', error);
      }
    );
  } catch (err) {
    console.error('Firestore subscribe error:', err);
    return () => {};
  }
};

/**
 * Save or update a Skill in Firestore
 */
export const saveSkillToCloud = async (skill: Skill) => {
  try {
    const ref = doc(db, SKILLS_COLLECTION, skill.id);
    await setDoc(
      ref,
      {
        ...skill,
        updatedAt: new Date().toISOString(),
      },
      { merge: true }
    );
    return { success: true };
  } catch (error: any) {
    console.error('Failed to save skill to Firestore:', error);
    return { success: false, error: error?.message || 'Failed to save skill' };
  }
};

/**
 * Delete a Skill from Firestore
 */
export const deleteSkillFromCloud = async (skillId: string) => {
  try {
    const ref = doc(db, SKILLS_COLLECTION, skillId);
    await deleteDoc(ref);
    return { success: true };
  } catch (error: any) {
    console.error('Failed to delete skill from Firestore:', error);
    return { success: false, error: error?.message || 'Failed to delete skill' };
  }
};

/**
 * Save or update a Project in Firestore
 */
export const saveProjectToCloud = async (project: Project) => {
  try {
    const ref = doc(db, PROJECTS_COLLECTION, project.id);
    await setDoc(
      ref,
      {
        ...project,
        updatedAt: new Date().toISOString(),
      },
      { merge: true }
    );
    return { success: true };
  } catch (error: any) {
    console.error('Failed to save project to Firestore:', error);
    return { success: false, error: error?.message || 'Failed to save project' };
  }
};

/**
 * Delete a Project from Firestore
 */
export const deleteProjectFromCloud = async (projectId: string) => {
  try {
    const ref = doc(db, PROJECTS_COLLECTION, projectId);
    await deleteDoc(ref);
    return { success: true };
  } catch (error: any) {
    console.error('Failed to delete project from Firestore:', error);
    return { success: false, error: error?.message || 'Failed to delete project' };
  }
};

/**
 * Send and store a contact message in Cloud Firestore
 */
export const sendContactMessageToCloud = async (messageData: {
  name: string;
  email: string;
  subject?: string;
  message: string;
}) => {
  try {
    const docRef = await addDoc(collection(db, MESSAGES_COLLECTION), {
      ...messageData,
      createdAt: new Date().toISOString(),
      status: 'new',
    });
    return { success: true, id: docRef.id };
  } catch (error: any) {
    console.error('Failed to save contact message to Firestore:', error);
    return { success: false, error: error?.message || 'Failed to send message' };
  }
};

/**
 * Subscribe to contact messages for admin inbox
 */
export const subscribeToMessages = (onUpdate: (messages: ContactMessage[]) => void) => {
  try {
    const q = query(collection(db, MESSAGES_COLLECTION), orderBy('createdAt', 'desc'));
    return onSnapshot(
      q,
      (snapshot) => {
        const list: ContactMessage[] = [];
        snapshot.forEach((docSnap) => {
          list.push({ id: docSnap.id, ...docSnap.data() } as ContactMessage);
        });
        onUpdate(list);
      },
      (error) => {
        console.error('Error subscribing to messages:', error);
      }
    );
  } catch (err) {
    console.error('Messages subscription error:', err);
    return () => {};
  }
};

/**
 * Update a contact message (e.g. mark as read or add reply)
 */
export const updateContactMessageInCloud = async (id: string, data: Partial<ContactMessage> & { status?: string; reply?: string }) => {
  try {
    const ref = doc(db, MESSAGES_COLLECTION, id);
    await setDoc(ref, data, { merge: true });
    return { success: true };
  } catch (error: any) {
    console.error('Failed to update message:', error);
    return { success: false, error: error?.message || 'Failed to update message' };
  }
};

/**
 * Delete a contact message
 */
export const deleteContactMessageFromCloud = async (id: string) => {
  try {
    const ref = doc(db, MESSAGES_COLLECTION, id);
    await deleteDoc(ref);
    return { success: true };
  } catch (error: any) {
    console.error('Failed to delete message:', error);
    return { success: false, error: error?.message || 'Failed to delete message' };
  }
};

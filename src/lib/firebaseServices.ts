import { 
  doc, 
  setDoc, 
  getDoc, 
  updateDoc, 
  collection, 
  query, 
  orderBy, 
  limit, 
  getDocs,
  where,
  serverTimestamp,
  increment
} from 'firebase/firestore';
import { db } from '../firebase';

// User Profile Service
export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  totalPoints: number;
  level: number;
  streak: number;
  badges: Badge[];
  lastActivity: string;
  createdAt: string;
  challengesCompleted?: number;
  quizzesCompleted?: number;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  points: number;
  earnedAt: string;
}

export interface QuizResult {
  id: string;
  userId: string;
  category: string;
  score: number;
  maxScore: number;
  percentage: number;
  points: number;
  completedAt: string;
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  points: number;
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface CompletedChallenge {
  id: string;
  userId: string;
  challengeId: string;
  points: number;
  completedAt: string;
}

// User Profile Functions
export const createUserProfile = async (uid: string, name: string, email: string): Promise<void> => {
  const userProfile: UserProfile = {
    uid,
    name,
    email,
    totalPoints: 0,
    level: 1,
    streak: 0,
    badges: [],
    lastActivity: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    challengesCompleted: 0,
    quizzesCompleted: 0
  };

  await setDoc(doc(db, 'users', uid), userProfile);
};

export const getUserProfile = async (uid: string): Promise<UserProfile | null> => {
  const docRef = doc(db, 'users', uid);
  const docSnap = await getDoc(docRef);
  
  if (docSnap.exists()) {
    return docSnap.data() as UserProfile;
  }
  return null;
};

export const updateUserProfile = async (uid: string, updates: Partial<UserProfile>): Promise<void> => {
  const docRef = doc(db, 'users', uid);
  await updateDoc(docRef, {
    ...updates,
    lastActivity: new Date().toISOString()
  });
};

// Quiz Functions
export const saveQuizResult = async (result: Omit<QuizResult, 'id'>): Promise<void> => {
  const docRef = doc(collection(db, 'quizResults'));
  await setDoc(docRef, {
    ...result,
    id: docRef.id,
    completedAt: new Date().toISOString()
  });
};

export const getUserQuizResults = async (userId: string, limitCount: number = 10): Promise<QuizResult[]> => {
  const q = query(
    collection(db, 'quizResults'),
    where('userId', '==', userId),
    orderBy('completedAt', 'desc'),
    limit(limitCount)
  );
  
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => doc.data() as QuizResult);
};

// Challenge Functions
export const saveCompletedChallenge = async (challenge: Omit<CompletedChallenge, 'id'>): Promise<void> => {
  const docRef = doc(collection(db, 'completedChallenges'));
  await setDoc(docRef, {
    ...challenge,
    id: docRef.id,
    completedAt: new Date().toISOString()
  });
};

export const getUserCompletedChallenges = async (userId: string): Promise<CompletedChallenge[]> => {
  const q = query(
    collection(db, 'completedChallenges'),
    where('userId', '==', userId),
    orderBy('completedAt', 'desc')
  );
  
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => doc.data() as CompletedChallenge);
};

// Leaderboard Functions
export const getLeaderboard = async (limitCount: number = 10): Promise<UserProfile[]> => {
  const q = query(
    collection(db, 'users'),
    where('totalPoints', '>', 0),
    orderBy('totalPoints', 'desc'),
    limit(limitCount)
  );
  
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => doc.data() as UserProfile);
};

// Award Points and Update Level
export const awardPoints = async (uid: string, points: number): Promise<{ newLevel: number; leveledUp: boolean }> => {
  const userRef = doc(db, 'users', uid);
  const userDoc = await getDoc(userRef);
  
  if (!userDoc.exists()) {
    throw new Error('User not found');
  }
  
  const userData = userDoc.data() as UserProfile;
  const currentLevel = userData.level || 1;
  const newTotalPoints = userData.totalPoints + points;
  const newLevel = Math.floor(newTotalPoints / 1000) + 1;
  const leveledUp = newLevel > currentLevel;
  
  await updateDoc(userRef, {
    totalPoints: newTotalPoints,
    level: newLevel,
    lastActivity: new Date().toISOString()
  });
  
  return { newLevel, leveledUp };
};

// Badge Functions
export const awardBadge = async (uid: string, badge: Badge): Promise<void> => {
  const userRef = doc(db, 'users', uid);
  const userDoc = await getDoc(userRef);
  
  if (!userDoc.exists()) {
    throw new Error('User not found');
  }
  
  const userData = userDoc.data() as UserProfile;
  const existingBadge = userData.badges.find(b => b.id === badge.id);
  
  if (!existingBadge) {
    const newBadge = {
      ...badge,
      earnedAt: new Date().toISOString()
    };
    
    await updateDoc(userRef, {
      badges: [...userData.badges, newBadge],
      totalPoints: userData.totalPoints + badge.points,
      lastActivity: new Date().toISOString()
    });
  }
};

// Streak Functions
export const updateStreak = async (uid: string): Promise<number> => {
  const userRef = doc(db, 'users', uid);
  const userDoc = await getDoc(userRef);
  
  if (!userDoc.exists()) {
    throw new Error('User not found');
  }
  
  const userData = userDoc.data() as UserProfile;
  const now = new Date();
  const lastActivity = new Date(userData.lastActivity);
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const lastDate = new Date(lastActivity.getFullYear(), lastActivity.getMonth(), lastActivity.getDate());
  const daysDiff = Math.floor((today.getTime() - lastDate.getTime()) / (24 * 60 * 60 * 1000));
  
  let newStreak = userData.streak;
  if (userData.streak === 0 || daysDiff > 1) {
    newStreak = 1;
  } else if (daysDiff === 1) {
    newStreak = userData.streak + 1;
  } else if (daysDiff === 0) {
    newStreak = Math.max(userData.streak, 1);
  }
  
  await updateDoc(userRef, {
    streak: newStreak,
    lastActivity: new Date().toISOString()
  });
  
  return newStreak;
};

// Default challenges data
export const getDefaultChallenges = (): Challenge[] => [
  {
    id: 'lights-off',
    title: 'Turn off lights when leaving room',
    description: 'Save energy by switching off lights in empty rooms',
    points: 10,
    category: 'energy',
    difficulty: 'easy'
  },
  {
    id: 'reusable-bottle',
    title: 'Use reusable water bottle',
    description: 'Avoid single-use plastic bottles today',
    points: 15,
    category: 'waste',
    difficulty: 'easy'
  },
  {
    id: 'public-transport',
    title: 'Use public transport or walk',
    description: 'Choose eco-friendly transportation today',
    points: 20,
    category: 'transport',
    difficulty: 'medium'
  },
  {
    id: 'hello-world',
    title: 'Write a "Hello, Green World!" program',
    description: 'Create your first eco-themed program in any language',
    points: 30,
    category: 'coding',
    difficulty: 'easy'
  },
  {
    id: 'carbon-calculator',
    title: 'Code a simple carbon calculator',
    description: 'Write a function to calculate daily carbon footprint',
    points: 40,
    category: 'coding',
    difficulty: 'medium'
  }
];

// Default badges data
export const getDefaultBadges = (): Omit<Badge, 'earnedAt'>[] => [
  {
    id: 'first-quiz',
    name: 'Quiz Starter',
    description: 'Complete your first quiz',
    icon: '🎯',
    points: 10
  },
  {
    id: 'perfect-score',
    name: 'Perfect Score',
    description: 'Get 100% on a quiz',
    icon: '⭐',
    points: 25
  },
  {
    id: 'streak-7',
    name: 'Week Warrior',
    description: 'Maintain a 7-day streak',
    icon: '🔥',
    points: 50
  },
  {
    id: 'level-5',
    name: 'Rising Star',
    description: 'Reach level 5',
    icon: '🌟',
    points: 30
  },
  {
    id: 'eco-coder',
    name: 'Eco Coder',
    description: 'Complete 5 coding challenges',
    icon: '💻',
    points: 40
  }
];
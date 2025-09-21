// Local storage for quiz results
export interface CompletedQuiz {
  id: string;
  title: string;
  description: string;
  category: string;
  score: number;
  maxScore: number;
  percentage: number;
  points: number;
  completedAt: string;
}

const QUIZ_STORAGE_KEY = 'completedQuizzes';

export const saveQuizResult = (quiz: CompletedQuiz): void => {
  const existing = getCompletedQuizzes();
  const updated = [quiz, ...existing].slice(0, 10); // Keep only last 10
  localStorage.setItem(QUIZ_STORAGE_KEY, JSON.stringify(updated));
};

export const getCompletedQuizzes = (): CompletedQuiz[] => {
  try {
    const stored = localStorage.getItem(QUIZ_STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

export const getRecentQuizzes = (limit: number = 5): CompletedQuiz[] => {
  return getCompletedQuizzes().slice(0, limit);
};
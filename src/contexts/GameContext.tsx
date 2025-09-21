import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { useToast } from '@/hooks/use-toast';
import {
  getDefaultChallenges,
  getDefaultBadges,
  awardPoints,
  awardBadge,
  updateStreak,
  saveQuizResult,
  saveCompletedChallenge,
  getLeaderboard,
  Challenge,
  Badge,
  UserProfile
} from '@/lib/firebaseServices';

interface GameContextType {
  challenges: Challenge[];
  leaderboard: UserProfile[];
  isLoading: boolean;
  awardPointsToUser: (points: number, reason: string) => Promise<void>;
  completeChallenge: (challengeId: string) => Promise<void>;
  completeQuiz: (score: number, maxScore: number, category?: string) => Promise<void>;
  refreshChallenges: () => void;
  refreshLeaderboard: () => Promise<void>;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, userProfile, isAuthenticated, refreshUserProfile } = useAuth();
  const { toast } = useToast();
  const [challenges, setChallenges] = useState<Challenge[]>([]);
  const [leaderboard, setLeaderboard] = useState<UserProfile[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load challenges and leaderboard when authenticated
  useEffect(() => {
    const loadData = async () => {
      try {
        setIsLoading(true);
        
        if (isAuthenticated && user) {
          // Load challenges with completion status from localStorage
          const savedChallenges = JSON.parse(localStorage.getItem(`challenges_${user.id}`) || '[]');
          const today = new Date().toDateString();
          
          const defaultChallenges = getDefaultChallenges().map(c => {
            const saved = savedChallenges.find(s => s.id === c.id);
            const isCompletedToday = saved && saved.completedDate === today;
            return { ...c, completed: isCompletedToday };
          });
          setChallenges(defaultChallenges);
          
          // Load leaderboard with local backup
          try {
            const leaderboardData = await getLeaderboard(10);
            setLeaderboard(leaderboardData);
          } catch (error) {
            console.error('Error loading Firebase leaderboard, using local:', error);
            const localLeaderboard = JSON.parse(localStorage.getItem('localLeaderboard') || '[]');
            setLeaderboard(localLeaderboard);
          }
        }
      } catch (error) {
        console.error('Error loading game data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, [isAuthenticated, user]);

  const refreshLeaderboard = async () => {
    try {
      const leaderboardData = await getLeaderboard(10);
      setLeaderboard(leaderboardData);
    } catch (error) {
      console.error('Error refreshing Firebase leaderboard, using local:', error);
      const localLeaderboard = JSON.parse(localStorage.getItem('localLeaderboard') || '[]');
      setLeaderboard(localLeaderboard);
    }
  };

  const awardPointsToUser = async (points: number, reason: string) => {
    // This function is now simplified - direct Firebase calls are used instead
    toast({
      title: `+${points} Points! 🎉`,
      description: reason,
    });
  };

  const completeChallenge = async (challengeId: string) => {
    if (!user) return;
    
    const challenge = challenges.find(c => c.id === challengeId);
    if (!challenge || challenge.completed) return;

    // Mark as completed and save to localStorage with date
    const today = new Date().toDateString();
    const savedChallenges = JSON.parse(localStorage.getItem(`challenges_${user.id}`) || '[]');
    const updatedChallenges = savedChallenges.filter(c => c.id !== challengeId);
    updatedChallenges.push({ id: challengeId, completedDate: today });
    localStorage.setItem(`challenges_${user.id}`, JSON.stringify(updatedChallenges));
    
    setChallenges(prev => 
      prev.map(c => 
        c.id === challengeId ? { ...c, completed: true } : c
      )
    );

    try {
      await saveCompletedChallenge({
        userId: user.id,
        challengeId: challenge.id,
        points: challenge.points
      });
      
      const result = await awardPoints(user.id, challenge.points);
      await updateStreak(user.id);
      
      // Increment challenge counter
      await updateUserProfile(user.id, {
        challengesCompleted: (userProfile?.challengesCompleted || 0) + 1
      });
      
      await refreshUserProfile();
      
      // Update local leaderboard as backup
      const localLeaderboard = JSON.parse(localStorage.getItem('localLeaderboard') || '[]');
      const userIndex = localLeaderboard.findIndex(u => u.uid === user.id);
      if (userIndex >= 0) {
        localLeaderboard[userIndex].totalPoints += challenge.points;
      } else {
        localLeaderboard.push({
          uid: user.id,
          name: user.name,
          totalPoints: challenge.points,
          level: 1
        });
      }
      localLeaderboard.sort((a, b) => b.totalPoints - a.totalPoints);
      localStorage.setItem('localLeaderboard', JSON.stringify(localLeaderboard));
      setLeaderboard(localLeaderboard);
      
      toast({
        title: `+${challenge.points} Points! 🎉`,
        description: `Completed: ${challenge.title}`,
      });
      
      if (result.leveledUp) {
        toast({
          title: `Level Up! 🚀`,
          description: `You reached level ${result.newLevel}!`,
        });
      }
      
    } catch (error) {
      console.error('Error completing challenge:', error);
      toast({
        title: `+${challenge.points} Points! 🎉`,
        description: `Completed: ${challenge.title}`,
      });
    }
  };

  const completeQuiz = async (score: number, maxScore: number, category?: string) => {
    if (!user) return;
    
    const percentage = (score / maxScore) * 100;
    // Points based on difficulty: Easy=10, Medium=30, Hard=50 per correct answer
    const pointsPerQuestion = category === 'coding' || category === 'biodiversity' ? 50 : 
                             category === 'energy' || category === 'water' ? 30 : 10;
    const totalPoints = score * pointsPerQuestion;

    try {
      // Save quiz result to Firebase
      const quizResult = {
        userId: user.id,
        category: category || 'general',
        score,
        maxScore,
        percentage,
        points: totalPoints,
        completedAt: new Date().toISOString()
      };
      
      await saveQuizResult(quizResult);
      
      // Save to user-specific localStorage for immediate display
      const localQuizzes = JSON.parse(localStorage.getItem(`recentQuizzes_${user.id}`) || '[]');
      localQuizzes.unshift(quizResult);
      localStorage.setItem(`recentQuizzes_${user.id}`, JSON.stringify(localQuizzes.slice(0, 5)));
      
      // Award points and check for level up
      const result = await awardPoints(user.id, totalPoints);
      await updateStreak(user.id);
      
      // Increment quiz counter
      await updateUserProfile(user.id, {
        quizzesCompleted: (userProfile?.quizzesCompleted || 0) + 1
      });
      
      // Award badges for quiz completion
      const badges = getDefaultBadges();
      
      // Badge for every quiz completion (always award)
      const quizBadge = {
        id: `quiz-${Date.now()}`,
        name: 'Quiz Completed',
        description: `Completed ${category} quiz with ${percentage.toFixed(0)}%`,
        icon: '🎯',
        points: 10,
        earnedAt: new Date().toISOString()
      };
      
      try {
        await awardBadge(user.id, quizBadge);
        toast({
          title: `Badge Earned! ${quizBadge.icon}`,
          description: quizBadge.name,
        });
      } catch (error) {
        console.log('Badge award failed, but quiz completed');
      }
      
      // Perfect score badge
      if (percentage === 100) {
        const perfectBadge = {
          id: `perfect-${Date.now()}`,
          name: 'Perfect Score',
          description: 'Got 100% on quiz',
          icon: '⭐',
          points: 25,
          earnedAt: new Date().toISOString()
        };
        await awardBadge(user.id, perfectBadge);
        toast({
          title: `Badge Earned! ${perfectBadge.icon}`,
          description: perfectBadge.name,
        });
      }
      
      // Refresh data
      await refreshUserProfile();
      await refreshLeaderboard();
      
      toast({
        title: `+${totalPoints} Points! 🎉`,
        description: `Quiz completed with ${percentage.toFixed(0)}% score`,
      });
      
      // Show level up notification and award level badge
      if (result.leveledUp) {
        const levelBadge = {
          id: `level-${result.newLevel}-${Date.now()}`,
          name: `Level ${result.newLevel} Achieved`,
          description: `Reached level ${result.newLevel}`,
          icon: '🎆',
          points: 50,
          earnedAt: new Date().toISOString()
        };
        await awardBadge(user.id, levelBadge);
        
        toast({
          title: `Level Up! 🚀`,
          description: `You reached level ${result.newLevel}!`,
        });
        
        toast({
          title: `Badge Earned! ${levelBadge.icon}`,
          description: levelBadge.name,
        });
      }
      
    } catch (error) {
      console.error('Error completing quiz:', error);
    }
  };

  const refreshChallenges = () => {
    const defaultChallenges = getDefaultChallenges().map(c => ({ ...c, completed: false }));
    setChallenges(defaultChallenges);
  };

  return (
    <GameContext.Provider
      value={{
        challenges,
        leaderboard,
        isLoading,
        awardPointsToUser,
        completeChallenge,
        completeQuiz,
        refreshChallenges,
        refreshLeaderboard
      }}
    >
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => {
  const context = useContext(GameContext);
  if (context === undefined) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
};
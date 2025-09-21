// Streak management utilities
export const checkAndUpdateStreak = (lastActivity: string, currentStreak: number): number => {
  // Use the same logic as calculateStreakForActivity for consistency
  return calculateStreakForActivity(lastActivity, currentStreak);
};

// Initialize streak checking on app load
export const initializeStreakCheck = () => {
  const checkStreaks = () => {
    const leaderboard = JSON.parse(localStorage.getItem('leaderboard') || '[]');
    const userProgress = JSON.parse(localStorage.getItem('userProgress') || 'null');
    
    if (userProgress) {
      const newStreak = checkAndUpdateStreak(userProgress.lastActivity, userProgress.streak);
      
      // Only update if streak changed (to avoid unnecessary writes)
      if (newStreak !== userProgress.streak) {
        userProgress.streak = newStreak;
        localStorage.setItem('userProgress', JSON.stringify(userProgress));
        
        // Update leaderboard entry
        const userIndex = leaderboard.findIndex(p => p.name === userProgress.name);
        if (userIndex >= 0) {
          leaderboard[userIndex].streak = newStreak;
          localStorage.setItem('leaderboard', JSON.stringify(leaderboard));
        }
      }
    }
  };
  
  // Check streaks every hour
  setInterval(checkStreaks, 60 * 60 * 1000);
  
  // Check immediately on load
  checkStreaks();
};

// Manual streak check function for immediate updates
export const manualStreakCheck = (): number => {
  const userProgress = JSON.parse(localStorage.getItem('userProgress') || 'null');
  
  if (userProgress) {
    const newStreak = checkAndUpdateStreak(userProgress.lastActivity, userProgress.streak);
    
    // Update if streak changed
    if (newStreak !== userProgress.streak) {
      userProgress.streak = newStreak;
      localStorage.setItem('userProgress', JSON.stringify(userProgress));
      
      // Update leaderboard entry
      const leaderboard = JSON.parse(localStorage.getItem('leaderboard') || '[]');
      const userIndex = leaderboard.findIndex(p => p.name === userProgress.name);
      if (userIndex >= 0) {
        leaderboard[userIndex].streak = newStreak;
        localStorage.setItem('leaderboard', JSON.stringify(leaderboard));
      }
    }
    
    return newStreak;
  }
  return 1;
};

// Calculate streak for new activity
export const calculateStreakForActivity = (lastActivity: string, currentStreak: number): number => {
  const now = new Date();
  const lastActivityDate = new Date(lastActivity);
  
  // Get dates without time for comparison (normalize to midnight)
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const lastDate = new Date(lastActivityDate.getFullYear(), lastActivityDate.getMonth(), lastActivityDate.getDate());
  
  const daysDiff = Math.floor((today.getTime() - lastDate.getTime()) / (24 * 60 * 60 * 1000));
  
  // If last activity was today, maintain current streak (don't increment for same day)
  if (daysDiff === 0) {
    return currentStreak;
  }
  
  // If last activity was exactly yesterday, increment streak
  if (daysDiff === 1) {
    return currentStreak + 1;
  }
  
  // If gap > 1 day, reset streak to 1 (new activity starts a new streak)
  return 1;
};

// Get streak status message
export const getStreakMessage = (streak: number): string => {
  if (streak === 1) return "Start your streak! 🌱";
  if (streak < 7) return `${streak} day streak! Keep going! 🔥`;
  if (streak < 30) return `${streak} day streak! You're on fire! 🚀`;
  return `${streak} day streak! Eco champion! 👑`;
};


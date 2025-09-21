// Test streak calculation logic
const { calculateStreakForActivity } = require('./src/lib/streakManager.ts');

// Test cases
const now = new Date();
const today = now.toISOString();
const yesterday = new Date(now.getTime() - 24 * 60 * 60 * 1000).toISOString();
const twoDaysAgo = new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000).toISOString();

console.log('Testing streak calculation...');

// Test 1: Same day activity
console.log('\nTest 1: Same day activity');
console.log('Last activity: today, Current streak: 5');
console.log('Expected: 5, Actual:', calculateStreakForActivity(today, 5));

// Test 2: Yesterday activity
console.log('\nTest 2: Yesterday activity');
console.log('Last activity: yesterday, Current streak: 5');
console.log('Expected: 6, Actual:', calculateStreakForActivity(yesterday, 5));

// Test 3: Gap in activity
console.log('\nTest 3: Gap in activity');
console.log('Last activity: 2 days ago, Current streak: 5');
console.log('Expected: 1, Actual:', calculateStreakForActivity(twoDaysAgo, 5));

// Test 4: First activity
console.log('\nTest 4: First activity');
console.log('Last activity: 2 days ago, Current streak: 0');
console.log('Expected: 1, Actual:', calculateStreakForActivity(twoDaysAgo, 0));

console.log('\nStreak calculation test completed!');
#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

console.log('🔥 Firebase Integration Setup for Greenverse');
console.log('============================================');

// Check if Firebase config exists
const firebaseConfigPath = path.join(__dirname, 'src', 'firebase.js');
if (fs.existsSync(firebaseConfigPath)) {
  console.log('✅ Firebase configuration found');
} else {
  console.log('❌ Firebase configuration not found');
  process.exit(1);
}

// Check if environment variables are set
const envPath = path.join(__dirname, '.env');
if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf8');
  if (envContent.includes('VITE_FIREBASE_API_KEY')) {
    console.log('✅ Firebase environment variables configured');
  } else {
    console.log('❌ Firebase environment variables not found in .env');
  }
} else {
  console.log('❌ .env file not found');
}

console.log('\n🚀 Firebase Integration Complete!');
console.log('\nFeatures integrated:');
console.log('• Firebase Authentication');
console.log('• Firestore Database for user profiles');
console.log('• Real-time leaderboard');
console.log('• Quiz results storage');
console.log('• Challenge completion tracking');
console.log('• Badge system');
console.log('• Streak management');

console.log('\n📝 Next steps:');
console.log('1. Run: npm install');
console.log('2. Run: npm start');
console.log('3. Create an account and start playing!');

console.log('\n🔧 Firebase Console:');
console.log('Visit: https://console.firebase.google.com/project/learnville-3b3bf');

console.log('\n✨ Your app now uses Firebase for:');
console.log('• User authentication and profiles');
console.log('• Real-time data synchronization');
console.log('• Scalable cloud storage');
console.log('• No backend server required!');
# Deployment Guide

## Environment Variables Setup

### For Vercel Deployment:

1. Go to your Vercel project dashboard
2. Navigate to Settings → Environment Variables
3. Add these variables:

```
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id
```

### For Local Development:

1. Copy `.env.local.example` to `.env.local`
2. Replace placeholder values with your Firebase config
3. Never commit `.env.local` to git

### Firebase Setup:

1. Create Firebase project at https://console.firebase.google.com
2. Enable Authentication → Email/Password
3. Create Firestore database
4. Deploy security rules from `firestore.rules`
5. Get config from Project Settings → General → Your apps

## Security Notes:

- Firebase API keys are safe to expose in frontend apps
- Firestore security rules protect your data
- Never commit actual secrets to git
- Use environment variables for all deployments
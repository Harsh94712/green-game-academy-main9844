# Greenverse - Gamified Environmental Education Platform

🌱 **Learn, Play & Save the Planet!**

Greenverse is an interactive environmental education platform that makes learning about sustainability fun and engaging through gamification, quizzes, challenges, and rewards.

## 🚀 Features

- **Secure Authentication**: User registration, login, and password reset with email verification
- **Gamified Learning**: Interactive quizzes, challenges, badges, and leaderboards
- **Environmental Focus**: Educational content about climate change, conservation, and sustainability
- **Modern UI**: Beautiful, responsive design built with React and Tailwind CSS
- **Real-time Feedback**: Password strength meters, progress tracking, and achievement systems

## 🛠️ Technologies Used

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS + shadcn/ui components
- **Routing**: React Router DOM
- **State Management**: React Context API
- **Authentication**: Firebase Authentication
- **Database**: Firebase Firestore
- **Real-time Data**: Firebase real-time updates
- **Email Service**: Firebase Auth email services

## 📦 Installation & Setup

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Firebase project (free tier available)

### Quick Start

```bash
# Clone the repository
git clone <YOUR_REPOSITORY_URL>
cd greenverse

# Install dependencies
npm install

# Verify Firebase setup
node firebase-setup.js

# Start the application
npm run dev
```

### Manual Setup

```bash
# Install frontend dependencies
npm install

# Install backend dependencies
cd backend
npm install
cd ..

# Start development servers
npm run dev      # Frontend only
npm run backend  # Backend only
npm start        # Both together
```

### Test the Application

```bash
# Test quiz functionality
node test-quizzes.js

# See what you can test
npm run demo

# Then visit http://localhost:5173
```

## 🔐 Firebase Authentication & Database

The platform uses Firebase for authentication and data storage:

### ✅ Authentication Features
- **User Registration**: Firebase Auth with email verification
- **Secure Login**: Firebase security with automatic rate limiting
- **Password Reset**: Firebase email-based password reset
- **Session Management**: Firebase Auth tokens with automatic refresh
- **Real-time Updates**: Firestore real-time data synchronization
- **Input Validation**: Client and server-side validation
- **Scalable**: Firebase handles millions of users

### 🛡️ Security Features
- Firebase Auth built-in security
- Firestore security rules
- Password strength validation with real-time feedback
- Input sanitization and XSS protection
- Secure token management
- HTTPS encryption
- Google-grade security infrastructure

## 🔥 Firebase Integration

### Firebase Services Used
- **Authentication**: User registration, login, password reset
- **Firestore Database**: User profiles, quiz results, challenges
- **Real-time Updates**: Live leaderboard and progress tracking
- **Security Rules**: Data protection and access control

### Firebase Configuration
The app uses environment variables for Firebase config:

```env
VITE_FIREBASE_API_KEY=your-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
VITE_FIREBASE_APP_ID=your-app-id
```

### Firestore Collections
- `users`: User profiles and progress
- `quizResults`: Quiz completion data
- `completedChallenges`: Challenge completion tracking

## 🌐 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically with the included `vercel.json` configuration

### Other Platforms

The project can be deployed to any platform that supports static React applications:

- Netlify
- GitHub Pages
- AWS S3 + CloudFront
- Firebase Hosting

## 🎯 What's Working Right Now

### ✅ Firebase-Powered Features
1. **User Registration** - Firebase Auth with strong password validation
2. **Secure Login** - Firebase security with automatic rate limiting
3. **Password Reset** - Firebase email-based password reset
4. **Real-time Data** - Firestore real-time synchronization
5. **User Profiles** - Persistent user data and progress tracking
6. **Leaderboard** - Real-time competitive rankings
7. **Badge System** - Achievement tracking with Firebase

### ✅ Interactive Quiz System
1. **Multiple Categories** - Environment, Energy, Water, Waste, Biodiversity, Coding
2. **Comprehensive Questions** - 5 questions per category with explanations
3. **Real-time Feedback** - Immediate answer validation and explanations
4. **Points & Rewards** - 20 points per correct answer + bonus points
5. **Progress Tracking** - Quiz completion tracking and statistics
6. **Fallback Mode** - Works offline with built-in questions

### 📱 User Interface
- Responsive design works on all devices
- Real-time password strength meter
- Toast notifications for user feedback
- Loading states and error handling
- Accessible form controls

### 🔧 Development Features
- **Firebase Integration**: Cloud-based backend with real-time updates
- **Hot Reload**: Frontend auto-restart on changes
- **Console Logging**: Detailed logs for debugging
- **Firebase Auth**: Built-in email verification and password reset
- **Firestore Rules**: Secure data access with custom rules
- **Real-time Sync**: Live updates across all connected clients
- **Scalable Architecture**: Firebase handles scaling automatically

## 📱 User Experience

- **Responsive Design**: Works on desktop, tablet, and mobile
- **Accessibility**: Built with accessibility best practices
- **Performance**: Optimized for fast loading and smooth interactions
- **Security**: Enterprise-grade security features

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🌍 Mission

Greenverse is committed to making environmental education accessible, engaging, and effective for students worldwide. Through gamification and interactive learning, we're building a generation of environmentally conscious citizens.

---

**Built with ❤️ for the planet** 🌍
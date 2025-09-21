import { useAuth } from '@/contexts/AuthContext';
import { useGame } from '@/contexts/GameContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { ArrowLeft, User, Trophy, Calendar, Target, Award, TrendingUp, Activity } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const navigate = useNavigate();
  const { user, userProfile } = useAuth();
  const { challenges, leaderboard } = useGame();

  const completedChallenges = challenges.filter(c => c.completed).length;
  const totalChallenges = 100; // Show out of 100
  const completionRate = completedChallenges;
  
  const weeklyRank = leaderboard.findIndex(p => p.name === user?.name) + 1;
  const monthlyRank = weeklyRank; // Same for now

  const earnedBadges = userProfile?.badges || [];
  const totalBadges = 100; // Show out of 100

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center mb-6">
          <Button onClick={() => navigate('/dashboard')} variant="ghost" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div className="ml-4">
            <h1 className="text-2xl font-bold">My Profile</h1>
            <p className="text-gray-600">Your complete eco-journey overview</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Profile Overview */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle className="flex items-center">
                <User className="h-5 w-5 mr-2" />
                Profile Overview
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl text-white">🌱</span>
                </div>
                <h3 className="text-xl font-bold">{user?.name}</h3>
                <p className="text-gray-600">{user?.email}</p>
                <Badge className="mt-2">Level {userProfile?.level || 1}</Badge>
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Total Points</span>
                  <span className="font-semibold">{(userProfile?.totalPoints || 0).toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Current Streak</span>
                  <span className="font-semibold">{userProfile?.streak || 0} days</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Badges Earned</span>
                  <span className="font-semibold">{earnedBadges.length}/{totalBadges}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Weekly Rank</span>
                  <span className="font-semibold">#{weeklyRank || 'Unranked'}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Statistics */}
          <div className="lg:col-span-2 space-y-6">
            {/* Progress Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center text-lg">
                    <Trophy className="h-5 w-5 mr-2 text-yellow-500" />
                    Level Progress
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Level {userProfile?.level || 1}</span>
                      <span>{((userProfile?.totalPoints || 0) % 1000)}/1000 pts</span>
                    </div>
                    <Progress value={((userProfile?.totalPoints || 0) % 1000) / 10} />
                    <p className="text-xs text-gray-600">
                      {1000 - ((userProfile?.totalPoints || 0) % 1000)} points to next level
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center text-lg">
                    <Target className="h-5 w-5 mr-2 text-green-500" />
                    Challenge Progress
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Completed</span>
                      <span>{completedChallenges}/{totalChallenges}</span>
                    </div>
                    <Progress value={completionRate} />
                    <p className="text-xs text-gray-600">
                      {completionRate.toFixed(0)}% completion rate
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Ranking */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <TrendingUp className="h-5 w-5 mr-2" />
                  Leaderboard Rankings
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">#{weeklyRank || '?'}</div>
                    <p className="text-sm text-gray-600">Weekly Rank</p>
                  </div>
                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <div className="text-2xl font-bold text-purple-600">#{monthlyRank || '?'}</div>
                    <p className="text-sm text-gray-600">Monthly Rank</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Activity Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Activity className="h-5 w-5 mr-2" />
                  Activity Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-green-600">{userProfile?.totalPoints || 0}</div>
                    <p className="text-xs text-gray-600">Total Points</p>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-orange-600">{userProfile?.streak || 0}</div>
                    <p className="text-xs text-gray-600">Day Streak</p>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-purple-600">{earnedBadges.length}</div>
                    <p className="text-xs text-gray-600">Badges</p>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-blue-600">{userProfile?.level || 1}</div>
                    <p className="text-xs text-gray-600">Level</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Badges Section */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Award className="h-5 w-5 mr-2" />
              Achievement Badges ({earnedBadges.length}/{totalBadges})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {earnedBadges.length > 0 ? earnedBadges.map((badge, index) => (
                <div
                  key={index}
                  className="p-4 border rounded-lg text-center bg-green-50 border-green-200 shadow-md"
                >
                  <div className="text-3xl mb-2">{badge.icon}</div>
                  <h4 className="font-medium text-sm">{badge.name}</h4>
                  <p className="text-xs text-gray-600 mt-1">{badge.description}</p>
                  <Badge className="mt-2 text-xs">+{badge.points} pts</Badge>
                  <p className="text-xs text-gray-500 mt-1">
                    {new Date(badge.earnedAt).toLocaleDateString()}
                  </p>
                </div>
              )) : (
                <div className="col-span-full text-center py-8">
                  <Award className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-600 mb-2">No Badges Yet</h3>
                  <p className="text-gray-500">Complete challenges and quizzes to earn your first badge!</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Calendar className="h-5 w-5 mr-2" />
              Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {earnedBadges.slice(-5).reverse().map((badge, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{badge.icon}</span>
                    <div>
                      <p className="font-medium">Earned {badge.name}</p>
                      <p className="text-sm text-gray-600">{badge.description}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge>+{badge.points} pts</Badge>
                    {badge.earnedAt && (
                      <p className="text-xs text-gray-500 mt-1">
                        {new Date(badge.earnedAt).toLocaleDateString()}
                      </p>
                    )}
                  </div>
                </div>
              ))}
              {earnedBadges.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  <Award className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p>No badges earned yet. Start completing quizzes and challenges!</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Profile;
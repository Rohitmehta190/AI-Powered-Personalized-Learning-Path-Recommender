import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Progress } from '../components/ui/progress';
import { Badge } from '../components/ui/badge';
import { Target, BookOpen, Award, Flame, TrendingUp, Clock, Calendar, CheckCircle, ArrowRight, Zap } from 'lucide-react';

interface DashboardStats {
  overallProgress: number;
  skillsDeveloped: number;
  coursesCompleted: number;
  currentStreak: number;
  nextAction: {
    id: string;
    title: string;
    reason: string;
  } | null;
}

interface WeeklyActivity {
  day: string;
  hours: number;
  completed: number;
}

interface RecentActivity {
  id: string;
  type: 'course' | 'skill' | 'achievement';
  title: string;
  description: string;
  time: string;
}

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [weeklyActivity, setWeeklyActivity] = useState<WeeklyActivity[]>([]);
  const [recentActivity, setRecentActivity] = useState<RecentActivity[]>([]);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get('/dashboard');
        setStats(res.data);
        
        // Mock data for weekly activity
        setWeeklyActivity([
          { day: 'Mon', hours: 4.5, completed: 3 },
          { day: 'Tue', hours: 3.2, completed: 2 },
          { day: 'Wed', hours: 5.1, completed: 4 },
          { day: 'Thu', hours: 2.8, completed: 2 },
          { day: 'Fri', hours: 6.3, completed: 5 },
          { day: 'Sat', hours: 7.2, completed: 6 },
          { day: 'Sun', hours: 3.5, completed: 3 },
        ]);
        
        // Mock data for recent activity
        setRecentActivity([
          { id: '1', type: 'course', title: 'React Hooks Mastery', description: 'Completed module 3: useEffect', time: '2 hours ago' },
          { id: '2', type: 'skill', title: 'TypeScript', description: 'Improved skill level to 75%', time: '5 hours ago' },
          { id: '3', type: 'achievement', title: 'Week Warrior', description: 'Earned 7-day learning streak badge', time: '1 day ago' },
          { id: '4', type: 'course', title: 'Node.js Fundamentals', description: 'Started new learning module', time: '2 days ago' },
        ]);
      } catch (error) {
        console.error('Failed to fetch dashboard stats', error);
      }
    };
    fetchStats();
  }, []);

  if (!stats) return <div className="p-8 text-center">Loading dashboard...</div>;

  const maxHours = Math.max(...weeklyActivity.map(d => d.hours));

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'course': return <BookOpen className="w-4 h-4" />;
      case 'skill': return <Target className="w-4 h-4" />;
      case 'achievement': return <Award className="w-4 h-4" />;
      default: return <CheckCircle className="w-4 h-4" />;
    }
  };

  const getActivityColor = (type: string) => {
    switch (type) {
      case 'course': return 'bg-blue-100 text-blue-700';
      case 'skill': return 'bg-green-100 text-green-700';
      case 'achievement': return 'bg-yellow-100 text-yellow-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Good morning, {user?.name?.split(' ')[0] || 'Learner'} 👋</h1>
        <p className="text-muted-foreground mt-1">Here is your personalized learning progress.</p>
      </div>

      {/* Main Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overall Progress</CardTitle>
            <Target className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.overallProgress}%</div>
            <Progress value={stats.overallProgress} className="mt-3" />
            <p className="text-xs text-muted-foreground mt-2 flex items-center">
              <TrendingUp className="w-3 h-3 mr-1 text-green-500" />
              +12% from last week
            </p>
          </CardContent>
        </Card>
        
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Skills Developed</CardTitle>
            <Award className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.skillsDeveloped}</div>
            <p className="text-xs text-muted-foreground mt-1">Total skills tracked</p>
            <p className="text-xs text-green-600 mt-2 flex items-center">
              <TrendingUp className="w-3 h-3 mr-1" />
              +2 new this week
            </p>
          </CardContent>
        </Card>
        
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Courses Completed</CardTitle>
            <BookOpen className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.coursesCompleted}</div>
            <p className="text-xs text-muted-foreground mt-1">Modules finished</p>
            <p className="text-xs text-green-600 mt-2 flex items-center">
              <TrendingUp className="w-3 h-3 mr-1" />
              +1 completed today
            </p>
          </CardContent>
        </Card>
        
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Current Streak</CardTitle>
            <Flame className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.currentStreak} days</div>
            <p className="text-xs text-muted-foreground mt-1">Keep it up!</p>
            <p className="text-xs text-green-600 mt-2 flex items-center">
              <Zap className="w-3 h-3 mr-1" />
              Personal best: 21 days
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {/* Weekly Activity Chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Weekly Activity</CardTitle>
            <CardDescription>Your learning hours and completed tasks this week</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-end justify-between h-40 gap-2">
                {weeklyActivity.map((day) => (
                  <div key={day.day} className="flex-1 flex flex-col items-center">
                    <div className="w-full bg-secondary rounded-t-lg relative group">
                      <div 
                        className="absolute bottom-0 w-full bg-gradient-to-t from-primary to-primary/60 rounded-t-lg transition-all duration-300 group-hover:from-primary/80 group-hover:to-primary/40"
                        style={{ height: `${(day.hours / maxHours) * 100}%` }}
                      />
                      <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                        {day.hours}h
                      </div>
                    </div>
                    <span className="text-xs text-muted-foreground mt-2">{day.day}</span>
                  </div>
                ))}
              </div>
              <div className="flex justify-between text-sm">
                <div className="flex items-center text-muted-foreground">
                  <Clock className="w-4 h-4 mr-1" />
                  <span>Total: {weeklyActivity.reduce((acc, d) => acc + d.hours, 0).toFixed(1)}h</span>
                </div>
                <div className="flex items-center text-muted-foreground">
                  <CheckCircle className="w-4 h-4 mr-1" />
                  <span>Completed: {weeklyActivity.reduce((acc, d) => acc + d.completed, 0)} tasks</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Next Recommended Action */}
        <Card>
          <CardHeader>
            <CardTitle>Next Action</CardTitle>
            <CardDescription>Based on your learning path</CardDescription>
          </CardHeader>
          <CardContent>
            {stats.nextAction ? (
              <div className="space-y-4">
                <div className="bg-gradient-to-br from-primary/10 to-primary/5 p-4 rounded-lg border border-primary/20">
                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white">
                      <Target className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-sm">{stats.nextAction.title}</h3>
                      <p className="text-xs text-muted-foreground mt-1">{stats.nextAction.reason}</p>
                    </div>
                  </div>
                </div>
                <Button 
                  className="w-full" 
                  onClick={() => navigate('/learning-path')}
                >
                  Continue Learning <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            ) : (
              <div className="text-center py-4">
                <Award className="w-12 h-12 text-muted-foreground mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">Path completed! Generate a new one.</p>
                <Button 
                  variant="outline" 
                  className="mt-3 w-full"
                  onClick={() => navigate('/recommendations')}
                >
                  Browse Recommendations
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>Your latest learning achievements and progress</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-start space-x-4 p-3 rounded-lg hover:bg-secondary/50 transition-colors">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${getActivityColor(activity.type)}`}>
                  {getActivityIcon(activity.type)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium text-sm">{activity.title}</h4>
                    <span className="text-xs text-muted-foreground">{activity.time}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{activity.description}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Jump to your most used features</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button 
              variant="outline" 
              className="h-20 flex flex-col items-center justify-center space-y-2"
              onClick={() => navigate('/learning-path')}
            >
              <Target className="w-6 h-6" />
              <span className="text-sm">My Path</span>
            </Button>
            <Button 
              variant="outline" 
              className="h-20 flex flex-col items-center justify-center space-y-2"
              onClick={() => navigate('/skills')}
            >
              <Award className="w-6 h-6" />
              <span className="text-sm">Skills</span>
            </Button>
            <Button 
              variant="outline" 
              className="h-20 flex flex-col items-center justify-center space-y-2"
              onClick={() => navigate('/recommendations')}
            >
              <BookOpen className="w-6 h-6" />
              <span className="text-sm">Recommend</span>
            </Button>
            <Button 
              variant="outline" 
              className="h-20 flex flex-col items-center justify-center space-y-2"
              onClick={() => navigate('/assistant')}
            >
              <Zap className="w-6 h-6" />
              <span className="text-sm">AI Assistant</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

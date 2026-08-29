import React, { useState, ReactElement } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../components/ui/tabs';
import { Modal } from '../components/ui/modal';
import { Alert } from '../components/ui/alert';
import { User, Mail, Calendar, Trophy, Target, Flame, Settings, Bell, Shield, Save, Camera, Edit2, Award, CheckCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  earnedDate: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

interface UserStats {
  totalLearningHours: number;
  coursesCompleted: number;
  skillsMastered: number;
  currentStreak: number;
  longestStreak: number;
  joinDate: string;
}

export default function Profile() {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [showAchievementModal, setShowAchievementModal] = useState(false);
  const [selectedAchievement, setSelectedAchievement] = useState<Achievement | null>(null);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    bio: 'Passionate learner focused on full-stack development and AI.',
    location: 'San Francisco, CA',
    website: '',
    github: '',
    linkedin: ''
  });

  const [settings, setSettings] = useState({
    emailNotifications: true,
    pushNotifications: false,
    weeklyReport: true,
    publicProfile: true,
    darkMode: false
  });

  const mockAchievements: Achievement[] = [
    {
      id: '1',
      title: 'First Steps',
      description: 'Complete your first learning module',
      icon: '🎯',
      earnedDate: '2026-08-15',
      rarity: 'common'
    },
    {
      id: '2',
      title: 'Week Warrior',
      description: 'Maintain a 7-day learning streak',
      icon: '🔥',
      earnedDate: '2026-08-20',
      rarity: 'rare'
    },
    {
      id: '3',
      title: 'Code Master',
      description: 'Complete 10 coding exercises',
      icon: '💻',
      earnedDate: '2026-08-22',
      rarity: 'rare'
    },
    {
      id: '4',
      title: 'Knowledge Seeker',
      description: 'Complete 5 courses',
      icon: '📚',
      earnedDate: '2026-08-25',
      rarity: 'epic'
    },
    {
      id: '5',
      title: 'AI Pioneer',
      description: 'Complete your first AI/ML course',
      icon: '🤖',
      earnedDate: '2026-08-27',
      rarity: 'epic'
    },
    {
      id: '6',
      title: 'Full Stack Hero',
      description: 'Master both frontend and backend skills',
      icon: '🚀',
      earnedDate: 'Not earned',
      rarity: 'legendary'
    }
  ];

  const userStats: UserStats = {
    totalLearningHours: 127,
    coursesCompleted: 8,
    skillsMastered: 5,
    currentStreak: 12,
    longestStreak: 21,
    joinDate: '2026-07-15'
  };

  const handleSave = () => {
    setIsEditing(false);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const getRarityColor = (rarity: string): string => {
    switch (rarity) {
      case 'common': return 'bg-gray-100 border-gray-300';
      case 'rare': return 'bg-blue-100 border-blue-300';
      case 'epic': return 'bg-purple-100 border-purple-300';
      case 'legendary': return 'bg-yellow-100 border-yellow-300';
      default: return 'bg-gray-100 border-gray-300';
    }
  };

  const getRarityBadge = (rarity: string): ReactElement => {
    switch (rarity) {
      case 'common': return <Badge variant="secondary">Common</Badge>;
      case 'rare': return <Badge variant="default">Rare</Badge>;
      case 'epic': return <Badge variant="outline" className="border-purple-500 text-purple-700">Epic</Badge>;
      case 'legendary': return <Badge variant="outline" className="border-yellow-500 text-yellow-700">Legendary</Badge>;
      default: return <Badge variant="secondary">{rarity}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Profile</h1>
        <p className="text-muted-foreground mt-2">Manage your account and view your achievements</p>
      </div>

      {saveSuccess && (
        <Alert variant="success" title="Success" onClose={() => setSaveSuccess(false)}>
          Your profile has been updated successfully!
        </Alert>
      )}

      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="achievements">Achievements</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-6">
          <div className="grid gap-6 md:grid-cols-3">
            {/* Profile Card */}
            <Card className="md:col-span-1">
              <CardHeader>
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-white text-2xl font-bold">
                      {user?.name?.charAt(0).toUpperCase()}
                    </div>
                    <button className="absolute bottom-0 right-0 p-1 bg-background rounded-full border hover:bg-secondary">
                      <Camera className="w-4 h-4" />
                    </button>
                  </div>
                  <div>
                    <CardTitle>{user?.name}</CardTitle>
                    <CardDescription>{user?.email}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center space-x-2 text-sm">
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                    <span className="text-muted-foreground">Joined {userStats.joinDate}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <Flame className="w-4 h-4 text-orange-500" />
                    <span className="font-medium">{userStats.currentStreak} day streak</span>
                  </div>
                  <Button 
                    className="w-full" 
                    variant="outline"
                    onClick={() => setIsEditing(!isEditing)}
                  >
                    <Edit2 className="w-4 h-4 mr-2" />
                    {isEditing ? 'Cancel Edit' : 'Edit Profile'}
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Stats Card */}
            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle>Learning Statistics</CardTitle>
                <CardDescription>Your progress at a glance</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Target className="w-5 h-5 text-primary" />
                      <span className="text-sm text-muted-foreground">Total Hours</span>
                    </div>
                    <p className="text-2xl font-bold">{userStats.totalLearningHours}h</p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="w-5 h-5 text-green-500" />
                      <span className="text-sm text-muted-foreground">Completed</span>
                    </div>
                    <p className="text-2xl font-bold">{userStats.coursesCompleted}</p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Award className="w-5 h-5 text-yellow-500" />
                      <span className="text-sm text-muted-foreground">Skills</span>
                    </div>
                    <p className="text-2xl font-bold">{userStats.skillsMastered}</p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Flame className="w-5 h-5 text-orange-500" />
                      <span className="text-sm text-muted-foreground">Best Streak</span>
                    </div>
                    <p className="text-2xl font-bold">{userStats.longestStreak}d</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Edit Form (shown when editing) */}
            {isEditing && (
              <Card className="md:col-span-3">
                <CardHeader>
                  <CardTitle>Edit Profile</CardTitle>
                  <CardDescription>Update your personal information</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2 md:col-span-2">
                      <Label htmlFor="bio">Bio</Label>
                      <textarea
                        id="bio"
                        className="w-full border p-2 rounded bg-background min-h-[100px]"
                        value={formData.bio}
                        onChange={(e) => setFormData({...formData, bio: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="location">Location</Label>
                      <Input
                        id="location"
                        value={formData.location}
                        onChange={(e) => setFormData({...formData, location: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="website">Website</Label>
                      <Input
                        id="website"
                        value={formData.website}
                        onChange={(e) => setFormData({...formData, website: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="github">GitHub</Label>
                      <Input
                        id="github"
                        value={formData.github}
                        onChange={(e) => setFormData({...formData, github: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="linkedin">LinkedIn</Label>
                      <Input
                        id="linkedin"
                        value={formData.linkedin}
                        onChange={(e) => setFormData({...formData, linkedin: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="flex justify-end mt-4">
                    <Button onClick={handleSave}>
                      <Save className="w-4 h-4 mr-2" />
                      Save Changes
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>

        <TabsContent value="achievements" className="mt-6">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {mockAchievements.map((achievement) => (
              <Card 
                key={achievement.id} 
                className={`hover:shadow-lg transition-shadow cursor-pointer ${getRarityColor(achievement.rarity)}`}
                onClick={() => {
                  setSelectedAchievement(achievement);
                  setShowAchievementModal(true);
                }}
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="text-4xl">{achievement.icon}</div>
                    {getRarityBadge(achievement.rarity)}
                  </div>
                  <CardTitle className="text-lg">{achievement.title}</CardTitle>
                  <CardDescription>{achievement.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">
                      {achievement.earnedDate === 'Not earned' ? 'Not earned yet' : `Earned ${achievement.earnedDate}`}
                    </span>
                    {achievement.earnedDate !== 'Not earned' && (
                      <CheckCircle className="w-5 h-5 text-green-500" />
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="settings" className="mt-6">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Bell className="w-5 h-5 mr-2" />
                  Notification Settings
                </CardTitle>
                <CardDescription>Manage how you receive notifications</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Email Notifications</p>
                    <p className="text-sm text-muted-foreground">Receive updates via email</p>
                  </div>
                  <button
                    onClick={() => setSettings({...settings, emailNotifications: !settings.emailNotifications})}
                    className={`w-12 h-6 rounded-full p-1 transition-colors ${
                      settings.emailNotifications ? 'bg-primary' : 'bg-secondary'
                    }`}
                  >
                    <div className={`w-4 h-4 rounded-full bg-white transition-transform ${
                      settings.emailNotifications ? 'translate-x-6' : 'translate-x-0'
                    }`} />
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Push Notifications</p>
                    <p className="text-sm text-muted-foreground">Receive push notifications</p>
                  </div>
                  <button
                    onClick={() => setSettings({...settings, pushNotifications: !settings.pushNotifications})}
                    className={`w-12 h-6 rounded-full p-1 transition-colors ${
                      settings.pushNotifications ? 'bg-primary' : 'bg-secondary'
                    }`}
                  >
                    <div className={`w-4 h-4 rounded-full bg-white transition-transform ${
                      settings.pushNotifications ? 'translate-x-6' : 'translate-x-0'
                    }`} />
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Weekly Progress Report</p>
                    <p className="text-sm text-muted-foreground">Get weekly learning summaries</p>
                  </div>
                  <button
                    onClick={() => setSettings({...settings, weeklyReport: !settings.weeklyReport})}
                    className={`w-12 h-6 rounded-full p-1 transition-colors ${
                      settings.weeklyReport ? 'bg-primary' : 'bg-secondary'
                    }`}
                  >
                    <div className={`w-4 h-4 rounded-full bg-white transition-transform ${
                      settings.weeklyReport ? 'translate-x-6' : 'translate-x-0'
                    }`} />
                  </button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <User className="w-5 h-5 mr-2" />
                  Privacy Settings
                </CardTitle>
                <CardDescription>Control your profile visibility</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Public Profile</p>
                    <p className="text-sm text-muted-foreground">Allow others to see your profile</p>
                  </div>
                  <button
                    onClick={() => setSettings({...settings, publicProfile: !settings.publicProfile})}
                    className={`w-12 h-6 rounded-full p-1 transition-colors ${
                      settings.publicProfile ? 'bg-primary' : 'bg-secondary'
                    }`}
                  >
                    <div className={`w-4 h-4 rounded-full bg-white transition-transform ${
                      settings.publicProfile ? 'translate-x-6' : 'translate-x-0'
                    }`} />
                  </button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Shield className="w-5 h-5 mr-2" />
                  Security
                </CardTitle>
                <CardDescription>Manage your account security</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button variant="outline" className="w-full">
                  Change Password
                </Button>
                <Button variant="outline" className="w-full">
                  Enable Two-Factor Authentication
                </Button>
              </CardContent>
            </Card>

            <div className="flex justify-end">
              <Button onClick={() => setSaveSuccess(true)}>
                <Save className="w-4 h-4 mr-2" />
                Save Settings
              </Button>
            </div>
          </div>
        </TabsContent>
      </Tabs>

      {/* Achievement Detail Modal */}
      <Modal
        isOpen={showAchievementModal}
        onClose={() => setShowAchievementModal(false)}
        title={selectedAchievement?.title}
        size="md"
      >
        {selectedAchievement && (
          <div className="text-center space-y-4">
            <div className="text-6xl">{selectedAchievement.icon}</div>
            <div className="space-y-2">
              <p className="text-lg">{selectedAchievement.description}</p>
              <div className="flex justify-center">
                {getRarityBadge(selectedAchievement.rarity)}
              </div>
              <p className="text-sm text-muted-foreground">
                {selectedAchievement.earnedDate === 'Not earned' 
                  ? 'This achievement has not been earned yet' 
                  : `Earned on ${selectedAchievement.earnedDate}`}
              </p>
            </div>
            {selectedAchievement.earnedDate !== 'Not earned' && (
              <div className="flex justify-center">
                <CheckCircle className="w-12 h-12 text-green-500" />
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}
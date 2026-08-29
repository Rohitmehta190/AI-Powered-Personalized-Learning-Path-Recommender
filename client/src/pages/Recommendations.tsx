import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../components/ui/tabs';
import { Search, Filter, Star, Clock, BookOpen, TrendingUp, Zap, Award } from 'lucide-react';

interface Recommendation {
  id: string;
  title: string;
  description: string;
  type: 'course' | 'article' | 'video' | 'project';
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  rating: number;
  tags: string[];
  relevanceScore: number;
  source: string;
  completed?: boolean;
}

export default function Recommendations() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [loading, setLoading] = useState(true);

  // Mock data - in production this would come from the API
  useEffect(() => {
    const mockRecommendations: Recommendation[] = [
      {
        id: '1',
        title: 'React - The Complete Guide',
        description: 'Master React from basics to advanced concepts including hooks, context, and performance optimization.',
        type: 'course',
        difficulty: 'Intermediate',
        duration: '42 hours',
        rating: 4.8,
        tags: ['React', 'Frontend', 'JavaScript'],
        relevanceScore: 95,
        source: 'Udemy',
        completed: false
      },
      {
        id: '2',
        title: 'TypeScript Fundamentals',
        description: 'Learn TypeScript from scratch and improve your JavaScript development with type safety.',
        type: 'course',
        difficulty: 'Beginner',
        duration: '12 hours',
        rating: 4.6,
        tags: ['TypeScript', 'JavaScript', 'Frontend'],
        relevanceScore: 88,
        source: 'Pluralsight',
        completed: false
      },
      {
        id: '3',
        title: 'Building RESTful APIs with Node.js',
        description: 'Create robust and scalable backend services using Node.js, Express, and best practices.',
        type: 'course',
        difficulty: 'Intermediate',
        duration: '28 hours',
        rating: 4.7,
        tags: ['Node.js', 'Backend', 'API'],
        relevanceScore: 82,
        source: 'Coursera',
        completed: false
      },
      {
        id: '4',
        title: 'Introduction to Machine Learning',
        description: 'Get started with ML concepts, algorithms, and practical implementations using Python.',
        type: 'course',
        difficulty: 'Beginner',
        duration: '35 hours',
        rating: 4.9,
        tags: ['Machine Learning', 'Python', 'AI'],
        relevanceScore: 75,
        source: 'edX',
        completed: false
      },
      {
        id: '5',
        title: 'Modern CSS: Flexbox and Grid',
        description: 'Master modern CSS layout techniques with practical examples and responsive design patterns.',
        type: 'article',
        difficulty: 'Beginner',
        duration: '2 hours',
        rating: 4.5,
        tags: ['CSS', 'Frontend', 'Design'],
        relevanceScore: 70,
        source: 'CSS-Tricks',
        completed: false
      },
      {
        id: '6',
        title: 'Build a Full-Stack E-commerce App',
        description: 'Practical project to build a complete e-commerce application with React, Node.js, and MongoDB.',
        type: 'project',
        difficulty: 'Advanced',
        duration: '60 hours',
        rating: 4.8,
        tags: ['Full Stack', 'React', 'Node.js', 'MongoDB'],
        relevanceScore: 65,
        source: 'YouTube',
        completed: false
      },
      {
        id: '7',
        title: 'Database Design Best Practices',
        description: 'Learn how to design efficient and scalable database schemas with normalization and indexing.',
        type: 'article',
        difficulty: 'Intermediate',
        duration: '4 hours',
        rating: 4.4,
        tags: ['Database', 'SQL', 'Backend'],
        relevanceScore: 60,
        source: 'Medium',
        completed: false
      },
      {
        id: '8',
        title: 'JavaScript Async Programming',
        description: 'Deep dive into promises, async/await, and handling asynchronous operations in JavaScript.',
        type: 'video',
        difficulty: 'Intermediate',
        duration: '8 hours',
        rating: 4.7,
        tags: ['JavaScript', 'Async', 'Frontend'],
        relevanceScore: 58,
        source: 'Frontend Masters',
        completed: false
      }
    ];

    setTimeout(() => {
      setRecommendations(mockRecommendations);
      setLoading(false);
    }, 1000);
  }, []);

  const filteredRecommendations = recommendations.filter(rec => {
    const matchesSearch = rec.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         rec.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         rec.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesCategory = selectedCategory === 'all' || rec.type === selectedCategory;
    const matchesDifficulty = selectedDifficulty === 'all' || rec.difficulty === selectedDifficulty;
    
    return matchesSearch && matchesCategory && matchesDifficulty;
  });

  const categories = [
    { value: 'all', label: 'All' },
    { value: 'course', label: 'Courses' },
    { value: 'article', label: 'Articles' },
    { value: 'video', label: 'Videos' },
    { value: 'project', label: 'Projects' }
  ];

  const difficulties = ['all', 'Beginner', 'Intermediate', 'Advanced'];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'course': return <BookOpen className="w-4 h-4" />;
      case 'article': return <BookOpen className="w-4 h-4" />;
      case 'video': return <Zap className="w-4 h-4" />;
      case 'project': return <Award className="w-4 h-4" />;
      default: return <BookOpen className="w-4 h-4" />;
    }
  };

  const getDifficultyColor = (difficulty: string): 'default' | 'success' | 'warning' | 'destructive' => {
    switch (difficulty) {
      case 'Beginner': return 'success';
      case 'Intermediate': return 'warning';
      case 'Advanced': return 'destructive';
      default: return 'default';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading recommendations...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Personalized Recommendations</h1>
        <p className="text-muted-foreground mt-2">Discover courses, articles, and projects tailored to your learning goals</p>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <Input
                placeholder="Search recommendations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-2 border rounded-lg bg-background"
              >
                {categories.map(cat => (
                  <option key={cat.value} value={cat.value}>{cat.label}</option>
                ))}
              </select>
              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="px-4 py-2 border rounded-lg bg-background"
              >
                {difficulties.map(diff => (
                  <option key={diff} value={diff}>{diff === 'all' ? 'All Levels' : diff}</option>
                ))}
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              <div>
                <p className="text-2xl font-bold">{filteredRecommendations.length}</p>
                <p className="text-xs text-muted-foreground">Total Matches</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Star className="w-5 h-5 text-yellow-500" />
              <div>
                <p className="text-2xl font-bold">4.7</p>
                <p className="text-xs text-muted-foreground">Avg Rating</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Clock className="w-5 h-5 text-blue-500" />
              <div>
                <p className="text-2xl font-bold">191h</p>
                <p className="text-xs text-muted-foreground">Total Duration</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Zap className="w-5 h-5 text-orange-500" />
              <div>
                <p className="text-2xl font-bold">85%</p>
                <p className="text-xs text-muted-foreground">Match Rate</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs for different views */}
      <Tabs defaultValue="recommended">
        <TabsList>
          <TabsTrigger value="recommended">Recommended for You</TabsTrigger>
          <TabsTrigger value="trending">Trending</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
        </TabsList>

        <TabsContent value="recommended" className="mt-6">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredRecommendations
              .sort((a, b) => b.relevanceScore - a.relevanceScore)
              .map((rec) => (
              <Card key={rec.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <Badge variant="outline" className="mb-2">
                      {getTypeIcon(rec.type)}
                      <span className="ml-1">{rec.type}</span>
                    </Badge>
                    <Badge variant={getDifficultyColor(rec.difficulty)}>
                      {rec.difficulty}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg">{rec.title}</CardTitle>
                  <CardDescription className="line-clamp-2">{rec.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                        <span className="font-medium">{rec.rating}</span>
                      </div>
                      <div className="flex items-center space-x-1 text-muted-foreground">
                        <Clock className="w-4 h-4" />
                        <span>{rec.duration}</span>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {rec.tags.slice(0, 3).map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex items-center justify-between pt-2">
                      <span className="text-xs text-muted-foreground">{rec.source}</span>
                      <div className="flex items-center space-x-1">
                        <div className="w-16 bg-secondary rounded-full h-1.5">
                          <div 
                            className="bg-primary h-1.5 rounded-full" 
                            style={{ width: `${rec.relevanceScore}%` }}
                          />
                        </div>
                        <span className="text-xs text-muted-foreground">{rec.relevanceScore}%</span>
                      </div>
                    </div>
                    <Button className="w-full mt-2" variant={rec.completed ? "outline" : "default"}>
                      {rec.completed ? 'Review' : 'Start Learning'}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="trending" className="mt-6">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredRecommendations
              .sort((a, b) => b.rating - a.rating)
              .slice(0, 6)
              .map((rec) => (
              <Card key={rec.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <Badge variant="outline" className="mb-2">
                      {getTypeIcon(rec.type)}
                      <span className="ml-1">{rec.type}</span>
                    </Badge>
                    <Badge variant={getDifficultyColor(rec.difficulty)}>
                      {rec.difficulty}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg">{rec.title}</CardTitle>
                  <CardDescription className="line-clamp-2">{rec.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                        <span className="font-medium">{rec.rating}</span>
                      </div>
                      <div className="flex items-center space-x-1 text-muted-foreground">
                        <Clock className="w-4 h-4" />
                        <span>{rec.duration}</span>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {rec.tags.slice(0, 3).map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    <Button className="w-full mt-2">Start Learning</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="completed" className="mt-6">
          <div className="text-center py-12">
            <Award className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">No completed courses yet</h3>
            <p className="text-muted-foreground mb-4">Start learning to track your progress here</p>
            <Button>Browse Recommendations</Button>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
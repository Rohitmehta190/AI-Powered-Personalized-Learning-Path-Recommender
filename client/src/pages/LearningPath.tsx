import React, { useEffect, useState, ReactElement } from 'react';
import api from '../services/api';
import { useNotifications } from '../context/NotificationContext';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Progress } from '../components/ui/progress';
import { CheckCircle, Circle, PlayCircle, Clock, Book, ChevronRight, Star, Award, Target, Zap } from 'lucide-react';

interface PathItem {
  id: string;
  type: string;
  title: string;
  description: string;
  milestone: string;
  estimatedHours: number;
  status: string;
  reason: string;
  difficulty?: 'Beginner' | 'Intermediate' | 'Advanced';
  prerequisites?: string[];
  resources?: number;
}

interface Path {
  title: string;
  description: string;
  items: PathItem[];
  totalEstimatedHours?: number;
  completionRate?: number;
}

export default function LearningPath() {
  const [path, setPath] = useState<Path | null>(null);
  const [loading, setLoading] = useState(true);
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());
  const { addNotification } = useNotifications();

  const fetchPath = async () => {
    try {
      const res = await api.get('/learning-path');
      setPath(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPath();
  }, []);

  const updateStatus = async (id: string, status: string) => {
    try {
      await api.put(`/learning-path/items/${id}/status`, { status });
      fetchPath();
      
      // Add notification based on status change
      if (status === 'In Progress') {
        addNotification({
          type: 'success',
          title: 'Started Learning',
          message: 'You have started a new learning module. Keep up the great work!',
          duration: 3000
        });
      } else if (status === 'Completed') {
        addNotification({
          type: 'success',
          title: 'Module Completed! 🎉',
          message: 'Congratulations! You have completed another learning module.',
          duration: 5000
        });
      }
    } catch (error) {
      console.error(error);
      addNotification({
        type: 'error',
        title: 'Update Failed',
        message: 'Failed to update status. Please try again.',
        duration: 3000
      });
    }
  };

  const toggleExpand = (id: string) => {
    setExpandedItems(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
        <p className="text-muted-foreground">Loading your learning path...</p>
      </div>
    </div>
  );

  if (!path) return (
    <div className="p-8 text-center flex flex-col items-center max-w-md mx-auto">
      <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center mb-6">
        <Target className="w-10 h-10 text-muted-foreground" />
      </div>
      <h2 className="text-2xl font-bold mb-4">No Learning Path Found</h2>
      <p className="text-muted-foreground mb-6">Complete your onboarding to generate a personalized learning path.</p>
      <Button onClick={() => window.location.href = '/onboarding'} className="w-full">
        Generate Learning Path
      </Button>
    </div>
  );

  const completedCount = path.items.filter(item => item.status === 'Completed').length;
  const inProgressCount = path.items.filter(item => item.status === 'In Progress').length;
  const totalCount = path.items.length;
  const progress = path.completionRate || Math.round((completedCount / totalCount) * 100);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed': return 'bg-green-500';
      case 'In Progress': return 'bg-blue-500';
      default: return 'bg-gray-300';
    }
  };

  const getDifficultyBadge = (difficulty?: string): ReactElement | null => {
    if (!difficulty) return null;
    switch (difficulty) {
      case 'Beginner': return <Badge variant="success">Beginner</Badge>;
      case 'Intermediate': return <Badge variant="warning">Intermediate</Badge>;
      case 'Advanced': return <Badge variant="destructive">Advanced</Badge>;
      default: return null;
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="space-y-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{path.title}</h1>
          <p className="text-muted-foreground mt-2">{path.description}</p>
        </div>
        
        {/* Progress Overview */}
        <Card className="bg-gradient-to-r from-primary/10 to-primary/5 border-primary/20">
          <CardContent className="p-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div>
                <div className="text-2xl font-bold">{progress}%</div>
                <div className="text-sm text-muted-foreground">Overall Progress</div>
                <Progress value={progress} className="mt-2" />
              </div>
              <div>
                <div className="text-2xl font-bold text-green-600">{completedCount}</div>
                <div className="text-sm text-muted-foreground">Completed</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-blue-600">{inProgressCount}</div>
                <div className="text-sm text-muted-foreground">In Progress</div>
              </div>
              <div>
                <div className="text-2xl font-bold">{path.totalEstimatedHours || path.items.reduce((acc, item) => acc + item.estimatedHours, 0)}h</div>
                <div className="text-sm text-muted-foreground">Total Hours</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Learning Path Timeline */}
      <div className="space-y-4">
        {path.items.map((item, index) => (
          <div key={item.id} className="relative">
            {/* Timeline Line */}
            {index < path.items.length - 1 && (
              <div className="absolute left-6 top-12 bottom-0 w-0.5 bg-gradient-to-b from-primary/50 to-border ml-4 md:ml-6" />
            )}
            
            <div className="flex items-start space-x-4">
              {/* Status Icon */}
              <div className="relative flex-shrink-0">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center border-4 ${getStatusColor(item.status)} bg-background shadow-lg`}>
                  {item.status === 'Completed' ? (
                    <CheckCircle className="w-6 h-6 text-white" />
                  ) : item.status === 'In Progress' ? (
                    <PlayCircle className="w-6 h-6 text-white" />
                  ) : (
                    <Circle className="w-6 h-6 text-gray-400" />
                  )}
                </div>
                {item.status === 'In Progress' && (
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-blue-500 rounded-full animate-pulse" />
                )}
              </div>

              {/* Content Card */}
              <Card className={`flex-1 hover:shadow-lg transition-all ${item.status === 'Completed' ? 'border-green-200 bg-green-50/50' : item.status === 'In Progress' ? 'border-blue-200 bg-blue-50/50' : ''}`}>
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="outline" className="text-xs">
                          {item.milestone}
                        </Badge>
                        {getDifficultyBadge(item.difficulty)}
                        {item.status === 'In Progress' && (
                          <Badge variant="default" className="text-xs">
                            <Zap className="w-3 h-3 mr-1" />
                            In Progress
                          </Badge>
                        )}
                      </div>
                      <CardTitle className="text-xl">{item.title}</CardTitle>
                      <CardDescription className="mt-1">{item.description}</CardDescription>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <Clock className="w-4 h-4" />
                      <span>{item.estimatedHours}h</span>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent>
                  <div className="space-y-4">
                    {/* Expandable Details */}
                    <div>
                      <button
                        onClick={() => toggleExpand(item.id)}
                        className="flex items-center text-sm text-primary hover:underline"
                      >
                        {expandedItems.has(item.id) ? 'Show less' : 'Show more details'}
                        <ChevronRight className={`w-4 h-4 ml-1 transition-transform ${expandedItems.has(item.id) ? 'rotate-90' : ''}`} />
                      </button>
                      
                      {expandedItems.has(item.id) && (
                        <div className="mt-3 space-y-3 p-4 bg-secondary/50 rounded-lg">
                          <div>
                            <p className="text-sm font-medium mb-1">Why this was recommended:</p>
                            <p className="text-sm text-muted-foreground">{item.reason}</p>
                          </div>
                          
                          {item.prerequisites && item.prerequisites.length > 0 && (
                            <div>
                              <p className="text-sm font-medium mb-1">Prerequisites:</p>
                              <div className="flex flex-wrap gap-1">
                                {item.prerequisites.map((prereq) => (
                                  <Badge key={prereq} variant="outline" className="text-xs">
                                    {prereq}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          )}
                          
                          {item.resources && (
                            <div className="flex items-center text-sm text-muted-foreground">
                              <Book className="w-4 h-4 mr-1" />
                              <span>{item.resources} learning resources available</span>
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex space-x-3">
                      {item.status === 'Not Started' && (
                        <>
                          <Button 
                            onClick={() => updateStatus(item.id, 'In Progress')}
                            className="flex-1"
                          >
                            <PlayCircle className="w-4 h-4 mr-2" />
                            Start Learning
                          </Button>
                          <Button 
                            variant="outline"
                            onClick={() => toggleExpand(item.id)}
                          >
                            Details
                          </Button>
                        </>
                      )}
                      
                      {item.status === 'In Progress' && (
                        <>
                          <Button 
                            onClick={() => updateStatus(item.id, 'Completed')}
                            className="flex-1"
                          >
                            <CheckCircle className="w-4 h-4 mr-2" />
                            Mark as Completed
                          </Button>
                          <Button 
                            variant="outline"
                            onClick={() => toggleExpand(item.id)}
                          >
                            Details
                          </Button>
                        </>
                      )}
                      
                      {item.status === 'Completed' && (
                        <div className="flex items-center space-x-2 text-green-600">
                          <CheckCircle className="w-5 h-5" />
                          <span className="font-medium">Completed</span>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => toggleExpand(item.id)}
                          >
                            Review
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        ))}
      </div>

      {/* Completion Celebration */}
      {progress === 100 && (
        <Card className="bg-gradient-to-r from-yellow-100 to-orange-100 border-yellow-300">
          <CardContent className="p-6 text-center">
            <Award className="w-16 h-16 text-yellow-600 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-yellow-800 mb-2">Congratulations! 🎉</h3>
            <p className="text-yellow-700 mb-4">You've completed your entire learning path!</p>
            <Button onClick={() => window.location.href = '/recommendations'}>
              Start a New Path
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

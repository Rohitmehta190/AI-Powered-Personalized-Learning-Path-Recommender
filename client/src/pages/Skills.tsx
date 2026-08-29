import React, { useState, useEffect, ReactElement } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Progress } from '../components/ui/progress';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../components/ui/tabs';
import { Input } from '../components/ui/input';
import { Search, TrendingUp, Award, Target, Plus, Filter, ChevronRight } from 'lucide-react';

interface Skill {
  id: string;
  name: string;
  category: string;
  level: number; // 0-100
  status: 'learning' | 'mastered' | 'not-started';
  lastPracticed: string;
  resourcesCount: number;
  inLearningPath: boolean;
  subSkills?: string[];
}

export default function Skills() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);

  // Mock data - in production this would come from the API
  useEffect(() => {
    const mockSkills: Skill[] = [
      {
        id: '1',
        name: 'React',
        category: 'Frontend',
        level: 75,
        status: 'learning',
        lastPracticed: '2 days ago',
        resourcesCount: 12,
        inLearningPath: true,
        subSkills: ['Hooks', 'Context', 'Redux', 'Testing']
      },
      {
        id: '2',
        name: 'TypeScript',
        category: 'Frontend',
        level: 60,
        status: 'learning',
        lastPracticed: '1 week ago',
        resourcesCount: 8,
        inLearningPath: true,
        subSkills: ['Types', 'Interfaces', 'Generics', 'Decorators']
      },
      {
        id: '3',
        name: 'Node.js',
        category: 'Backend',
        level: 45,
        status: 'learning',
        lastPracticed: '3 days ago',
        resourcesCount: 15,
        inLearningPath: true,
        subSkills: ['Express', 'REST APIs', 'Authentication', 'Database']
      },
      {
        id: '4',
        name: 'Python',
        category: 'Data Science',
        level: 80,
        status: 'mastered',
        lastPracticed: '1 day ago',
        resourcesCount: 20,
        inLearningPath: false,
        subSkills: ['Pandas', 'NumPy', 'Django', 'Flask']
      },
      {
        id: '5',
        name: 'SQL',
        category: 'Database',
        level: 90,
        status: 'mastered',
        lastPracticed: '5 days ago',
        resourcesCount: 10,
        inLearningPath: true,
        subSkills: ['Queries', 'Joins', 'Indexes', 'Optimization']
      },
      {
        id: '6',
        name: 'GraphQL',
        category: 'Backend',
        level: 20,
        status: 'not-started',
        lastPracticed: 'Never',
        resourcesCount: 6,
        inLearningPath: false,
        subSkills: ['Schema', 'Resolvers', 'Subscriptions', 'Apollo']
      },
      {
        id: '7',
        name: 'Docker',
        category: 'DevOps',
        level: 35,
        status: 'learning',
        lastPracticed: '2 weeks ago',
        resourcesCount: 9,
        inLearningPath: false,
        subSkills: ['Containers', 'Compose', 'Kubernetes', 'Registry']
      },
      {
        id: '8',
        name: 'Machine Learning',
        category: 'Data Science',
        level: 15,
        status: 'not-started',
        lastPracticed: 'Never',
        resourcesCount: 25,
        inLearningPath: true,
        subSkills: ['Regression', 'Classification', 'Neural Networks', 'TensorFlow']
      },
      {
        id: '9',
        name: 'CSS/Tailwind',
        category: 'Frontend',
        level: 85,
        status: 'mastered',
        lastPracticed: '1 day ago',
        resourcesCount: 14,
        inLearningPath: false,
        subSkills: ['Flexbox', 'Grid', 'Animations', 'Responsive']
      },
      {
        id: '10',
        name: 'Git',
        category: 'DevOps',
        level: 70,
        status: 'learning',
        lastPracticed: '4 days ago',
        resourcesCount: 5,
        inLearningPath: true,
        subSkills: ['Branching', 'Merging', 'Rebasing', 'GitHub Actions']
      }
    ];

    setTimeout(() => {
      setSkills(mockSkills);
      setLoading(false);
    }, 1000);
  }, []);

  const categories = ['all', 'Frontend', 'Backend', 'Data Science', 'Database', 'DevOps'];

  const filteredSkills = skills.filter(skill => {
    const matchesSearch = skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         skill.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         skill.subSkills?.some(sub => sub.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || skill.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getLevelColor = (level: number): 'default' | 'success' | 'warning' | 'destructive' => {
    if (level >= 80) return 'success';
    if (level >= 50) return 'warning';
    return 'default';
  };

  const getStatusBadge = (status: string): ReactElement => {
    switch (status) {
      case 'mastered': return <Badge variant="success">Mastered</Badge>;
      case 'learning': return <Badge variant="warning">Learning</Badge>;
      case 'not-started': return <Badge variant="secondary">Not Started</Badge>;
      default: return <Badge variant="default">{status}</Badge>;
    }
  };

  const stats = {
    total: skills.length,
    mastered: skills.filter(s => s.status === 'mastered').length,
    learning: skills.filter(s => s.status === 'learning').length,
    avgLevel: Math.round(skills.reduce((acc, s) => acc + s.level, 0) / skills.length)
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading skills...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Skills Dashboard</h1>
        <p className="text-muted-foreground mt-2">Track your progress and master new technologies</p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Target className="w-5 h-5 text-primary" />
              <div>
                <p className="text-2xl font-bold">{stats.total}</p>
                <p className="text-xs text-muted-foreground">Total Skills</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Award className="w-5 h-5 text-green-500" />
              <div>
                <p className="text-2xl font-bold">{stats.mastered}</p>
                <p className="text-xs text-muted-foreground">Mastered</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-yellow-500" />
              <div>
                <p className="text-2xl font-bold">{stats.learning}</p>
                <p className="text-xs text-muted-foreground">In Progress</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-blue-500" />
              <div>
                <p className="text-2xl font-bold">{stats.avgLevel}%</p>
                <p className="text-xs text-muted-foreground">Avg Level</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <Input
                placeholder="Search skills..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              {categories.map(category => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                >
                  {category === 'all' ? 'All' : category}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Skills Tabs */}
      <Tabs defaultValue="all-skills">
        <TabsList>
          <TabsTrigger value="all-skills">All Skills</TabsTrigger>
          <TabsTrigger value="in-path">In Learning Path</TabsTrigger>
          <TabsTrigger value="mastered">Mastered</TabsTrigger>
          <TabsTrigger value="to-learn">To Learn</TabsTrigger>
        </TabsList>

        <TabsContent value="all-skills" className="mt-6">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredSkills.map((skill) => (
              <Card key={skill.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{skill.name}</CardTitle>
                      <CardDescription className="text-sm">{skill.category}</CardDescription>
                    </div>
                    {getStatusBadge(skill.status)}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-muted-foreground">Proficiency</span>
                        <span className="font-medium">{skill.level}%</span>
                      </div>
                      <Progress value={skill.level} variant={getLevelColor(skill.level)} />
                    </div>
                    
                    {skill.subSkills && skill.subSkills.length > 0 && (
                      <div>
                        <p className="text-xs text-muted-foreground mb-2">Sub-skills:</p>
                        <div className="flex flex-wrap gap-1">
                          {skill.subSkills.slice(0, 4).map((sub) => (
                            <Badge key={sub} variant="outline" className="text-xs">
                              {sub}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <span>Last practiced: {skill.lastPracticed}</span>
                      <span>{skill.resourcesCount} resources</span>
                    </div>

                    {skill.inLearningPath && (
                      <Badge variant="secondary" className="w-full justify-center">
                        In Your Learning Path
                      </Badge>
                    )}

                    <Button className="w-full" variant="outline">
                      View Details <ChevronRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="in-path" className="mt-6">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredSkills.filter(s => s.inLearningPath).map((skill) => (
              <Card key={skill.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{skill.name}</CardTitle>
                      <CardDescription className="text-sm">{skill.category}</CardDescription>
                    </div>
                    {getStatusBadge(skill.status)}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-muted-foreground">Proficiency</span>
                        <span className="font-medium">{skill.level}%</span>
                      </div>
                      <Progress value={skill.level} variant={getLevelColor(skill.level)} />
                    </div>
                    <Button className="w-full">
                      Continue Learning
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="mastered" className="mt-6">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredSkills.filter(s => s.status === 'mastered').map((skill) => (
              <Card key={skill.id} className="hover:shadow-lg transition-shadow border-green-200">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{skill.name}</CardTitle>
                      <CardDescription className="text-sm">{skill.category}</CardDescription>
                    </div>
                    <Badge variant="success">Mastered</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-muted-foreground">Proficiency</span>
                        <span className="font-medium">{skill.level}%</span>
                      </div>
                      <Progress value={skill.level} variant="success" />
                    </div>
                    <Button className="w-full" variant="outline">
                      Review Skills
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="to-learn" className="mt-6">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredSkills.filter(s => s.status === 'not-started').map((skill) => (
              <Card key={skill.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{skill.name}</CardTitle>
                      <CardDescription className="text-sm">{skill.category}</CardDescription>
                    </div>
                    <Badge variant="secondary">Not Started</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-muted-foreground">Proficiency</span>
                        <span className="font-medium">{skill.level}%</span>
                      </div>
                      <Progress value={skill.level} variant="default" />
                    </div>
                    <div className="flex gap-2">
                      <Button className="flex-1">Start Learning</Button>
                      <Button variant="outline" size="icon">
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
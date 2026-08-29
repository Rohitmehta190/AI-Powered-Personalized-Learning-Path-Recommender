import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '../components/ui/card';

export default function Onboarding() {
  const [step, setStep] = useState(1);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    occupation: '',
    experienceLevel: 'Beginner',
    interests: [] as string[],
    goal: '',
    skills: [] as string[],
    learningPreferences: [] as string[],
    weeklyHours: 10,
    targetDuration: 12
  });

  const handleNext = () => setStep(s => s + 1);
  const handleBack = () => setStep(s => s - 1);

  const toggleArrayItem = (field: 'interests' | 'skills' | 'learningPreferences', item: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].includes(item) 
        ? prev[field].filter(i => i !== item)
        : [...prev[field], item]
    }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await api.put('/profile', formData);
      await api.post('/learning-path/generate');
      navigate('/dashboard');
    } catch (error) {
      console.error(error);
      alert('Error creating profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <CardTitle>Welcome! Let's personalize your learning</CardTitle>
          <CardDescription>Step {step} of 5</CardDescription>
        </CardHeader>
        <CardContent>
          {step === 1 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>What is your current occupation or student status?</Label>
                <Input 
                  value={formData.occupation} 
                  onChange={e => setFormData({...formData, occupation: e.target.value})}
                  placeholder="e.g. University Student, Retail Worker"
                />
              </div>
              <div className="space-y-2">
                <Label>What is your current tech experience level?</Label>
                <select 
                  className="w-full border p-2 rounded bg-background"
                  value={formData.experienceLevel}
                  onChange={e => setFormData({...formData, experienceLevel: e.target.value})}
                >
                  <option value="Beginner">Beginner - Little to no experience</option>
                  <option value="Intermediate">Intermediate - Some coding experience</option>
                  <option value="Advanced">Advanced - Comfortable building applications</option>
                </select>
              </div>
            </div>
          )}
          
          {step === 2 && (
            <div className="space-y-4">
              <Label>What is your main learning goal?</Label>
              <textarea 
                className="w-full border p-2 rounded bg-background min-h-[100px]"
                placeholder="I want to become a full-stack developer and get a software engineering job."
                value={formData.goal}
                onChange={e => setFormData({...formData, goal: e.target.value})}
              />
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <Label>Select your interests (Choose multiple)</Label>
              <div className="flex flex-wrap gap-2">
                {['Web Development', 'Data Science', 'AI/ML', 'Cybersecurity', 'Mobile Development', 'UI/UX'].map(interest => (
                  <Button 
                    key={interest}
                    type="button"
                    variant={formData.interests.includes(interest) ? 'default' : 'outline'}
                    onClick={() => toggleArrayItem('interests', interest)}
                  >
                    {interest}
                  </Button>
                ))}
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4">
              <Label>What skills do you already have? (Select if any)</Label>
              <div className="flex flex-wrap gap-2">
                {['HTML', 'CSS', 'JavaScript', 'Python', 'Java', 'SQL', 'Git', 'React', 'Node.js'].map(skill => (
                  <Button 
                    key={skill}
                    type="button"
                    variant={formData.skills.includes(skill) ? 'default' : 'outline'}
                    onClick={() => toggleArrayItem('skills', skill)}
                  >
                    {skill}
                  </Button>
                ))}
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>How do you prefer to learn?</Label>
                <div className="flex flex-wrap gap-2">
                  {['Videos', 'Articles', 'Coding practice', 'Projects', 'Quizzes', 'Interactive exercises'].map(pref => (
                    <Button 
                      key={pref}
                      type="button"
                      variant={formData.learningPreferences.includes(pref) ? 'default' : 'outline'}
                      onClick={() => toggleArrayItem('learningPreferences', pref)}
                    >
                      {pref}
                    </Button>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Hours per week</Label>
                  <Input 
                    type="number" 
                    value={formData.weeklyHours}
                    onChange={e => setFormData({...formData, weeklyHours: parseInt(e.target.value) || 0})}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Target duration (weeks)</Label>
                  <Input 
                    type="number" 
                    value={formData.targetDuration}
                    onChange={e => setFormData({...formData, targetDuration: parseInt(e.target.value) || 0})}
                  />
                </div>
              </div>
            </div>
          )}
        </CardContent>
        <CardFooter className="flex justify-between">
          <Button variant="outline" onClick={handleBack} disabled={step === 1}>Back</Button>
          {step < 5 ? (
            <Button onClick={handleNext} disabled={step === 2 && !formData.goal}>Next</Button>
          ) : (
            <Button onClick={handleSubmit} disabled={loading || (step === 5 && formData.learningPreferences.length === 0)}>
              {loading ? 'Generating...' : 'Generate My Learning Path'}
            </Button>
          )}
        </CardFooter>
      </Card>
    </div>
  );
}

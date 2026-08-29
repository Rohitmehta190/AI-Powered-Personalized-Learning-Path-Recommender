import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Compass, Target, LineChart, Sparkles, ArrowRight, CheckCircle, Users, Zap, Shield } from 'lucide-react';

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 flex flex-col">
      <header className="container mx-auto px-6 py-4 flex justify-between items-center border-b bg-background/50 backdrop-blur-sm">
        <div className="text-2xl font-bold text-primary flex items-center animate-pulse">
          <Sparkles className="mr-2" /> LearnAI
        </div>
        <nav className="space-x-4">
          <Link to="/login"><Button variant="ghost" className="hover:bg-primary/10">Login</Button></Link>
          <Link to="/register"><Button className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70">Get Started</Button></Link>
        </nav>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="container mx-auto px-6 py-24 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-primary/5 animate-gradient-x" />
          <div className="relative z-10">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6 animate-fade-in">
              <Sparkles className="w-4 h-4 mr-2" />
              AI-Powered Learning Platform
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 text-foreground animate-slide-up">
              Your Learning Journey, <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/60">Powered by AI</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-slide-up" style={{ animationDelay: '0.2s' }}>
              Discover exactly what to learn next with a personalized roadmap built around your goals, skills, interests, and progress.
            </p>
            <div className="flex justify-center space-x-4 animate-slide-up" style={{ animationDelay: '0.4s' }}>
              <Link to="/register">
                <Button size="lg" className="px-8 text-lg bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 shadow-lg hover:shadow-xl transition-all hover-lift">
                  Create My Learning Path <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link to="/login">
                <Button size="lg" variant="outline" className="px-8 text-lg border-2 hover:bg-primary/10 transition-all hover-lift">
                  Explore Demo
                </Button>
              </Link>
            </div>
            
            {/* Stats */}
            <div className="mt-16 grid grid-cols-3 gap-8 max-w-3xl mx-auto animate-fade-in" style={{ animationDelay: '0.6s' }}>
              <div className="hover-lift">
                <div className="text-3xl font-bold text-primary">10K+</div>
                <div className="text-sm text-muted-foreground">Active Learners</div>
              </div>
              <div className="hover-lift">
                <div className="text-3xl font-bold text-primary">500+</div>
                <div className="text-sm text-muted-foreground">Learning Paths</div>
              </div>
              <div className="hover-lift">
                <div className="text-3xl font-bold text-primary">95%</div>
                <div className="text-sm text-muted-foreground">Success Rate</div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="bg-gradient-to-b from-secondary/20 to-secondary/30 py-24">
          <div className="container mx-auto px-6">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">How It Works</h2>
            <p className="text-muted-foreground text-center mb-16 max-w-2xl mx-auto">Three simple steps to transform your learning journey</p>
            
            <div className="grid md:grid-cols-3 gap-12 text-center">
              <div className="flex flex-col items-center group hover:transform hover:scale-105 transition-all duration-300">
                <div className="w-20 h-20 bg-gradient-to-br from-primary to-primary/60 text-white rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:shadow-xl transition-shadow">
                  <Target size={36} />
                </div>
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-bold mb-4">1</div>
                <h3 className="text-xl font-bold mb-3">Tell us your goal</h3>
                <p className="text-muted-foreground">Build your learner profile, share your current skills, and set your ultimate career target.</p>
              </div>
              <div className="flex flex-col items-center group hover:transform hover:scale-105 transition-all duration-300">
                <div className="w-20 h-20 bg-gradient-to-br from-primary to-primary/60 text-white rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:shadow-xl transition-shadow">
                  <Compass size={36} />
                </div>
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-bold mb-4">2</div>
                <h3 className="text-xl font-bold mb-3">Discover skill gaps</h3>
                <p className="text-muted-foreground">Our AI analyzes your profile against your goal and identifies exactly what you need to learn.</p>
              </div>
              <div className="flex flex-col items-center group hover:transform hover:scale-105 transition-all duration-300">
                <div className="w-20 h-20 bg-gradient-to-br from-primary to-primary/60 text-white rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:shadow-xl transition-shadow">
                  <LineChart size={36} />
                </div>
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-bold mb-4">3</div>
                <h3 className="text-xl font-bold mb-3">Get your roadmap</h3>
                <p className="text-muted-foreground">Follow a personalized, adaptive learning path and track your progress all the way to success.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-6">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Why Choose LearnAI?</h2>
            <p className="text-muted-foreground text-center mb-16 max-w-2xl mx-auto">Experience the future of personalized learning</p>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="p-6 rounded-xl bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/20 hover:border-primary/40 transition-colors">
                <Zap className="w-8 h-8 text-primary mb-4" />
                <h3 className="font-bold mb-2">AI-Powered</h3>
                <p className="text-sm text-muted-foreground">Smart recommendations based on your unique learning profile</p>
              </div>
              <div className="p-6 rounded-xl bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/20 hover:border-primary/40 transition-colors">
                <Users className="w-8 h-8 text-primary mb-4" />
                <h3 className="font-bold mb-2">Community</h3>
                <p className="text-sm text-muted-foreground">Join thousands of learners on similar paths</p>
              </div>
              <div className="p-6 rounded-xl bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/20 hover:border-primary/40 transition-colors">
                <LineChart className="w-8 h-8 text-primary mb-4" />
                <h3 className="font-bold mb-2">Progress Tracking</h3>
                <p className="text-sm text-muted-foreground">Visual insights into your learning journey</p>
              </div>
              <div className="p-6 rounded-xl bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/20 hover:border-primary/40 transition-colors">
                <Shield className="w-8 h-8 text-primary mb-4" />
                <h3 className="font-bold mb-2">Quality Content</h3>
                <p className="text-sm text-muted-foreground">Curated courses from top platforms</p>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-24 bg-gradient-to-b from-secondary/20 to-secondary/30">
          <div className="container mx-auto px-6">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">What Our Learners Say</h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-background p-6 rounded-xl shadow-lg">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-white font-bold mr-4">JD</div>
                  <div>
                    <div className="font-bold">John Doe</div>
                    <div className="text-sm text-muted-foreground">Software Engineer</div>
                  </div>
                </div>
                <p className="text-muted-foreground">"LearnAI helped me transition from marketing to software development in just 6 months. The personalized path was exactly what I needed."</p>
                <div className="flex mt-4">
                  {[...Array(5)].map((_, i) => (
                    <Sparkles key={i} className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                  ))}
                </div>
              </div>
              
              <div className="bg-background p-6 rounded-xl shadow-lg">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-white font-bold mr-4">SM</div>
                  <div>
                    <div className="font-bold">Sarah Miller</div>
                    <div className="text-sm text-muted-foreground">Data Scientist</div>
                  </div>
                </div>
                <p className="text-muted-foreground">"The AI recommendations are spot-on. I've learned more in the past 3 months than I did in the previous year of self-study."</p>
                <div className="flex mt-4">
                  {[...Array(5)].map((_, i) => (
                    <Sparkles key={i} className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                  ))}
                </div>
              </div>
              
              <div className="bg-background p-6 rounded-xl shadow-lg">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-white font-bold mr-4">MJ</div>
                  <div>
                    <div className="font-bold">Mike Johnson</div>
                    <div className="text-sm text-muted-foreground">Full Stack Developer</div>
                  </div>
                </div>
                <p className="text-muted-foreground">"The progress tracking keeps me motivated. I love seeing my skills grow and knowing exactly what to focus on next."</p>
                <div className="flex mt-4">
                  {[...Array(5)].map((_, i) => (
                    <Sparkles key={i} className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="container mx-auto px-6 py-24 text-center">
          <div className="max-w-3xl mx-auto bg-gradient-to-r from-primary to-primary/80 rounded-2xl p-12 text-white shadow-2xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Transform Your Learning?</h2>
            <p className="text-lg mb-8 opacity-90">Join thousands of learners who have already accelerated their career growth with AI-powered learning paths.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link to="/register">
                <Button size="lg" className="px-8 text-lg bg-white text-primary hover:bg-white/90">
                  Get Started Free <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link to="/login">
                <Button size="lg" variant="outline" className="px-8 text-lg border-white text-white hover:bg-white/10">
                  View Demo
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t py-8 text-center text-muted-foreground text-sm bg-background/50 backdrop-blur-sm">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p>© 2026 AI-Powered Learning Path Recommender. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-primary transition-colors">Privacy</a>
              <a href="#" className="hover:text-primary transition-colors">Terms</a>
              <a href="#" className="hover:text-primary transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

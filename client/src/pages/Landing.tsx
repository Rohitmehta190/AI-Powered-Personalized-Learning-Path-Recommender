import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Compass, Target, LineChart, Sparkles, ArrowRight, CheckCircle, Users, Zap, Shield, Star, TrendingUp } from 'lucide-react';

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50/30 flex flex-col">
      <header className="container mx-auto px-8 py-6 flex justify-between items-center border-b border-border/50 bg-white/70 backdrop-blur-xl">
        <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent font-display flex items-center">
          <Sparkles className="mr-3 w-8 h-8 text-blue-500" /> LearnAI
        </div>
        <nav className="space-x-4">
          <Link to="/login"><Button variant="ghost" className="font-medium hover:bg-blue-50">Login</Button></Link>
          <Link to="/register"><Button className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 shadow-lg shadow-blue-500/30 font-medium">Get Started</Button></Link>
        </nav>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="container mx-auto px-8 py-32 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-50/50 via-transparent to-blue-50/50" />
          <div className="relative z-10">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-sm font-semibold mb-8 animate-fade-in">
              <Sparkles className="w-4 h-4 mr-2" />
              AI-Powered Learning Platform
            </div>
            <h1 className="text-6xl md:text-7xl font-extrabold tracking-tight mb-8 text-foreground font-display leading-tight">
              Your Learning Journey, <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-400">Powered by AI</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed font-medium animate-slide-up" style={{ animationDelay: '0.2s' }}>
              Discover exactly what to learn next with a personalized roadmap built around your goals, skills, interests, and progress.
            </p>
            <div className="flex justify-center space-x-6 animate-slide-up" style={{ animationDelay: '0.4s' }}>
              <Link to="/register">
                <Button size="lg" className="px-10 text-lg bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 shadow-xl shadow-blue-500/30 hover:shadow-2xl hover:shadow-blue-500/40 transition-all duration-300 font-semibold h-14 rounded-2xl">
                  Create My Learning Path <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link to="/login">
                <Button size="lg" variant="outline" className="px-10 text-lg border-2 border-blue-200 hover:bg-blue-50 hover:border-blue-300 transition-all duration-300 font-semibold h-14 rounded-2xl">
                  Explore Demo
                </Button>
              </Link>
            </div>
            
            {/* Stats */}
            <div className="mt-20 grid grid-cols-3 gap-12 max-w-4xl mx-auto animate-fade-in" style={{ animationDelay: '0.6s' }}>
              <div className="hover-lift">
                <div className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent font-display">10K+</div>
                <div className="text-sm text-muted-foreground font-medium mt-2">Active Learners</div>
              </div>
              <div className="hover-lift">
                <div className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent font-display">500+</div>
                <div className="text-sm text-muted-foreground font-medium mt-2">Learning Paths</div>
              </div>
              <div className="hover-lift">
                <div className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent font-display">95%</div>
                <div className="text-sm text-muted-foreground font-medium mt-2">Success Rate</div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="bg-gradient-to-b from-blue-50/50 to-white py-32">
          <div className="container mx-auto px-8">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-6 font-display">How It Works</h2>
            <p className="text-muted-foreground text-center mb-20 max-w-2xl mx-auto text-lg font-medium">Three simple steps to transform your learning journey</p>
            
            <div className="grid md:grid-cols-3 gap-12 text-center">
              <div className="flex flex-col items-center group hover-lift">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-3xl flex items-center justify-center mb-8 shadow-xl shadow-blue-500/30 group-hover:shadow-2xl group-hover:shadow-blue-500/40 transition-all duration-300">
                  <Target size={40} />
                </div>
                <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold mb-6 shadow-lg shadow-blue-500/30">1</div>
                <h3 className="text-2xl font-bold mb-4 font-display">Tell us your goal</h3>
                <p className="text-muted-foreground text-lg leading-relaxed">Build your learner profile, share your current skills, and set your ultimate career target.</p>
              </div>
              <div className="flex flex-col items-center group hover-lift">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-3xl flex items-center justify-center mb-8 shadow-xl shadow-blue-500/30 group-hover:shadow-2xl group-hover:shadow-blue-500/40 transition-all duration-300">
                  <Compass size={40} />
                </div>
                <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold mb-6 shadow-lg shadow-blue-500/30">2</div>
                <h3 className="text-2xl font-bold mb-4 font-display">Discover skill gaps</h3>
                <p className="text-muted-foreground text-lg leading-relaxed">Our AI analyzes your profile against your goal and identifies exactly what you need to learn.</p>
              </div>
              <div className="flex flex-col items-center group hover-lift">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-3xl flex items-center justify-center mb-8 shadow-xl shadow-blue-500/30 group-hover:shadow-2xl group-hover:shadow-blue-500/40 transition-all duration-300">
                  <LineChart size={40} />
                </div>
                <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold mb-6 shadow-lg shadow-blue-500/30">3</div>
                <h3 className="text-2xl font-bold mb-4 font-display">Get your roadmap</h3>
                <p className="text-muted-foreground text-lg leading-relaxed">Follow a personalized, adaptive learning path and track your progress all the way to success.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-32 bg-white">
          <div className="container mx-auto px-8">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-6 font-display">Why Choose LearnAI?</h2>
            <p className="text-muted-foreground text-center mb-20 max-w-2xl mx-auto text-lg font-medium">Experience the future of personalized learning</p>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="p-8 rounded-3xl bg-gradient-to-br from-blue-50 to-blue-100/50 border border-blue-200 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300 hover-lift">
                <Zap className="w-12 h-12 text-blue-500 mb-6" />
                <h3 className="text-xl font-bold mb-3 font-display">AI-Powered</h3>
                <p className="text-muted-foreground leading-relaxed">Smart recommendations based on your unique learning profile</p>
              </div>
              <div className="p-8 rounded-3xl bg-gradient-to-br from-blue-50 to-blue-100/50 border border-blue-200 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300 hover-lift">
                <Users className="w-12 h-12 text-blue-500 mb-6" />
                <h3 className="text-xl font-bold mb-3 font-display">Community</h3>
                <p className="text-muted-foreground leading-relaxed">Join thousands of learners on similar paths</p>
              </div>
              <div className="p-8 rounded-3xl bg-gradient-to-br from-blue-50 to-blue-100/50 border border-blue-200 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300 hover-lift">
                <LineChart className="w-12 h-12 text-blue-500 mb-6" />
                <h3 className="text-xl font-bold mb-3 font-display">Progress Tracking</h3>
                <p className="text-muted-foreground leading-relaxed">Visual insights into your learning journey</p>
              </div>
              <div className="p-8 rounded-3xl bg-gradient-to-br from-blue-50 to-blue-100/50 border border-blue-200 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300 hover-lift">
                <Shield className="w-12 h-12 text-blue-500 mb-6" />
                <h3 className="text-xl font-bold mb-3 font-display">Quality Content</h3>
                <p className="text-muted-foreground leading-relaxed">Curated courses from top platforms</p>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-32 bg-gradient-to-b from-blue-50/50 to-white">
          <div className="container mx-auto px-8">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-20 font-display">What Our Learners Say</h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 hover-lift border border-blue-100">
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white font-bold text-xl mr-4 shadow-lg shadow-blue-500/30">JD</div>
                  <div>
                    <div className="font-bold text-lg">John Doe</div>
                    <div className="text-sm text-muted-foreground font-medium">Software Engineer</div>
                  </div>
                </div>
                <p className="text-muted-foreground text-lg leading-relaxed mb-6">"LearnAI helped me transition from marketing to software development in just 6 months. The personalized path was exactly what I needed."</p>
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                  ))}
                </div>
              </div>
              
              <div className="bg-white p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 hover-lift border border-blue-100">
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white font-bold text-xl mr-4 shadow-lg shadow-blue-500/30">SM</div>
                  <div>
                    <div className="font-bold text-lg">Sarah Miller</div>
                    <div className="text-sm text-muted-foreground font-medium">Data Scientist</div>
                  </div>
                </div>
                <p className="text-muted-foreground text-lg leading-relaxed mb-6">"The AI recommendations are spot-on. I've learned more in the past 3 months than I did in the previous year of self-study."</p>
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                  ))}
                </div>
              </div>
              
              <div className="bg-white p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 hover-lift border border-blue-100">
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white font-bold text-xl mr-4 shadow-lg shadow-blue-500/30">MJ</div>
                  <div>
                    <div className="font-bold text-lg">Mike Johnson</div>
                    <div className="text-sm text-muted-foreground font-medium">Full Stack Developer</div>
                  </div>
                </div>
                <p className="text-muted-foreground text-lg leading-relaxed mb-6">"The progress tracking keeps me motivated. I love seeing my skills grow and knowing exactly what to focus on next."</p>
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="container mx-auto px-8 py-32 text-center">
          <div className="max-w-4xl mx-auto bg-gradient-to-r from-blue-500 to-blue-600 rounded-3xl p-16 text-white shadow-2xl shadow-blue-500/30">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 font-display">Ready to Transform Your Learning?</h2>
            <p className="text-xl mb-10 opacity-90 font-medium leading-relaxed">Join thousands of learners who have already accelerated their career growth with AI-powered learning paths.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <Link to="/register">
                <Button size="lg" className="px-10 text-lg bg-white text-blue-600 hover:bg-blue-50 shadow-xl transition-all duration-300 font-semibold h-14 rounded-2xl">
                  Get Started Free <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link to="/login">
                <Button size="lg" variant="outline" className="px-10 text-lg border-2 border-white text-white hover:bg-white/10 transition-all duration-300 font-semibold h-14 rounded-2xl">
                  View Demo
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border/50 py-12 text-center text-muted-foreground text-sm bg-white/70 backdrop-blur-xl">
        <div className="container mx-auto px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="font-medium">© 2026 AI-Powered Learning Path Recommender. All rights reserved.</p>
            <div className="flex space-x-8 mt-6 md:mt-0">
              <a href="#" className="hover:text-blue-600 transition-colors font-medium">Privacy</a>
              <a href="#" className="hover:text-blue-600 transition-colors font-medium">Terms</a>
              <a href="#" className="hover:text-blue-600 transition-colors font-medium">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

import React from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, Compass, BookOpen, Map, MessageSquare, User, LogOut, Sparkles, Bell } from 'lucide-react';

export const MainLayout: React.FC = () => {
  const { logout, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { name: 'My Learning Path', icon: Map, path: '/learning-path' },
    { name: 'Recommendations', icon: Compass, path: '/recommendations' },
    { name: 'Skills', icon: BookOpen, path: '/skills' },
    { name: 'AI Assistant', icon: MessageSquare, path: '/assistant' },
    { name: 'Profile', icon: User, path: '/profile' },
  ];

  const isActivePath = (path: string) => location.pathname === path;

  return (
    <div className="flex h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50/30">
      {/* Sidebar */}
      <div className="w-72 border-r border-border/50 bg-white/80 backdrop-blur-xl flex flex-col shadow-xl">
        <div className="p-8 border-b border-border/50">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/30">
              <Sparkles className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent font-display">LearnAI</h1>
              <p className="text-xs text-muted-foreground font-medium tracking-wide">AI-POWERED LEARNING</p>
            </div>
          </div>
        </div>
        <nav className="flex-1 px-6 py-8 space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center space-x-3 px-5 py-3.5 rounded-2xl transition-all duration-300 group ${
                isActivePath(item.path)
                  ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg shadow-blue-500/25'
                  : 'text-muted-foreground hover:bg-blue-50 hover:text-blue-600'
              }`}
            >
              <item.icon className={`w-5 h-5 transition-transform duration-300 ${isActivePath(item.path) ? 'text-white' : 'group-hover:scale-110'}`} />
              <span className="font-medium">{item.name}</span>
            </Link>
          ))}
        </nav>
        <div className="p-6 border-t border-border/50">
          <button
            onClick={handleLogout}
            className="flex items-center space-x-3 px-5 py-3.5 w-full rounded-2xl hover:bg-red-50 text-red-600 transition-all duration-300 group"
          >
            <LogOut className="w-5 h-5 group-hover:scale-110 transition-transform" />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-20 border-b border-border/50 bg-white/70 backdrop-blur-xl flex items-center justify-between px-8 shadow-sm">
          <div className="flex items-center space-x-3">
            <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse shadow-lg shadow-green-500/50" />
            <span className="text-sm font-medium text-muted-foreground">Online</span>
          </div>
          <div className="flex items-center space-x-6">
            <button className="p-3 rounded-xl hover:bg-slate-100 transition-all duration-200 relative group">
              <Bell className="w-5 h-5 text-muted-foreground group-hover:text-blue-600 transition-colors" />
              <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 rounded-full shadow-lg shadow-red-500/50" />
            </button>
            <div className="flex items-center space-x-4 pl-6 border-l border-border/50">
              <div className="text-right">
                <p className="text-sm font-semibold text-foreground">{user?.name}</p>
                <p className="text-xs text-muted-foreground font-medium">Learner</p>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white font-bold shadow-lg shadow-blue-500/30">
                {user?.name?.charAt(0).toUpperCase()}
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto p-8">
          <div className="max-w-7xl mx-auto animate-fade-in">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

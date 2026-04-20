
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, User, Compass, Sparkles, Briefcase, ChevronRight, Users } from 'lucide-react';
import { useAuth } from './AuthContext';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user } = useAuth();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Tours', path: '/packages', icon: Compass },
    { name: 'AI Plan', path: '/ai-tools', icon: Sparkles },
    { name: 'Corporate', path: '/corporate', icon: Briefcase },
  ];

  if (user && (user.role === 'admin' || user.role === 'travel-expert')) {
    navLinks.push({ name: 'CRM', path: '/crm', icon: Users });
  }

  const isAuthPage = ['/login', '/team-login', '/register', '/forgot-password'].includes(location.pathname);
  if (isAuthPage) return null;

  const isHomePage = location.pathname === '/';
  const showScrolledStyle = isScrolled || !isHomePage;

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 px-4 md:px-8 ${
        showScrolledStyle 
          ? 'bg-white/90 backdrop-blur-2xl shadow-xl shadow-slate-200/20 py-4' 
          : 'bg-transparent py-6'
      } ${!isScrolled && !isHomePage ? 'bg-indigo-50/90 border-b border-indigo-100/50' : ''}`}>
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className={`w-8 h-8 md:w-10 md:h-10 rounded-xl flex items-center justify-center font-black text-lg md:text-xl transition-all duration-500 ${
              showScrolledStyle ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' : 'bg-white text-indigo-600 shadow-2xl'
            }`}>
              #
            </div>
            <span className={`text-xl md:text-2xl font-black tracking-tighter transition-colors duration-500 ${
              showScrolledStyle ? 'text-slate-900' : 'text-white'
            }`}>
              Hashtag<span className="text-indigo-500">Holidays</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-black uppercase tracking-widest transition-all hover:scale-105 active:scale-95 ${
                  showScrolledStyle ? 'text-slate-500 hover:text-indigo-600' : 'text-white/80 hover:text-white'
                }`}
              >
                {link.name}
              </Link>
            ))}
            
            <Link 
              to={user ? "/profile" : "/login"}
              className={`flex items-center gap-3 px-6 py-3 rounded-2xl font-black text-sm transition-all active:scale-95 shadow-2xl ${
                showScrolledStyle 
                  ? 'bg-slate-900 text-white hover:bg-indigo-600 shadow-slate-200' 
                  : 'bg-white text-slate-900 hover:bg-indigo-50 shadow-black/20'
              }`}
            >
              {user ? (
                <>
                  <div className="w-6 h-6 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center text-xs">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  {user.name.split(' ')[0]}
                </>
              ) : (
                <>
                  <User size={18} />
                  Login
                </>
              )}
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`md:hidden p-2 rounded-xl transition-colors ${
              showScrolledStyle ? 'bg-slate-100 text-slate-900' : 'bg-white/10 text-white backdrop-blur-md'
            }`}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[110] bg-white md:hidden animate-in fade-in duration-300">
          <div className="p-6 pt-24 space-y-8">
            <div className="space-y-4">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-4">Navigation</p>
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl group active:scale-95 transition-all"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-indigo-600 shadow-sm">
                      <link.icon size={20} />
                    </div>
                    <span className="font-black text-slate-900 uppercase tracking-widest text-sm">{link.name}</span>
                  </div>
                  <ChevronRight size={18} className="text-slate-300 group-hover:text-indigo-600 transition-colors" />
                </Link>
              ))}
            </div>

            <div className="pt-8 border-t border-slate-100">
              <Link
                to={user ? "/profile" : "/login"}
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-3 bg-indigo-600 text-white p-5 rounded-2xl font-black uppercase tracking-widest text-sm shadow-xl shadow-indigo-100 active:scale-95 transition-all"
              >
                {user ? <><User size={18} /> My Profile</> : <><User size={18} /> Login / Register</>}
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;

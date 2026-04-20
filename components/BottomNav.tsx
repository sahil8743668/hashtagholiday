
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Compass, Sparkles, MessageCircle } from 'lucide-react';

const BottomNav: React.FC = () => {
  const location = useLocation();

  const navItems = [
    { label: 'Home', path: '/', icon: Home },
    { label: 'Explore', path: '/packages', icon: Compass },
    { label: 'AI Plan', path: '/ai-tools', icon: Sparkles },
    { label: 'Expert', path: 'https://wa.me/yournumber', icon: MessageCircle, isExternal: true },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-[150] px-6 pb-6 pt-2 bg-gradient-to-t from-slate-50 to-transparent pointer-events-none">
      <div className="bg-white/95 backdrop-blur-2xl border border-slate-200/50 rounded-[2.5rem] shadow-[0_8px_40px_rgba(0,0,0,0.12)] flex justify-between items-center p-1.5 pointer-events-auto max-w-sm mx-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;

          if (item.isExternal) {
            return (
              <a
                key={item.label}
                href={item.path}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex flex-col items-center justify-center py-3 rounded-2xl text-slate-400 active:scale-95 transition-all"
              >
                <Icon size={18} />
                <span className="text-[9px] font-black mt-1 uppercase tracking-tighter">{item.label}</span>
              </a>
            );
          }

          return (
            <Link
              key={item.label}
              to={item.path}
              className={`flex-1 flex flex-col items-center justify-center py-3 rounded-[1.75rem] transition-all duration-500 active:scale-90 ${
                isActive ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-200' : 'text-slate-400'
              }`}
            >
              <Icon size={18} className={isActive ? 'animate-pulse' : ''} />
              <span className={`text-[9px] font-black mt-1 uppercase tracking-tighter ${isActive ? 'text-white' : ''}`}>
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default BottomNav;

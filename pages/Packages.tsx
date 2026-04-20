
import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FEATURED_PACKAGES } from '../constants';
import { PackageCard } from '../components/PackageCard';
// Fixed missing ArrowRight import
import { Globe, Map, Sparkles, Filter, Heart, Users, Briefcase, Camera, ArrowRight } from 'lucide-react';
import { PackageCategory } from '../types';

const Packages: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialType = searchParams.get('type') || 'All';
  const initialCat = searchParams.get('cat') || 'All';
  
  const [activeTab, setActiveTab] = useState(initialType);
  const [activeCategory, setActiveCategory] = useState(initialCat);
  
  const filteredPackages = FEATURED_PACKAGES.filter(pkg => {
    const typeMatch = activeTab === 'All' || (activeTab === 'Domestic' ? pkg.location.toLowerCase().includes('india') : !pkg.location.toLowerCase().includes('india'));
    const catMatch = activeCategory === 'All' || pkg.category === activeCategory;
    return typeMatch && catMatch;
  });

  const CATEGORIES = [
    { name: 'All', icon: Sparkles },
    { name: PackageCategory.HONEYMOON, icon: Heart },
    { name: PackageCategory.GROUP, icon: Users },
    { name: PackageCategory.LUXURY, icon: Camera },
    { name: PackageCategory.CORPORATE, icon: Briefcase },
  ];

  return (
    <div className="pt-24 md:pt-32 pb-32 md:pb-20 max-w-7xl mx-auto px-4">
      {/* Header */}
      <div className="text-center mb-3 md:mb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-[9px] font-bold uppercase tracking-widest mb-3">
          <Sparkles size={12} /> Curated Journeys
        </div>
        <h1 className="text-2xl md:text-5xl font-black text-slate-900 mb-2 tracking-tight">Our Premium Lands</h1>
        <p className="text-slate-400 text-[11px] md:text-base font-medium max-w-md mx-auto leading-relaxed">
          Handpicked luxury and offbeat experiences divided by borders, united by story.
        </p>
      </div>

      {/* Optimized Tab Controls */}
      <div className="sticky top-12 md:top-20 z-50 bg-slate-50/90 backdrop-blur-xl px-4 py-3 md:py-6 mb-6 border-b border-slate-200/50 rounded-2xl md:rounded-3xl shadow-sm">
        <div className="max-w-2xl mx-auto space-y-4">
          {/* Borders Filter - Smaller & Even */}
          <div className="bg-white/50 p-1 rounded-2xl border border-slate-100 flex items-center gap-1 shadow-sm overflow-hidden">
            {['All', 'Domestic', 'International'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl font-black text-[9px] uppercase tracking-widest transition-all ${
                  activeTab === tab 
                  ? 'bg-indigo-600 text-white shadow-md' 
                  : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* New Ways to Navigate - Categories Navigator */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide -mx-2 px-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.name}
                onClick={() => setActiveCategory(cat.name)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full border-2 whitespace-nowrap transition-all duration-300 ${
                  activeCategory === cat.name
                  ? 'bg-slate-900 border-slate-900 text-white shadow-lg'
                  : 'bg-white border-slate-100 text-slate-500 hover:border-indigo-200'
                }`}
              >
                <cat.icon size={12} className={activeCategory === cat.name ? 'text-indigo-400' : 'text-slate-300'} />
                <span className="font-black text-[9px] uppercase tracking-widest">{cat.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Package Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-10">
        {filteredPackages.length > 0 ? (
          filteredPackages.map(pkg => (
            <PackageCard key={pkg.id} pkg={pkg} />
          ))
        ) : (
          <div className="col-span-full py-20 text-center">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Filter className="text-slate-300" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">No matching lands found</h3>
            <button 
              onClick={() => { setActiveTab('All'); setActiveCategory('All'); }} 
              className="mt-4 text-indigo-600 font-black uppercase text-xs tracking-widest"
            >
              Reset View
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Packages;

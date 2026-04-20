
import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Calendar, Users, ChevronRight, TrendingUp, Sparkles, MessageCircle, ArrowRight, Wallet, Check, Search, Map, Zap, Globe, Compass, ChevronDown } from 'lucide-react';
import { FEATURED_PACKAGES, DESTINATIONS_DATA, CATEGORY_IMAGES } from '../constants';
import { PackageCard } from '../components/PackageCard';
import DestinationCard from '../components/DestinationCard';
import { PackageCategory } from '../types';

const Home: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedDate, setSelectedDate] = useState('');
  const [travelerType, setTravelerType] = useState('Couple');
  const [showTravelerDropdown, setShowTravelerDropdown] = useState(false);
  
  const suggestionRef = useRef<HTMLDivElement>(null);
  const travelerRef = useRef<HTMLDivElement>(null);
  const dateInputRef = useRef<HTMLInputElement>(null);

  const filteredDestinations = DESTINATIONS_DATA.filter(dest => 
    dest.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (suggestionRef.current && !suggestionRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
      if (travelerRef.current && !travelerRef.current.contains(event.target as Node)) {
        setShowTravelerDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const travelerOptions = ['Couple', 'Solo', 'Friends', 'Honeymoon', 'Family'];

  return (
    <div className="space-y-12 md:space-y-28 pb-32 md:pb-40 overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[75vh] md:min-h-[90vh] flex items-center justify-center pt-20 md:pt-20">
        <div className="absolute inset-0 z-0 bg-slate-900 overflow-hidden">
          <img 
            src="/images/background.webp" 
            className="w-full h-full object-cover brightness-[0.5] md:brightness-[0.6]" 
            alt="Luxury Travel"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-slate-50"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center text-white py-12">
          <h1 className="text-4xl sm:text-6xl md:text-8xl font-black mb-4 md:mb-8 leading-[1.1] tracking-tight">
            Curating Stories, <br />
            <span className="text-indigo-300">Not Just Holidays.</span>
          </h1>
          
          <p className="text-sm md:text-2xl text-white/90 max-w-2xl mx-auto mb-8 md:mb-12 font-medium leading-relaxed drop-shadow-lg px-4 opacity-90">
            Hand-crafted premium escapes for couples and curious souls.
          </p>

          {/* Restored Complete Search Bar */}
          <div className="relative z-[60] max-w-5xl mx-auto px-2">
            <div className="bg-white/95 backdrop-blur-xl p-1.5 md:p-3 rounded-[2rem] md:rounded-[3.5rem] shadow-2xl flex flex-col md:flex-row items-stretch gap-1 border border-white/20">
              
              {/* WHERE? Segment */}
              <div className="flex-1 relative" ref={suggestionRef}>
                <div className="flex items-center px-4 md:px-6 py-3 md:py-4 rounded-2xl md:rounded-[2.5rem] hover:bg-slate-50 transition-colors cursor-text group" onClick={() => setShowSuggestions(true)}>
                  <MapPin className="text-indigo-500 mr-3 shrink-0" size={20} />
                  <div className="text-left flex-1 min-w-0">
                    <span className="block text-[8px] font-black text-slate-400 uppercase tracking-tighter">Where?</span>
                    <input 
                      type="text" 
                      value={searchQuery} 
                      onChange={(e) => setSearchQuery(e.target.value)} 
                      onFocus={() => setShowSuggestions(true)} 
                      placeholder="Bali, Iceland..." 
                      className="bg-transparent border-none outline-none text-slate-800 font-bold placeholder:text-slate-300 w-full text-sm md:text-lg focus:ring-0 p-0" 
                    />
                  </div>
                </div>
                {showSuggestions && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-3xl shadow-2xl border border-slate-100 p-2 z-[70] overflow-hidden">
                    {filteredDestinations.slice(0, 4).map((dest, i) => (
                      <button key={i} onClick={() => { setSearchQuery(dest.name); setShowSuggestions(false); }} className="w-full text-left p-3 rounded-xl hover:bg-indigo-50 flex items-center gap-3 transition-all">
                        <MapPin size={16} className="text-indigo-400" />
                        <span className="font-bold text-slate-800 text-sm">{dest.name}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Divider (Desktop only) */}
              <div className="hidden md:block w-px h-10 bg-slate-100 self-center"></div>

              {/* WHEN? Segment */}
              <div className="flex-1 relative">
                <div className="flex items-center px-4 md:px-6 py-3 md:py-4 rounded-2xl md:rounded-[2.5rem] hover:bg-slate-50 transition-colors cursor-pointer group relative">
                  <Calendar className="text-indigo-500 mr-3 shrink-0" size={20} />
                  <div className="text-left flex-1">
                    <span className="block text-[8px] font-black text-slate-400 uppercase tracking-tighter">When?</span>
                    <span className={`block font-bold text-sm md:text-lg ${selectedDate ? 'text-slate-800' : 'text-slate-300'}`}>
                      {selectedDate ? new Date(selectedDate).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' }) : 'Select Date'}
                    </span>
                  </div>
                  <input 
                    type="date" 
                    ref={dateInputRef} 
                    onChange={(e) => setSelectedDate(e.target.value)} 
                    onClick={(e) => {
                      if ('showPicker' in HTMLInputElement.prototype) {
                        try { e.currentTarget.showPicker(); } catch (err) {}
                      }
                    }}
                    onFocus={(e) => {
                      if ('showPicker' in HTMLInputElement.prototype) {
                        try { e.currentTarget.showPicker(); } catch (err) {}
                      }
                    }}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-50 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:inset-0 [&::-webkit-calendar-picker-indicator]:w-full [&::-webkit-calendar-picker-indicator]:h-full [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:cursor-pointer" 
                  />
                </div>
              </div>

              {/* Divider (Desktop only) */}
              <div className="hidden md:block w-px h-10 bg-slate-100 self-center"></div>

              {/* WHO? Segment */}
              <div className="flex-1 relative" ref={travelerRef}>
                <div className="flex items-center px-4 md:px-6 py-3 md:py-4 rounded-2xl md:rounded-[2.5rem] hover:bg-slate-50 transition-colors cursor-pointer group" onClick={() => setShowTravelerDropdown(!showTravelerDropdown)}>
                  <Users className="text-indigo-500 mr-3 shrink-0" size={20} />
                  <div className="text-left flex-1">
                    <span className="block text-[8px] font-black text-slate-400 uppercase tracking-tighter">Who?</span>
                    <div className="flex items-center justify-between">
                      <span className="block font-bold text-sm md:text-lg text-slate-800">{travelerType}</span>
                      <ChevronDown size={14} className={`text-slate-300 transition-transform ${showTravelerDropdown ? 'rotate-180' : ''}`} />
                    </div>
                  </div>
                </div>
                {showTravelerDropdown && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-3xl shadow-2xl border border-slate-100 p-2 z-[70]">
                    {travelerOptions.map((opt) => (
                      <button 
                        key={opt} 
                        onClick={() => { setTravelerType(opt); setShowTravelerDropdown(false); }} 
                        className={`w-full text-left p-3 rounded-xl transition-all font-bold text-sm flex items-center justify-between ${travelerType === opt ? 'bg-indigo-50 text-indigo-600' : 'hover:bg-slate-50 text-slate-700'}`}
                      >
                        {opt}
                        {travelerType === opt && <Check size={14} />}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* BUTTON Segment */}
              <Link to="/packages" className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 md:px-12 md:py-4 rounded-2xl md:rounded-[2.5rem] font-black text-sm md:text-xl transition-all flex items-center justify-center gap-3 shadow-xl active:scale-95 group">
                Explore <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 1. Explore Destinations */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-6 md:mb-16">
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-600 block mb-2">Popular Lands</span>
          <h2 className="text-2xl md:text-5xl font-black text-slate-900 tracking-tight">Discover the World</h2>
        </div>
        
        <div className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-8 overflow-x-auto pb-4 -mx-4 px-4 md:mx-0 md:px-0 snap-x scrollbar-hide">
          {DESTINATIONS_DATA.map(dest => (
            <div key={dest.id} className="min-w-[160px] md:min-w-0 snap-center">
              <DestinationCard destination={dest} />
            </div>
          ))}
        </div>
      </section>

      {/* 2. Compact Group Departures Block */}
      <section className="bg-slate-900 py-12 md:py-32 rounded-[2rem] md:rounded-[5rem] mx-2 md:mx-6 overflow-hidden relative text-center">
        <div className="max-w-[95%] mx-auto px-4 md:px-12">
          <div className="mb-8 md:mb-20">
            <span className="text-indigo-400 font-black uppercase tracking-widest text-[10px] block mb-2">Group Tours</span>
            <h2 className="text-2xl md:text-6xl font-black text-white mb-4">Upcoming Tribes</h2>
            <Link to="/packages?cat=Group Tours" className="text-indigo-400 font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 hover:text-white transition-colors">
              View All Groups <ChevronRight size={14} />
            </Link>
          </div>
          
          <div className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-12 overflow-x-auto pb-4 -mx-4 px-4 md:-mx-20 md:px-20 snap-x scrollbar-hide">
            {FEATURED_PACKAGES.filter(p => p.category === PackageCategory.GROUP).map(pkg => (
              <div key={pkg.id} className="min-w-[320px] md:min-w-0 snap-center">
                <PackageCard pkg={pkg} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. International Segment */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col items-center mb-8 md:mb-16 text-center">
          <Globe className="text-indigo-600 mb-2" size={20} />
          <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Cross Borders</span>
          <h2 className="text-2xl md:text-5xl font-black text-slate-900 tracking-tight mb-4">International Escapes</h2>
          <Link to="/packages?type=International" className="bg-slate-100 text-slate-900 px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
            Explore All <ArrowRight size={12} />
          </Link>
        </div>
        <div className="flex md:grid md:grid-cols-3 gap-4 md:gap-10 overflow-x-auto pb-6 -mx-4 px-4 md:mx-0 md:px-0 snap-x scrollbar-hide">
          {FEATURED_PACKAGES.filter(p => !p.location.includes('India')).slice(0, 3).map(pkg => (
            <div key={pkg.id} className="min-w-[260px] md:min-w-0 snap-center">
               <PackageCard pkg={pkg} />
            </div>
          ))}
        </div>
      </section>

      {/* 4. Domestic Segment */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col items-center mb-8 md:mb-16 text-center">
          <Compass className="text-rose-500 mb-2" size={20} />
          <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Backpacking India</span>
          <h2 className="text-2xl md:text-5xl font-black text-slate-900 tracking-tight mb-4">Domestic Gems</h2>
          <Link to="/packages?type=Domestic" className="bg-slate-100 text-slate-900 px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
            Explore All <ArrowRight size={12} />
          </Link>
        </div>
        <div className="flex md:grid md:grid-cols-3 gap-4 md:gap-10 overflow-x-auto pb-6 -mx-4 px-4 md:mx-0 md:px-0 snap-x scrollbar-hide">
          {FEATURED_PACKAGES.filter(p => p.location.includes('India')).map(pkg => (
            <div key={pkg.id} className="min-w-[260px] md:min-w-0 snap-center">
              <PackageCard pkg={pkg} />
            </div>
          ))}
        </div>
      </section>

      {/* AI Planner CTA */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="bg-indigo-600 rounded-[2rem] md:rounded-[3rem] p-8 md:p-24 text-white text-center relative overflow-hidden">
          <div className="relative z-10 max-w-2xl mx-auto">
            <Sparkles className="mx-auto mb-4 md:mb-8 text-indigo-300 w-10 h-10 md:w-16 md:h-16" />
            <h2 className="text-2xl md:text-6xl font-black mb-4 md:mb-8">Need a Custom Itinerary?</h2>
            <p className="text-indigo-100 text-sm md:text-xl mb-8 md:mb-12 opacity-80 leading-relaxed">
              Get a personalized AI-powered travel plan that matches your land and your wallet in 10 seconds.
            </p>
            <Link to="/ai-tools" className="inline-flex items-center gap-3 bg-white text-indigo-600 px-10 py-4 md:px-14 md:py-6 rounded-2xl md:rounded-[2.5rem] font-black text-base md:text-2xl hover:bg-slate-900 hover:text-white transition-all shadow-2xl">
              Try AI Planner <Map size={24} />
            </Link>
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="bg-white border-t border-slate-100 pt-16 pb-40 md:pb-20 px-6">
        <div className="max-w-7xl mx-auto text-center space-y-12">
          <div>
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">#</div>
              <span className="text-xl font-black tracking-tighter text-slate-900">Hashtag<span className="text-indigo-600">Holidays</span></span>
            </div>
            <p className="text-slate-500 text-sm font-medium max-w-sm mx-auto leading-relaxed">
              Every trip is a chapter. Every land is a setting. Join our community of 50k+ travelers.
            </p>
          </div>
          
          <div className="flex justify-center gap-12 text-[10px] font-black uppercase tracking-widest text-slate-400">
             <Link to="/packages" className="hover:text-indigo-600">Tours</Link>
             <Link to="/ai-tools" className="hover:text-indigo-600">AI Plan</Link>
             <Link to="/corporate" className="hover:text-indigo-600">Offsites</Link>
          </div>

          <div className="pt-8 border-t border-slate-50 text-[9px] text-slate-300 font-bold uppercase tracking-[0.2em]">
            © 2024 Hashtag Holidays. All Rights Reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;

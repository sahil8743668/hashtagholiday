
import React, { useState, useRef } from 'react';
import { Sparkles, Map, Calculator, Wallet, Layout, Send, Loader2, CheckCircle2, ArrowRight } from 'lucide-react';
import { generateItinerary } from '../services/geminiService';
import { AIItineraryResponse } from '../types';
import BookingModal from '../components/BookingModal';

const AITools: React.FC = () => {
  const [activeTool, setActiveTool] = useState<'itinerary' | 'cost' | 'budget'>('itinerary');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AIItineraryResponse | null>(null);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  
  const [formData, setFormData] = useState({
    destination: '',
    duration: 5,
    theme: 'Luxury & Relaxation',
    budget: 'Premium (2L - 5L INR)'
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const data = await generateItinerary(formData);
    setResult(data);
    setLoading(false);
    // Scroll result into view
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleMobileStickyAction = () => {
    if (result) {
      setIsBookingModalOpen(true);
    } else {
      formRef.current?.requestSubmit();
    }
  };

  return (
    <div className="pt-24 md:pt-32 pb-32 md:pb-20 max-w-7xl mx-auto px-4">
      <div className="text-center mb-8 md:mb-16">
        <h1 className="text-3xl md:text-5xl font-black text-slate-900 mb-4 md:mb-6 leading-tight">Smart Travel Assistant</h1>
        <p className="text-slate-500 text-base md:text-xl max-w-2xl mx-auto font-light px-2">
          Use our AI-driven tools to plan, budget, and visualize your next luxury escape instantly.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12">
        {/* Tool Selector - Horizontal on mobile, vertical on desktop */}
        <div className="lg:col-span-3 flex flex-row lg:flex-col gap-2 md:gap-4 overflow-x-auto pb-2 lg:pb-0 scrollbar-hide">
          {[
            { id: 'itinerary', name: 'Itinerary', icon: Map },
            { id: 'cost', name: 'Costs', icon: Calculator },
            { id: 'budget', name: 'Budget', icon: Wallet },
          ].map((tool) => (
            <button
              key={tool.id}
              onClick={() => setActiveTool(tool.id as any)}
              className={`flex-1 lg:flex-none flex items-center justify-center lg:justify-start gap-3 md:gap-4 p-3 md:p-4 rounded-xl md:rounded-2xl border-2 transition-all min-w-[120px] whitespace-nowrap ${
                activeTool === tool.id 
                ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg md:shadow-xl shadow-indigo-100' 
                : 'bg-white border-slate-100 text-slate-600 hover:border-indigo-200'
              }`}
            >
              <tool.icon className="w-4 h-4 md:w-5 md:h-5" />
              <span className="font-bold text-xs md:text-base">{tool.name}</span>
            </button>
          ))}
        </div>

        {/* Main Interface */}
        <div className="lg:col-span-9 bg-white rounded-3xl md:rounded-[2.5rem] border border-slate-100 p-6 md:p-12 shadow-sm">
          {!result && !loading ? (
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6 md:space-y-8 max-w-2xl">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] md:text-sm font-black text-slate-700 uppercase tracking-widest">Destination</label>
                  <input 
                    type="text" 
                    required
                    value={formData.destination}
                    onChange={(e) => setFormData({...formData, destination: e.target.value})}
                    placeholder="e.g. Iceland" 
                    className="w-full bg-slate-50 border-none px-4 md:px-6 py-3 md:py-4 rounded-xl md:rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none text-slate-800 font-semibold text-sm md:text-base"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] md:text-sm font-black text-slate-700 uppercase tracking-widest">Duration (Days)</label>
                  <input 
                    type="number" 
                    min="1"
                    max="14"
                    value={formData.duration}
                    onChange={(e) => setFormData({...formData, duration: parseInt(e.target.value)})}
                    className="w-full bg-slate-50 border-none px-4 md:px-6 py-3 md:py-4 rounded-xl md:rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none text-slate-800 font-semibold text-sm md:text-base"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] md:text-sm font-black text-slate-700 uppercase tracking-widest">Theme</label>
                  <select 
                    value={formData.theme}
                    onChange={(e) => setFormData({...formData, theme: e.target.value})}
                    className="w-full bg-slate-50 border-none px-4 md:px-6 py-3 md:py-4 rounded-xl md:rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none text-slate-800 font-semibold appearance-none text-sm md:text-base"
                  >
                    <option>Luxury & Relaxation</option>
                    <option>Adventure & Offbeat</option>
                    <option>Culture & Heritage</option>
                    <option>Romantic Escape</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] md:text-sm font-black text-slate-700 uppercase tracking-widest">Budget Category</label>
                  <select 
                    value={formData.budget}
                    onChange={(e) => setFormData({...formData, budget: e.target.value})}
                    className="w-full bg-slate-50 border-none px-4 md:px-6 py-3 md:py-4 rounded-xl md:rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none text-slate-800 font-semibold appearance-none text-sm md:text-base"
                  >
                    <option>Economy (Under 1L)</option>
                    <option>Mid-Range (1L - 2L)</option>
                    <option>Premium (2L - 5L)</option>
                    <option>Ultra-Luxury (5L+)</option>
                  </select>
                </div>
              </div>
              
              <div className="bg-amber-50 p-4 md:p-6 rounded-2xl border border-amber-100 flex gap-3 md:gap-4">
                <Layout className="text-amber-600 shrink-0 w-5 h-5 md:w-6 md:h-6" />
                <p className="text-xs md:text-sm text-amber-900 leading-relaxed">
                  <strong>Note:</strong> Our AI generates high-end personalized routes based on current premium travel trends.
                </p>
              </div>

              <button 
                type="submit"
                className="w-full bg-indigo-600 text-white py-4 md:py-5 rounded-xl md:rounded-2xl font-black text-lg md:text-xl hover:bg-indigo-700 transition-all flex items-center justify-center gap-3 shadow-lg shadow-indigo-100"
              >
                Generate Plan <Send size={20} className="md:w-6 md:h-6" />
              </button>
            </form>
          ) : loading ? (
            <div className="flex flex-col items-center justify-center py-12 md:py-20 text-center">
              <Loader2 className="w-12 h-12 md:w-16 md:h-16 text-indigo-600 animate-spin mb-4 md:mb-6" />
              <h3 className="text-xl md:text-2xl font-black text-slate-900 mb-2">Curating Your Trip</h3>
              <p className="text-slate-500 text-sm md:text-base font-light">Analyzing thousands of luxury stays...</p>
            </div>
          ) : result ? (
            <div className="space-y-8 md:space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                <div>
                  <h2 className="text-2xl md:text-4xl font-black text-slate-900 mb-1 md:mb-2">{result.destination}</h2>
                  <p className="text-indigo-600 font-bold uppercase tracking-widest text-[10px] md:text-sm">{result.duration} Days • {result.theme}</p>
                </div>
                <div className="bg-indigo-50 px-4 md:px-6 py-3 md:py-4 rounded-xl md:rounded-2xl text-left md:text-right w-full md:w-auto">
                  <span className="block text-[8px] md:text-xs font-black text-slate-400 uppercase">Estimated Budget</span>
                  <span className="text-xl md:text-2xl font-black text-indigo-700">{result.estimatedTotalCost}</span>
                </div>
              </div>

              <div className="space-y-8">
                {result.days.map((day, idx) => (
                  <div key={idx} className="relative pl-8 md:pl-12 pb-10 md:pb-12 last:pb-0 border-l-2 border-indigo-100">
                    <div className="absolute left-[-9px] md:left-[-13px] top-0 w-4 h-4 md:w-6 md:h-6 rounded-full bg-indigo-600 border-2 md:border-4 border-white shadow-sm flex items-center justify-center">
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-4 md:mb-6">Day {day.day}: {day.title}</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
                      {day.activities.map((act, i) => (
                        <div key={i} className="bg-slate-50 p-4 md:p-5 rounded-xl md:rounded-2xl border border-slate-100">
                          <span className="text-[8px] md:text-[10px] font-black uppercase text-indigo-500 block mb-1 md:mb-2">{act.time}</span>
                          <h4 className="font-bold text-slate-800 text-sm md:text-base mb-1 md:mb-2">{act.activity}</h4>
                          <p className="text-[11px] md:text-xs text-slate-500 leading-relaxed">{act.description}</p>
                        </div>
                      ))}
                    </div>

                    {day.localTips && day.localTips.length > 0 && (
                       <div className="mt-4 md:mt-6 flex flex-wrap gap-2">
                         {day.localTips.map((tip, i) => (
                           <span key={i} className="px-2 md:px-3 py-0.5 md:py-1 bg-emerald-50 text-emerald-700 rounded-full text-[9px] md:text-[10px] font-bold border border-emerald-100 flex items-center gap-1">
                             <CheckCircle2 size={10} className="md:w-3 md:h-3" /> {tip}
                           </span>
                         ))}
                       </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="pt-6 md:pt-8 border-t border-slate-100 flex flex-col md:flex-row gap-4 justify-between items-center">
                 <button 
                  onClick={() => setResult(null)}
                  className="text-slate-500 font-bold hover:text-indigo-600 text-sm md:text-base"
                >
                  Start Over
                </button>
                <div className="flex gap-3 w-full md:w-auto">
                   <button className="flex-1 md:flex-none px-6 md:px-8 py-3 md:py-4 bg-slate-900 text-white rounded-xl font-bold text-sm">PDF</button>
                   <button 
                    onClick={() => setIsBookingModalOpen(true)}
                    className="flex-2 md:flex-none flex-grow px-6 md:px-8 py-3 md:py-4 bg-indigo-600 text-white rounded-xl font-bold shadow-lg shadow-indigo-100 text-sm"
                   >
                    Book This Trip
                   </button>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </div>

      {/* Mobile Sticky CTA */}
      <div className="md:hidden fixed bottom-24 left-0 right-0 z-[140] px-4">
        <button 
          onClick={handleMobileStickyAction}
          className="w-full bg-indigo-600 text-white py-5 rounded-[2rem] font-black text-lg shadow-2xl shadow-indigo-200 active:scale-95 transition-all flex items-center justify-center gap-3 group"
        >
          {result ? 'Book This Experience' : 'Build My Trip Now'} 
          <ArrowRight size={20} className="group-active:translate-x-1 transition-transform" />
        </button>
      </div>

      <BookingModal 
        isOpen={isBookingModalOpen} 
        onClose={() => setIsBookingModalOpen(false)} 
        packageName={result ? `Custom Trip to ${result.destination}` : "Custom Trip"}
        price={result?.estimatedTotalCost}
      />
    </div>
  );
};

export default AITools;

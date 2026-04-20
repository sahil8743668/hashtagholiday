
import React, { useState } from 'react';
import { Briefcase, Users, Globe, Zap } from 'lucide-react';
import BookingModal from '../components/BookingModal';

const Corporate: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="pt-32 pb-20 max-w-7xl mx-auto px-4">
      <div className="text-center mb-20">
        <h1 className="text-6xl md:text-7xl font-black text-slate-900 mb-8 tracking-tighter">
          Elevate Your <span className="text-indigo-600">Corporate</span> Offsites
        </h1>
        <p className="text-slate-500 text-xl md:text-2xl max-w-3xl mx-auto font-medium leading-relaxed">
          Bespoke corporate travel solutions for modern teams. From MICE to luxury retreats.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
        <div className="bg-slate-50 p-10 rounded-[3rem] border border-slate-100 shadow-sm">
          <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-8">
            <Briefcase size={32} />
          </div>
          <h3 className="text-3xl font-black text-slate-900 mb-6">Team Retreats</h3>
          <p className="text-slate-500 text-lg leading-relaxed mb-8">
            We specialize in creating high-impact offsites in offbeat locations like Ladakh, Spiti, and the backwaters of Kerala.
          </p>
          <ul className="space-y-4">
            {['Luxury Camping', 'Adventure Bonding', 'Strategic Workshops'].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-slate-700 font-bold">
                <Zap size={18} className="text-indigo-500" /> {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-slate-900 p-10 rounded-[3rem] text-white shadow-2xl shadow-slate-200">
          <div className="w-16 h-16 bg-indigo-600 text-white rounded-2xl flex items-center justify-center mb-8">
            <Globe size={32} />
          </div>
          <h3 className="text-3xl font-black mb-6">MICE Excellence</h3>
          <p className="text-indigo-100/70 text-lg leading-relaxed mb-10">
            Professional management for Meetings, Incentives, Conferences, and Exhibitions globally.
          </p>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="px-10 py-5 bg-white text-slate-900 rounded-2xl font-black text-lg hover:bg-indigo-50 transition-all active:scale-95 shadow-xl shadow-black/20"
          >
            Request a Proposal
          </button>
        </div>
      </div>

      <BookingModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        packageName="Corporate Proposal" 
      />
    </div>
  );
};

export default Corporate;

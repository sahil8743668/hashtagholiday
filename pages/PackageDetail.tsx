
import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FEATURED_PACKAGES } from '../constants';
import { MapPin, Clock, Star, Heart, CheckCircle2, ShieldCheck, ChevronLeft, Calendar, User, Zap } from 'lucide-react';
import BookingModal from '../components/BookingModal';

const PackageDetail: React.FC = () => {
  const { id } = useParams();
  const pkg = FEATURED_PACKAGES.find(p => p.id === id);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  if (!pkg) {
    return (
      <div className="pt-40 text-center">
        <h2 className="text-2xl font-bold">Package Not Found</h2>
        <Link to="/" className="text-indigo-600 mt-4 block">Back to Home</Link>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen pb-32 md:pb-0">
      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[70vh] w-full">
        <img src={pkg.image} alt={pkg.title} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
        
        <div className="absolute top-24 left-4 md:left-8">
          <Link to="/" className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-md rounded-full text-white font-bold text-sm hover:bg-white/30 transition-all">
            <ChevronLeft size={20} /> Back
          </Link>
        </div>

        <div className="absolute bottom-12 left-0 right-0 max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="text-white">
              <span className="px-4 py-1.5 bg-indigo-600 rounded-full text-xs font-black uppercase tracking-widest mb-4 inline-block">
                {pkg.category}
              </span>
              <h1 className="text-4xl md:text-6xl font-black mb-4 tracking-tight leading-tight">{pkg.title}</h1>
              <div className="flex flex-wrap gap-4 md:gap-8 items-center text-white/90 font-medium">
                <div className="flex items-center gap-2">
                  <MapPin size={20} className="text-indigo-400" />
                  <span>{pkg.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={20} className="text-indigo-400" />
                  <span>{pkg.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star size={20} className="text-amber-400 fill-amber-400" />
                  <span>{pkg.rating} (Verified Reviews)</span>
                </div>
              </div>
            </div>
            
            {/* Desktop Booking Card */}
            <div className="hidden md:block bg-white p-6 rounded-3xl shadow-2xl md:w-80 border border-slate-100">
               <span className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1 block">Starts From</span>
               <div className="flex items-baseline gap-1 mb-4">
                 <span className="text-3xl font-black text-indigo-600">₹{pkg.price.toLocaleString()}</span>
                 <span className="text-slate-400 text-sm">/ person</span>
               </div>
               <button 
                onClick={() => setIsBookingModalOpen(true)}
                className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-black text-lg shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all mb-4"
               >
                 Book Now
               </button>
               <button className="w-full flex items-center justify-center gap-2 text-slate-500 font-bold text-sm hover:text-indigo-600 transition-colors">
                 <Heart size={18} /> Save to Wishlist
               </button>
            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="max-w-7xl mx-auto px-4 py-16 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-8 space-y-12">
          {/* Overview */}
          <div>
            <h2 className="text-3xl font-black text-slate-900 mb-6 tracking-tight">Experience Overview</h2>
            <p className="text-slate-600 text-lg leading-relaxed font-light">
              {pkg.fullDescription || pkg.itinerarySummary}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {pkg.tags.map((tag, i) => (
                <span key={i} className="px-4 py-2 bg-indigo-50 text-indigo-700 rounded-xl text-sm font-bold border border-indigo-100">
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Inclusions */}
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100">
            <h2 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-3">
              <CheckCircle2 className="text-indigo-600" /> Inclusions
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {pkg.inclusions.map((item, i) => (
                <div key={i} className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
                  <span className="font-bold text-slate-700">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Detailed Itinerary */}
          {pkg.detailedItinerary && (
            <div>
              <h2 className="text-3xl font-black text-slate-900 mb-8 tracking-tight">Your Journey</h2>
              <div className="space-y-6">
                {pkg.detailedItinerary.map((day, i) => (
                  <div key={i} className="bg-white p-6 md:p-8 rounded-3xl border border-slate-100 flex gap-6 md:gap-8 shadow-sm">
                    <div className="shrink-0 flex flex-col items-center">
                      <div className="w-12 h-12 rounded-2xl bg-indigo-600 text-white flex items-center justify-center font-black text-xl shadow-lg shadow-indigo-100">
                        {day.day}
                      </div>
                      <div className="w-0.5 grow bg-slate-100 mt-4 rounded-full"></div>
                    </div>
                    <div>
                      <h3 className="text-xl font-black text-slate-900 mb-4">Day {day.day}: {day.title}</h3>
                      <ul className="space-y-3">
                        {day.activities.map((act, j) => (
                          <li key={j} className="text-slate-600 flex items-start gap-3">
                            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-2.5 shrink-0"></span>
                            <span>{act}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-4 space-y-8">
           <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 sticky top-28">
              <h3 className="text-xl font-black text-slate-900 mb-6">Need Customization?</h3>
              <p className="text-slate-500 text-sm mb-8 leading-relaxed">
                This itinerary is just a starting point. Our experts can tweak it according to your preferences.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4 text-slate-700">
                  <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
                    <ShieldCheck size={20} />
                  </div>
                  <span className="font-bold text-sm">Best Price Guarantee</span>
                </div>
                <div className="flex items-center gap-4 text-slate-700">
                  <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
                    <Calendar size={20} />
                  </div>
                  <span className="font-bold text-sm">Flexible Cancellations</span>
                </div>
                <div className="flex items-center gap-4 text-slate-700">
                  <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
                    <User size={20} />
                  </div>
                  <span className="font-bold text-sm">24/7 Personal Concierge</span>
                </div>
              </div>

              <div className="mt-10 pt-8 border-t border-slate-100">
                 <button className="w-full flex items-center justify-center gap-3 py-4 border-2 border-indigo-600 text-indigo-600 rounded-2xl font-black hover:bg-indigo-50 transition-all">
                    Talk to an Expert
                 </button>
              </div>
           </div>
        </div>
      </section>

      {/* Mobile Sticky CTA */}
      <div className="md:hidden fixed bottom-24 left-0 right-0 z-[140] px-4">
        <div className="bg-white/90 backdrop-blur-xl border border-slate-200/50 rounded-[2rem] shadow-[0_-8px_32px_rgba(0,0,0,0.12)] p-3 flex items-center justify-between">
          <div className="pl-4">
            <span className="text-[10px] text-slate-400 font-black uppercase tracking-tighter block">Starting at</span>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-black text-indigo-600">₹{pkg.price.toLocaleString()}</span>
              <span className="text-[10px] text-slate-400 font-bold uppercase">/pp</span>
            </div>
          </div>
          <button 
            onClick={() => setIsBookingModalOpen(true)}
            className="bg-indigo-600 text-white px-8 py-4 rounded-2xl font-black text-sm shadow-xl shadow-indigo-100 active:scale-95 transition-all"
          >
            Book Now
          </button>
        </div>
      </div>

      <BookingModal 
        isOpen={isBookingModalOpen} 
        onClose={() => setIsBookingModalOpen(false)} 
        packageName={pkg.title}
        price={pkg.price}
      />
    </div>
  );
};

export default PackageDetail;

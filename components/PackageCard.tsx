
import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Clock, Star, ArrowRight, CheckCircle2 } from 'lucide-react';
import { TravelPackage } from '../types';

interface Props {
  pkg: TravelPackage;
}

export const PackageCard: React.FC<Props> = ({ pkg }) => {
  return (
    <Link 
      to={`/package/${pkg.id}`}
      className="group bg-white rounded-[2.5rem] overflow-hidden shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-indigo-100 transition-all duration-700 border border-slate-50 flex flex-col h-full active:scale-[0.98]"
    >
      {/* Image Section */}
      <div className="relative h-64 md:h-72 overflow-hidden">
        <img 
          src={pkg.image} 
          alt={pkg.title}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500"></div>
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-wrap gap-2">
          <span className="px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-[8px] font-black text-white uppercase tracking-widest border border-white/20">
            {pkg.category}
          </span>
          {pkg.tags?.slice(0, 2).map((tag, i) => (
            <span key={i} className="px-3 py-1 bg-indigo-600/80 backdrop-blur-md rounded-full text-[8px] font-black text-white uppercase tracking-widest border border-indigo-400/20">
              {tag}
            </span>
          ))}
        </div>

        {/* Rating */}
        <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-md rounded-full px-3 py-1 flex items-center gap-1 border border-white/20">
          <Star size={10} className="text-amber-400 fill-amber-400" />
          <span className="text-[10px] font-black text-white">{pkg.rating}</span>
        </div>

        {/* Price Tag */}
        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
          <div>
            <span className="text-[10px] font-black text-white/70 uppercase tracking-widest block mb-1">Starts From</span>
            <span className="text-2xl font-black text-white tracking-tighter">₹{pkg.price.toLocaleString()}</span>
          </div>
          <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-indigo-600 shadow-xl group-hover:bg-indigo-600 group-hover:text-white transition-all duration-500">
            <ArrowRight size={20} className="group-hover:translate-x-0.5 transition-transform" />
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-6 md:p-8 flex flex-col flex-grow">
        <div className="flex items-center gap-2 text-indigo-600 mb-3">
          <MapPin size={14} className="shrink-0" />
          <span className="text-[10px] font-black uppercase tracking-widest truncate">{pkg.location}</span>
        </div>
        
        <h3 className="text-xl md:text-2xl font-black text-slate-900 mb-4 leading-tight group-hover:text-indigo-600 transition-colors duration-500">
          {pkg.title}
        </h3>

        <div className="flex items-center gap-4 mb-6">
          <div className="flex items-center gap-2 text-slate-400">
            <Clock size={14} />
            <span className="text-xs font-bold">{pkg.duration}</span>
          </div>
        </div>

        {/* Inclusions Preview */}
        <div className="space-y-2 mb-6 flex-grow">
          {pkg.inclusions.slice(0, 3).map((inc, i) => (
            <div key={i} className="flex items-center gap-2 text-slate-500">
              <CheckCircle2 size={12} className="text-emerald-500 shrink-0" />
              <span className="text-[11px] font-medium line-clamp-1">{inc}</span>
            </div>
          ))}
          {pkg.inclusions.length > 3 && (
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest pl-5">
              + {pkg.inclusions.length - 3} More Inclusions
            </p>
          )}
        </div>

        <div className="pt-6 border-t border-slate-50 flex items-center justify-between">
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Limited Slots</span>
          <div className="flex -space-x-2">
            {[1, 2, 3].map(i => (
              <div key={i} className="w-6 h-6 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center overflow-hidden">
                <img src={`https://i.pravatar.cc/100?u=${i + pkg.id}`} alt="User" className="w-full h-full object-cover" />
              </div>
            ))}
            <div className="w-6 h-6 rounded-full border-2 border-white bg-indigo-50 flex items-center justify-center text-[8px] font-black text-indigo-600">
              +12
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

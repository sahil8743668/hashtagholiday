
import React from 'react';
import { Link } from 'react-router-dom';
import { Destination } from '../types';

interface Props {
  destination: Destination;
}

const DestinationCard: React.FC<Props> = ({ destination }) => {
  return (
    <Link 
      to={`/packages?dest=${destination.name}`}
      className="group relative h-40 md:h-64 overflow-hidden rounded-2xl md:rounded-3xl shadow-sm hover:shadow-xl transition-all duration-500 bg-slate-100 block"
    >
      <img 
        src={destination.image} 
        alt={destination.name}
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"></div>
      
      <div className="absolute top-3 right-3 md:top-4 md:right-4">
        <span className="px-2 py-0.5 md:px-3 md:py-1 bg-white/10 backdrop-blur-md rounded-full text-[7px] md:text-[9px] font-black text-white uppercase tracking-widest border border-white/20">
          {destination.packageCount} Tours
        </span>
      </div>

      <div className="absolute bottom-4 left-4 right-4 text-center md:text-left">
        <h4 className="text-lg md:text-2xl font-black text-white mb-0.5 md:mb-1">{destination.name}</h4>
        <div className="flex items-center justify-center md:justify-start gap-1">
          <span className="text-[8px] md:text-[10px] text-white/70 uppercase font-bold tracking-tighter">Starts From</span>
          <span className="text-[10px] md:text-sm text-indigo-300 font-black">₹{destination.startingPrice.toLocaleString()}</span>
        </div>
      </div>
    </Link>
  );
};

export default DestinationCard;

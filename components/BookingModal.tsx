
import React, { useState } from 'react';
import { X, Calendar, Users, Phone, Mail, Send, CheckCircle2, MessageCircle, Sparkles, ChevronDown } from 'lucide-react';
import { crmService } from '../services/crmService';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  packageName: string;
  price?: number | string;
}

const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose, packageName, price }) => {
  const [step, setStep] = useState<'form' | 'success'>('form');
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    travelDate: '',
    travelers: '2 Travelers'
  });

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await crmService.captureLead({
        ...formData,
        destination: packageName,
        source: 'website',
        notes: `Travel Date: ${formData.travelDate}, Travelers: ${formData.travelers}`
      });
      setStep('success');
    } catch (error) {
      console.error('Failed to capture lead:', error);
      // Still show success to user or handle error
      setStep('success');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative w-full max-w-lg bg-white rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full hover:bg-slate-50 text-slate-400 transition-colors z-10"
        >
          <X size={20} />
        </button>

        {step === 'form' ? (
          <div className="p-8 md:p-10">
            <div className="mb-8">
              <span className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-[10px] font-black uppercase tracking-widest mb-3">
                <Sparkles size={12} /> Reservation Request
              </span>
              <h2 className="text-2xl md:text-3xl font-black text-slate-900 leading-tight">
                {packageName}
              </h2>
              {price && (
                <p className="mt-2 text-slate-500 font-bold">
                  Starts from <span className="text-indigo-600">₹{price.toLocaleString()}</span> / person
                </p>
              )}
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Full Name</label>
                  <input 
                    required 
                    type="text" 
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-slate-50 border-2 border-transparent focus:border-indigo-500 focus:bg-white px-5 py-3 rounded-2xl outline-none font-bold text-slate-800 transition-all text-sm"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Phone Number</label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={16} />
                    <input 
                      required 
                      type="tel" 
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="w-full bg-slate-50 border-2 border-transparent focus:border-indigo-500 focus:bg-white pl-11 pr-5 py-3 rounded-2xl outline-none font-bold text-slate-800 transition-all text-sm"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={16} />
                  <input 
                    required 
                    type="email" 
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full bg-slate-50 border-2 border-transparent focus:border-indigo-500 focus:bg-white pl-11 pr-5 py-3 rounded-2xl outline-none font-bold text-slate-800 transition-all text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Travel Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 pointer-events-none" size={16} />
                    <input 
                      required 
                      type="date" 
                      value={formData.travelDate}
                      onChange={(e) => setFormData({...formData, travelDate: e.target.value})}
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
                      className="w-full bg-slate-50 border-2 border-transparent focus:border-indigo-500 focus:bg-white pl-11 pr-5 py-3 rounded-2xl outline-none font-bold text-slate-800 transition-all text-sm cursor-pointer [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:inset-0 [&::-webkit-calendar-picker-indicator]:w-full [&::-webkit-calendar-picker-indicator]:h-full [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:cursor-pointer"
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Travelers</label>
                  <div className="relative">
                    <Users className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 pointer-events-none" size={16} />
                    <select 
                      value={formData.travelers}
                      onChange={(e) => setFormData({...formData, travelers: e.target.value})}
                      className="w-full bg-slate-50 border-2 border-transparent focus:border-indigo-500 focus:bg-white pl-11 pr-10 py-3 rounded-2xl outline-none font-bold text-slate-800 transition-all text-sm appearance-none cursor-pointer">
                      <option value="1 Traveler">1 Traveler</option>
                      <option value="2 Travelers">2 Travelers</option>
                      <option value="3-5 Travelers">3-5 Travelers</option>
                      <option value="Large Group (6+)">Large Group (6+)</option>
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
                  </div>
                </div>
              </div>

              <button 
                type="submit"
                disabled={loading}
                className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-black text-lg shadow-xl shadow-indigo-100 hover:bg-indigo-700 active:scale-[0.98] transition-all flex items-center justify-center gap-3 mt-4 disabled:opacity-70"
              >
                {loading ? (
                  <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
                ) : (
                  <>Confirm Booking <Send size={18} /></>
                )}
              </button>
            </form>

            <p className="mt-6 text-center text-slate-400 text-[10px] font-medium uppercase tracking-widest leading-relaxed">
              By clicking confirm, you agree to our booking terms. <br />
              An expert will contact you within 2 hours.
            </p>
          </div>
        ) : (
          <div className="p-10 text-center animate-in fade-in zoom-in-95 duration-500">
            <div className="w-20 h-20 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 size={48} />
            </div>
            <h2 className="text-3xl font-black text-slate-900 mb-4">Request Sent!</h2>
            <p className="text-slate-500 font-medium mb-10">
              Your story in <span className="text-indigo-600 font-bold">{packageName}</span> is about to begin. 
              A Hashtag Holidays expert will reach out to you shortly.
            </p>

            <div className="space-y-4">
              <a 
                href="https://wa.me/yournumber" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 w-full py-4 bg-emerald-500 text-white rounded-2xl font-black text-lg shadow-xl shadow-emerald-100 hover:bg-emerald-600 transition-all active:scale-95"
              >
                <MessageCircle size={22} fill="white" /> Instant Expert Chat
              </a>
              <button 
                onClick={onClose}
                className="w-full py-4 text-slate-400 font-bold hover:text-slate-600 transition-colors"
              >
                Back to Explore
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookingModal;

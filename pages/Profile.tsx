import React from "react";
import { useAuth } from "../components/AuthContext";
import { useNavigate } from "react-router-dom";
import { 
  User as UserIcon, 
  Mail, 
  Shield, 
  Calendar, 
  MapPin, 
  Settings, 
  Bell, 
  CreditCard, 
  LogOut, 
  ChevronRight, 
  X, 
  Plus, 
  Trash2,
  Check,
  AlertCircle,
  Clock,
  ChevronUp,
  ChevronDown
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// --- Custom Production-Ready Components ---

const Toast: React.FC<{ message: string; type: 'success' | 'error'; onClose: () => void }> = ({ message, type, onClose }) => {
  React.useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className={`fixed bottom-8 left-1/2 -translate-x-1/2 z-[300] flex items-center gap-3 px-6 py-4 rounded-2xl shadow-2xl border ${
        type === 'success' ? 'bg-emerald-50 border-emerald-100 text-emerald-800' : 'bg-rose-50 border-rose-100 text-rose-800'
      }`}
    >
      {type === 'success' ? <Check size={20} className="text-emerald-500" /> : <AlertCircle size={20} className="text-rose-500" />}
      <span className="font-bold text-sm tracking-tight">{message}</span>
      <button onClick={onClose} className="p-1 hover:bg-black/5 rounded-lg transition-colors">
        <X size={16} className={type === 'success' ? 'text-emerald-400' : 'text-rose-400'} />
      </button>
    </motion.div>
  );
};

const Modal: React.FC<{ 
  isOpen: boolean; 
  onClose: () => void; 
  title: string; 
  description?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}> = ({ isOpen, onClose, title, description, children, footer }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-lg bg-white rounded-[2.5rem] shadow-2xl overflow-hidden"
          >
            <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <div>
                <h3 className="text-2xl font-black text-slate-900 tracking-tight">{title}</h3>
                {description && <p className="text-sm text-slate-500 font-medium">{description}</p>}
              </div>
              <button 
                onClick={onClose}
                className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-slate-400 hover:text-slate-900 shadow-sm transition-all hover:bg-slate-50"
              >
                <X size={24} />
              </button>
            </div>
            <div className="p-8">
              {children}
            </div>
            {footer && (
              <div className="px-8 py-6 bg-slate-50 border-t border-slate-100 flex items-center justify-end gap-4">
                {footer}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

// --- Profile Page Component ---

const Profile: React.FC = () => {
  const { user, updateProfile, logout } = useAuth();
  const [isUpdating, setIsUpdating] = React.useState(false);
  const [showPaymentModal, setShowPaymentModal] = React.useState(false);
  const [showEditModal, setShowEditModal] = React.useState(false);
  const [showClearConfirm, setShowClearConfirm] = React.useState(false);
  const [editName, setEditName] = React.useState(user?.name || "");
  const [toast, setToast] = React.useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const navigate = useNavigate();

  if (!user) return null;

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
  };

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/team-login");
    } catch (error) {
      console.error("Logout failed", error);
      showToast("Sign out failed", "error");
    }
  };

  const stats = [
    { key: "tripsTaken", label: "Trips Taken", value: user.stats?.tripsTaken || "0", icon: Calendar, color: "text-indigo-600", bg: "bg-indigo-50" },
    { key: "destinations", label: "Destinations", value: user.stats?.destinations || "0", icon: MapPin, color: "text-emerald-600", bg: "bg-emerald-50" },
    { key: "loyaltyPoints", label: "Loyalty Points", value: user.stats?.loyaltyPoints?.toLocaleString() || "0", icon: Shield, color: "text-amber-600", bg: "bg-amber-50" },
  ];

  const handleUpdateSetting = async (label: string) => {
    if (label === "Personal Information") {
      setEditName(user.name);
      setShowEditModal(true);
    } else if (label === "Notifications") {
      try {
        setIsUpdating(true);
        const currentStatus = user.settings?.notifications ?? true;
        await updateProfile({ 
          settings: { ...user.settings, notifications: !currentStatus } 
        });
        showToast(`Notifications ${!currentStatus ? 'enabled' : 'disabled'}`);
      } catch (error) {
        showToast("Failed to update preferences", "error");
      } finally {
        setIsUpdating(false);
      }
    } else if (label === "Payment Methods") {
      setShowPaymentModal(true);
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editName.trim() || editName === user.name) {
      setShowEditModal(false);
      return;
    }
    try {
      setIsUpdating(true);
      await updateProfile({ name: editName });
      setShowEditModal(false);
      showToast("Profile details updated successfully");
    } catch (error) {
      showToast("Failed to update profile", "error");
    } finally {
      setIsUpdating(false);
    }
  };

  const handleUpdateStat = async (key: string, label: string) => {
    const newValue = prompt(`Update ${label} count:`, (user.stats as any)?.[key] || "0");
    if (newValue === null) return;
    
    try {
      setIsUpdating(true);
      await updateProfile({
        stats: {
          ...user.stats,
          [key]: parseInt(newValue, 10) || 0
        }
      });
      showToast(`${label} count updated`);
    } catch (error) {
      showToast("Failed to update achievement", "error");
    } finally {
      setIsUpdating(false);
    }
  };

  const handleClearActivity = async () => {
    try {
      setIsUpdating(true);
      await updateProfile({ activity: [] });
      setShowClearConfirm(false);
      showToast("Activity history cleared");
    } catch (error) {
      showToast("Failed to clear history", "error");
    } finally {
      setIsUpdating(false);
    }
  };

  const handleRemovePayment = async (id: string) => {
    try {
      const updatedPayments = user.paymentMethods?.filter(p => p.id !== id) || [];
      await updateProfile({ paymentMethods: updatedPayments });
      showToast("Payment method removed");
    } catch (error) {
      showToast("Failed to remove card", "error");
    }
  };

  const handleAddPayment = async () => {
    const brand = prompt("Card Brand (e.g. Visa, Mastercard):", "Visa");
    const last4 = prompt("Last 4 digits:", "4242");
    if (!brand || !last4) return;
    
    try {
      const newPayment = {
        id: Date.now().toString(),
        brand,
        last4,
        expiry: "12/26",
        isDefault: (user.paymentMethods?.length || 0) === 0
      };
      
      await updateProfile({ 
        paymentMethods: [...(user.paymentMethods || []), newPayment] 
      });
      showToast("New payment method secured");
    } catch (error) {
      showToast("Failed to add payment method", "error");
    }
  };

  return (
    <div className="pt-24 pb-12 px-4 md:px-8 max-w-5xl mx-auto">
      {/* Header */}
      <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-slate-200/40 p-8 md:p-12 mb-8 relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50 rounded-full -translate-y-1/2 translate-x-1/2 opacity-50 blur-3xl transition-all group-hover:bg-indigo-100"></div>
        
        <div className="relative flex flex-col md:flex-row items-center gap-8">
          <div className="relative">
            <div className="w-32 h-32 bg-indigo-600 text-white rounded-[2rem] flex items-center justify-center text-5xl font-black shadow-2xl shadow-indigo-200 animate-in fade-in zoom-in duration-500">
              {user.name.charAt(0).toUpperCase()}
            </div>
          </div>
          
          <div className="text-center md:text-left flex-1">
            <h1 className="text-4xl font-black text-slate-900 mb-2 tracking-tight">{user.name}</h1>
            <div className="flex flex-wrap justify-center md:justify-start gap-4 text-slate-500 font-bold">
              <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-100">
                <Mail size={16} className="text-indigo-500" />
                <span className="text-sm">{user.email}</span>
              </div>
            </div>
          </div>

          <button 
            onClick={() => handleUpdateSetting("Personal Information")}
            disabled={isUpdating}
            className="px-8 py-3.5 bg-slate-900 text-white rounded-2xl font-black text-sm hover:bg-slate-800 transition-all active:scale-95 disabled:opacity-50 shadow-xl shadow-slate-200"
          >
            Edit Profile
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {stats.map((stat, i) => (
          <button 
            key={i} 
            onClick={() => handleUpdateStat(stat.key, stat.label)}
            disabled={isUpdating}
            className="group bg-white p-6 rounded-3xl shadow-lg shadow-slate-100 border border-slate-50 flex items-center gap-5 hover:scale-[1.02] hover:shadow-xl hover:border-indigo-100 transition-all text-left disabled:opacity-50"
          >
            <div className={`w-14 h-14 ${stat.bg} ${stat.color} rounded-2xl flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-all`}>
              <stat.icon size={28} />
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{stat.label}</p>
              <p className="text-2xl font-black text-slate-900">{stat.value}</p>
            </div>
          </button>
        ))}
      </div>

      {/* Settings Sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="flex items-center justify-between px-2">
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">Account Settings</h2>
          </div>
          <div className="bg-white rounded-[2rem] shadow-xl shadow-slate-100 border border-slate-50 overflow-hidden">
            {[
              { icon: UserIcon, label: "Personal Information", desc: user.name, action: "Update" },
              { icon: Bell, label: "Notifications", desc: user.settings?.notifications !== false ? "Push Enabled" : "Push Disabled", action: "Toggle" },
              { icon: CreditCard, label: "Payment Methods", desc: `${user.paymentMethods?.length || 0} saved cards`, action: "Manage" },
            ].map((item, i) => (
              <button 
                key={i} 
                onClick={() => handleUpdateSetting(item.label)}
                disabled={isUpdating}
                className="w-full flex items-center justify-between p-6 hover:bg-slate-50 transition-all border-b border-slate-50 last:border-0 group disabled:opacity-50"
              >
                <div className="flex items-center gap-5">
                  <div className="w-12 h-12 bg-slate-50 text-slate-400 rounded-2xl flex items-center justify-center group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
                    <item.icon size={24} />
                  </div>
                  <div className="text-left">
                    <p className="font-bold text-slate-900">{item.label}</p>
                    <p className="text-xs text-slate-400 font-medium">{item.desc}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-slate-300 group-hover:text-indigo-600 transition-colors">
                  <span className="text-[10px] font-black uppercase tracking-widest">{item.action}</span>
                  <ChevronRight size={18} />
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex items-center justify-between px-2">
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">Recent Activity</h2>
            <button 
              onClick={() => setShowClearConfirm(true)}
              disabled={isUpdating || !user.activity?.length}
              className="text-xs font-black text-rose-500 hover:text-rose-600 uppercase tracking-widest disabled:opacity-30 transition-opacity p-2"
            >
              Clear All
            </button>
          </div>
          <div className="bg-white rounded-[2rem] shadow-xl shadow-slate-100 border border-slate-50 p-8 min-h-[340px]">
            <div className="space-y-8">
              {(user.activity && user.activity.length > 0 ? user.activity : [
                { title: "Dashboard Ready", date: "Initial", desc: "No recent system activity recorded" }
              ]).map((activity, i) => (
                <div key={i} className="flex gap-5 relative group">
                  {i !== (user.activity?.length || 1) - 1 && (
                    <div className="absolute left-[7px] top-8 bottom-[-32px] w-0.5 bg-slate-100 group-last:hidden"></div>
                  )}
                  <div className="w-4 h-4 rounded-full bg-indigo-500 mt-1.5 shrink-0 border-4 border-indigo-50 z-10 shadow-sm shadow-indigo-100"></div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <p className="font-bold text-slate-900 text-sm tracking-tight">{activity.title}</p>
                      <span className="text-[9px] font-black text-slate-300 uppercase tracking-tighter">
                        {new Date(activity.date).toLocaleDateString() === 'Invalid Date' ? activity.date : new Date(activity.date).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 font-medium leading-relaxed">{activity.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* --- Production Modals --- */}

      {/* Edit Profile Modal */}
      <Modal 
        isOpen={showEditModal} 
        onClose={() => setShowEditModal(false)}
        title="Edit Profile"
        description="Update your personal account information"
        footer={
          <>
            <button 
              onClick={() => setShowEditModal(false)}
              className="px-6 py-2.5 font-bold text-sm text-slate-500 hover:text-slate-900 transition-colors"
            >
              Cancel
            </button>
            <button 
              onClick={handleSaveProfile}
              className="px-8 py-3 bg-indigo-600 text-white rounded-xl font-black text-sm hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100"
            >
              Save Changes
            </button>
          </>
        }
      >
        <form onSubmit={handleSaveProfile} className="space-y-4 text-left">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Full Name</label>
            <input 
              type="text"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              className="w-full bg-slate-50 border-2 border-transparent focus:border-indigo-500 focus:bg-white px-5 py-4 rounded-2xl outline-none font-bold text-slate-800 transition-all shadow-sm"
              placeholder="Your name"
              autoFocus
            />
          </div>
          <p className="text-xs text-slate-400 font-medium pl-1">Changing your name will update it across all travel bookings.</p>
        </form>
      </Modal>

      {/* Clear Activity Confirm */}
      <Modal 
        isOpen={showClearConfirm} 
        onClose={() => setShowClearConfirm(false)}
        title="Clear History?"
        description="This action will permanently delete all activity logs"
        footer={
          <>
            <button 
              onClick={() => setShowClearConfirm(false)}
              className="px-6 py-2.5 font-bold text-sm text-slate-500 hover:text-slate-900 transition-colors"
            >
              No, Keep logs
            </button>
            <button 
              onClick={handleClearActivity}
              className="px-8 py-3 bg-rose-600 text-white rounded-xl font-black text-sm hover:bg-rose-700 transition-all shadow-lg shadow-rose-100"
            >
              Confirm Clear
            </button>
          </>
        }
      >
        <div className="flex items-center gap-4 p-5 bg-rose-50/50 rounded-2xl border border-rose-100">
          <div className="w-12 h-12 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center shrink-0">
            <AlertCircle size={24} />
          </div>
          <p className="text-sm font-medium text-rose-800 leading-relaxed">
            Are you sure you want to erase your recent activity feed? This cannot be undone.
          </p>
        </div>
      </Modal>

      {/* Payment Methods Modal - Using Custom Modal Component */}
      <Modal
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        title="Payment Methods"
        description="Manage your saved cards and billing"
      >
        <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
          {user.paymentMethods && user.paymentMethods.length > 0 ? (
            user.paymentMethods.map((card) => (
              <div key={card.id} className="p-5 border border-slate-100 rounded-3xl flex items-center justify-between group hover:border-indigo-100 hover:bg-indigo-50/10 transition-all">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-8 bg-slate-900 rounded-lg flex items-center justify-center text-[10px] font-black text-white italic">
                    {card.brand}
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">•••• •••• •••• {card.last4}</p>
                    <p className="text-[10px] text-slate-400 font-black uppercase tracking-tight">Expires {card.expiry}</p>
                  </div>
                </div>
                <button 
                  onClick={() => handleRemovePayment(card.id)}
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-slate-300 hover:text-red-500 hover:bg-red-50 transition-all"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))
          ) : (
            <div className="py-12 text-center">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300">
                <CreditCard size={32} />
              </div>
              <p className="font-bold text-slate-900">No payment methods found</p>
              <p className="text-xs text-slate-500">Securely add a card for future bookings</p>
            </div>
          )}

          <button 
            onClick={handleAddPayment}
            className="w-full py-4 bg-slate-900 text-white rounded-2xl font-black flex items-center justify-center gap-3 hover:bg-indigo-600 transition-all shadow-xl shadow-slate-200"
          >
            <Plus size={20} />
            Add New Payment Method
          </button>
        </div>
        
        <div className="mt-8 flex items-center gap-2 text-[10px] font-black text-emerald-600 uppercase tracking-widest px-1">
          <Shield size={14} />
          Bank-level security integration
        </div>
      </Modal>

      {/* Logout Action */}
      <div className="mt-12 flex justify-center">
        <button 
          onClick={handleLogout}
          className="flex items-center gap-3 px-10 py-4 bg-red-50 text-red-600 rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-red-100 transition-all active:scale-95 border border-red-100/50"
        >
          <LogOut size={20} />
          Sign Out of Account
        </button>
      </div>

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <Toast 
            message={toast.message} 
            type={toast.type} 
            onClose={() => setToast(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default Profile;

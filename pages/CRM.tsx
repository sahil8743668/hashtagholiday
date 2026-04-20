import React, { useState, useEffect } from 'react';
import { crmService, Lead } from '../services/crmService';
import { useAuth } from '../components/AuthContext';
import { useNavigate } from 'react-router-dom';
import { 
  Users, 
  Plus, 
  Search, 
  Filter, 
  MoreVertical, 
  Mail, 
  Phone, 
  Calendar, 
  Globe,
  CheckCircle2, 
  Clock, 
  AlertCircle,
  X,
  Loader2,
  LogOut,
  Trash2,
  ChevronUp,
  ChevronDown,
  Edit2,
  RefreshCw,
  MoreHorizontal,
  Check
} from 'lucide-react';
import { motion, AnimatePresence } from "motion/react";

// --- Custom Components ---

const Toast: React.FC<{ message: string; type: 'success' | 'error'; onClose: () => void }> = ({ message, type, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className={`fixed bottom-8 right-8 z-[300] flex items-center gap-3 px-6 py-4 rounded-2xl shadow-2xl border ${
        type === 'success' ? 'bg-emerald-50 border-emerald-100 text-emerald-800' : 'bg-rose-50 border-rose-100 text-rose-800'
      }`}
    >
      {type === 'success' ? <CheckCircle2 size={20} className="text-emerald-500" /> : <AlertCircle size={20} className="text-rose-500" />}
      <span className="font-bold text-sm">{message}</span>
      <button onClick={onClose} className="p-1 hover:bg-black/5 rounded-lg transition-colors">
        <X size={16} />
      </button>
    </motion.div>
  );
};

// --- CRM Component ---

const CRM: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterSource, setFilterSource] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [sortField, setSortField] = useState<keyof Lead>('createdAt');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingLead, setEditingLead] = useState<Lead | null>(null);
  const [leadToDelete, setLeadToDelete] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState<string | null>(null);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [newLead, setNewLead] = useState<Partial<Lead>>({
    name: '', email: '', phone: '', destination: '', source: 'manual', status: 'new', notes: ''
  });

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  const fetchLeads = async () => {
    try {
      setLoading(true);
      const data = await crmService.getLeads();
      setLeads(data);
    } catch (err: any) {
      showToast(err.message || 'Failed to fetch leads', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleAddLead = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setLoading(true);
      if (editingLead) {
        await crmService.updateLead(editingLead.id, newLead);
        showToast('Lead updated successfully');
      } else {
        await crmService.createLead(newLead);
        showToast('Lead created successfully');
      }
      setIsAddModalOpen(false);
      setEditingLead(null);
      setNewLead({ name: '', email: '', phone: '', destination: '', source: 'manual', status: 'new', notes: '' });
      fetchLeads();
    } catch (err: any) {
      showToast(err.message || 'Error saving lead', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteLead = async () => {
    if (!leadToDelete) return;
    try {
      setIsDeleting(leadToDelete);
      await crmService.deleteLead(leadToDelete);
      showToast('Lead entry purged successfully');
      setLeadToDelete(null);
      fetchLeads();
    } catch (err: any) {
      showToast(err.message || 'Purge failed', 'error');
    } finally {
      setIsDeleting(null);
    }
  };

  const handleEditClick = (lead: Lead) => {
    setEditingLead(lead);
    setNewLead({ ...lead });
    setIsAddModalOpen(true);
    setActiveMenuId(null);
  };

  const handleStatusUpdate = async (id: string, status: Lead['status']) => {
    try {
      await crmService.updateLead(id, { status });
      showToast(`Status updated to ${status}`);
      fetchLeads();
    } catch (err: any) {
      showToast('Failed to update status', 'error');
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/team-login');
    } catch (err) {
      console.error('Logout failed', err);
    }
  };

  const getSourceIcon = (source: string) => {
    switch (source) {
      case 'website': return <Globe size={12} />;
      case 'google': return <Search size={12} />;
      default: return <Edit2 size={12} />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'new': return 'bg-amber-50 text-amber-600 border-amber-100';
      case 'contacted': return 'bg-blue-50 text-blue-600 border-blue-100';
      case 'qualified': return 'bg-purple-50 text-purple-600 border-purple-100';
      case 'converted': return 'bg-emerald-50 text-emerald-600 border-emerald-100';
      default: return 'bg-slate-50 text-slate-500 border-slate-100';
    }
  };

  const filteredLeads = leads
    .filter(lead => {
      const searchStr = searchTerm.toLowerCase();
      const matchesSearch = 
        lead.name.toLowerCase().includes(searchStr) ||
        lead.email.toLowerCase().includes(searchStr) ||
        lead.phone.includes(searchTerm);
      const matchesSource = filterSource === 'all' || lead.source === filterSource;
      const matchesStatus = filterStatus === 'all' || lead.status === filterStatus;
      return matchesSearch && matchesSource && matchesStatus;
    })
    .sort((a, b) => {
      const fieldA = a[sortField];
      const fieldB = b[sortField];
      if (fieldA === undefined || fieldB === undefined) return 0;
      return sortDirection === 'asc' ? (fieldA > fieldB ? 1 : -1) : (fieldA < fieldB ? 1 : -1);
    });

  return (
    <div className="pt-24 pb-12 px-4 md:px-8 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-indigo-600 text-white rounded-xl flex items-center justify-center shadow-lg shadow-indigo-100">
                <Users size={20} />
              </div>
              <h1 className="text-3xl font-black text-slate-900 tracking-tight">Lead Management</h1>
            </div>
            <p className="text-slate-500 font-medium pl-1">Intelligent tracking and conversion control hub</p>
          </div>
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            <button 
              onClick={() => { setEditingLead(null); setNewLead({ name: '', email: '', phone: '', destination: '', source: 'manual', status: 'new', notes: '' }); setIsAddModalOpen(true); }}
              className="inline-flex items-center justify-center gap-2 bg-indigo-600 text-white px-8 py-3.5 rounded-2xl font-black shadow-xl shadow-indigo-100 hover:bg-slate-900 hover:shadow-none transition-all active:scale-[0.98]"
            >
              <Plus size={20} /> Add Manual Lead
            </button>
            <button 
              onClick={handleLogout}
              className="inline-flex items-center justify-center gap-2 bg-white text-rose-600 border-2 border-slate-100 px-6 py-3.5 rounded-2xl font-black hover:bg-rose-50 hover:border-rose-100 transition-all active:scale-[0.98] shadow-sm"
            >
              <LogOut size={20} /> Sign Out
            </button>
          </div>
        </div>

        {/* Stats Summary */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { id: 'all', label: 'Total Database', value: leads.length, icon: Users, color: 'text-indigo-600', bg: 'bg-indigo-50' },
            { id: 'new', label: 'Unprocessed', value: leads.filter(l => l.status === 'new').length, icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
            { id: 'converted', label: 'Successful', value: leads.filter(l => l.status === 'converted').length, icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50' },
            { id: 'lost', label: 'Archived/Lost', value: leads.filter(l => l.status === 'lost').length, icon: AlertCircle, color: 'text-slate-500', bg: 'bg-slate-100' },
          ].map((stat, i) => (
            <button 
              key={i} 
              onClick={() => setFilterStatus(stat.id)}
              className={`group p-6 rounded-[2rem] border transition-all text-left relative overflow-hidden ${
                filterStatus === stat.id 
                  ? 'bg-white border-indigo-600 shadow-2xl shadow-indigo-100 ring-4 ring-indigo-50/50' 
                  : 'bg-white border-slate-100 shadow-sm hover:border-indigo-200 hover:shadow-lg'
              }`}
            >
              <div className={`w-12 h-12 ${stat.bg} ${stat.color} rounded-2xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110 duration-500`}>
                <stat.icon size={22} />
              </div>
              <p className={`text-[10px] font-black uppercase tracking-widest mb-1 ${filterStatus === stat.id ? 'text-indigo-600' : 'text-slate-400'}`}>
                {stat.label}
              </p>
              <h3 className="text-3xl font-black text-slate-900 tracking-tight">{stat.value}</h3>
              {filterStatus === stat.id && <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-indigo-600 animate-pulse"></div>}
            </button>
          ))}
        </div>

        {/* Filters Bar */}
        <div className="bg-white p-4 rounded-[2rem] border border-slate-100 shadow-sm mb-6 flex flex-col lg:flex-row gap-4">
          <div className="relative flex-grow group">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" size={18} />
            <input 
              type="text" 
              placeholder="Filter by name, email, or identity..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-50 border-2 border-transparent focus:border-indigo-500/20 focus:bg-white pl-14 pr-4 py-4 rounded-2xl outline-none font-bold text-slate-800 transition-all placeholder:text-slate-300"
            />
          </div>
          <div className="flex gap-4">
            <div className="relative min-w-[200px]">
              <Filter className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <select 
                value={filterSource}
                onChange={(e) => setFilterSource(e.target.value)}
                className="w-full bg-slate-50 border-2 border-transparent hover:border-slate-200 focus:border-indigo-500 pl-14 pr-10 py-4 rounded-2xl outline-none font-bold text-slate-800 transition-all appearance-none cursor-pointer"
              >
                <option value="all">Sources: All</option>
                <option value="website">Website Leads</option>
                <option value="google">Google Traffic</option>
                <option value="manual">Manual Entry</option>
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
            </div>
            <button 
              onClick={fetchLeads}
              className="p-4 bg-slate-900 text-white rounded-2xl hover:bg-slate-800 transition-colors flex items-center justify-center shrink-0"
              title="Refresh Data"
            >
              <RefreshCw size={20} className={loading ? 'animate-spin' : ''} />
            </button>
          </div>
        </div>

        {/* Lead Table Container */}
        <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50 overflow-hidden">
          <div className="overflow-x-auto overflow-y-hidden">
            <table className="w-full text-left border-collapse min-w-[800px]">
              <thead>
                <tr className="bg-slate-50/50 border-b border-slate-100">
                  {[
                    { key: 'name', label: 'Lead Details' },
                    { key: 'source', label: 'Traffic Source' },
                    { key: 'status', label: 'Lifecycle Status' },
                    { key: 'createdAt', label: 'Received' }
                  ].map((col) => (
                    <th 
                      key={col.key}
                      onClick={() => col.key && setSortField(col.key as any)}
                      className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest cursor-pointer hover:text-indigo-600 transition-colors group"
                    >
                      <div className="flex items-center gap-2">
                        {col.label}
                        {sortField === col.key ? (
                          sortDirection === 'asc' ? <ChevronUp size={12} className="text-indigo-500" /> : <ChevronDown size={12} className="text-indigo-500" />
                        ) : (
                          <ChevronDown size={12} className="opacity-0 group-hover:opacity-50" />
                        )}
                      </div>
                    </th>
                  ))}
                  <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {loading && leads.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-8 py-32 text-center">
                      <div className="flex flex-col items-center gap-4">
                        <Loader2 className="animate-spin text-indigo-500" size={48} />
                        <p className="font-bold text-slate-400">Syncing with server...</p>
                      </div>
                    </td>
                  </tr>
                ) : filteredLeads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-indigo-50/30 transition-colors group">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-5">
                        <div className="w-12 h-12 bg-white border border-slate-100 text-indigo-600 rounded-2xl flex items-center justify-center font-black shadow-sm group-hover:bg-indigo-600 group-hover:text-white group-hover:border-indigo-600 transition-all">
                          {lead.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <h4 className="font-black text-slate-900 mb-0.5">{lead.name}</h4>
                          <div className="flex items-center gap-3">
                            <span className="text-xs text-slate-400 font-bold flex items-center gap-1.5"><Mail size={12} className="text-slate-300" /> {lead.email}</span>
                            <span className="w-1 h-1 bg-slate-200 rounded-full"></span>
                            <span className="text-xs text-slate-400 font-bold flex items-center gap-1.5"><Phone size={12} className="text-slate-300" /> {lead.phone}</span>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-2 px-3.5 py-1.5 bg-white border border-slate-100 rounded-xl text-[10px] font-black text-slate-600 uppercase tracking-widest w-fit shadow-sm">
                        <span className="text-indigo-500">{getSourceIcon(lead.source)}</span>
                        {lead.source}
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <select 
                        value={lead.status}
                        onChange={(e) => handleStatusUpdate(lead.id, e.target.value as Lead['status'])}
                        className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border-2 outline-none cursor-pointer transition-all shadow-sm ${getStatusColor(lead.status)}`}
                      >
                        <option value="new">Phase: New</option>
                        <option value="contacted">Phase: Contacted</option>
                        <option value="qualified">Phase: Qualified</option>
                        <option value="converted">Phase: Success</option>
                        <option value="lost">Phase: Lost</option>
                      </select>
                    </td>
                    <td className="px-8 py-6">
                      <div className="text-xs text-slate-500 font-bold flex items-center gap-2">
                        <Calendar size={14} className="text-slate-300" />
                        {new Date(lead.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                      </div>
                    </td>
                    <td className="px-8 py-6 text-right relative">
                      <div className="flex items-center justify-end gap-2">
                        <button 
                          onClick={() => handleEditClick(lead)}
                          className="p-3 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-2xl transition-all"
                          title="Edit Profile"
                        >
                          <Edit2 size={20} />
                        </button>
                        <button 
                          onClick={() => setLeadToDelete(lead.id)}
                          disabled={isDeleting === lead.id}
                          className="p-3 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-2xl transition-all disabled:opacity-30 group/delete active:scale-90"
                          title="Secure Delete"
                        >
                          {isDeleting === lead.id ? (
                            <Loader2 size={20} className="animate-spin" />
                          ) : (
                            <Trash2 
                              size={20} 
                              className="transition-transform group-hover/delete:scale-110 group-hover/delete:rotate-12" 
                            />
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {!loading && filteredLeads.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-8 py-32 text-center">
                      <div className="flex flex-col items-center gap-6">
                        <div className="w-24 h-24 bg-slate-100 text-slate-300 rounded-[2rem] flex items-center justify-center animate-pulse">
                          <Users size={48} />
                        </div>
                        <div className="space-y-1">
                          <p className="text-xl font-black text-slate-900 tracking-tight">Lead Cache Empty</p>
                          <p className="text-slate-400 font-medium">No records match your current filter parameters</p>
                        </div>
                        <button 
                          onClick={() => { setSearchTerm(''); setFilterSource('all'); setFilterStatus('all'); }}
                          className="px-6 py-3 bg-white border-2 border-slate-100 rounded-xl font-black text-xs text-slate-400 hover:bg-slate-50 transition-all uppercase tracking-widest"
                        >
                          Reset All Filters
                        </button>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {leadToDelete && (
          <div className="fixed inset-0 z-[250] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLeadToDelete(null)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-md bg-white rounded-[2.5rem] shadow-2xl overflow-hidden"
            >
              <div className="p-8 pb-4 flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-rose-50 text-rose-500 rounded-3xl flex items-center justify-center mb-6 shadow-sm">
                  <AlertCircle size={40} />
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-2 tracking-tight">Confirm Deletion</h3>
                <p className="text-slate-500 font-medium px-4">
                  This action is irreversible. All associated lead data will be purged from the secure database.
                </p>
              </div>
              <div className="p-8 flex gap-3">
                <button 
                  onClick={() => setLeadToDelete(null)}
                  className="flex-1 py-4 bg-slate-50 text-slate-500 rounded-2xl font-black text-sm hover:bg-slate-100 transition-all uppercase tracking-widest"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleDeleteLead}
                  disabled={isDeleting !== null}
                  className="flex-1 py-4 bg-rose-600 text-white rounded-2xl font-black text-sm hover:bg-rose-700 transition-all uppercase tracking-widest shadow-xl shadow-rose-100 flex items-center justify-center gap-2"
                >
                  {isDeleting ? <Loader2 className="animate-spin" size={18} /> : <Trash2 size={18} />}
                  Confirm Purge
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Add/Edit Modal */}
      <AnimatePresence>
        {isAddModalOpen && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 overflow-y-auto">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => { setIsAddModalOpen(false); setEditingLead(null); }}
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              className="relative w-full max-w-2xl bg-white rounded-[3rem] shadow-2xl overflow-hidden my-auto"
            >
              <div className="p-10 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                <div>
                  <h2 className="text-3xl font-black text-slate-900 tracking-tight">{editingLead ? 'Refine Identity' : 'New Profile Integration'}</h2>
                  <p className="text-slate-500 font-medium">{editingLead ? 'Update existing lead metadata' : 'Initiate a new manual tracking entry'}</p>
                </div>
                <button 
                  onClick={() => { setIsAddModalOpen(false); setEditingLead(null); }} 
                  className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-slate-400 hover:text-slate-900 shadow-sm transition-all hover:scale-110"
                >
                  <X size={28} />
                </button>
              </div>
              
              <form onSubmit={handleAddLead} className="p-10 space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Full Identity</label>
                    <input 
                      required
                      type="text"
                      value={newLead.name}
                      onChange={(e) => setNewLead({...newLead, name: e.target.value})}
                      placeholder="e.g. Alexander Pierce"
                      className="w-full bg-slate-50 border-2 border-transparent focus:border-indigo-500 focus:bg-white px-6 py-4.5 rounded-[1.5rem] outline-none font-bold text-slate-800 transition-all shadow-sm"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Contact Email</label>
                    <input 
                      required
                      type="email"
                      value={newLead.email}
                      onChange={(e) => setNewLead({...newLead, email: e.target.value})}
                      placeholder="identity@server.com"
                      className="w-full bg-slate-50 border-2 border-transparent focus:border-indigo-500 focus:bg-white px-6 py-4.5 rounded-[1.5rem] outline-none font-bold text-slate-800 transition-all shadow-sm"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Mobile Connectivity</label>
                    <input 
                      required
                      type="tel"
                      value={newLead.phone}
                      onChange={(e) => setNewLead({...newLead, phone: e.target.value})}
                      placeholder="+91 XXXXX XXXXX"
                      className="w-full bg-slate-50 border-2 border-transparent focus:border-indigo-500 focus:bg-white px-6 py-4.5 rounded-[1.5rem] outline-none font-bold text-slate-800 transition-all shadow-sm"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Target Destination</label>
                    <input 
                      type="text"
                      value={newLead.destination}
                      onChange={(e) => setNewLead({...newLead, destination: e.target.value})}
                      placeholder="e.g. Dubai, Mauritius"
                      className="w-full bg-slate-50 border-2 border-transparent focus:border-indigo-500 focus:bg-white px-6 py-4.5 rounded-[1.5rem] outline-none font-bold text-slate-800 transition-all shadow-sm"
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Intelligence Notes</label>
                  <textarea 
                    rows={4}
                    value={newLead.notes}
                    onChange={(e) => setNewLead({...newLead, notes: e.target.value})}
                    placeholder="Document specific requirements, behavioral cues or preferences..."
                    className="w-full bg-slate-50 border-2 border-transparent focus:border-indigo-500 focus:bg-white px-6 py-4.5 rounded-[1.5rem] outline-none font-bold text-slate-800 transition-all resize-none shadow-sm"
                  />
                </div>

                <div className="flex gap-4 pt-4">
                  <button 
                    type="button"
                    onClick={() => { setIsAddModalOpen(false); setEditingLead(null); }}
                    className="flex-1 py-5 bg-white border-2 border-slate-100 text-slate-400 rounded-2xl font-black text-lg hover:bg-slate-50 transition-all"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    disabled={loading}
                    className="flex-[2] bg-indigo-600 text-white py-5 rounded-2xl font-black text-lg shadow-2xl shadow-indigo-100 hover:bg-indigo-700 transition-all active:scale-[0.98] flex items-center justify-center gap-3"
                  >
                    {loading && <Loader2 className="animate-spin" size={24} />}
                    {editingLead ? 'Update Integration' : 'Finalize Creation'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Toast Feedback */}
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

export default CRM;

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  destination?: string;
  source: 'website' | 'google' | 'manual';
  status: 'new' | 'contacted' | 'qualified' | 'converted' | 'lost';
  notes?: string;
  createdAt: string;
}

export const crmService = {
  async getLeads() {
    const res = await fetch("/api/crm/leads");
    if (!res.ok) throw new Error((await res.json()).message);
    return res.json();
  },

  async createLead(data: Partial<Lead>) {
    const res = await fetch("/api/crm/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error((await res.json()).message);
    return res.json();
  },

  async updateLead(id: string, data: Partial<Lead>) {
    const res = await fetch(`/api/crm/leads/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error((await res.json()).message);
    return res.json();
  },

  async deleteLead(id: string) {
    const res = await fetch(`/api/crm/leads/${id}`, {
      method: "DELETE",
    });
    if (!res.ok) throw new Error((await res.json()).message);
    return res.json();
  },

  async captureLead(data: Partial<Lead>) {
    const res = await fetch("/api/leads/capture", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error((await res.json()).message);
    return res.json();
  }
};

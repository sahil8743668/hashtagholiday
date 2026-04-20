export interface User {
  id: string;
  email: string;
  name: string;
  role?: 'admin' | 'travel-expert' | 'user';
  stats?: {
    tripsTaken: number;
    destinations: number;
    loyaltyPoints: number;
  };
  activity?: Array<{
    title: string;
    date: string;
    desc: string;
  }>;
  settings?: {
    notifications?: boolean;
    newsletter?: boolean;
    twoFactor?: boolean;
  };
  paymentMethods?: Array<{
    id: string;
    brand: string;
    last4: string;
    expiry: string;
    isDefault: boolean;
  }>;
}

export const authService = {
  async register(data: any) {
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error((await res.json()).message);
    return res.json();
  },

  async login(data: any) {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error((await res.json()).message);
    return res.json();
  },

  async logout() {
    const res = await fetch("/api/auth/logout", { method: "POST" });
    return res.json();
  },

  async getMe() {
    const res = await fetch("/api/auth/me");
    if (!res.ok) throw new Error("Not authenticated");
    return res.json();
  },

  async updateProfile(data: Partial<User>) {
    const res = await fetch("/api/auth/profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error((await res.json()).message);
    return res.json();
  },

  async forgotPassword(email: string) {
    const res = await fetch("/api/auth/forgot-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    if (!res.ok) throw new Error((await res.json()).message);
    return res.json();
  },
};

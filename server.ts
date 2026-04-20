import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import cookieParser from "cookie-parser";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const USERS_FILE = path.join(__dirname, "users.json");
const LEADS_FILE = path.join(__dirname, "leads.json");
const JWT_SECRET = process.env.JWT_SECRET || "fallback_secret";

// Initialize files if they don't exist
if (!fs.existsSync(USERS_FILE)) {
  fs.writeFileSync(USERS_FILE, JSON.stringify([]));
}
if (!fs.existsSync(LEADS_FILE)) {
  fs.writeFileSync(LEADS_FILE, JSON.stringify([]));
}

const getUsers = () => JSON.parse(fs.readFileSync(USERS_FILE, "utf-8"));
const saveUsers = (users: any) => fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));

const getLeads = () => JSON.parse(fs.readFileSync(LEADS_FILE, "utf-8"));
const saveLeads = (leads: any) => fs.writeFileSync(LEADS_FILE, JSON.stringify(leads, null, 2));

// Middleware to check if user is admin or travel expert
const authorize = (roles: string[]) => {
  return (req: any, res: any, next: any) => {
    const token = req.cookies.token;
    if (!token) {
      console.log('Authorization failed: No token found in cookies');
      return res.status(401).json({ message: "Not authenticated" });
    }

    try {
      const decoded: any = jwt.verify(token, JWT_SECRET);
      const users = getUsers();
      const user = users.find((u: any) => u.id === decoded.id);
      
      if (!user) {
        console.log('Authorization failed: User not found for ID', decoded.id);
        return res.status(401).json({ message: "User not found" });
      }
      
      if (!roles.includes(user.role || 'user')) {
        console.log('Authorization failed: Insufficient permissions for user', user.email, 'Role:', user.role);
        return res.status(403).json({ message: "Forbidden: Insufficient permissions" });
      }
      
      req.user = user;
      next();
    } catch (error) {
      console.log('Authorization failed: Invalid token');
      res.status(401).json({ message: "Invalid token" });
    }
  };
};

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Ensure at least one admin exists
  const users = getUsers();
  if (!users.find((u: any) => u.role === 'admin')) {
    const hashedPassword = await bcrypt.hash("admin123", 10);
    users.push({
      id: "admin-1",
      email: "admin@hashtagholidays.com",
      password: hashedPassword,
      name: "Admin User",
      role: "admin",
      stats: {
        tripsTaken: 15,
        destinations: 10,
        loyaltyPoints: 5000
      },
      activity: [
        { title: "Dashboard Accessed", date: new Date().toISOString(), desc: "Admin logged into CRM panel" }
      ]
    });
    saveUsers(users);
  }

  app.use(express.json());
  app.use(cookieParser());
  app.use(cors());

  // Google OAuth Routes
  app.get("/api/auth/google/url", (req, res) => {
    const rootUrl = "https://accounts.google.com/o/oauth2/v2/auth";
    const options = {
      redirect_uri: `${process.env.APP_URL || "http://localhost:3000"}/auth/google/callback`,
      client_id: process.env.GOOGLE_CLIENT_ID || "",
      access_type: "offline",
      response_type: "code",
      prompt: "consent",
      scope: [
        "https://www.googleapis.com/auth/userinfo.profile",
        "https://www.googleapis.com/auth/userinfo.email",
      ].join(" "),
    };

    const qs = new URLSearchParams(options);
    res.json({ url: `${rootUrl}?${qs.toString()}` });
  });

  app.get("/auth/google/callback", async (req, res) => {
    const code = req.query.code as string;

    if (!code) {
      return res.status(400).send("No code provided");
    }

    try {
      // Exchange code for tokens
      const tokenResponse = await fetch("https://oauth2.googleapis.com/token", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          code,
          client_id: process.env.GOOGLE_CLIENT_ID || "",
          client_secret: process.env.GOOGLE_CLIENT_SECRET || "",
          redirect_uri: `${process.env.APP_URL || "http://localhost:3000"}/auth/google/callback`,
          grant_type: "authorization_code",
        }),
      });

      const tokens = await tokenResponse.json();
      
      if (tokens.error) {
        throw new Error(tokens.error_description || tokens.error);
      }

      // Get user info from Google
      const userResponse = await fetch(`https://www.googleapis.com/oauth2/v1/userinfo?alt=json&access_token=${tokens.access_token}`);

      const googleUser = await userResponse.json();

      // Find or create user
      const users = getUsers();
      let user = users.find((u: any) => u.email === googleUser.email);

      if (!user) {
        // Create new user for Google login
        user = {
          id: Date.now().toString(),
          email: googleUser.email,
          name: googleUser.name,
          googleId: googleUser.id,
          avatar: googleUser.picture,
          role: 'user', // Default role
          // No password for Google users
        };
        users.push(user);
        saveUsers(users);
      }

      // Generate JWT
      const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: "7d" });

      res.cookie("token", token, {
        httpOnly: true,
        secure: true, // Required for SameSite=None
        sameSite: "none",
        maxAge: 7 * 24 * 60 * 60 * 1000,
      });

      // Send success message to parent window and close popup
      res.send(`
        <html>
          <body>
            <script>
              if (window.opener) {
                window.opener.postMessage({ type: 'OAUTH_AUTH_SUCCESS' }, '*');
                window.close();
              } else {
                window.location.href = '/';
              }
            </script>
            <p>Authentication successful. This window should close automatically.</p>
          </body>
        </html>
      `);
    } catch (error: any) {
      console.error("Google Auth Error:", error);
      res.status(500).send(`Authentication failed: ${error.message}`);
    }
  });

  // Auth Routes
  app.post("/api/auth/register", async (req, res) => {
    try {
      const { email, password, name } = req.body;
      const users = getUsers();

      if (users.find((u: any) => u.email === email)) {
        return res.status(400).json({ message: "User already exists" });
      }

      const hashedPassword = await bcrypt.hash(password, 10);
      const newUser = { 
        id: Date.now().toString(), 
        email, 
        password: hashedPassword, 
        name,
        role: 'user', // Default role
        stats: {
          tripsTaken: 0,
          destinations: 0,
          loyaltyPoints: 0
        },
        activity: []
      };
      users.push(newUser);
      saveUsers(users);

      const token = jwt.sign({ id: newUser.id, email: newUser.email }, JWT_SECRET, { expiresIn: "7d" });
      
      res.cookie("token", token, {
        httpOnly: true,
        secure: true,
        sameSite: "none",
        maxAge: 7 * 24 * 60 * 60 * 1000,
      });

      res.status(201).json({ user: { id: newUser.id, email: newUser.email, name: newUser.name, role: newUser.role } });
    } catch (error) {
      res.status(500).json({ message: "Server error" });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const { email, password } = req.body;
      const users = getUsers();
      const user = users.find((u: any) => u.email === email);

      if (!user || !(await bcrypt.compare(password, user.password))) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: "7d" });

      res.cookie("token", token, {
        httpOnly: true,
        secure: true,
        sameSite: "none",
        maxAge: 7 * 24 * 60 * 60 * 1000,
      });

      res.json({ user: { id: user.id, email: user.email, name: user.name, role: user.role } });
    } catch (error) {
      res.status(500).json({ message: "Server error" });
    }
  });

  app.post("/api/auth/logout", (req, res) => {
    res.clearCookie("token");
    res.json({ message: "Logged out" });
  });

  app.get("/api/auth/me", (req, res) => {
    const token = req.cookies.token;
    if (!token) return res.status(401).json({ message: "Not authenticated" });

    try {
      const decoded: any = jwt.verify(token, JWT_SECRET);
      const users = getUsers();
      const user = users.find((u: any) => u.id === decoded.id);
      if (!user) return res.status(401).json({ message: "User not found" });

      // Ensure stats exist
      if (!user.stats) {
        user.stats = { tripsTaken: 0, destinations: 0, loyaltyPoints: 0 };
      }

      const { password, ...userWithoutPassword } = user;
      res.json({ user: userWithoutPassword });
    } catch (error) {
      res.status(401).json({ message: "Invalid token" });
    }
  });

  app.patch("/api/auth/profile", (req, res) => {
    const token = req.cookies.token;
    if (!token) return res.status(401).json({ message: "Not authenticated" });

    try {
      const decoded: any = jwt.verify(token, JWT_SECRET);
      const users = getUsers();
      const userIndex = users.findIndex((u: any) => u.id === decoded.id);
      
      if (userIndex === -1) return res.status(401).json({ message: "User not found" });
      
      // Prevent role/email/password change via this route for simplicity/security in this context
      const { role, email, password, id, ...allowedUpdates } = req.body;
      
      const oldName = users[userIndex].name;
      users[userIndex] = { ...users[userIndex], ...allowedUpdates };
      
      // Add more descriptive activity log
      if (!users[userIndex].activity) users[userIndex].activity = [];
      
      let activityTitle = "Settings Updated";
      let activityDesc = "Account settings were updated";

      if (allowedUpdates.name && allowedUpdates.name !== oldName) {
        activityTitle = "Name Changed";
        activityDesc = `Name updated from ${oldName} to ${allowedUpdates.name}`;
      } else if (allowedUpdates.settings) {
        activityTitle = "Security Update";
        activityDesc = "Notification or security settings modified";
      } else if (allowedUpdates.paymentMethods) {
        activityTitle = "Payments Updated";
        activityDesc = "Billing information or cards modified";
      } else if (allowedUpdates.stats) {
        activityTitle = "Stats Refreshed";
        activityDesc = "User travel achievements updated";
      } else if (allowedUpdates.activity && allowedUpdates.activity.length === 0) {
        // Handled by client usually, but if sent empty activity
        activityTitle = "History Cleared";
        activityDesc = "Activity logs were erased";
      }

      users[userIndex].activity.unshift({
        title: activityTitle,
        date: new Date().toISOString(),
        desc: activityDesc
      });
      // Keep only last 10 activities
      users[userIndex].activity = users[userIndex].activity.slice(0, 10);

      saveUsers(users);
      
      const { password: p, ...userWithoutPassword } = users[userIndex];
      res.json({ user: userWithoutPassword });
    } catch (error) {
      res.status(500).json({ message: "Server error" });
    }
  });

  // CRM Routes
  app.get("/api/crm/leads", authorize(['admin', 'travel-expert']), (req, res) => {
    res.json(getLeads());
  });

  app.post("/api/crm/leads", authorize(['admin', 'travel-expert']), (req, res) => {
    const leads = getLeads();
    const newLead = {
      id: Date.now().toString(),
      ...req.body,
      createdAt: new Date().toISOString(),
      status: req.body.status || 'new'
    };
    leads.push(newLead);
    saveLeads(leads);

    // Activity log for the admin
    const users = getUsers();
    const user = users.find((u: any) => u.id === (req as any).user.id);
    if (user) {
      if (!user.activity) user.activity = [];
      user.activity.unshift({
        title: "Lead Created",
        date: new Date().toISOString(),
        desc: `Added new lead: ${newLead.name}`
      });
      user.activity = user.activity.slice(0, 10);
      saveUsers(users);
    }

    res.status(201).json(newLead);
  });

  app.patch("/api/crm/leads/:id", authorize(['admin', 'travel-expert']), (req, res) => {
    const leads = getLeads();
    const index = leads.findIndex((l: any) => l.id === req.params.id);
    if (index === -1) return res.status(404).json({ message: "Lead not found" });
    
    const oldStatus = leads[index].status;
    leads[index] = { ...leads[index], ...req.body };
    saveLeads(leads);

    // Activity log for the admin
    const users = getUsers();
    const user = users.find((u: any) => u.id === (req as any).user.id);
    if (user && req.body.status && req.body.status !== oldStatus) {
      if (!user.activity) user.activity = [];
      user.activity.unshift({
        title: "Lead Updated",
        date: new Date().toISOString(),
        desc: `Status of ${leads[index].name} changed to ${req.body.status}`
      });
      user.activity = user.activity.slice(0, 10);
      saveUsers(users);
    }

    res.json(leads[index]);
  });

  app.delete("/api/crm/leads/:id", authorize(['admin', 'travel-expert']), (req, res) => {
    console.log('DELETE request received for lead ID:', req.params.id);
    const leads = getLeads();
    const index = leads.findIndex((l: any) => l.id === req.params.id);
    if (index === -1) return res.status(404).json({ message: "Lead not found" });
    
    const deletedLead = leads[index];
    leads.splice(index, 1);
    saveLeads(leads);

    // Activity log for the admin
    const users = getUsers();
    const user = users.find((u: any) => u.id === (req as any).user.id);
    if (user) {
      if (!user.activity) user.activity = [];
      user.activity.unshift({
        title: "Lead Deleted",
        date: new Date().toISOString(),
        desc: `Removed lead: ${deletedLead.name}`
      });
      user.activity = user.activity.slice(0, 10);
      saveUsers(users);
    }

    res.json({ message: "Lead deleted successfully" });
  });

  // Public lead capture (from website)
  app.post("/api/leads/capture", (req, res) => {
    const leads = getLeads();
    const newLead = {
      id: Date.now().toString(),
      ...req.body,
      source: req.body.source || 'website',
      createdAt: new Date().toISOString(),
      status: 'new'
    };
    leads.push(newLead);
    saveLeads(leads);
    res.status(201).json({ message: "Lead captured successfully" });
  });

  // Simple Password Recovery (Mocking email sending)
  app.post("/api/auth/forgot-password", (req, res) => {
    const { email } = req.body;
    const users = getUsers();
    const user = users.find((u: any) => u.email === email);

    if (!user) return res.status(404).json({ message: "User not found" });

    // In a real app, send an email with a reset link
    // For this demo, we'll just return a success message
    res.json({ message: "Password reset instructions sent to your email" });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*all", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();

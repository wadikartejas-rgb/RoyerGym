"use client";
import React, { useState } from "react";

type Role = "OWNER" | "MANAGER" | "TRAINER" | null;

interface Member {
  id: string;
  fullName: string;
  phone: string;
  biometricId: string;
  status: "ACTIVE" | "EXPIRED" | "GRACE_PERIOD";
  planName: string;
  planEndDate: string;
  dueAmount: number;
  assignedTrainer: string;
}

interface GymPlan {
  id: string;
  title: string;
  durationDays: number;
  price: number;
  perks: string;
}

interface StaffTask {
  id: string;
  assignedTo: "MANAGER" | "TRAINER";
  title: string;
  status: "PENDING" | "COMPLETED";
}

// Exact Brand Emblem: Silver 'R' + Barbell + 3-Point Crown + Neon Green Glow
function RoyerBrandLogo({ size = 64 }: { size?: number }) {
  return (
    <div className="relative flex items-center justify-center select-none" style={{ width: size, height: size }}>
      <div className="absolute inset-0 bg-[#39ff14]/25 blur-xl rounded-2xl" />
      <svg viewBox="0 0 120 120" className="w-full h-full relative z-10 drop-shadow-[0_0_12px_rgba(57,255,20,0.65)]">
        <defs>
          <linearGradient id="silverMetal" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="50%" stopColor="#a1a1aa" />
            <stop offset="100%" stopColor="#52525b" />
          </linearGradient>
          <linearGradient id="neonRim" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#a3e635" />
            <stop offset="100%" stopColor="#22c55e" />
          </linearGradient>
        </defs>

        {/* Carbon Dark Rounded App Icon Base */}
        <rect x="6" y="6" width="108" height="108" rx="24" fill="#111215" stroke="url(#neonRim)" strokeWidth="2.5" />

        {/* 3-Point Crown on Top */}
        <path
          d="M42,35 L46,21 L60,29 L74,21 L78,35 Z"
          fill="url(#silverMetal)"
          stroke="url(#neonRim)"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Barbell Plates Left & Right */}
        <rect x="16" y="54" width="5" height="22" rx="2" fill="url(#silverMetal)" />
        <rect x="23" y="48" width="6" height="34" rx="2" fill="url(#silverMetal)" stroke="url(#neonRim)" strokeWidth="1.5" />
        <rect x="91" y="48" width="6" height="34" rx="2" fill="url(#silverMetal)" stroke="url(#neonRim)" strokeWidth="1.5" />
        <rect x="99" y="54" width="5" height="22" rx="2" fill="url(#silverMetal)" />

        {/* Barbell Bar */}
        <rect x="29" y="62" width="62" height="6" fill="url(#silverMetal)" />

        {/* Signature Stylized 'R' Emerging Over Barbell */}
        <path
          d="M42,88 L42,42 L67,42 C77,42 82,48 82,56 C82,63 77,68 69,70 L83,88 L70,88 L58,71 L52,71 L52,88 Z M52,51 L52,62 L65,62 C69,62 72,60 72,56.5 C72,53 69,51 65,51 Z"
          fill="url(#silverMetal)"
          stroke="url(#neonRim)"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export default function RoyerGymEnterprisePortal() {
  const [role, setRole] = useState<Role>(null);
  const [email, setEmail] = useState("owner@royergym.com");
  const [password, setPassword] = useState("••••••••");
  const [activeTab, setActiveTab] = useState("Dashboard");

  const [members, setMembers] = useState<Member[]>([
    { id: "1", fullName: "Rohan K.", phone: "9876543210", biometricId: "BIO-4821", status: "ACTIVE", planName: "3 Months Pro", planEndDate: "2027-03-18", dueAmount: 0, assignedTrainer: "Coach Vikram" },
    { id: "2", fullName: "Kann M.", phone: "9765432109", biometricId: "BIO-3341", status: "EXPIRED", planName: "1 Month Starter", planEndDate: "2026-12-18", dueAmount: 1200, assignedTrainer: "Coach Neha" },
    { id: "3", fullName: "Lina N.", phone: "9820112233", biometricId: "BIO-1092", status: "GRACE_PERIOD", planName: "3 Months Pro", planEndDate: "2026-12-23", dueAmount: 3000, assignedTrainer: "Coach Vikram" },
  ]);

  const [plans, setPlans] = useState<GymPlan[]>([
    { id: "p1", title: "1 Month Starter", durationDays: 30, price: 1200, perks: "Gym Access + AI App" },
    { id: "p2", title: "3 Months Transformation", durationDays: 90, price: 3000, perks: "Diet Chart + AI Coach" },
    { id: "p3", title: "1 Year Royal VIP", durationDays: 365, price: 9000, perks: "All Access + 4 PT Sessions" },
  ]);

  const [tasks, setTasks] = useState<StaffTask[]>([
    { id: "t1", assignedTo: "MANAGER", title: "Kann M. व Lina N. यांची बाकी फी गोळा करून पॅकेज रिन्यू करा.", status: "PENDING" },
    { id: "t2", assignedTo: "TRAINER", title: "सकाळच्या बॅचमधील नवीन मेंबर्सचे BMI आणि वर्कआउट प्लॅन अपडेट करा.", status: "PENDING" },
  ]);

  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [newTaskAssignee, setNewTaskAssignee] = useState<"MANAGER" | "TRAINER">("MANAGER");
  const [newPlanTitle, setNewPlanTitle] = useState("");
  const [newPlanPrice, setNewPlanPrice] = useState("");
  const [newPlanDays, setNewPlanDays] = useState("30");

  const handleSelectRole = (selectedRole: Role) => {
    setRole(selectedRole);
    setActiveTab("Dashboard");
  };

  const handleAllocateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    setTasks([{ id: String(Date.now()), assignedTo: newTaskAssignee, title: newTaskTitle, status: "PENDING" }, ...tasks]);
    setNewTaskTitle("");
    alert(`✅ काम ${newTaskAssignee} ला नेमून दिले आहे!`);
  };

  const handleRenewMember = (member: Member, days: number, paidAmount: number) => {
    const nextDate = new Date();
    nextDate.setDate(nextDate.getDate() + days);
    setMembers(members.map((m) => (m.id === member.id ? { ...m, status: "ACTIVE", dueAmount: 0, planEndDate: nextDate.toISOString() } : m)));
    alert(`💵 ₹${paidAmount} पेमेंट जमा झाले! ${member.fullName} यांचे पॅकेज ${days} दिवसांसाठी रिन्यू झाले.`);
  };

  const handleAddPlan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPlanTitle || !newPlanPrice) return;
    setPlans([...plans, { id: String(Date.now()), title: newPlanTitle, durationDays: Number(newPlanDays), price: Number(newPlanPrice), perks: "Custom Package" }]);
    setNewPlanTitle("");
    setNewPlanPrice("");
    alert("✅ नवीन जिम पॅकेज प्लॅन तयार झाला!");
  };

  const toggleTaskStatus = (id: string) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, status: t.status === "PENDING" ? "COMPLETED" : "PENDING" } : t)));
  };

  // ==================== 1. BRANDED ROYER GYM LOGIN & DEMO PORTAL ====================
  if (!role) {
    return (
      <div className="min-h-screen bg-[#0a0b0d] text-white flex items-center justify-center p-6 font-sans relative overflow-hidden">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#39ff14]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-2 gap-8 bg-[#121418] border border-zinc-800 rounded-3xl p-8 md:p-10 shadow-2xl relative z-10">
          
          {/* Left: Brand Identity + Login */}
          <div className="flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-zinc-800 pb-8 lg:pb-0 lg:pr-8">
            <div>
              <div className="flex items-center gap-4 mb-8">
                <RoyerBrandLogo size={72} />
                <div>
                  <h1 className="text-3xl font-black tracking-wider">
                    <span className="text-zinc-200">ROYER </span>
                    <span className="text-[#4ade80]">GYM</span>
                  </h1>
                  <p className="text-[11px] text-zinc-400 font-bold tracking-[0.22em] uppercase mt-0.5">
                    — UNLEASH YOUR STRENGTH —
                  </p>
                </div>
              </div>

              <h2 className="text-lg font-bold mb-1">Admin Command Center Login</h2>
              <p className="text-xs text-zinc-400 mb-6">तुमच्या रोलनुसार डॅशबोर्डमध्ये प्रवेश करा.</p>

              <div className="space-y-4">
                <div>
                  <label className="text-xs text-zinc-400 block mb-1.5">Official Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#0a0b0d] border border-zinc-800 focus:border-[#4ade80] outline-none rounded-xl px-4 py-3 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="text-xs text-zinc-400 block mb-1.5">Password</label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-[#0a0b0d] border border-zinc-800 focus:border-[#4ade80] outline-none rounded-xl px-4 py-3 text-sm text-white"
                  />
                </div>
                <button
                  onClick={() => handleSelectRole("OWNER")}
                  className="w-full bg-gradient-to-r from-[#4ade80] to-[#a3e635] hover:opacity-95 text-black font-black py-3.5 rounded-xl text-sm transition cursor-pointer shadow-[0_0_20px_rgba(74,222,128,0.3)]"
                >
                  ENTER COMMAND CENTER &gt;
                </button>
              </div>
            </div>

            <p className="text-[11px] text-zinc-500 mt-6">Powered by Tejas IT Soft • v1.0.0 | All Rights Reserved © 2026</p>
          </div>

          {/* Right: Interactive Role Demo Cards */}
          <div className="flex flex-col justify-center">
            <span className="text-[11px] font-black uppercase tracking-widest text-[#4ade80] bg-[#4ade80]/10 border border-[#4ade80]/30 px-3 py-1 rounded-full w-fit mb-3">
              ⚡ Interactive Demo Access
            </span>
            <h3 className="text-lg font-extrabold mb-1">जिम रोलनुसार डेमो डॅशबोर्ड निवडा:</h3>
            <p className="text-xs text-zinc-400 mb-5">प्रत्येक पदाचे अधिकार तपासण्यासाठी खालील कार्डवर क्लिक करा:</p>

            <div className="space-y-3.5">
              <button
                onClick={() => handleSelectRole("OWNER")}
                className="w-full text-left bg-[#0a0b0d] hover:bg-zinc-900 border border-zinc-800 hover:border-[#4ade80] p-4 rounded-2xl transition cursor-pointer group"
              >
                <div className="flex justify-between items-center">
                  <span className="font-black text-base text-white group-hover:text-[#4ade80]">👑 Gym Owner (मालक)</span>
                  <span className="text-xs bg-[#4ade80] text-black font-black px-3 py-1 rounded-lg">Launch &gt;</span>
                </div>
                <p className="text-xs text-zinc-400 mt-1.5">• रेव्हेन्यू ग्राफ, मेंबर रिव्ह्यूज, आणि Manager व Trainers ना कामे नेमून देणे.</p>
              </button>

              <button
                onClick={() => handleSelectRole("MANAGER")}
                className="w-full text-left bg-[#0a0b0d] hover:bg-zinc-900 border border-zinc-800 hover:border-sky-400 p-4 rounded-2xl transition cursor-pointer group"
              >
                <div className="flex justify-between items-center">
                  <span className="font-black text-base text-white group-hover:text-sky-400">💼 Gym Manager (मॅनेजर)</span>
                  <span className="text-xs bg-sky-400 text-black font-black px-3 py-1 rounded-lg">Launch &gt;</span>
                </div>
                <p className="text-xs text-zinc-400 mt-1.5">• Cash/UPI पेमेंट गोळा करणे, पॅकेज रिन्यूअल व नवीन पॅकेज प्लॅन कस्टमाईझ करणे.</p>
              </button>

              <button
                onClick={() => handleSelectRole("TRAINER")}
                className="w-full text-left bg-[#0a0b0d] hover:bg-zinc-900 border border-zinc-800 hover:border-amber-400 p-4 rounded-2xl transition cursor-pointer group"
              >
                <div className="flex justify-between items-center">
                  <span className="font-black text-base text-white group-hover:text-amber-400">💪 Head Trainer (ट्रेनर)</span>
                  <span className="text-xs bg-amber-400 text-black font-black px-3 py-1 rounded-lg">Launch &gt;</span>
                </div>
                <p className="text-xs text-zinc-400 mt-1.5">• मेंबर्सना वर्कआउट व डाएट प्लॅन देणे आणि मालकाने दिलेले ट्रेनिंग टास्क पूर्ण करणे.</p>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ==================== 2. MOCKUP-MATCHED COMMAND CENTER DASHBOARD ====================
  const roleMenus: Record<Exclude<Role, null>, string[]> = {
    OWNER: ["Dashboard", "Task Allocation", "Members", "Member Reviews"],
    MANAGER: ["Dashboard", "Cash & Renewals", "Plan Customization", "Assigned Tasks"],
    TRAINER: ["Dashboard", "Assigned Trainees", "My Tasks"],
  };

  return (
    <div className="min-h-screen bg-[#0a0b0d] text-white flex flex-col md:flex-row font-sans">
      {/* Left Sidebar matching Mockup */}
      <aside className="w-full md:w-64 bg-[#111317] border-b md:border-b-0 md:border-r border-zinc-800/80 p-5 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-3 mb-7">
            <RoyerBrandLogo size={46} />
            <div>
              <h1 className="text-base font-black tracking-wider">
                <span className="text-zinc-200">ROYER </span>
                <span className="text-[#4ade80]">GYM</span>
              </h1>
              <span className="text-[10px] font-bold uppercase text-[#4ade80]">{role} PORTAL</span>
            </div>
          </div>

          <nav className="flex md:flex-col gap-2 overflow-x-auto pb-2 md:pb-0">
            {roleMenus[role].map((item) => (
              <button
                key={item}
                onClick={() => setActiveTab(item)}
                className={`whitespace-nowrap w-full text-left px-4 py-3 rounded-xl text-xs font-bold transition cursor-pointer ${
                  activeTab === item ? "bg-[#1e2923] text-[#4ade80] border border-[#4ade80]/40" : "text-zinc-400 hover:bg-zinc-900 hover:text-white"
                }`}
              >
                {item}
              </button>
            ))}
          </nav>
        </div>

        <div className="mt-6 pt-4 border-t border-zinc-800 space-y-2">
          <p className="text-[10px] text-zinc-500 uppercase font-bold">Switch Role:</p>
          <div className="flex gap-1.5">
            {(["OWNER", "MANAGER", "TRAINER"] as const).map((r) => (
              <button
                key={r}
                onClick={() => handleSelectRole(r)}
                className={`flex-1 py-1.5 rounded-lg text-[10px] font-bold cursor-pointer ${role === r ? "bg-[#4ade80] text-black" : "bg-zinc-900 text-zinc-400"}`}
              >
                {r}
              </button>
            ))}
          </div>
          <button
            onClick={() => setRole(null)}
            className="w-full bg-rose-500/15 text-rose-400 border border-rose-500/30 py-2 rounded-xl text-xs font-bold cursor-pointer mt-2"
          >
            🚪 Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-8 overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-xl font-black">Admin Command Center — {activeTab}</h2>
            <p className="text-xs text-zinc-400">Logged in as: <span className="text-[#4ade80] font-bold">{role}</span></p>
          </div>
          <button
            onClick={() => window.open("http://localhost:5000/api/admin/export-excel", "_blank")}
            className="bg-[#4ade80] text-black font-bold px-4 py-2 rounded-xl text-xs cursor-pointer"
          >
            📥 Export Excel (.xlsx)
          </button>
        </div>

        {/* OWNER DASHBOARD (Matches Mockup Charts + Expiring Soon + Task Allocation) */}
        {role === "OWNER" && (
          <>
            {activeTab === "Dashboard" && (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                  <div className="bg-[#121418] border border-zinc-800 p-5 rounded-2xl">
                    <p className="text-zinc-400 text-xs">Active Members</p>
                    <h3 className="text-3xl font-black mt-1">185</h3>
                  </div>
                  <div className="bg-[#121418] border border-[#4ade80]/40 p-5 rounded-2xl">
                    <p className="text-zinc-400 text-xs">Live in Gym Now</p>
                    <h3 className="text-3xl font-black text-[#4ade80] mt-1">24 <span className="text-xs font-normal text-zinc-400">(Moderate)</span></h3>
                  </div>
                  <div className="bg-[#121418] border border-zinc-800 p-5 rounded-2xl">
                    <p className="text-zinc-400 text-xs">Today&apos;s Revenue</p>
                    <h3 className="text-3xl font-black mt-1">₹12,500</h3>
                  </div>
                  <div className="bg-[#121418] border border-zinc-800 p-5 rounded-2xl">
                    <p className="text-zinc-400 text-xs">Pending Renewals</p>
                    <h3 className="text-3xl font-black text-amber-400 mt-1">6 Members</h3>
                  </div>
                </div>

                {/* Chart + Expiring Soon & Live Check-in Feed (Matches Mockup Image 1) */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                  <div className="lg:col-span-2 bg-[#121418] border border-zinc-800 p-6 rounded-2xl">
                    <div className="flex justify-between items-center mb-4">
                      <h4 className="font-bold text-sm">Monthly Revenue &amp; Attendance Trends</h4>
                      <span className="text-xs text-[#4ade80]">● Revenue &nbsp; ● Attendance</span>
                    </div>
                    <svg viewBox="0 0 500 150" className="w-full h-40 overflow-visible">
                      <defs>
                        <linearGradient id="neonFill" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#4ade80" stopOpacity="0.35" />
                          <stop offset="100%" stopColor="#4ade80" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <path d="M0,120 Q80,100 150,70 T300,55 T420,25 L500,15 L500,150 L0,150 Z" fill="url(#neonFill)" />
                      <path d="M0,120 Q80,100 150,70 T300,55 T420,25 L500,15" fill="none" stroke="#4ade80" strokeWidth="3" />
                      <path d="M0,135 Q100,125 180,95 T340,85 T500,45" fill="none" stroke="#38bdf8" strokeWidth="2.5" />
                    </svg>
                    <div className="flex justify-between text-[11px] text-zinc-500 mt-2">
                      <span>Jan</span><span>Mar</span><span>May</span><span>Jul</span><span>Sep</span><span>Dec</span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="bg-[#121418] border border-zinc-800 p-5 rounded-2xl">
                      <h4 className="font-bold text-sm mb-3">Expiring Soon</h4>
                      {members.map((m) => (
                        <div key={m.id} className="flex justify-between items-center py-2 border-b border-zinc-800/60 last:border-0 text-xs">
                          <span>{m.fullName}</span>
                          <span className="bg-[#4ade80]/20 text-[#4ade80] px-2 py-0.5 rounded font-bold">Remind</span>
                        </div>
                      ))}
                    </div>

                    <div className="bg-[#121418] border border-zinc-800 p-5 rounded-2xl">
                      <h4 className="font-bold text-sm mb-3">Live Check-in Feed</h4>
                      <p className="text-xs text-zinc-400 mb-1.5">● Rohan K. — Checked in 2m ago</p>
                      <p className="text-xs text-zinc-400">● Kann M. — Checked in 5m ago</p>
                    </div>
                  </div>
                </div>
              </>
            )}

            {(activeTab === "Dashboard" || activeTab === "Task Allocation") && (
              <div className="bg-[#121418] border border-zinc-800 rounded-2xl p-6 mb-6">
                <h3 className="text-base font-bold text-[#4ade80] mb-3">📋 Allocate Work / Pitch to Manager &amp; Trainers</h3>
                <form onSubmit={handleAllocateTask} className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-4">
                  <select
                    value={newTaskAssignee}
                    onChange={(e) => setNewTaskAssignee(e.target.value as "MANAGER" | "TRAINER")}
                    className="bg-[#0a0b0d] border border-zinc-700 px-3 py-2.5 rounded-xl text-sm text-white"
                  >
                    <option value="MANAGER">💼 Gym Manager</option>
                    <option value="TRAINER">💪 Head Trainer</option>
                  </select>
                  <input
                    type="text"
                    placeholder="कामाचे स्वरूप लिहा..."
                    value={newTaskTitle}
                    onChange={(e) => setNewTaskTitle(e.target.value)}
                    className="md:col-span-2 bg-[#0a0b0d] border border-zinc-700 px-3 py-2.5 rounded-xl text-sm text-white"
                  />
                  <button type="submit" className="bg-[#4ade80] text-black font-bold py-2.5 rounded-xl text-sm cursor-pointer">
                    + Allocate Task
                  </button>
                </form>
                <div className="space-y-2">
                  {tasks.map((t) => (
                    <div key={t.id} className="bg-zinc-900 p-3 rounded-xl flex justify-between items-center text-xs">
                      <span><strong className="text-[#4ade80]">[{t.assignedTo}]</strong> {t.title}</span>
                      <span className="px-2 py-0.5 rounded bg-zinc-800 text-amber-400">{t.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "Member Reviews" && (
              <div className="bg-[#121418] border border-zinc-800 rounded-2xl p-6">
                <h3 className="text-base font-bold text-amber-400 mb-4">⭐ Member Ratings &amp; Hygiene Reviews</h3>
                <p className="text-sm text-zinc-300">⭐⭐⭐⭐⭐ (4.9/5 Average Rating across 142 Member Reviews)</p>
              </div>
            )}
          </>
        )}

        {/* MANAGER VIEW */}
        {role === "MANAGER" && (
          <div className="space-y-6">
            <div className="bg-[#121418] border border-zinc-800 rounded-2xl p-6">
              <h3 className="text-base font-bold text-sky-400 mb-4">💵 Counter Cash Collection &amp; Package Renewal</h3>
              <div className="space-y-3">
                {members.map((m) => (
                  <div key={m.id} className="flex justify-between items-center bg-zinc-900 p-4 rounded-xl">
                    <div>
                      <p className="font-bold text-sm">{m.fullName} ({m.biometricId})</p>
                      <p className="text-xs text-zinc-400">Status: {m.status}</p>
                    </div>
                    {m.dueAmount > 0 || m.status !== "ACTIVE" ? (
                      <button
                        onClick={() => handleRenewMember(m, 30, m.dueAmount || 1200)}
                        className="bg-[#4ade80] text-black font-bold px-4 py-2 rounded-xl text-xs cursor-pointer"
                      >
                        💵 Collect ₹{m.dueAmount || 1200} Cash &amp; Renew
                      </button>
                    ) : (
                      <span className="text-xs text-[#4ade80] font-bold">✅ Paid &amp; Active</span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#121418] border border-zinc-800 rounded-2xl p-6">
              <h3 className="text-base font-bold text-[#4ade80] mb-4">🛠️ Plan Customization</h3>
              <form onSubmit={handleAddPlan} className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-4">
                <input type="text" placeholder="Plan Name" value={newPlanTitle} onChange={(e) => setNewPlanTitle(e.target.value)} className="bg-[#0a0b0d] border border-zinc-700 px-3 py-2 rounded-xl text-sm" />
                <input type="number" placeholder="Price (₹)" value={newPlanPrice} onChange={(e) => setNewPlanPrice(e.target.value)} className="bg-[#0a0b0d] border border-zinc-700 px-3 py-2 rounded-xl text-sm" />
                <select value={newPlanDays} onChange={(e) => setNewPlanDays(e.target.value)} className="bg-[#0a0b0d] border border-zinc-700 px-3 py-2 rounded-xl text-sm">
                  <option value="30">30 Days</option>
                  <option value="90">90 Days</option>
                  <option value="365">365 Days</option>
                </select>
                <button type="submit" className="bg-sky-400 text-black font-bold py-2 rounded-xl text-sm cursor-pointer">+ Add Plan</button>
              </form>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {plans.map((p) => (
                  <div key={p.id} className="bg-zinc-900 p-4 rounded-xl border border-zinc-800">
                    <h4 className="font-bold text-sm">{p.title}</h4>
                    <p className="text-xl font-black text-[#4ade80]">₹{p.price}</p>
                    <p className="text-xs text-zinc-400">{p.durationDays} Days</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#121418] border border-zinc-800 rounded-2xl p-6">
              <h3 className="text-base font-bold text-amber-400 mb-3">📌 Owner&apos;s Tasks for Manager</h3>
              {tasks.filter((t) => t.assignedTo === "MANAGER").map((t) => (
                <div key={t.id} className="flex justify-between items-center bg-zinc-900 p-3 rounded-xl mb-2">
                  <span className="text-sm">{t.title}</span>
                  <button onClick={() => toggleTaskStatus(t.id)} className="bg-amber-400 text-black font-bold px-3 py-1 rounded-lg text-xs cursor-pointer">
                    {t.status === "COMPLETED" ? "✅ Done" : "Mark Complete"}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TRAINER VIEW */}
        {role === "TRAINER" && (
          <div className="bg-[#121418] border border-zinc-800 rounded-2xl p-6">
            <h3 className="text-base font-bold text-amber-400 mb-4">📌 Trainer Tasks &amp; Assigned Trainees</h3>
            {tasks.filter((t) => t.assignedTo === "TRAINER").map((t) => (
              <div key={t.id} className="flex justify-between items-center bg-zinc-900 p-3 rounded-xl mb-4">
                <span className="text-sm">{t.title}</span>
                <button onClick={() => toggleTaskStatus(t.id)} className="bg-amber-400 text-black font-bold px-3 py-1 rounded-lg text-xs cursor-pointer">
                  {t.status === "COMPLETED" ? "✅ Done" : "Mark Complete"}
                </button>
              </div>
            ))}
          </div>
        )}
      <footer className="mt-10 pt-4 border-t border-zinc-800/60 text-center text-xs text-zinc-400">Powered by Tejas IT Soft • v1.0.0 | All Rights Reserved © 2026</footer></main>
    </div>
  );
}

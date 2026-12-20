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
  priority: "HIGH" | "NORMAL";
  status: "PENDING" | "COMPLETED";
}

export default function RoyerGymEnterprisePortal() {
  // Authentication & Role State
  const [role, setRole] = useState<Role>(null);
  const [email, setEmail] = useState("owner@royergym.com");
  const [password, setPassword] = useState("••••••••");
  const [activeTab, setActiveTab] = useState("Overview");

  // Live Gym Data States
  const [members, setMembers] = useState<Member[]>([
    { id: "1", fullName: "Rohan Kulkarni", phone: "9876543210", biometricId: "BIO-4821", status: "ACTIVE", planName: "3 Months Pro", planEndDate: "2027-03-18", dueAmount: 0, assignedTrainer: "Coach Vikram" },
    { id: "2", fullName: "Snehal More", phone: "9765432109", biometricId: "BIO-3341", status: "EXPIRED", planName: "1 Month Starter", planEndDate: "2026-12-18", dueAmount: 1200, assignedTrainer: "Coach Neha" },
    { id: "3", fullName: "Amit Deshmukh", phone: "9820112233", biometricId: "BIO-1092", status: "GRACE_PERIOD", planName: "3 Months Pro", planEndDate: "2026-12-23", dueAmount: 3000, assignedTrainer: "Coach Vikram" },
  ]);

  // Manager Customizable Plans
  const [plans, setPlans] = useState<GymPlan[]>([
    { id: "p1", title: "1 Month Starter", durationDays: 30, price: 1200, perks: "Gym Access + AI App" },
    { id: "p2", title: "3 Months Transformation", durationDays: 90, price: 3000, perks: "Diet Chart + AI Coach + Steam" },
    { id: "p3", title: "1 Year Royal VIP", durationDays: 365, price: 9000, perks: "All Access + 4 PT Sessions" },
  ]);

  // Owner -> Manager / Trainer Task Allocation
  const [tasks, setTasks] = useState<StaffTask[]>([
    { id: "t1", assignedTo: "MANAGER", title: "Snehal More व Amit Deshmukh यांची बाकी फी (₹4,200) संध्याकाळपर्यंत गोळा करा.", priority: "HIGH", status: "PENDING" },
    { id: "t2", assignedTo: "TRAINER", title: "सकाळच्या बॅचमधील नवीन ५ मेंबर्सचे BMI आणि बॉडी मेजरमेंट अपडेट करा.", priority: "NORMAL", status: "PENDING" },
  ]);

  // Form States
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [newTaskAssignee, setNewTaskAssignee] = useState<"MANAGER" | "TRAINER">("MANAGER");
  const [newPlanTitle, setNewPlanTitle] = useState("");
  const [newPlanPrice, setNewPlanPrice] = useState("");
  const [newPlanDays, setNewPlanDays] = useState("30");

  // Login Handler
  const handleSelectRole = (selectedRole: Role) => {
    setRole(selectedRole);
    setActiveTab("Overview");
  };

  // Owner: Allocate Small Work / Pitch Note
  const handleAllocateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    setTasks([
      { id: String(Date.now()), assignedTo: newTaskAssignee, title: newTaskTitle, priority: "HIGH", status: "PENDING" },
      ...tasks,
    ]);
    setNewTaskTitle("");
    alert(`✅ काम ${newTaskAssignee} ला यशस्वीरीत्या नेमून दिले आहे!`);
  };

  // Manager: Collect Cash & Renew Package
  const handleRenewMember = (member: Member, days: number, paidAmount: number) => {
    const nextDate = new Date();
    nextDate.setDate(nextDate.getDate() + days);
    setMembers(
      members.map((m) =>
        m.id === member.id
          ? { ...m, status: "ACTIVE", dueAmount: 0, planEndDate: nextDate.toISOString() }
          : m
      )
    );
    alert(`💵 ₹${paidAmount} पेमेंट जमा झाले! ${member.fullName} यांचे पॅकेज ${days} दिवसांसाठी रिन्यू झाले.`);
  };

  // Manager: Add / Customize Package Plan
  const handleAddPlan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPlanTitle || !newPlanPrice) return;
    setPlans([
      ...plans,
      { id: String(Date.now()), title: newPlanTitle, durationDays: Number(newPlanDays), price: Number(newPlanPrice), perks: "Custom Package • Full Access" },
    ]);
    setNewPlanTitle("");
    setNewPlanPrice("");
    alert("✅ नवीन जिम पॅकेज प्लॅन तयार झाला!");
  };

  // Toggle Task Completion
  const toggleTaskStatus = (id: string) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, status: t.status === "PENDING" ? "COMPLETED" : "PENDING" } : t)));
  };

  // ==================== 1. ENTERPRISE ADMIN LOGIN + DEMO ROLE LAUNCHER ====================
  if (!role) {
    return (
      <div className="min-h-screen bg-[#09090b] text-white flex items-center justify-center p-6 font-sans">
        <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-2 gap-8 bg-[#121215] border border-zinc-800 rounded-3xl p-8 md:p-10 shadow-2xl">
          
          {/* Left: Standard Secure Login Form */}
          <div className="flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-zinc-800 pb-8 lg:pb-0 lg:pr-8">
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="w-11 h-11 rounded-2xl bg-lime-400/15 border border-lime-400 flex items-center justify-center text-lime-400 font-black text-2xl">
                  R
                </div>
                <div>
                  <h1 className="text-2xl font-black tracking-wider text-lime-400">ROYER GYM</h1>
                  <p className="text-[11px] text-zinc-400 tracking-widest">ENTERPRISE COMMAND PORTAL</p>
                </div>
              </div>

              <h2 className="text-xl font-bold mb-1">Staff &amp; Management Login</h2>
              <p className="text-xs text-zinc-400 mb-6">तुमच्या पदनुसार (Role) सुरक्षित डॅशबोर्डमध्ये प्रवेश करा.</p>

              <div className="space-y-4">
                <div>
                  <label className="text-xs text-zinc-400 block mb-1.5">Official Email ID</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="text-xs text-zinc-400 block mb-1.5">Password</label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white"
                  />
                </div>
                <button
                  onClick={() => handleSelectRole("OWNER")}
                  className="w-full bg-lime-400 hover:bg-lime-300 text-black font-black py-3.5 rounded-xl text-sm transition cursor-pointer shadow-lg shadow-lime-400/20"
                >
                  SIGN IN TO COMMAND CENTER 🚀
                </button>
              </div>
            </div>

            <p className="text-[11px] text-zinc-500 mt-6">
              🔒 Protected by Role-Based Access Control &amp; Biometric Cloud Sync
            </p>
          </div>

          {/* Right: One-Click Client Demo Role Switcher */}
          <div className="flex flex-col justify-center">
            <span className="text-[11px] font-bold uppercase tracking-widest text-lime-400 bg-lime-400/10 px-3 py-1 rounded-full w-fit mb-3">
              ⚡ Interactive Demo Access
            </span>
            <h3 className="text-lg font-bold mb-2">जिम रोलनुसार डेमो डॅशबोर्ड निवडा:</h3>
            <p className="text-xs text-zinc-400 mb-5">
              प्रत्येक पदासाठी (Owner, Manager, Trainer) स्वतंत्र अधिकार आणि कार्यप्रणाली तपासण्यासाठी खालील कार्डवर क्लिक करा:
            </p>

            <div className="space-y-3.5">
              {/* OWNER CARD */}
              <button
                onClick={() => handleSelectRole("OWNER")}
                className="w-full text-left bg-zinc-950 hover:bg-zinc-900 border border-zinc-800 hover:border-lime-400 p-4 rounded-2xl transition cursor-pointer group"
              >
                <div className="flex justify-between items-center">
                  <span className="font-black text-base text-white group-hover:text-lime-400">👑 Gym Owner (मालक)</span>
                  <span className="text-xs bg-lime-400 text-black font-bold px-2.5 py-1 rounded-lg">Enter &gt;</span>
                </div>
                <p className="text-xs text-zinc-400 mt-1">
                  • संपूर्ण आर्थिक ऑडिट, मेंबर रिव्ह्यूज, आणि Manager व Trainers ना कामे (Tasks) नेमून देणे.
                </p>
              </button>

              {/* MANAGER CARD */}
              <button
                onClick={() => handleSelectRole("MANAGER")}
                className="w-full text-left bg-zinc-950 hover:bg-zinc-900 border border-zinc-800 hover:border-sky-400 p-4 rounded-2xl transition cursor-pointer group"
              >
                <div className="flex justify-between items-center">
                  <span className="font-black text-base text-white group-hover:text-sky-400">💼 Gym Manager (मॅनेजर)</span>
                  <span className="text-xs bg-sky-400 text-black font-bold px-2.5 py-1 rounded-lg">Enter &gt;</span>
                </div>
                <p className="text-xs text-zinc-400 mt-1">
                  • Cash/UPI पेमेंट गोळा करणे, पॅकेज रिन्यूअल, नवीन पॅकेज प्लॅन कस्टमाईझ करणे व टास्क पूर्ण करणे.
                </p>
              </button>

              {/* TRAINER CARD */}
              <button
                onClick={() => handleSelectRole("TRAINER")}
                className="w-full text-left bg-zinc-950 hover:bg-zinc-900 border border-zinc-800 hover:border-amber-400 p-4 rounded-2xl transition cursor-pointer group"
              >
                <div className="flex justify-between items-center">
                  <span className="font-black text-base text-white group-hover:text-amber-400">💪 Head Trainer (ट्रेनर)</span>
                  <span className="text-xs bg-amber-400 text-black font-bold px-2.5 py-1 rounded-lg">Enter &gt;</span>
                </div>
                <p className="text-xs text-zinc-400 mt-1">
                  • मेंबर्सना वर्कआउट व डाएट प्लॅन देणे, बॅच हजेरी आणि मालकाने दिलेले ट्रेनिंग टास्क पाहणे.
                </p>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ==================== 2. ROLE-BASED DASHBOARD INTERFACE ====================
  const roleMenus: Record<Exclude<Role, null>, string[]> = {
    OWNER: ["Overview", "Task Allocation & Pitch", "Member Reviews", "Financials & Gate"],
    MANAGER: ["Overview", "Cash & Renewals", "Plan Customization", "Assigned Tasks"],
    TRAINER: ["Overview", "Assigned Workout Plans", "My Tasks"],
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-white flex flex-col md:flex-row font-sans">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-[#111113] border-b md:border-b-0 md:border-r border-zinc-800 p-5 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-xl font-black text-lime-400 tracking-wider">ROYER GYM</h1>
              <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-zinc-800 text-lime-400">
                {role} VIEW
              </span>
            </div>
          </div>

          <nav className="flex md:flex-col gap-2 overflow-x-auto pb-2 md:pb-0">
            {roleMenus[role].map((item) => (
              <button
                key={item}
                onClick={() => setActiveTab(item)}
                className={`whitespace-nowrap w-full text-left px-4 py-3 rounded-xl text-xs font-bold transition cursor-pointer ${
                  activeTab === item ? "bg-lime-400 text-black" : "text-zinc-400 hover:bg-zinc-900 hover:text-white"
                }`}
              >
                {item}
              </button>
            ))}
          </nav>
        </div>

        {/* Instant Role Switcher in Sidebar for Live Demo */}
        <div className="mt-6 pt-4 border-t border-zinc-800 space-y-2">
          <p className="text-[10px] text-zinc-500 uppercase font-bold">Quick Demo Switch:</p>
          <div className="flex gap-1.5">
            {(["OWNER", "MANAGER", "TRAINER"] as const).map((r) => (
              <button
                key={r}
                onClick={() => handleSelectRole(r)}
                className={`flex-1 py-1.5 rounded-lg text-[10px] font-bold cursor-pointer ${
                  role === r ? "bg-lime-400 text-black" : "bg-zinc-900 text-zinc-400"
                }`}
              >
                {r}
              </button>
            ))}
          </div>
          <button
            onClick={() => setRole(null)}
            className="w-full bg-rose-500/15 hover:bg-rose-500/25 text-rose-400 border border-rose-500/30 py-2 rounded-xl text-xs font-bold cursor-pointer mt-2"
          >
            🚪 Logout to Login Screen
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-8 overflow-y-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl font-black">{activeTab}</h2>
            <p className="text-xs text-zinc-400">Logged in as: <span className="text-lime-400 font-bold">{role}</span></p>
          </div>
          {role === "OWNER" && (
            <button
              onClick={() => window.open("http://localhost:5000/api/admin/export-excel", "_blank")}
              className="bg-lime-400 text-black font-bold px-4 py-2 rounded-xl text-xs cursor-pointer"
            >
              📥 Download Audit Excel
            </button>
          )}
        </div>

        {/* ==================== OWNER VIEWS ==================== */}
        {role === "OWNER" && (
          <>
            {(activeTab === "Overview" || activeTab === "Task Allocation & Pitch") && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                {/* Allocate Work to Manager or Trainer */}
                <div className="bg-[#141417] border border-zinc-800 rounded-2xl p-6">
                  <h3 className="text-base font-bold text-lime-400 mb-1">📋 Allocate Work / Daily Pitch to Staff</h3>
                  <p className="text-xs text-zinc-400 mb-4">मॅनेजर किंवा ट्रेनरला लहान कामे किंवा आजचे टार्गेट नेमून द्या:</p>
                  <form onSubmit={handleAllocateTask} className="space-y-3">
                    <select
                      value={newTaskAssignee}
                      onChange={(e) => setNewTaskAssignee(e.target.value as "MANAGER" | "TRAINER")}
                      className="w-full bg-zinc-950 border border-zinc-700 px-3 py-2.5 rounded-xl text-sm text-white"
                    >
                      <option value="MANAGER">💼 Assign to Gym Manager</option>
                      <option value="TRAINER">💪 Assign to Head Trainer</option>
                    </select>
                    <input
                      type="text"
                      placeholder="कामाचे स्वरूप लिहा (उदा. सर्व एक्सपायर मेंबर्सचा फॉलो-अप घ्या)"
                      value={newTaskTitle}
                      onChange={(e) => setNewTaskTitle(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-700 px-3 py-2.5 rounded-xl text-sm text-white"
                    />
                    <button type="submit" className="w-full bg-lime-400 text-black font-bold py-2.5 rounded-xl text-sm cursor-pointer">
                      ➕ Allocate Task Now
                    </button>
                  </form>
                </div>

                {/* Live Task Status Tracker */}
                <div className="bg-[#141417] border border-zinc-800 rounded-2xl p-6">
                  <h3 className="text-base font-bold text-white mb-4">📊 Staff Task Execution Tracker</h3>
                  <div className="space-y-3">
                    {tasks.map((t) => (
                      <div key={t.id} className="bg-zinc-900 p-3.5 rounded-xl border border-zinc-800 flex justify-between items-center gap-3">
                        <div>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-zinc-800 text-lime-400">{t.assignedTo}</span>
                          <p className="text-xs text-zinc-200 mt-1">{t.title}</p>
                        </div>
                        <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${t.status === "COMPLETED" ? "bg-emerald-500/20 text-emerald-400" : "bg-amber-500/20 text-amber-400"}`}>
                          {t.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {(activeTab === "Overview" || activeTab === "Member Reviews") && (
              <div className="bg-[#141417] border border-zinc-800 rounded-2xl p-6 mb-8">
                <h3 className="text-base font-bold text-amber-400 mb-4">⭐ Member Ratings &amp; Hygiene/Trainer Reviews</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    { name: "Rohan Kulkarni", rating: "⭐⭐⭐⭐⭐ (5.0)", comment: "AI Coach आणि नवीन मशीन्स खूप भारी आहेत. संध्याकाळी गर्दी कळल्यामुळे वेळ वाचतो!" },
                    { name: "Priya Patil", rating: "⭐⭐⭐⭐⭐ (4.9)", comment: "Coach Neha यांचे डाएट गाईडन्स आणि स्वच्छता अप्रतिम आहे." },
                    { name: "Amit Deshmukh", rating: "⭐⭐⭐⭐ (4.5)", comment: "Grace access मुळे पगार होईपर्यंत व्यायाम थांबला नाही, धन्यवाद!" },
                  ].map((rev, i) => (
                    <div key={i} className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl">
                      <p className="font-bold text-sm">{rev.name}</p>
                      <p className="text-xs text-amber-400 my-1">{rev.rating}</p>
                      <p className="text-xs text-zinc-400">&quot;{rev.comment}&quot;</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}

        {/* ==================== MANAGER VIEWS ==================== */}
        {role === "MANAGER" && (
          <>
            {(activeTab === "Overview" || activeTab === "Cash & Renewals") && (
              <div className="bg-[#141417] border border-zinc-800 rounded-2xl p-6 mb-8">
                <h3 className="text-base font-bold text-sky-400 mb-4">💵 Counter Cash Collection &amp; Package Renewal</h3>
                <div className="space-y-3">
                  {members.map((m) => (
                    <div key={m.id} className="flex flex-wrap justify-between items-center bg-zinc-900 p-4 rounded-xl border border-zinc-800 gap-3">
                      <div>
                        <p className="font-bold text-sm">{m.fullName} <span className="text-xs text-lime-400 font-mono">({m.biometricId})</span></p>
                        <p className="text-xs text-zinc-400">Plan: {m.planName} • Status: {m.status}</p>
                      </div>
                      {m.dueAmount > 0 || m.status !== "ACTIVE" ? (
                        <button
                          onClick={() => handleRenewMember(m, 30, m.dueAmount || 1200)}
                          className="bg-emerald-500 hover:bg-emerald-400 text-black font-bold px-4 py-2 rounded-xl text-xs cursor-pointer"
                        >
                          💵 Collect ₹{m.dueAmount || 1200} Cash &amp; Renew
                        </button>
                      ) : (
                        <span className="text-xs text-emerald-400 font-bold">✅ Paid &amp; Active</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {(activeTab === "Overview" || activeTab === "Plan Customization") && (
              <div className="bg-[#141417] border border-zinc-800 rounded-2xl p-6 mb-8">
                <h3 className="text-base font-bold text-lime-400 mb-4">🛠️ Gym Package &amp; Fee Plan Customization</h3>
                <form onSubmit={handleAddPlan} className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-6">
                  <input
                    type="text"
                    placeholder="प्लॅनचे नाव (उदा. Monsoon Offer)"
                    value={newPlanTitle}
                    onChange={(e) => setNewPlanTitle(e.target.value)}
                    className="bg-zinc-950 border border-zinc-700 px-3 py-2.5 rounded-xl text-sm text-white"
                  />
                  <input
                    type="number"
                    placeholder="फी (₹ रक्कम)"
                    value={newPlanPrice}
                    onChange={(e) => setNewPlanPrice(e.target.value)}
                    className="bg-zinc-950 border border-zinc-700 px-3 py-2.5 rounded-xl text-sm text-white"
                  />
                  <select
                    value={newPlanDays}
                    onChange={(e) => setNewPlanDays(e.target.value)}
                    className="bg-zinc-950 border border-zinc-700 px-3 py-2.5 rounded-xl text-sm text-white"
                  >
                    <option value="30">30 Days</option>
                    <option value="90">90 Days</option>
                    <option value="180">180 Days</option>
                    <option value="365">365 Days</option>
                  </select>
                  <button type="submit" className="bg-sky-400 text-black font-bold py-2.5 rounded-xl text-sm cursor-pointer">
                    + Create / Update Plan
                  </button>
                </form>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {plans.map((p) => (
                    <div key={p.id} className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl">
                      <h4 className="font-bold text-base text-white">{p.title}</h4>
                      <p className="text-2xl font-black text-lime-400 my-1">₹{p.price}</p>
                      <p className="text-xs text-zinc-400">{p.durationDays} Days • {p.perks}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {(activeTab === "Overview" || activeTab === "Assigned Tasks") && (
              <div className="bg-[#141417] border border-zinc-800 rounded-2xl p-6">
                <h3 className="text-base font-bold text-amber-400 mb-3">📌 Owner&apos;s Instructions for Manager</h3>
                {tasks.filter((t) => t.assignedTo === "MANAGER").map((t) => (
                  <div key={t.id} className="flex justify-between items-center bg-zinc-900 p-4 rounded-xl border border-zinc-800 mb-2">
                    <p className="text-sm">{t.title}</p>
                    <button
                      onClick={() => toggleTaskStatus(t.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${t.status === "COMPLETED" ? "bg-emerald-500 text-black" : "bg-amber-500 text-black"}`}
                    >
                      {t.status === "COMPLETED" ? "✅ Done" : "Mark Complete"}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {/* ==================== TRAINER VIEWS ==================== */}
        {role === "TRAINER" && (
          <div className="space-y-6">
            <div className="bg-[#141417] border border-zinc-800 rounded-2xl p-6">
              <h3 className="text-base font-bold text-amber-400 mb-3">📌 Tasks Allocated by Gym Owner</h3>
              {tasks.filter((t) => t.assignedTo === "TRAINER").map((t) => (
                <div key={t.id} className="flex justify-between items-center bg-zinc-900 p-4 rounded-xl border border-zinc-800 mb-2">
                  <p className="text-sm">{t.title}</p>
                  <button
                    onClick={() => toggleTaskStatus(t.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${t.status === "COMPLETED" ? "bg-emerald-500 text-black" : "bg-amber-500 text-black"}`}
                  >
                    {t.status === "COMPLETED" ? "✅ Completed" : "Mark Complete"}
                  </button>
                </div>
              ))}
            </div>

            <div className="bg-[#141417] border border-zinc-800 rounded-2xl p-6">
              <h3 className="text-base font-bold text-lime-400 mb-4">💪 Assigned Trainees &amp; Workout Progress</h3>
              <div className="space-y-3">
                {members.map((m) => (
                  <div key={m.id} className="flex justify-between items-center bg-zinc-900 p-4 rounded-xl border border-zinc-800">
                    <div>
                      <p className="font-bold text-sm">{m.fullName}</p>
                      <p className="text-xs text-zinc-400">Assigned Trainer: {m.assignedTrainer} • Plan: {m.planName}</p>
                    </div>
                    <button
                      onClick={() => alert(`${m.fullName} साठी आजचा नवीन Workout & Diet Chart मोबाईल ॲपवर पाठवला!`)}
                      className="bg-lime-400 text-black font-bold px-3.5 py-2 rounded-xl text-xs cursor-pointer"
                    >
                      Send Workout Plan
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

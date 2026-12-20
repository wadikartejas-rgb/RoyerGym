"use client";
import React, { useEffect, useState } from "react";

interface Member {
  id: string;
  fullName: string;
  phone: string;
  biometricId: string;
  status: string;
  preferredSlot: string;
  planEndDate: string;
}

export default function RoyerGymCommandCenter() {
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [crowd, setCrowd] = useState({ liveMembersCount: 24, status: "Moderate Crowd" });
  const [members, setMembers] = useState<Member[]>([
    { id: "1", fullName: "Rohan Kulkarni", phone: "9876543210", biometricId: "BIO-4821", status: "ACTIVE", preferredSlot: "MORNING", planEndDate: "2027-03-18" },
    { id: "2", fullName: "Tejas Wadikar", phone: "9820112233", biometricId: "BIO-1092", status: "ACTIVE", preferredSlot: "EVENING", planEndDate: "2027-05-10" },
    { id: "3", fullName: "Snehal More", phone: "9765432109", biometricId: "BIO-3341", status: "GRACE_PERIOD", preferredSlot: "MORNING", planEndDate: "2026-12-24" },
  ]);

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [durationDays, setDurationDays] = useState(30);
  const [preferredSlot, setPreferredSlot] = useState("MORNING");
  const [loading, setLoading] = useState(false);

  const fetchDashboardData = async () => {
    try {
      const crowdRes = await fetch("http://localhost:5000/api/crowd/live");
      const crowdData = await crowdRes.json();
      if (crowdData.liveMembersCount !== undefined) setCrowd(crowdData);

      const memRes = await fetch("http://localhost:5000/api/admin/members");
      const memData = await memRes.json();
      if (Array.isArray(memData) && memData.length > 0) setMembers(memData);
    } catch {
      // Demo fallback data active
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const handleAddMember = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !phone) return alert("कृपया नाव आणि मोबाईल नंबर टाका!");
    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/admin/add-member", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName, phone, durationDays, preferredSlot }),
      });
      const data = await res.json();
      if (data.success) {
        alert(data.message);
        setFullName("");
        setPhone("");
        fetchDashboardData();
      }
    } catch {
      const end = new Date();
      end.setDate(end.getDate() + Number(durationDays));
      setMembers([
        {
          id: String(Date.now()),
          fullName,
          phone,
          biometricId: `BIO-${Math.floor(1000 + Math.random() * 9000)}`,
          status: "ACTIVE",
          preferredSlot,
          planEndDate: end.toISOString(),
        },
        ...members,
      ]);
      alert(`${fullName} यांची डेमो यादीत नोंदणी झाली!`);
      setFullName("");
      setPhone("");
    }
    setLoading(false);
  };

  const handleGrantGrace = async (memberId: string, days: number) => {
    try {
      const res = await fetch("http://localhost:5000/api/admin/grant-grace", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ memberId, extraDays: days }),
      });
      const data = await res.json();
      if (data.success) {
        alert(data.message);
        fetchDashboardData();
      }
    } catch {
      setMembers(members.map((m) => (m.id === memberId ? { ...m, status: "GRACE_PERIOD" } : m)));
      alert(`${days} दिवसांचा Temporary Grace Access मंजूर केला!`);
    }
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-white flex flex-col md:flex-row font-sans">
      {/* Left Sidebar Navigation */}
      <aside className="w-full md:w-64 bg-[#111113] border-b md:border-b-0 md:border-r border-zinc-800/80 p-5 md:p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-3 mb-6 md:mb-10">
            <div className="w-10 h-10 rounded-xl bg-lime-400/15 border border-lime-400 flex items-center justify-center text-lime-400 font-black text-xl">
              R
            </div>
            <div>
              <h1 className="text-xl font-black tracking-wider text-lime-400">ROYER GYM</h1>
              <p className="text-[10px] text-zinc-400 tracking-widest">UNLEASH STRENGTH</p>
            </div>
          </div>

          <nav className="flex md:flex-col gap-2 overflow-x-auto pb-2 md:pb-0">
            {["Dashboard", "Members", "Attendance", "Payments", "Workout Plans", "Settings"].map((item) => (
              <button
                key={item}
                onClick={() => setActiveTab(item)}
                className={`whitespace-nowrap w-full text-left px-4 py-3 rounded-xl text-sm font-semibold transition cursor-pointer ${
                  activeTab === item
                    ? "bg-lime-400 text-black font-bold shadow-lg shadow-lime-400/20"
                    : "text-zinc-400 hover:bg-zinc-900 hover:text-white"
                }`}
              >
                {item}
              </button>
            ))}
          </nav>
        </div>

        <div className="hidden md:block bg-zinc-900/90 border border-zinc-800 p-4 rounded-xl mt-6">
          <p className="text-xs text-lime-400 font-bold">● Biometric Gate Online</p>
          <p className="text-[11px] text-zinc-400 mt-1">Supabase Mumbai Cloud Synced</p>
        </div>
      </aside>

      {/* Main Dynamic Content Area */}
      <main className="flex-1 p-6 md:p-8 overflow-y-auto">
        {/* Top Header */}
        <div className="flex flex-wrap justify-between items-center mb-8 gap-4">
          <div>
            <h2 className="text-2xl font-bold text-white">{activeTab}</h2>
            <p className="text-zinc-400 text-xs mt-0.5">RoyerGym Operations &amp; Automation</p>
          </div>
          <button
            onClick={() => window.open("http://localhost:5000/api/admin/export-excel", "_blank")}
            className="bg-lime-400 hover:bg-lime-300 text-black font-bold px-5 py-2.5 rounded-xl text-sm transition shadow-lg shadow-lime-400/20 cursor-pointer"
          >
            📥 Export Excel Report (.xlsx)
          </button>
        </div>

        {/* ==================== 1. DASHBOARD TAB ==================== */}
        {activeTab === "Dashboard" && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
              <div className="bg-[#141417] border border-zinc-800 p-5 rounded-2xl">
                <p className="text-zinc-400 text-xs">Active Members</p>
                <div className="flex items-end justify-between mt-2">
                  <h3 className="text-3xl font-black">{members.length}</h3>
                  <span className="text-xs text-lime-400 font-semibold">+12% ↑</span>
                </div>
              </div>

              <div className="bg-[#141417] border border-lime-500/40 p-5 rounded-2xl">
                <p className="text-zinc-400 text-xs">Live in Gym Now</p>
                <div className="flex items-end justify-between mt-2">
                  <h3 className="text-3xl font-black text-lime-400">{crowd.liveMembersCount}</h3>
                  <span className="text-xs text-zinc-300">{crowd.status}</span>
                </div>
              </div>

              <div className="bg-[#141417] border border-zinc-800 p-5 rounded-2xl">
                <p className="text-zinc-400 text-xs">Today&apos;s Revenue</p>
                <div className="flex items-end justify-between mt-2">
                  <h3 className="text-3xl font-black text-emerald-400">₹12,500</h3>
                  <span className="text-xs text-zinc-400">Target ₹15k</span>
                </div>
              </div>

              <div className="bg-[#141417] border border-zinc-800 p-5 rounded-2xl">
                <p className="text-zinc-400 text-xs">Pending Renewals</p>
                <div className="flex items-end justify-between mt-2">
                  <h3 className="text-3xl font-black text-amber-400">6 Members</h3>
                  <span className="text-xs text-amber-400">⚠️ Due Soon</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
              <div className="lg:col-span-2 bg-[#141417] border border-zinc-800 p-6 rounded-2xl">
                <div className="flex justify-between items-center mb-4">
                  <h4 className="font-bold text-sm text-white">Monthly Revenue &amp; Attendance Trends</h4>
                  <span className="text-xs text-lime-400 font-semibold">● Revenue &nbsp; ● Attendance</span>
                </div>
                <svg viewBox="0 0 500 150" className="w-full h-40 overflow-visible">
                  <defs>
                    <linearGradient id="limeGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#a3e635" stopOpacity="0.35" />
                      <stop offset="100%" stopColor="#a3e635" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path d="M0,120 Q80,100 150,70 T300,55 T420,25 L500,15 L500,150 L0,150 Z" fill="url(#limeGrad)" />
                  <path d="M0,120 Q80,100 150,70 T300,55 T420,25 L500,15" fill="none" stroke="#a3e635" strokeWidth="3" />
                  <path d="M0,135 Q100,125 180,95 T340,85 T500,45" fill="none" stroke="#38bdf8" strokeWidth="2.5" strokeDasharray="4" />
                </svg>
                <div className="flex justify-between text-[11px] text-zinc-500 mt-2">
                  <span>Jan</span><span>Mar</span><span>May</span><span>Jul</span><span>Sep</span><span>Dec</span>
                </div>
              </div>

              <div className="bg-[#141417] border border-zinc-800 p-6 rounded-2xl">
                <div className="flex justify-between items-center mb-4">
                  <h4 className="font-bold text-sm text-white">Live Check-in Feed</h4>
                  <span className="text-[11px] bg-lime-400/20 text-lime-400 px-2 py-0.5 rounded-full font-bold">LIVE</span>
                </div>
                <div className="space-y-3">
                  {[
                    { name: "Rohan K.", time: "Checked in 2m ago", badge: "BIO-4821" },
                    { name: "Tejas W.", time: "Checked in 8m ago", badge: "BIO-1092" },
                    { name: "Snehal M.", time: "Grace Access Used", badge: "GRACE" },
                  ].map((feed, i) => (
                    <div key={i} className="flex items-center justify-between bg-zinc-900/80 p-3 rounded-xl border border-zinc-800/70">
                      <div>
                        <p className="text-sm font-semibold">{feed.name}</p>
                        <p className="text-[11px] text-zinc-400">{feed.time}</p>
                      </div>
                      <span className="text-[10px] font-mono bg-zinc-800 text-lime-400 px-2 py-1 rounded">
                        {feed.badge}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}

        {/* ==================== 2. MEMBERS TAB ==================== */}
        {activeTab === "Members" && (
          <>
            <div className="bg-[#141417] border border-zinc-800 rounded-2xl p-6 mb-8">
              <h3 className="text-base font-bold mb-4 text-lime-400">➕ नवीन मेंबर नोंदणी (Add New Member)</h3>
              <form onSubmit={handleAddMember} className="grid grid-cols-1 md:grid-cols-5 gap-4">
                <input
                  type="text"
                  placeholder="पूर्ण नाव (उदा. रोहित पाटील)"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="bg-zinc-950 border border-zinc-700 px-4 py-2.5 rounded-xl text-sm text-white"
                />
                <input
                  type="text"
                  placeholder="मोबाईल नंबर (WhatsApp)"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="bg-zinc-950 border border-zinc-700 px-4 py-2.5 rounded-xl text-sm text-white"
                />
                <select
                  value={durationDays}
                  onChange={(e) => setDurationDays(Number(e.target.value))}
                  className="bg-zinc-950 border border-zinc-700 px-4 py-2.5 rounded-xl text-sm text-white"
                >
                  <option value={30}>1 Month (30 Days)</option>
                  <option value={90}>3 Months (90 Days)</option>
                  <option value={180}>6 Months (180 Days)</option>
                  <option value={365}>1 Year (365 Days)</option>
                </select>
                <select
                  value={preferredSlot}
                  onChange={(e) => setPreferredSlot(e.target.value)}
                  className="bg-zinc-950 border border-zinc-700 px-4 py-2.5 rounded-xl text-sm text-white"
                >
                  <option value="MORNING">Morning Batch ☀️</option>
                  <option value="EVENING">Evening Batch 🌙</option>
                </select>
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-lime-400 hover:bg-lime-300 text-black font-bold px-5 py-2.5 rounded-xl text-sm cursor-pointer"
                >
                  {loading ? "Saving..." : "Register Member"}
                </button>
              </form>
            </div>

            <div className="bg-[#141417] border border-zinc-800 rounded-2xl p-6 overflow-x-auto">
              <h3 className="text-base font-bold mb-4 text-white">👥 सर्व मेंबर्स यादी आणि Grace Access</h3>
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-zinc-800 text-zinc-400 text-xs">
                    <th className="py-3 px-4">नाव / मोबाईल</th>
                    <th className="py-3 px-4">Biometric ID</th>
                    <th className="py-3 px-4">Batch</th>
                    <th className="py-3 px-4">Expiry</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {members.map((m) => (
                    <tr key={m.id} className="border-b border-zinc-800/50 hover:bg-zinc-800/30 text-sm">
                      <td className="py-3 px-4 font-semibold">{m.fullName}<br /><span className="text-xs text-zinc-400">{m.phone}</span></td>
                      <td className="py-3 px-4 font-mono text-lime-400 text-xs">{m.biometricId}</td>
                      <td className="py-3 px-4 text-xs">{m.preferredSlot}</td>
                      <td className="py-3 px-4 text-xs">{m.planEndDate ? new Date(m.planEndDate).toLocaleDateString("en-IN") : "-"}</td>
                      <td className="py-3 px-4">
                        <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${m.status === "GRACE_PERIOD" ? "bg-amber-500/20 text-amber-400" : "bg-emerald-500/20 text-emerald-400"}`}>
                          {m.status}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <button
                          onClick={() => handleGrantGrace(m.id, 5)}
                          className="bg-amber-500 hover:bg-amber-400 text-black text-xs font-bold px-3 py-1.5 rounded-lg cursor-pointer"
                        >
                          +5 Days Grace
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {/* ==================== 3. ATTENDANCE TAB ==================== */}
        {activeTab === "Attendance" && (
          <div className="bg-[#141417] border border-zinc-800 rounded-2xl p-6">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-lg font-bold text-lime-400">🖐️ Biometric &amp; QR Attendance Logs</h3>
                <p className="text-xs text-zinc-400">आजची एकूण हजेरी: ६८ मेंबर्स • दरवाजा ऑटो-लॉक सिस्टिम ॲक्टिव्ह</p>
              </div>
              <button
                onClick={() => alert("Door Gate Unlocked Manually! 🔓")}
                className="bg-emerald-500 hover:bg-emerald-400 text-black font-bold px-4 py-2 rounded-xl text-xs cursor-pointer"
              >
                🔓 Manual Gate Unlock
              </button>
            </div>
            <div className="space-y-3">
              {[
                { name: "Rohan Kulkarni", id: "BIO-4821", time: "07:15 AM", method: "Fingerprint", access: "GRANTED ✅" },
                { name: "Snehal More", id: "BIO-3341", time: "07:42 AM", method: "Fingerprint", access: "GRACE ACCESS ⚠️" },
                { name: "Amit Deshmukh", id: "BIO-9910", time: "08:05 AM", method: "QR Scan", access: "GRANTED ✅" },
                { name: "Rahul Jadhav", id: "BIO-2214", time: "08:19 AM", method: "Fingerprint", access: "DENIED (EXPIRED) ❌" },
              ].map((log, idx) => (
                <div key={idx} className="flex flex-wrap justify-between items-center bg-zinc-900 p-4 rounded-xl border border-zinc-800">
                  <div>
                    <p className="font-bold text-sm">{log.name} <span className="text-xs font-mono text-lime-400">({log.id})</span></p>
                    <p className="text-xs text-zinc-400">Time: {log.time} • Mode: {log.method}</p>
                  </div>
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-zinc-800">{log.access}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================== 4. PAYMENTS TAB ==================== */}
        {activeTab === "Payments" && (
          <div className="bg-[#141417] border border-zinc-800 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-lime-400 mb-2">💳 Fee Collection &amp; Digital Receipts</h3>
            <p className="text-xs text-zinc-400 mb-6">या महिन्याचे एकूण संकलन: ₹1,48,500 (UPI: ₹1,12,000 | Cash: ₹36,500)</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              {[
                { member: "Rohan Kulkarni", plan: "3 Months Pro", amount: "₹3,000", mode: "UPI (GPay)", date: "18 Dec 2026" },
                { member: "Tejas Wadikar", plan: "6 Months Transformation", amount: "₹5,500", mode: "Cash", date: "15 Dec 2026" },
                { member: "Priya Patil", plan: "1 Month Starter", amount: "₹1,200", mode: "UPI (PhonePe)", date: "12 Dec 2026" },
              ].map((pay, idx) => (
                <div key={idx} className="bg-zinc-900 border border-zinc-800 p-5 rounded-xl">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs text-lime-400 font-bold">{pay.mode}</span>
                    <span className="text-[11px] text-zinc-400">{pay.date}</span>
                  </div>
                  <h4 className="font-bold text-base">{pay.member}</h4>
                  <p className="text-xs text-zinc-400">{pay.plan}</p>
                  <p className="text-2xl font-black text-emerald-400 mt-3">{pay.amount}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================== 5. WORKOUT PLANS TAB ==================== */}
        {activeTab === "Workout Plans" && (
          <div className="bg-[#141417] border border-zinc-800 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-lime-400 mb-2">💪 Master Workout Templates</h3>
            <p className="text-xs text-zinc-400 mb-6">मेंबर्सच्या मोबाईल ॲपवर दिसणारे तयार वर्कआउट चार्ट्स</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                { title: "Weight Loss & HIIT", days: "6 Days / Week", focus: "Cardio + Core + Full Body", assigned: "64 Members" },
                { title: "Hypertrophy Muscle Gain", days: "Push / Pull / Legs", focus: "Heavy Compound Lifts", assigned: "88 Members" },
                { title: "Beginner Mobility & Strength", days: "4 Days / Week", focus: "Form Correction & Stamina", assigned: "33 Members" },
              ].map((plan, idx) => (
                <div key={idx} className="bg-zinc-900 border border-zinc-800 p-5 rounded-xl flex flex-col justify-between">
                  <div>
                    <span className="text-[11px] bg-lime-400/15 text-lime-400 px-2.5 py-1 rounded font-bold">{plan.days}</span>
                    <h4 className="font-bold text-lg mt-3">{plan.title}</h4>
                    <p className="text-xs text-zinc-400 mt-1">{plan.focus}</p>
                  </div>
                  <div className="mt-5 pt-3 border-t border-zinc-800 flex justify-between items-center">
                    <span className="text-xs text-zinc-300">{plan.assigned}</span>
                    <button
                      onClick={() => alert(`${plan.title} सर्व मेंबर्सना अपडेट केला!`)}
                      className="text-xs text-lime-400 font-bold hover:underline cursor-pointer"
                    >
                      Assign Plan &gt;
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================== 6. SETTINGS TAB ==================== */}
        {activeTab === "Settings" && (
          <div className="bg-[#141417] border border-zinc-800 rounded-2xl p-6 max-w-2xl">
            <h3 className="text-lg font-bold text-lime-400 mb-4">⚙️ RoyerGym System Configuration</h3>
            <div className="space-y-4 text-sm">
              <div className="bg-zinc-900 p-4 rounded-xl border border-zinc-800 flex justify-between items-center">
                <div>
                  <p className="font-bold">Biometric Device Model</p>
                  <p className="text-xs text-zinc-400">eSSL X990 / AI-Face Push Webhook</p>
                </div>
                <span className="text-xs text-emerald-400 font-bold">Connected</span>
              </div>
              <div className="bg-zinc-900 p-4 rounded-xl border border-zinc-800 flex justify-between items-center">
                <div>
                  <p className="font-bold">Automated WhatsApp Reminders</p>
                  <p className="text-xs text-zinc-400">3 Days before plan expiry at 08:00 AM</p>
                </div>
                <span className="text-xs text-lime-400 font-bold">Enabled</span>
              </div>
              <div className="bg-zinc-900 p-4 rounded-xl border border-zinc-800 flex justify-between items-center">
                <div>
                  <p className="font-bold">Maximum Gym Capacity (Crowd Meter)</p>
                  <p className="text-xs text-zinc-400">60 Members per batch slot</p>
                </div>
                <button
                  onClick={() => alert("Settings Saved Successfully!")}
                  className="bg-lime-400 text-black font-bold px-4 py-1.5 rounded-lg text-xs cursor-pointer"
                >
                  Save Settings
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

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
  graceAccessUntil?: string;
}

export default function RoyerGymDashboard() {
  const [crowd, setCrowd] = useState({ liveMembersCount: 0, status: "LOW (येण्यासाठी उत्तम वेळ 🟢)" });
  const [members, setMembers] = useState<Member[]>([]);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [durationDays, setDurationDays] = useState(30);
  const [preferredSlot, setPreferredSlot] = useState("MORNING");
  const [loading, setLoading] = useState(false);

  // डेटाबेसमधून सर्व डेटा लोड करणे
  const fetchDashboardData = async () => {
    try {
      const crowdRes = await fetch("http://localhost:5000/api/crowd/live");
      const crowdData = await crowdRes.json();
      if (crowdData.liveMembersCount !== undefined) setCrowd(crowdData);

      const memRes = await fetch("http://localhost:5000/api/admin/members");
      const memData = await memRes.json();
      if (Array.isArray(memData)) setMembers(memData);
    } catch (err) {
      console.error("Backend server check:", err);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  // नवीन मेंबर ॲड करणे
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
      } else {
        alert(data.error || "त्रुटी आली");
      }
    } catch {
      alert("बॅकएंड सर्व्हर (localhost:5000) चालू आहे का ते तपासा!");
    }
    setLoading(false);
  };

  // Temporary Grace Access देणे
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
      alert("Grace access एरर!");
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white p-6 md:p-8 font-sans">
      {/* Top Header */}
      <div className="flex flex-wrap justify-between items-center border-b border-zinc-800 pb-6 mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-wider text-lime-400">ROYER GYM</h1>
          <p className="text-zinc-400 text-sm">Admin Command Center & Automation Dashboard</p>
        </div>
        <button
          onClick={() => window.open("http://localhost:5000/api/admin/export-excel", "_blank")}
          className="bg-lime-400 hover:bg-lime-300 text-black font-bold px-5 py-2.5 rounded-lg transition shadow-lg shadow-lime-400/20 cursor-pointer"
        >
          📥 Download Excel Report (.xlsx)
        </button>
      </div>

      {/* Live Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-xl">
          <p className="text-zinc-400 text-sm">Total Registered Members</p>
          <h2 className="text-3xl font-bold mt-2">{members.length}</h2>
        </div>
        <div className="bg-zinc-900 border border-lime-500/40 p-6 rounded-xl">
          <p className="text-zinc-400 text-sm">Live Gym Crowd Meter</p>
          <h2 className="text-3xl font-bold text-lime-400 mt-2">{crowd.liveMembersCount}</h2>
          <p className="text-xs text-zinc-300 mt-1">{crowd.status}</p>
        </div>
        <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-xl">
          <p className="text-zinc-400 text-sm">Grace Period Active</p>
          <h2 className="text-3xl font-bold text-amber-400 mt-2">
            {members.filter((m) => m.status === "GRACE_PERIOD").length}
          </h2>
        </div>
        <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-xl">
          <p className="text-zinc-400 text-sm">System Status</p>
          <h2 className="text-xl font-bold text-emerald-400 mt-3">● Biometric & Cloud Sync</h2>
        </div>
      </div>

      {/* Add New Member Form */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 mb-8">
        <h3 className="text-lg font-bold mb-4 text-lime-400">➕ नवीन मेंबर नोंदणी (Add New Member)</h3>
        <form onSubmit={handleAddMember} className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <input
            type="text"
            placeholder="पूर्ण नाव (उदा. रोहित पाटील)"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="bg-zinc-950 border border-zinc-700 px-4 py-2.5 rounded-lg text-white"
          />
          <input
            type="text"
            placeholder="मोबाईल नंबर (WhatsApp)"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="bg-zinc-950 border border-zinc-700 px-4 py-2.5 rounded-lg text-white"
          />
          <select
            value={durationDays}
            onChange={(e) => setDurationDays(Number(e.target.value))}
            className="bg-zinc-950 border border-zinc-700 px-4 py-2.5 rounded-lg text-white"
          >
            <option value={30}>1 Month (30 Days)</option>
            <option value={90}>3 Months (90 Days)</option>
            <option value={180}>6 Months (180 Days)</option>
            <option value={365}>1 Year (365 Days)</option>
          </select>
          <select
            value={preferredSlot}
            onChange={(e) => setPreferredSlot(e.target.value)}
            className="bg-zinc-950 border border-zinc-700 px-4 py-2.5 rounded-lg text-white"
          >
            <option value="MORNING">Morning Batch ☀️</option>
            <option value="EVENING">Evening Batch 🌙</option>
          </select>
          <button
            type="submit"
            disabled={loading}
            className="bg-lime-400 hover:bg-lime-300 text-black font-bold px-5 py-2.5 rounded-lg cursor-pointer"
          >
            {loading ? "Saving..." : "Register Member"}
          </button>
        </form>
      </div>

      {/* Live Members List & Temporary Grace Access Control */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 overflow-x-auto">
        <h3 className="text-lg font-bold mb-4 text-white">👥 सर्व मेंबर्स यादी आणि Biometric Access कंट्रोल</h3>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-zinc-800 text-zinc-400 text-sm">
              <th className="py-3 px-4">नाव (Name)</th>
              <th className="py-3 px-4">Biometric ID</th>
              <th className="py-3 px-4">Batch</th>
              <th className="py-3 px-4">Expiry Date</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4">Grace Access (Money Help)</th>
            </tr>
          </thead>
          <tbody>
            {members.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-6 text-center text-zinc-500">
                  अजून कोणताही मेंबर ॲड केलेला नाही. वरील फॉर्ममधून पहिला मेंबर ॲड करा!
                </td>
              </tr>
            ) : (
              members.map((m) => (
                <tr key={m.id} className="border-b border-zinc-800/60 hover:bg-zinc-800/30">
                  <td className="py-3 px-4 font-semibold">{m.fullName}<br /><span className="text-xs text-zinc-400">{m.phone}</span></td>
                  <td className="py-3 px-4 font-mono text-lime-400 text-sm">{m.biometricId}</td>
                  <td className="py-3 px-4 text-sm">{m.preferredSlot}</td>
                  <td className="py-3 px-4 text-sm">{m.planEndDate ? new Date(m.planEndDate).toLocaleDateString("en-IN") : "-"}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${m.status === "GRACE_PERIOD" ? "bg-amber-500/20 text-amber-400" : "bg-emerald-500/20 text-emerald-400"}`}>
                      {m.status}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <button
                      onClick={() => handleGrantGrace(m.id, 5)}
                      className="bg-amber-500 hover:bg-amber-400 text-black text-xs font-bold px-3 py-1.5 rounded cursor-pointer"
                    >
                      +5 Days Grace Access
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

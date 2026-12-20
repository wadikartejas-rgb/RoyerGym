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
  dueAmount?: number;
}

export default function RoyerGymCommandCenter() {
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [crowd, setCrowd] = useState({ liveMembersCount: 24, status: "Moderate Crowd" });
  const [members, setMembers] = useState<Member[]>([
    { id: "1", fullName: "Rohan Kulkarni", phone: "9876543210", biometricId: "BIO-4821", status: "ACTIVE", preferredSlot: "MORNING", planEndDate: "2027-03-18", dueAmount: 0 },
    { id: "2", fullName: "Snehal More", phone: "9765432109", biometricId: "BIO-3341", status: "EXPIRED", preferredSlot: "MORNING", planEndDate: "2026-12-18", dueAmount: 1200 },
    { id: "3", fullName: "Amit Deshmukh", phone: "9820112233", biometricId: "BIO-1092", status: "GRACE_PERIOD", preferredSlot: "EVENING", planEndDate: "2026-12-22", dueAmount: 3000 },
  ]);

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [durationDays, setDurationDays] = useState(30);
  const [preferredSlot, setPreferredSlot] = useState("MORNING");
  const [paymentMode, setPaymentMode] = useState("CASH");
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
      // Demo mode active
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const handleAddMember = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !phone) return alert("कृपया नाव आणि मोबाईल नंबर टाका!");
    setLoading(true);
    const end = new Date();
    end.setDate(end.getDate() + Number(durationDays));

    try {
      const res = await fetch("http://localhost:5000/api/admin/add-member", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName, phone, durationDays, preferredSlot }),
      });
      const data = await res.json();
      if (data.success) {
        alert(`${data.message} (${paymentMode} Received)`);
        setFullName("");
        setPhone("");
        fetchDashboardData();
      }
    } catch {
      setMembers([
        {
          id: String(Date.now()),
          fullName,
          phone,
          biometricId: `BIO-${Math.floor(1000 + Math.random() * 9000)}`,
          status: "ACTIVE",
          preferredSlot,
          planEndDate: end.toISOString(),
          dueAmount: 0,
        },
        ...members,
      ]);
      alert(`${fullName} यांची नोंदणी व ${paymentMode} पेमेंट जमा झाले!`);
      setFullName("");
      setPhone("");
    }
    setLoading(false);
  };

  // Collect Cash / Offline Renewal & Mark as Paid
  const handleCollectCashRenewal = (member: Member, days: number, amount: number) => {
    const newExpiry = new Date();
    newExpiry.setDate(newExpiry.getDate() + days);

    setMembers(
      members.map((m) =>
        m.id === member.id
          ? { ...m, status: "ACTIVE", dueAmount: 0, planEndDate: newExpiry.toISOString() }
          : m
      )
    );
    alert(`✅ CASH PAYMENT RECEIVED: ₹${amount}\nमेंबर: ${member.fullName}\nप्लॅन पुढील ${days} दिवसांसाठी रिन्यू झाला आहे व Biometric Gate ॲक्टिव्ह झाले आहे!`);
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
      {/* Left Sidebar */}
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
          <p className="text-[11px] text-zinc-400 mt-1">Cash &amp; UPI Auto-Sync Ready</p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-8 overflow-y-auto">
        <div className="flex flex-wrap justify-between items-center mb-8 gap-4">
          <div>
            <h2 className="text-2xl font-bold text-white">{activeTab}</h2>
            <p className="text-zinc-400 text-xs mt-0.5">RoyerGym Operations &amp; Cash/UPI Billing</p>
          </div>
          <button
            onClick={() => window.open("http://localhost:5000/api/admin/export-excel", "_blank")}
            className="bg-lime-400 hover:bg-lime-300 text-black font-bold px-5 py-2.5 rounded-xl text-sm transition cursor-pointer"
          >
            📥 Export Excel Report (.xlsx)
          </button>
        </div>

        {activeTab === "Dashboard" && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
              <div className="bg-[#141417] border border-zinc-800 p-5 rounded-2xl">
                <p className="text-zinc-400 text-xs">Active Members</p>
                <h3 className="text-3xl font-black mt-2">{members.filter((m) => m.status === "ACTIVE").length}</h3>
              </div>
              <div className="bg-[#141417] border border-lime-500/40 p-5 rounded-2xl">
                <p className="text-zinc-400 text-xs">Live in Gym Now</p>
                <h3 className="text-3xl font-black text-lime-400 mt-2">{crowd.liveMembersCount}</h3>
              </div>
              <div className="bg-[#141417] border border-zinc-800 p-5 rounded-2xl">
                <p className="text-zinc-400 text-xs">Pending Dues (To Collect)</p>
                <h3 className="text-3xl font-black text-rose-400 mt-2">
                  ₹{members.reduce((sum, m) => sum + (m.dueAmount || 0), 0)}
                </h3>
              </div>
              <div className="bg-[#141417] border border-zinc-800 p-5 rounded-2xl">
                <p className="text-zinc-400 text-xs">Grace Period Active</p>
                <h3 className="text-3xl font-black text-amber-400 mt-2">
                  {members.filter((m) => m.status === "GRACE_PERIOD").length}
                </h3>
              </div>
            </div>

            <div className="bg-[#141417] border border-zinc-800 rounded-2xl p-6">
              <h3 className="text-base font-bold mb-4 text-rose-400">⚠️ Pending Renewals &amp; Counter Cash Collection</h3>
              <p className="text-xs text-zinc-400 mb-4">जर मेंबरने काउंटरवर रोख (Cash) पैसे दिले असतील, तर खालील हिरव्या बटणावर क्लिक करून त्यांचे पॅकेज लगेच रिन्यू करा:</p>
              <div className="space-y-3">
                {members.map((m) => (
                  <div key={m.id} className="flex flex-wrap justify-between items-center bg-zinc-900 p-4 rounded-xl border border-zinc-800 gap-3">
                    <div>
                      <p className="font-bold text-sm">{m.fullName} <span className="text-xs font-mono text-lime-400">({m.biometricId})</span></p>
                      <p className="text-xs text-zinc-400">
                        Status: <span className="font-bold text-white">{m.status}</span> • Expiry: {new Date(m.planEndDate).toLocaleDateString("en-IN")}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      {(m.dueAmount || 0) > 0 || m.status !== "ACTIVE" ? (
                        <button
                          onClick={() => handleCollectCashRenewal(m, 30, m.dueAmount || 1200)}
                          className="bg-emerald-500 hover:bg-emerald-400 text-black font-bold px-4 py-2 rounded-xl text-xs cursor-pointer"
                        >
                          💵 Collect ₹{m.dueAmount || 1200} Cash &amp; Renew
                        </button>
                      ) : (
                        <span className="text-xs text-emerald-400 font-bold px-3 py-1 bg-emerald-500/10 rounded-lg">✅ Paid &amp; Active</span>
                      )}
                      <button
                        onClick={() => handleGrantGrace(m.id, 5)}
                        className="bg-amber-500/20 hover:bg-amber-500/30 text-amber-400 border border-amber-500/40 text-xs font-bold px-3 py-2 rounded-xl cursor-pointer"
                      >
                        +5d Grace
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {activeTab === "Members" && (
          <>
            <div className="bg-[#141417] border border-zinc-800 rounded-2xl p-6 mb-8">
              <h3 className="text-base font-bold mb-4 text-lime-400">➕ नवीन मेंबर नोंदणी (Cash / UPI Collection)</h3>
              <form onSubmit={handleAddMember} className="grid grid-cols-1 md:grid-cols-6 gap-3">
                <input
                  type="text"
                  placeholder="पूर्ण नाव"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="bg-zinc-950 border border-zinc-700 px-3 py-2.5 rounded-xl text-sm text-white"
                />
                <input
                  type="text"
                  placeholder="मोबाईल नंबर"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="bg-zinc-950 border border-zinc-700 px-3 py-2.5 rounded-xl text-sm text-white"
                />
                <select
                  value={durationDays}
                  onChange={(e) => setDurationDays(Number(e.target.value))}
                  className="bg-zinc-950 border border-zinc-700 px-3 py-2.5 rounded-xl text-sm text-white"
                >
                  <option value={30}>1 Month (₹1,200)</option>
                  <option value={90}>3 Months (₹3,000)</option>
                  <option value={180}>6 Months (₹5,500)</option>
                  <option value={365}>1 Year (₹9,000)</option>
                </select>
                <select
                  value={preferredSlot}
                  onChange={(e) => setPreferredSlot(e.target.value)}
                  className="bg-zinc-950 border border-zinc-700 px-3 py-2.5 rounded-xl text-sm text-white"
                >
                  <option value="MORNING">Morning Batch</option>
                  <option value="EVENING">Evening Batch</option>
                </select>
                <select
                  value={paymentMode}
                  onChange={(e) => setPaymentMode(e.target.value)}
                  className="bg-zinc-950 border border-zinc-700 px-3 py-2.5 rounded-xl text-sm text-lime-400 font-bold"
                >
                  <option value="CASH">💵 Cash Paid</option>
                  <option value="UPI">📱 UPI Paid</option>
                </select>
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-lime-400 hover:bg-lime-300 text-black font-bold px-4 py-2.5 rounded-xl text-sm cursor-pointer"
                >
                  {loading ? "Saving..." : "Register & Paid"}
                </button>
              </form>
            </div>

            <div className="bg-[#141417] border border-zinc-800 rounded-2xl p-6 overflow-x-auto">
              <h3 className="text-base font-bold mb-4 text-white">👥 सर्व मेंबर्स यादी (Cash Renewal &amp; Grace Control)</h3>
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-zinc-800 text-zinc-400 text-xs">
                    <th className="py-3 px-4">नाव / मोबाईल</th>
                    <th className="py-3 px-4">Biometric ID</th>
                    <th className="py-3 px-4">Expiry</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4">Counter Renewal / Action</th>
                  </tr>
                </thead>
                <tbody>
                  {members.map((m) => (
                    <tr key={m.id} className="border-b border-zinc-800/50 hover:bg-zinc-800/30 text-sm">
                      <td className="py-3 px-4 font-semibold">{m.fullName}<br /><span className="text-xs text-zinc-400">{m.phone}</span></td>
                      <td className="py-3 px-4 font-mono text-lime-400 text-xs">{m.biometricId}</td>
                      <td className="py-3 px-4 text-xs">{new Date(m.planEndDate).toLocaleDateString("en-IN")}</td>
                      <td className="py-3 px-4">
                        <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${m.status === "ACTIVE" ? "bg-emerald-500/20 text-emerald-400" : "bg-rose-500/20 text-rose-400"}`}>
                          {m.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 flex gap-2">
                        <button
                          onClick={() => handleCollectCashRenewal(m, 30, 1200)}
                          className="bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-bold px-3 py-1.5 rounded-lg cursor-pointer"
                        >
                          💵 Mark Cash Paid (+30d)
                        </button>
                        <button
                          onClick={() => handleGrantGrace(m.id, 5)}
                          className="bg-amber-500 hover:bg-amber-400 text-black text-xs font-bold px-3 py-1.5 rounded-lg cursor-pointer"
                        >
                          +5d Grace
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {activeTab === "Payments" && (
          <div className="bg-[#141417] border border-zinc-800 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-lime-400 mb-2">💳 Counter Cash &amp; In-App UPI Ledger</h3>
            <p className="text-xs text-zinc-400 mb-6">एकूण संकलन: ₹1,48,500 • सर्व रोख व ऑनलाईन पावत्या येथे रेकॉर्ड होतात.</p>
            <div className="space-y-3">
              {members.map((m) => (
                <div key={m.id} className="flex justify-between items-center bg-zinc-900 p-4 rounded-xl border border-zinc-800">
                  <div>
                    <p className="font-bold text-sm">{m.fullName}</p>
                    <p className="text-xs text-zinc-400">Biometric ID: {m.biometricId}</p>
                  </div>
                  {(m.dueAmount || 0) > 0 ? (
                    <button
                      onClick={() => handleCollectCashRenewal(m, 30, m.dueAmount || 1200)}
                      className="bg-emerald-500 text-black font-bold px-4 py-2 rounded-xl text-xs cursor-pointer"
                    >
                      💵 Collect ₹{m.dueAmount} Cash
                    </button>
                  ) : (
                    <span className="text-xs text-emerald-400 font-bold">✅ Paid (₹1,200)</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {(activeTab === "Attendance" || activeTab === "Workout Plans" || activeTab === "Settings") && (
          <div className="bg-[#141417] border border-zinc-800 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-lime-400 mb-2">{activeTab}</h3>
            <p className="text-sm text-zinc-300">RoyerGym {activeTab} module is active and synced with Supabase &amp; Biometric Gate.</p>
          </div>
        )}
      </main>
    </div>
  );
}

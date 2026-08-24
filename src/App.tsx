import React, { useState } from 'react';

// ================= DEFINISI TIPE DATA GYM MEMBER =================
interface GymMember {
  id: number;
  name: string;
  email: string;
  membershipPlan: string;
  status: 'Active' | 'Expired' | 'Pending';
  joinDate: string;
}

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [loginEmail, setLoginEmail] = useState<string>('');

  // State untuk daftar member gym (Data awal)
  const [members, setMembers] = useState<GymMember[]>([
    { id: 1, name: 'Budi Santoso', email: 'budi@gmail.com', membershipPlan: 'Personal Training', status: 'Active', joinDate: '2026-01-10' },
    { id: 2, name: 'Siti Rahma', email: 'siti@gmail.com', membershipPlan: 'All-Inclusive VIP', status: 'Active', joinDate: '2026-02-15' },
    { id: 3, name: 'Joko Widodo', email: 'joko@gmail.com', membershipPlan: 'Standard Gym Access', status: 'Expired', joinDate: '2025-11-20' },
  ]);

  // State untuk form input member baru
  const [newName, setNewName] = useState<string>('');
  const [newEmail, setNewEmail] = useState<string>('');
  const [newPlan, setNewPlan] = useState<string>('Standard Gym Access');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginEmail.trim() !== '') {
      setIsLoggedIn(true);
    } else {
      alert('Masukkan email terlebih dahulu, Coach!');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setLoginEmail('');
  };

  // Fungsi Tambah Member (Create)
  const handleAddMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newEmail) return;

    const newMember: GymMember = {
      id: Date.now(),
      name: newName,
      email: newEmail,
      membershipPlan: newPlan,
      status: 'Active',
      joinDate: new Date().toISOString().split('T')[0],
    };

    setMembers([newMember, ...members]);
    setNewName('');
    setNewEmail('');
  };

  // Fungsi Hapus Member (Delete)
  const handleDeleteMember = (id: number) => {
    setMembers(members.filter((m) => m.id !== id));
  };

  // Hitung total member aktif
  const activeCount = members.filter(m => m.status === 'Active').length;

  // ================= 1. HALAMAN LOGIN =================
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-slate-800 border border-slate-700 rounded-2xl p-8 shadow-2xl">
          <div className="text-center mb-8">
            <span className="bg-cyan-500/10 text-cyan-400 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
              Diamond Gym Portal
            </span>
            <h1 className="text-2xl font-bold text-white mt-3">Staff Management</h1>
            <p className="text-slate-400 text-sm mt-1">Sign in to access Diamond Gym membership system</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 uppercase mb-1">Staff Email</label>
              <input
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="admin@diamondgym.com"
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-300 uppercase mb-1">Password</label>
              <input
                type="password"
                required
                placeholder="••••••••"
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-medium py-2.5 rounded-lg transition-all shadow-lg shadow-cyan-600/30 cursor-pointer mt-2"
            >
              Sign In to Diamond System
            </button>
          </form>
        </div>
      </div>
    );
  }

  // ================= 2. HALAMAN DASHBOARD DIAMOND GYM =================
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 border-r border-slate-800 hidden md:flex flex-col justify-between p-6">
        <div>
          <div className="flex items-center gap-2 mb-8">
            <div className="w-8 h-8 rounded-lg bg-cyan-600 flex items-center justify-center font-bold text-white">💎</div>
            <span className="font-bold text-lg tracking-wide text-white">Diamond Gym</span>
          </div>
          <nav className="space-y-1">
            <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-cyan-600/10 text-cyan-400 font-medium text-sm">
              📊 Dashboard
            </a>
            <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white transition-colors text-sm">
              👥 Members ({members.length})
            </a>
            <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white transition-colors text-sm">
              💳 Billing & Packages
            </a>
            <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white transition-colors text-sm">
              ⚙️ Settings
            </a>
          </nav>
        </div>
        <div className="border-t border-slate-800 pt-4">
          <p className="text-xs text-slate-500 truncate">{loginEmail}</p>
          <button
            onClick={handleLogout}
            className="mt-3 w-full border border-red-500/30 hover:bg-red-500/10 text-red-400 text-xs font-medium py-2 rounded-lg transition-colors cursor-pointer"
          >
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <header className="h-16 border-b border-slate-800 bg-slate-900/50 backdrop-blur px-6 flex items-center justify-between">
          <h2 className="font-semibold text-lg text-white">Diamond Gym Operations Center</h2>
          <button
            onClick={handleLogout}
            className="md:hidden bg-red-600/20 text-red-400 text-xs px-3 py-1.5 rounded-lg"
          >
            Logout
          </button>
        </header>

        {/* Dashboard Content */}
        <div className="p-6 space-y-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
              <p className="text-xs font-medium text-slate-400 uppercase">Total Members</p>
              <h3 className="text-2xl font-bold text-white mt-1">{members.length}</h3>
              <span className="text-cyan-400 text-xs font-medium mt-2 inline-block">Registered Database</span>
            </div>
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
              <p className="text-xs font-medium text-slate-400 uppercase">Active Subscriptions</p>
              <h3 className="text-2xl font-bold text-cyan-400 mt-1">{activeCount} Members</h3>
              <span className="text-slate-500 text-xs font-medium mt-2 inline-block">Up to date</span>
            </div>
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
              <p className="text-xs font-medium text-slate-400 uppercase">Estimated Monthly Revenue</p>
              <h3 className="text-2xl font-bold text-emerald-400 mt-1">${members.length * 50}</h3>
              <span className="text-emerald-400 text-xs font-medium mt-2 inline-block">+12.5% this month</span>
            </div>
          </div>

          {/* Form Tambah Member */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
            <h3 className="font-semibold text-white text-base mb-4">Register New Diamond Gym Member</h3>
            <form onSubmit={handleAddMember} className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              <input
                type="text"
                placeholder="Full Name"
                required
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className="bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
              />
              <input
                type="email"
                placeholder="Email Address"
                required
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
                className="bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
              />
              <select
                value={newPlan}
                onChange={(e) => setNewPlan(e.target.value)}
                className="bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-cyan-500"
              >
                <option value="Standard Gym Access">Standard Gym Access</option>
                <option value="Personal Training">Personal Training</option>
                <option value="All-Inclusive VIP">All-Inclusive VIP</option>
              </select>
              <button
                type="submit"
                className="bg-cyan-600 hover:bg-cyan-500 text-white font-medium text-sm py-2 rounded-lg transition-colors cursor-pointer shadow-lg shadow-cyan-600/20"
              >
                Add Member
              </button>
            </form>
          </div>

          {/* Tabel Directory */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
            <div className="p-6 border-b border-slate-800">
              <h3 className="font-semibold text-white text-base">Diamond Gym Active Member Directory</h3>
              <p className="text-slate-400 text-sm mt-0.5">Manage member passes, status, and system records.</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-800 text-xs font-semibold text-slate-400 uppercase bg-slate-950/50">
                    <th className="py-3 px-6">Member Name</th>
                    <th className="py-3 px-6">Email</th>
                    <th className="py-3 px-6">Membership Plan</th>
                    <th className="py-3 px-6">Join Date</th>
                    <th className="py-3 px-6">Status</th>
                    <th className="py-3 px-6 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 text-sm">
                  {members.map((member) => (
                    <tr key={member.id} className="hover:bg-slate-800/50 transition-colors">
                      <td className="py-4 px-6 font-medium text-white">{member.name}</td>
                      <td className="py-4 px-6 text-slate-400">{member.email}</td>
                      <td className="py-4 px-6 text-slate-300">{member.membershipPlan}</td>
                      <td className="py-4 px-6 text-slate-400 text-xs">{member.joinDate}</td>
                      <td className="py-4 px-6">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                          member.status === 'Active' 
                            ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20' 
                            : 'bg-red-500/10 text-red-400 border border-red-500/20'
                        }`}>
                          {member.status}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-right">
                        <button
                          onClick={() => handleDeleteMember(member.id)}
                          className="text-red-400 hover:text-red-300 text-xs font-medium bg-red-500/10 hover:bg-red-500/20 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
import React, { useState } from 'react';

// ================= DEFINISI TIPE DATA (TypeScript) =================
interface Customer {
  id: number;
  name: string;
  email: string;
  role: string;
  status: 'Active' | 'Inactive';
}

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [loginEmail, setLoginEmail] = useState<string>('');

  // State untuk daftar customer (Data awal)
  const [customers, setCustomers] = useState<Customer[]>([
    { id: 1, name: 'Sarah Jenkins', email: 'sarah@example.com', role: 'Admin', status: 'Active' },
    { id: 2, name: 'Alex Turner', email: 'alex@example.com', role: 'Developer', status: 'Active' },
    { id: 3, name: 'Jessica Wong', email: 'jessica@example.com', role: 'Designer', status: 'Inactive' },
  ]);

  // State untuk form input customer baru
  const [newName, setNewName] = useState<string>('');
  const [newEmail, setNewEmail] = useState<string>('');
  const [newRole, setNewRole] = useState<string>('Developer');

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

  // Fungsi Tambah Data (Create)
  const handleAddCustomer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newEmail) return;

    const newCustomer: Customer = {
      id: Date.now(), // ID unik berdasarkan timestamp
      name: newName,
      email: newEmail,
      role: newRole,
      status: 'Active',
    };

    setCustomers([newCustomer, ...customers]);
    setNewName('');
    setNewEmail('');
  };

  // Fungsi Hapus Data (Delete)
  const handleDeleteCustomer = (id: number) => {
    setCustomers(customers.filter((c) => c.id !== id));
  };

  // ================= 1. HALAMAN LOGIN =================
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-slate-800 border border-slate-700 rounded-2xl p-8 shadow-2xl">
          <div className="text-center mb-8">
            <span className="bg-indigo-500/10 text-indigo-400 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
              SaaS Portal
            </span>
            <h1 className="text-2xl font-bold text-white mt-3">Welcome Back</h1>
            <p className="text-slate-400 text-sm mt-1">Sign in to access your dashboard</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 uppercase mb-1">Email Address</label>
              <input
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="coach@remote.com"
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-300 uppercase mb-1">Password</label>
              <input
                type="password"
                required
                placeholder="••••••••"
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-medium py-2.5 rounded-lg transition-all shadow-lg shadow-indigo-600/30 cursor-pointer mt-2"
            >
              Sign In
            </button>
          </form>
        </div>
      </div>
    );
  }

  // ================= 2. HALAMAN DASHBOARD UTAMA =================
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 border-r border-slate-800 hidden md:flex flex-col justify-between p-6">
        <div>
          <div className="flex items-center gap-2 mb-8">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center font-bold text-white">S</div>
            <span className="font-bold text-lg tracking-wide text-white">SaaSify</span>
          </div>
          <nav className="space-y-1">
            <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-indigo-600/10 text-indigo-400 font-medium text-sm">
              📊 Dashboard
            </a>
            <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white transition-colors text-sm">
              👥 Customers ({customers.length})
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
          <h2 className="font-semibold text-lg text-white">Customer Management</h2>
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
              <p className="text-xs font-medium text-slate-400 uppercase">Total Customers</p>
              <h3 className="text-2xl font-bold text-white mt-1">{customers.length}</h3>
              <span className="text-emerald-400 text-xs font-medium mt-2 inline-block">Active Database</span>
            </div>
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
              <p className="text-xs font-medium text-slate-400 uppercase">System Status</p>
              <h3 className="text-2xl font-bold text-emerald-400 mt-1">Operational</h3>
              <span className="text-slate-500 text-xs font-medium mt-2 inline-block">TypeScript V4</span>
            </div>
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
              <p className="text-xs font-medium text-slate-400 uppercase">Security</p>
              <h3 className="text-2xl font-bold text-indigo-400 mt-1">Protected</h3>
              <span className="text-slate-500 text-xs font-medium mt-2 inline-block">Auth Enabled</span>
            </div>
          </div>

          {/* Form Tambah Customer */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
            <h3 className="font-semibold text-white text-base mb-4">Add New Customer</h3>
            <form onSubmit={handleAddCustomer} className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              <input
                type="text"
                placeholder="Full Name"
                required
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className="bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
              <input
                type="email"
                placeholder="Email Address"
                required
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
                className="bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
              <select
                value={newRole}
                onChange={(e) => setNewRole(e.target.value)}
                className="bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-indigo-500"
              >
                <option value="Developer">Developer</option>
                <option value="Designer">Designer</option>
                <option value="Admin">Admin</option>
              </select>
              <button
                type="submit"
                className="bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-sm py-2 rounded-lg transition-colors cursor-pointer shadow-lg shadow-indigo-600/20"
              >
                Add Customer
              </button>
            </form>
          </div>

          {/* Tabel Data Customers */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
            <div className="p-6 border-b border-slate-800">
              <h3 className="font-semibold text-white text-base">Customer Directory</h3>
              <p className="text-slate-400 text-sm mt-0.5">Manage active subscribers and team members.</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-800 text-xs font-semibold text-slate-400 uppercase bg-slate-950/50">
                    <th className="py-3 px-6">Name</th>
                    <th className="py-3 px-6">Email</th>
                    <th className="py-3 px-6">Role</th>
                    <th className="py-3 px-6">Status</th>
                    <th className="py-3 px-6 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 text-sm">
                  {customers.map((customer) => (
                    <tr key={customer.id} className="hover:bg-slate-800/50 transition-colors">
                      <td className="py-4 px-6 font-medium text-white">{customer.name}</td>
                      <td className="py-4 px-6 text-slate-400">{customer.email}</td>
                      <td className="py-4 px-6 text-slate-300">{customer.role}</td>
                      <td className="py-4 px-6">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                          customer.status === 'Active' 
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                            : 'bg-slate-800 text-slate-400'
                        }`}>
                          {customer.status}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-right">
                        <button
                          onClick={() => handleDeleteCustomer(customer.id)}
                          className="text-red-400 hover:text-red-300 text-xs font-medium bg-red-500/10 hover:bg-red-500/20 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                        >
                          Delete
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
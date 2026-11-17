import React, { useState } from 'react';
import {
  ShieldCheck,
  Lock,
  Mail,
  Eye,
  EyeOff,
  ArrowRight,
  GraduationCap,
  Layers,
  Sparkles,
  ExternalLink,
  Award,
  CheckCircle2
} from 'lucide-react';
import { useAdmin } from '../context/AdminContext';

export default function LoginView() {
  const { login } = useAdmin();

  const [identifier, setIdentifier] = useState('hendra@dosen.ac.id');
  const [password, setPassword] = useState('admin12345');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (!identifier.trim() || !password.trim()) {
      setErrorMessage('NIP/Email Dosen dan Kata Sandi wajib diisi.');
      return;
    }

    // Determine admin profile based on identifier
    const query = identifier.trim().toLowerCase();
    if (query.includes('sri') || query.includes('wahyuni')) {
      login({
        name: 'Dra. Sri Wahyuni, M.Kom.',
        role: 'Dosen Pembimbing Informatika',
        nip: '197808202005012001',
        initials: 'SW'
      });
    } else {
      login({
        name: 'Dr. Hendra, M.T.',
        role: 'Koordinator PJBL Kampus',
        nip: '198504122010121002',
        initials: 'DH'
      });
    }
  };

  const handleQuickDemoAdmin = (adminUser) => {
    setIdentifier(adminUser.email);
    setPassword('admin12345');
    setErrorMessage('');
    login(adminUser);
  };

  const demoAdmins = [
    {
      id: 'admin-1',
      name: 'Dr. Hendra, M.T.',
      role: 'Koordinator PJBL Kampus',
      email: 'hendra@dosen.ac.id',
      nip: '198504122010121002',
      initials: 'DH',
      badge: 'Super Admin'
    },
    {
      id: 'admin-2',
      name: 'Dra. Sri Wahyuni, M.Kom.',
      role: 'Dosen Pembimbing Informatika',
      email: 'sri.wahyuni@dosen.ac.id',
      nip: '197808202005012001',
      initials: 'SW',
      badge: 'Dosen Reviewer'
    }
  ];

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-slate-900 px-4 py-8 relative overflow-hidden">
      {/* Background Glow Orbs */}
      <div className="absolute top-0 -left-40 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 -right-40 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none"></div>

      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-8 items-center relative z-10">
        {/* Left Side: Admin Brand & Trust Badges */}
        <div className="text-white space-y-6 p-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-blue-600 border border-blue-400/30 flex items-center justify-center shadow-lg shadow-blue-500/30">
              <ShieldCheck className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tight text-white leading-none">TeamMatch</h1>
              <span className="text-[10px] font-bold uppercase tracking-wider text-blue-400 bg-blue-950/60 border border-blue-800/60 px-2 py-0.5 rounded mt-1 inline-block">
                Portal Dosen & Koordinator PJBL
              </span>
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="text-2xl md:text-3xl font-black text-slate-100 leading-tight">
              Pusat Kendali Moderasi Proyek & Validasi Portofolio.
            </h2>
            <p className="text-xs text-slate-400 leading-relaxed">
              Sistem manajemen akademik terpadu untuk mengevaluasi pembentukan kelompok mahasiswa, mengawasi algoritma SPK SAW, dan menyetujui portofolio karya resmi.
            </p>
          </div>

          {/* Feature Highlights */}
          <div className="space-y-3 pt-2">
            <div className="flex items-start gap-3 bg-slate-800/60 border border-slate-700/60 rounded-xl p-3">
              <Award className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-slate-200">Verifikasi & ACC Portofolio</h4>
                <p className="text-[11px] text-slate-400">Tinjau karya portofolio mahasiswa untuk mendongkrak skor SPK C5.</p>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-slate-800/60 border border-slate-700/60 rounded-xl p-3">
              <Layers className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-slate-200">Intervensi Tim & Rekomendasi SAW</h4>
                <p className="text-[11px] text-slate-400">Atur bobot kriteria matematis dan pasangkan mahasiswa yang belum ada tim.</p>
              </div>
            </div>
          </div>

          <div className="pt-2">
            <a
              href="http://localhost:5173"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-blue-400 transition-colors"
            >
              <span>← Buka Portal Mahasiswa</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Right Side: Login Card */}
        <div className="bg-white rounded-3xl p-8 shadow-2xl border border-slate-200">
          <div className="mb-6">
            <h3 className="text-xl font-extrabold text-slate-900 tracking-tight">Login Portal Dosen / Admin</h3>
            <p className="text-xs text-slate-500 mt-1">Masukkan NIP atau Email institusi kampus Anda.</p>
          </div>

          {errorMessage && (
            <div className="mb-4 p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-700 font-semibold">
              {errorMessage}
            </div>
          )}

          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                NIP atau Email Dosen
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="Contoh: hendra@dosen.ac.id atau 1985..."
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  required
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-bold text-slate-700">Kata Sandi</label>
                <a
                  href="#forgot"
                  onClick={(e) => {
                    e.preventDefault();
                    alert('Gunakan password demo: admin12345 atau pilih akun demo di bawah.');
                  }}
                  className="text-[11px] font-bold text-blue-600 hover:underline"
                >
                  Lupa Sandi?
                </a>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan kata sandi..."
                  className="w-full pl-10 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  title={showPassword ? 'Sembunyikan password' : 'Lihat password'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="rememberAdmin"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
              />
              <label htmlFor="rememberAdmin" className="text-xs text-slate-600 font-medium cursor-pointer">
                Ingat sesi admin di perangkat ini
              </label>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-md shadow-blue-500/20 transition-all cursor-pointer"
            >
              <span>Masuk sebagai Dosen / Admin</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Quick Demo Section */}
          <div className="mt-6 pt-5 border-t border-slate-100">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Pilih Akun Demo Dosen (1-Klik Masuk)
              </span>
              <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
                Quick Access
              </span>
            </div>

            <div className="space-y-2">
              {demoAdmins.map((adm) => (
                <button
                  key={adm.id}
                  onClick={() => handleQuickDemoAdmin(adm)}
                  className="w-full flex items-center gap-3 p-2.5 rounded-xl border border-slate-200 hover:border-blue-300 hover:bg-blue-50/60 transition-all text-left cursor-pointer group"
                >
                  <div className="w-9 h-9 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-xs flex-shrink-0 group-hover:scale-105 transition-transform">
                    {adm.initials}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p className="text-xs font-bold text-slate-800 truncate">{adm.name}</p>
                      <span className="text-[9px] font-bold bg-slate-100 text-slate-600 px-1.5 py-0.2 rounded">
                        {adm.badge}
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-500 truncate">{adm.role} • NIP {adm.nip}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

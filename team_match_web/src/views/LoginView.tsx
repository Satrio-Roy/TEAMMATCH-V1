import React, { useState, useId } from 'react';
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ExternalLink,
  GraduationCap,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const LoginView: React.FC = () => {
  const { login } = useApp();
  const emailInputId = useId();
  const passwordInputId = useId();

  const [email, setEmail] = useState('ahmad.fauzan@student.ac.id');
  const [password, setPassword] = useState('password123');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [portalNotice, setPortalNotice] = useState<string | null>(null);

  // Real-time role detection based on email input
  const detectedRole = (() => {
    const trimmed = email.trim().toLowerCase();
    if (
      trimmed.includes('admin') ||
      trimmed.includes('dosen') ||
      trimmed.includes('koordinator') ||
      trimmed.endsWith('@kampus.ac.id')
    ) {
      return 'admin';
    }
    if (
      trimmed.includes('student') ||
      trimmed.endsWith('@student.ac.id') ||
      /^\d{8,12}/.test(trimmed)
    ) {
      return 'student';
    }
    return 'unknown';
  })();

  const handleSelectDemo = (role: 'student' | 'admin') => {
    setErrorMsg(null);
    setPortalNotice(null);
    if (role === 'student') {
      setEmail('ahmad.fauzan@student.ac.id');
      setPassword('mahasiswa123');
    } else {
      setEmail('admin.pjbl@kampus.ac.id');
      setPassword('admin123');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setPortalNotice(null);

    if (!email.trim()) {
      setErrorMsg('Silakan masukkan alamat email kampus.');
      return;
    }
    if (!password) {
      setErrorMsg('Silakan masukkan kata sandi.');
      return;
    }

    // Role detection notification
    if (detectedRole === 'admin') {
      setPortalNotice(
        'Email ini terdeteksi sebagai Akun Admin/Dosen. Anda berada di Web Mahasiswa (Port 5173). Anda dapat beralih ke Portal Admin di Port 5174, atau klik lanjut demo di sini.'
      );
      return;
    }

    const res = login(email, password);
    if (!res.success) {
      setErrorMsg(res.message || 'Gagal masuk ke akun.');
    }
  };

  const handleForceLogin = () => {
    // Allows logging in even if email was flagged for demo testing purposes
    const res = login(email, password);
    if (!res.success) {
      setErrorMsg(res.message || 'Gagal masuk ke akun.');
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        width: '100%',
        backgroundColor: '#0A0F1D',
        backgroundImage: `
          radial-gradient(circle at 15% 25%, rgba(37, 99, 235, 0.22) 0%, transparent 45%),
          radial-gradient(circle at 85% 75%, rgba(59, 130, 246, 0.16) 0%, transparent 50%),
          radial-gradient(circle at 50% 50%, rgba(30, 64, 175, 0.12) 0%, transparent 60%)
        `,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px 16px',
        boxSizing: 'border-box',
        fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
      }}
    >
      {/* Outer Floating Split Card */}
      <div
        style={{
          width: '100%',
          maxWidth: '1000px',
          backgroundColor: '#FFFFFF',
          borderRadius: '28px',
          boxShadow: '0 25px 60px -12px rgba(0, 0, 0, 0.65), 0 0 0 1px rgba(255, 255, 255, 0.1)',
          display: 'flex',
          flexDirection: 'row',
          overflow: 'hidden',
          minHeight: '620px',
          position: 'relative',
        }}
        className="login-split-card"
      >
        {/* ================= LEFT ATMOSPHERIC VISUAL PANEL ================= */}
        <div
          style={{
            flex: '0 0 46%',
            margin: '12px',
            borderRadius: '22px',
            background: 'linear-gradient(145deg, #1E40AF 0%, #2563EB 38%, #3B82F6 72%, #60A5FA 100%)',
            position: 'relative',
            overflow: 'hidden',
            padding: '34px 30px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            color: '#FFFFFF',
            boxShadow: 'inset 0 1px 1px rgba(255, 255, 255, 0.4), 0 8px 24px rgba(30, 64, 175, 0.25)',
          }}
          className="login-left-panel"
        >
          {/* Subtle Glowing Radial Effects */}
          <div
            style={{
              position: 'absolute',
              top: '-40px',
              right: '-40px',
              width: '220px',
              height: '220px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(255, 255, 255, 0.22) 0%, transparent 70%)',
              pointerEvents: 'none',
            }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: '40px',
              left: '-30px',
              width: '180px',
              height: '180px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(147, 197, 253, 0.25) 0%, transparent 70%)',
              pointerEvents: 'none',
            }}
          />

          {/* Top Brand & Logo */}
          <div style={{ position: 'relative', zIndex: 2 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '11px',
                  backgroundColor: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.12)',
                  overflow: 'hidden',
                  padding: '3px',
                }}
              >
                <img
                  src="/logo.png"
                  alt="TeamMatch"
                  style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                  onError={(e) => {
                    // Fallback to stylized SVG if /logo.png fails to load
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />
              </div>
              <div>
                <span
                  style={{
                    fontSize: '18px',
                    fontWeight: 800,
                    letterSpacing: '-0.3px',
                    color: '#FFFFFF',
                  }}
                >
                  TeamMatch
                </span>
                <span
                  style={{
                    marginLeft: '6px',
                    fontSize: '10px',
                    fontWeight: 700,
                    backgroundColor: 'rgba(255, 255, 255, 0.25)',
                    padding: '2px 7px',
                    borderRadius: '20px',
                    letterSpacing: '0.4px',
                  }}
                >
                  Mahasiswa
                </span>
              </div>
            </div>
          </div>

          {/* Center Content: Pill Badge + Big Headline */}
          <div style={{ position: 'relative', zIndex: 2, margin: '36px 0 28px' }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '5px 12px',
                borderRadius: '999px',
                backgroundColor: 'rgba(255, 255, 255, 0.18)',
                backdropFilter: 'blur(8px)',
                WebkitBackdropFilter: 'blur(8px)',
                border: '1px solid rgba(255, 255, 255, 0.28)',
                fontSize: '11.5px',
                fontWeight: 600,
                color: '#FFFFFF',
                marginBottom: '16px',
              }}
            >
              <span>Portal Kolaborasi Proyek</span>
              <span>✨</span>
            </div>

            <h1
              style={{
                fontSize: '32px',
                fontWeight: 800,
                lineHeight: 1.18,
                letterSpacing: '-0.6px',
                margin: '0 0 12px 0',
                color: '#FFFFFF',
              }}
            >
              Mulai Perjalanan Kolaborasi Tim
            </h1>

            <p
              style={{
                fontSize: '13px',
                lineHeight: 1.55,
                color: 'rgba(255, 255, 255, 0.85)',
                margin: 0,
                maxWidth: '360px',
              }}
            >
              Satu pintu masuk cerdas untuk mahasiswa & dosen pembimbing. Temukan tim proyek dan pantau capaian secara terpadu.
            </p>
          </div>

          {/* Bottom 3 Frosted Feature / Step Cards (1:1 Reference Layout) */}
          <div
            style={{
              position: 'relative',
              zIndex: 2,
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '8px',
            }}
          >
            {/* Card 1: Mahasiswa (Active when role === 'student') */}
            <div
              onClick={() => handleSelectDemo('student')}
              style={{
                borderRadius: '14px',
                padding: '12px 10px',
                backgroundColor:
                  detectedRole === 'student' || detectedRole === 'unknown'
                    ? '#FFFFFF'
                    : 'rgba(255, 255, 255, 0.15)',
                color:
                  detectedRole === 'student' || detectedRole === 'unknown'
                    ? '#0F172A'
                    : '#FFFFFF',
                border:
                  detectedRole === 'student' || detectedRole === 'unknown'
                    ? '1.5px solid #FFFFFF'
                    : '1px solid rgba(255, 255, 255, 0.22)',
                boxShadow:
                  detectedRole === 'student' || detectedRole === 'unknown'
                    ? '0 8px 20px rgba(0, 0, 0, 0.14)'
                    : 'none',
                backdropFilter: 'blur(10px)',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
            >
              <div
                style={{
                  width: '22px',
                  height: '22px',
                  borderRadius: '50%',
                  backgroundColor:
                    detectedRole === 'student' || detectedRole === 'unknown'
                      ? '#2563EB'
                      : 'rgba(255, 255, 255, 0.25)',
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '11px',
                  fontWeight: 700,
                  marginBottom: '10px',
                }}
              >
                1
              </div>
              <div
                style={{
                  fontSize: '12px',
                  fontWeight: 700,
                  lineHeight: 1.25,
                  marginBottom: '3px',
                }}
              >
                Mahasiswa
              </div>
              <div
                style={{
                  fontSize: '9.5px',
                  lineHeight: 1.35,
                  color:
                    detectedRole === 'student' || detectedRole === 'unknown'
                      ? '#64748B'
                      : 'rgba(255, 255, 255, 0.72)',
                }}
              >
                Eksplorasi proyek, tim & SPK SAW
              </div>
            </div>

            {/* Card 2: Dosen / Admin (Active when role === 'admin') */}
            <div
              onClick={() => handleSelectDemo('admin')}
              style={{
                borderRadius: '14px',
                padding: '12px 10px',
                backgroundColor:
                  detectedRole === 'admin'
                    ? '#FFFFFF'
                    : 'rgba(255, 255, 255, 0.15)',
                color:
                  detectedRole === 'admin' ? '#0F172A' : '#FFFFFF',
                border:
                  detectedRole === 'admin'
                    ? '1.5px solid #FFFFFF'
                    : '1px solid rgba(255, 255, 255, 0.22)',
                boxShadow:
                  detectedRole === 'admin'
                    ? '0 8px 20px rgba(0, 0, 0, 0.14)'
                    : 'none',
                backdropFilter: 'blur(10px)',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
            >
              <div
                style={{
                  width: '22px',
                  height: '22px',
                  borderRadius: '50%',
                  backgroundColor:
                    detectedRole === 'admin'
                      ? '#2563EB'
                      : 'rgba(255, 255, 255, 0.25)',
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '11px',
                  fontWeight: 700,
                  marginBottom: '10px',
                }}
              >
                2
              </div>
              <div
                style={{
                  fontSize: '12px',
                  fontWeight: 700,
                  lineHeight: 1.25,
                  marginBottom: '3px',
                }}
              >
                Dosen / Admin
              </div>
              <div
                style={{
                  fontSize: '9.5px',
                  lineHeight: 1.35,
                  color:
                    detectedRole === 'admin'
                      ? '#64748B'
                      : 'rgba(255, 255, 255, 0.72)',
                }}
              >
                Moderasi proposal & tata kelola IKU
              </div>
            </div>

            {/* Card 3: Deteksi Otomatis */}
            <div
              style={{
                borderRadius: '14px',
                padding: '12px 10px',
                backgroundColor: 'rgba(255, 255, 255, 0.15)',
                color: '#FFFFFF',
                border: '1px solid rgba(255, 255, 255, 0.22)',
                backdropFilter: 'blur(10px)',
              }}
            >
              <div
                style={{
                  width: '22px',
                  height: '22px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(255, 255, 255, 0.25)',
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '11px',
                  fontWeight: 700,
                  marginBottom: '10px',
                }}
              >
                3
              </div>
              <div
                style={{
                  fontSize: '12px',
                  fontWeight: 700,
                  lineHeight: 1.25,
                  marginBottom: '3px',
                }}
              >
                Satu Pintu
              </div>
              <div
                style={{
                  fontSize: '9.5px',
                  lineHeight: 1.35,
                  color: 'rgba(255, 255, 255, 0.72)',
                }}
              >
                Deteksi otomatis via email kampus
              </div>
            </div>
          </div>
        </div>

        {/* ================= RIGHT FORM PANEL ================= */}
        <div
          style={{
            flex: '0 0 54%',
            padding: '40px 44px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            boxSizing: 'border-box',
          }}
          className="login-right-panel"
        >
          {/* Header Title */}
          <div style={{ marginBottom: '22px' }}>
            <h2
              style={{
                fontSize: '28px',
                fontWeight: 800,
                color: '#0F172A',
                letterSpacing: '-0.5px',
                margin: '0 0 6px 0',
              }}
            >
              Masuk ke Akun
            </h2>
            <p
              style={{
                fontSize: '13.5px',
                color: '#64748B',
                margin: 0,
              }}
            >
              Masukkan email kampus Anda untuk masuk ke sistem TeamMatch.
            </p>
          </div>

          {/* Quick Demo Switcher Chips */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              marginBottom: '20px',
              padding: '6px',
              backgroundColor: '#F8FAFC',
              borderRadius: '12px',
              border: '1px solid #E2E8F0',
            }}
          >
            <button
              type="button"
              onClick={() => handleSelectDemo('student')}
              style={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
                padding: '8px 10px',
                borderRadius: '8px',
                border:
                  detectedRole === 'student'
                    ? '1.5px solid #2563EB'
                    : '1px solid transparent',
                backgroundColor:
                  detectedRole === 'student' ? '#EFF6FF' : 'transparent',
                color: detectedRole === 'student' ? '#1D4ED8' : '#64748B',
                fontSize: '12px',
                fontWeight: detectedRole === 'student' ? 700 : 500,
                cursor: 'pointer',
                transition: 'all 0.15s ease',
              }}
            >
              <GraduationCap size={15} />
              <span>Demo Mahasiswa</span>
            </button>

            <button
              type="button"
              onClick={() => handleSelectDemo('admin')}
              style={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
                padding: '8px 10px',
                borderRadius: '8px',
                border:
                  detectedRole === 'admin'
                    ? '1.5px solid #4F46E5'
                    : '1px solid transparent',
                backgroundColor:
                  detectedRole === 'admin' ? '#EEF2FF' : 'transparent',
                color: detectedRole === 'admin' ? '#4338CA' : '#64748B',
                fontSize: '12px',
                fontWeight: detectedRole === 'admin' ? 700 : 500,
                cursor: 'pointer',
                transition: 'all 0.15s ease',
              }}
            >
              <ShieldCheck size={15} />
              <span>Demo Admin / Dosen</span>
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit}>
            {/* Email Field */}
            <div style={{ marginBottom: '16px' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '6px',
                }}
              >
                <label
                  htmlFor={emailInputId}
                  style={{
                    fontSize: '12.5px',
                    fontWeight: 600,
                    color: '#334155',
                  }}
                >
                  Email Kampus / NIM
                </label>

                {/* Real-time Role Detection Tag */}
                {detectedRole === 'student' && (
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      fontSize: '11px',
                      fontWeight: 700,
                      color: '#1D4ED8',
                      backgroundColor: '#EFF6FF',
                      padding: '2px 8px',
                      borderRadius: '999px',
                      border: '1px solid #BFDBFE',
                    }}
                  >
                    <CheckCircle2 size={12} color="#2563EB" />
                    <span>Akun Mahasiswa</span>
                  </span>
                )}

                {detectedRole === 'admin' && (
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      fontSize: '11px',
                      fontWeight: 700,
                      color: '#4338CA',
                      backgroundColor: '#EEF2FF',
                      padding: '2px 8px',
                      borderRadius: '999px',
                      border: '1px solid #C7D2FE',
                    }}
                  >
                    <ShieldCheck size={12} color="#4F46E5" />
                    <span>Akun Dosen / Admin</span>
                  </span>
                )}
              </div>

              <div style={{ position: 'relative' }}>
                <div
                  style={{
                    position: 'absolute',
                    left: '12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: '#94A3B8',
                    display: 'flex',
                    alignItems: 'center',
                  }}
                >
                  <Mail size={16} />
                </div>
                <input
                  id={emailInputId}
                  type="text"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setErrorMsg(null);
                    setPortalNotice(null);
                  }}
                  placeholder="nama@student.ac.id atau admin@kampus.ac.id"
                  style={{
                    width: '100%',
                    padding: '11px 12px 11px 38px',
                    borderRadius: '12px',
                    border: '1.5px solid #E2E8F0',
                    fontSize: '13.5px',
                    color: '#0F172A',
                    backgroundColor: '#FFFFFF',
                    outline: 'none',
                    boxSizing: 'border-box',
                    transition: 'border-color 0.15s ease, box-shadow 0.15s ease',
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = '#2563EB';
                    e.currentTarget.style.boxShadow = '0 0 0 3px rgba(37, 99, 235, 0.12)';
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = '#E2E8F0';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                />
              </div>
            </div>

            {/* Password Field */}
            <div style={{ marginBottom: '14px' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '6px',
                }}
              >
                <label
                  htmlFor={passwordInputId}
                  style={{
                    fontSize: '12.5px',
                    fontWeight: 600,
                    color: '#334155',
                  }}
                >
                  Kata Sandi
                </label>
              </div>

              <div style={{ position: 'relative' }}>
                <div
                  style={{
                    position: 'absolute',
                    left: '12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: '#94A3B8',
                    display: 'flex',
                    alignItems: 'center',
                  }}
                >
                  <Lock size={16} />
                </div>
                <input
                  id={passwordInputId}
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setErrorMsg(null);
                  }}
                  placeholder="••••••••••••"
                  style={{
                    width: '100%',
                    padding: '11px 40px 11px 38px',
                    borderRadius: '12px',
                    border: '1.5px solid #E2E8F0',
                    fontSize: '13.5px',
                    color: '#0F172A',
                    backgroundColor: '#FFFFFF',
                    outline: 'none',
                    boxSizing: 'border-box',
                    transition: 'border-color 0.15s ease, box-shadow 0.15s ease',
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = '#2563EB';
                    e.currentTarget.style.boxShadow = '0 0 0 3px rgba(37, 99, 235, 0.12)';
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = '#E2E8F0';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: 'absolute',
                    right: '12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: '#94A3B8',
                    display: 'flex',
                    alignItems: 'center',
                    padding: '2px',
                  }}
                  title={showPassword ? 'Sembunyikan sandi' : 'Tampilkan sandi'}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              <div style={{ fontSize: '11px', color: '#94A3B8', marginTop: '5px' }}>
                Minimal 6 karakter kombinasi huruf dan angka.
              </div>
            </div>

            {/* Remember Me & Forgot Password Row */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '18px',
              }}
            >
              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  cursor: 'pointer',
                  fontSize: '12.5px',
                  color: '#475569',
                  userSelect: 'none',
                }}
              >
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  style={{
                    width: '15px',
                    height: '15px',
                    accentColor: '#2563EB',
                    borderRadius: '4px',
                    cursor: 'pointer',
                  }}
                />
                <span>Ingat saya</span>
              </label>

              <button
                type="button"
                onClick={() => alert('Fitur reset kata sandi telah disimulasikan. Silakan gunakan kredensial demo default.')}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#2563EB',
                  fontSize: '12.5px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  padding: 0,
                }}
              >
                Lupa sandi?
              </button>
            </div>

            {/* Error Message */}
            {errorMsg && (
              <div
                style={{
                  backgroundColor: '#FEF2F2',
                  border: '1px solid #FECACA',
                  borderRadius: '10px',
                  padding: '10px 12px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  marginBottom: '14px',
                  color: '#991B1B',
                  fontSize: '12px',
                  lineHeight: 1.4,
                }}
              >
                <AlertCircle size={16} color="#DC2626" style={{ flexShrink: 0 }} />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Portal Redirection Notice (If admin email entered in student app) */}
            {portalNotice && (
              <div
                style={{
                  backgroundColor: '#EEF2FF',
                  border: '1px solid #C7D2FE',
                  borderRadius: '12px',
                  padding: '12px 14px',
                  marginBottom: '16px',
                  color: '#312E81',
                  fontSize: '12px',
                  lineHeight: 1.45,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <ShieldCheck size={16} color="#4F46E5" />
                  <strong>Terdeteksi Akun Admin / Dosen</strong>
                </div>
                <div style={{ marginBottom: '10px' }}>{portalNotice}</div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <a
                    href="http://localhost:5174"
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px',
                      backgroundColor: '#4F46E5',
                      color: '#FFFFFF',
                      padding: '6px 12px',
                      borderRadius: '8px',
                      fontSize: '11.5px',
                      fontWeight: 700,
                      textDecoration: 'none',
                    }}
                  >
                    <span>Buka Web Admin (Port 5174)</span>
                    <ExternalLink size={13} />
                  </a>
                  <button
                    type="button"
                    onClick={handleForceLogin}
                    style={{
                      backgroundColor: '#FFFFFF',
                      border: '1px solid #CBD5E1',
                      color: '#334155',
                      padding: '6px 12px',
                      borderRadius: '8px',
                      fontSize: '11.5px',
                      fontWeight: 600,
                      cursor: 'pointer',
                    }}
                  >
                    Tetap Lanjut Demo di Sini
                  </button>
                </div>
              </div>
            )}

            {/* Main Submit Button (1:1 Reference Blue Button) */}
            <button
              type="submit"
              style={{
                width: '100%',
                padding: '12px 18px',
                borderRadius: '12px',
                backgroundColor: '#2563EB',
                color: '#FFFFFF',
                border: 'none',
                fontSize: '14px',
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                cursor: 'pointer',
                boxShadow: '0 4px 14px rgba(37, 99, 235, 0.35)',
                transition: 'all 0.15s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#1D4ED8';
                e.currentTarget.style.transform = 'translateY(-1px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#2563EB';
                e.currentTarget.style.transform = 'none';
              }}
            >
              <span>Masuk ke Akun</span>
              <ArrowRight size={16} />
            </button>
          </form>

          {/* Divider "Or" */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              margin: '20px 0 16px',
              gap: '12px',
            }}
          >
            <div style={{ flex: 1, height: '1px', backgroundColor: '#E2E8F0' }} />
            <span style={{ fontSize: '11.5px', color: '#94A3B8', fontWeight: 500 }}>
              atau
            </span>
            <div style={{ flex: 1, height: '1px', backgroundColor: '#E2E8F0' }} />
          </div>

          {/* Google Workspace Kampus Sign-in Button */}
          <button
            type="button"
            onClick={() => handleSelectDemo('student')}
            style={{
              width: '100%',
              padding: '10px 16px',
              borderRadius: '12px',
              backgroundColor: '#FFFFFF',
              border: '1.5px solid #E2E8F0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              cursor: 'pointer',
              color: '#334155',
              fontSize: '13px',
              fontWeight: 600,
              transition: 'background-color 0.15s ease, border-color 0.15s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#F8FAFC';
              e.currentTarget.style.borderColor = '#CBD5E1';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#FFFFFF';
              e.currentTarget.style.borderColor = '#E2E8F0';
            }}
          >
            {/* Authentic Google 'G' Icon SVG */}
            <svg width="17" height="17" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.8-2.4 3.66v3.05h3.87c2.26-2.09 3.67-5.17 3.67-9.15z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.87-3.05c-1.08.72-2.45 1.16-4.06 1.16-3.13 0-5.78-2.11-6.73-4.96H1.25v3.15C3.25 21.36 7.35 24 12 24z"
              />
              <path
                fill="#FBBC05"
                d="M5.27 14.24c-.25-.72-.38-1.49-.38-2.24s.13-1.52.38-2.24V6.61H1.25C.45 8.22 0 10.05 0 12s.45 3.78 1.25 5.39l4.02-3.15z"
              />
              <path
                fill="#EA4335"
                d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.35 0 3.25 2.64 1.25 6.61l4.02 3.15c.95-2.85 3.6-4.96 6.73-4.96z"
              />
            </svg>
            <span>Masuk dengan Google Workspace Kampus</span>
          </button>

          {/* Footer Terms */}
          <div
            style={{
              marginTop: '22px',
              textAlign: 'center',
              fontSize: '11px',
              color: '#94A3B8',
              lineHeight: 1.5,
            }}
          >
            Dengan masuk, Anda menyetujui Ketentuan Layanan dan Kebijakan Privasi Portal TeamMatch Kampus.
          </div>
        </div>
      </div>
    </div>
  );
};

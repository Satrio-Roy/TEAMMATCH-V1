import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import {
  Users,
  Lock,
  Mail,
  Eye,
  EyeOff,
  Sparkles,
  ShieldCheck,
  ArrowRight,
  GraduationCap,
  ExternalLink,
  CheckCircle2,
  Layers,
  HelpCircle,
} from "lucide-react";

export const LoginView = () => {
  const { allProfiles, login } = useApp();

  const [identifier, setIdentifier] = useState("siti.nurhaliza@student.ac.id");
  const [password, setPassword] = useState("demo12345");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (!identifier.trim() || !password.trim()) {
      setErrorMessage("Silakan masukkan NIM/Email dan Kata Sandi.");
      return;
    }

    // Find student by email or NIM
    const query = identifier.trim().toLowerCase();
    const matchedProfile = allProfiles.find(
      (p) =>
        (p.studentNumberMock && p.studentNumberMock.toLowerCase() === query) ||
        (p.email && p.email.toLowerCase() === query) ||
        p.fullName.toLowerCase().includes(query),
    );

    if (matchedProfile) {
      login(matchedProfile.id);
    } else {
      // Fallback: log in with first profile if demo
      login(allProfiles[0]?.id || "student-1");
    }
  };

  const handleQuickDemoSelect = (profile) => {
    setIdentifier(profile.email || profile.studentNumberMock || profile.fullName);
    setPassword("demo12345");
    setErrorMessage("");
    login(profile.id);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #F0F7FF 0%, #E8F2FE 50%, #F8FAFC 100%)",
        padding: "24px 16px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "1080px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "28px",
          alignItems: "center",
        }}
      >
        {/* Left Side: Brand Visual & Value Proposition */}
        <div
          style={{
            padding: "36px 32px",
            background: "linear-gradient(135deg, #1E40AF 0%, #2563EB 60%, #3B82F6 100%)",
            borderRadius: "28px",
            color: "#FFFFFF",
            boxShadow: "0 20px 40px rgba(37, 99, 235, 0.25)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            minHeight: "560px",
          }}
        >
          {/* Logo Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "28px" }}>
              <div
                style={{
                  width: "48px",
                  height: "48px",
                  backgroundColor: "#FFFFFF",
                  borderRadius: "14px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 6px 16px rgba(0, 0, 0, 0.12)",
                }}
              >
                <img
                  src="/assets/img/logo.png"
                  alt="TeamMatch Logo"
                  style={{ width: "32px", height: "32px", objectFit: "contain" }}
                  onError={(e) => {
                    e.target.style.display = "none";
                  }}
                />
              </div>
              <div>
                <h1 style={{ fontSize: "22px", fontWeight: 900, letterSpacing: "-0.5px", margin: 0, color: "#FFFFFF" }}>
                  TeamMatch
                </h1>
                <span
                  style={{
                    fontSize: "11px",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.8px",
                    color: "#93C5FD",
                  }}
                >
                  Portal Mahasiswa PJBL
                </span>
              </div>
            </div>

            <h2
              style={{
                fontSize: "28px",
                fontWeight: 900,
                lineHeight: "1.25",
                marginBottom: "14px",
                color: "#FFFFFF",
                letterSpacing: "-0.5px",
              }}
            >
              Kolaborasi Tim Cerdas & Rekomendasi Berbasis SPK SAW.
            </h2>
            <p
              style={{
                fontSize: "13.5px",
                lineHeight: "1.6",
                color: "#DBEAFE",
                marginBottom: "32px",
              }}
            >
              Platform pencocokan rekan tim proyek PJBL dan kompetisi kampus terbaik menggunakan algoritma pembobotan objektif dan validasi portofolio terverifikasi.
            </p>

            {/* Feature Bullets */}
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
                <div
                  style={{
                    width: "28px",
                    height: "28px",
                    borderRadius: "8px",
                    backgroundColor: "rgba(255, 255, 255, 0.15)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Sparkles size={16} color="#93C5FD" />
                </div>
                <div>
                  <h4 style={{ fontSize: "13px", fontWeight: 800, margin: 0, color: "#FFFFFF" }}>
                    Rekomendasi Algoritma SAW
                  </h4>
                  <p style={{ fontSize: "12px", color: "#BFDBFE", margin: "2px 0 0" }}>
                    Kalkulasi skor kecocokan berdasarkan 6 kriteria benefit terbobot secara real-time.
                  </p>
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
                <div
                  style={{
                    width: "28px",
                    height: "28px",
                    borderRadius: "8px",
                    backgroundColor: "rgba(255, 255, 255, 0.15)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <ShieldCheck size={16} color="#86EFAC" />
                </div>
                <div>
                  <h4 style={{ fontSize: "13px", fontWeight: 800, margin: 0, color: "#FFFFFF" }}>
                    Validasi Portofolio Resmi Dosen
                  </h4>
                  <p style={{ fontSize: "12px", color: "#BFDBFE", margin: "2px 0 0" }}>
                    Portofolio yang di-ACC admin meningkatkan skor pengalaman mahasiswa ke level maksimal.
                  </p>
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
                <div
                  style={{
                    width: "28px",
                    height: "28px",
                    borderRadius: "8px",
                    backgroundColor: "rgba(255, 255, 255, 0.15)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Layers size={16} color="#FDE047" />
                </div>
                <div>
                  <h4 style={{ fontSize: "13px", fontWeight: 800, margin: 0, color: "#FFFFFF" }}>
                    Kolaborasi Lintas Prodi
                  </h4>
                  <p style={{ fontSize: "12px", color: "#BFDBFE", margin: "2px 0 0" }}>
                    Hubungkan mahasiswa Informatika, SI, Komputer, DKV, dan Elektro dalam satu wadah.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Link to Admin */}
          <div
            style={{
              paddingTop: "24px",
              marginTop: "24px",
              borderTop: "1px solid rgba(255, 255, 255, 0.2)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              fontSize: "12px",
            }}
          >
            <span style={{ color: "#BFDBFE" }}>Koordinator / Dosen Penguji?</span>
            <a
              href="http://localhost:5174"
              target="_blank"
              rel="noreferrer"
              style={{
                color: "#FFFFFF",
                fontWeight: 800,
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                backgroundColor: "rgba(255, 255, 255, 0.2)",
                padding: "6px 14px",
                borderRadius: "10px",
                transition: "all 0.2s ease",
              }}
            >
              <span>Buka Web Admin</span>
              <ExternalLink size={13} />
            </a>
          </div>
        </div>

        {/* Right Side: Login Form & Quick Demo */}
        <div
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: "28px",
            padding: "36px 32px",
            boxShadow: "0 12px 36px rgba(15, 23, 42, 0.08)",
            border: "1px solid #E2E8F0",
          }}
        >
          <div style={{ marginBottom: "24px" }}>
            <h3
              style={{
                fontSize: "22px",
                fontWeight: 900,
                color: "#0F172A",
                margin: "0 0 6px",
                letterSpacing: "-0.4px",
              }}
            >
              Selamat Datang Kembali 👋
            </h3>
            <p style={{ fontSize: "13px", color: "#64748B", margin: 0 }}>
              Masuk dengan akun mahasiswa kampus Anda untuk mengelola tim.
            </p>
          </div>

          {errorMessage && (
            <div
              style={{
                padding: "10px 14px",
                backgroundColor: "#FEF2F2",
                border: "1px solid #FECACA",
                borderRadius: "12px",
                color: "#B91C1C",
                fontSize: "12px",
                fontWeight: 600,
                marginBottom: "16px",
              }}
            >
              {errorMessage}
            </div>
          )}

          <form onSubmit={handleLoginSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {/* Input Identifier */}
            <div>
              <label
                style={{
                  display: "block",
                  fontSize: "12px",
                  fontWeight: 800,
                  color: "#334155",
                  marginBottom: "6px",
                }}
              >
                NIM atau Email Mahasiswa
              </label>
              <div style={{ position: "relative" }}>
                <Mail
                  size={16}
                  style={{
                    position: "absolute",
                    left: "14px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    color: "#94A3B8",
                  }}
                />
                <input
                  type="text"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="Contoh: 220101045 atau siti@student.ac.id"
                  style={{
                    width: "100%",
                    padding: "11px 14px 11px 40px",
                    borderRadius: "14px",
                    border: "1px solid #CBD5E1",
                    fontSize: "13px",
                    outline: "none",
                    boxSizing: "border-box",
                    backgroundColor: "#F8FAFC",
                    transition: "border 0.2s ease, background 0.2s ease",
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = "#2563EB";
                    e.target.style.backgroundColor = "#FFFFFF";
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = "#CBD5E1";
                    e.target.style.backgroundColor = "#F8FAFC";
                  }}
                  required
                />
              </div>
            </div>

            {/* Input Password */}
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
                <label style={{ fontSize: "12px", fontWeight: 800, color: "#334155" }}>
                  Kata Sandi
                </label>
                <a
                  href="#forgot"
                  onClick={(e) => {
                    e.preventDefault();
                    alert("Akun demo dapat langsung menggunakan password: demo12345");
                  }}
                  style={{ fontSize: "11.5px", color: "#2563EB", fontWeight: 700, textDecoration: "none" }}
                >
                  Lupa Sandi?
                </a>
              </div>
              <div style={{ position: "relative" }}>
                <Lock
                  size={16}
                  style={{
                    position: "absolute",
                    left: "14px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    color: "#94A3B8",
                  }}
                />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan kata sandi..."
                  style={{
                    width: "100%",
                    padding: "11px 40px 11px 40px",
                    borderRadius: "14px",
                    border: "1px solid #CBD5E1",
                    fontSize: "13px",
                    outline: "none",
                    boxSizing: "border-box",
                    backgroundColor: "#F8FAFC",
                    transition: "border 0.2s ease, background 0.2s ease",
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = "#2563EB";
                    e.target.style.backgroundColor = "#FFFFFF";
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = "#CBD5E1";
                    e.target.style.backgroundColor = "#F8FAFC";
                  }}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: "absolute",
                    right: "12px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    color: "#94A3B8",
                    padding: 0,
                  }}
                  title={showPassword ? "Sembunyikan password" : "Lihat password"}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* Remember Me Checkbox */}
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <input
                type="checkbox"
                id="rememberMe"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                style={{ width: "16px", height: "16px", accentColor: "#2563EB", cursor: "pointer" }}
              />
              <label htmlFor="rememberMe" style={{ fontSize: "12.5px", color: "#475569", cursor: "pointer" }}>
                Ingat saya di perangkat ini
              </label>
            </div>

            {/* Login CTA Button */}
            <button
              type="submit"
              style={{
                width: "100%",
                padding: "12px",
                backgroundColor: "#2563EB",
                color: "#FFFFFF",
                fontWeight: 800,
                fontSize: "13.5px",
                border: "none",
                borderRadius: "14px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                boxShadow: "0 4px 12px rgba(37, 99, 235, 0.25)",
                transition: "background 0.2s ease, transform 0.1s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#1D4ED8")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#2563EB")}
            >
              <span>Masuk ke Akun Mahasiswa</span>
              <ArrowRight size={16} />
            </button>
          </form>

          {/* Quick Demo Section */}
          <div style={{ marginTop: "24px", paddingTop: "20px", borderTop: "1px solid #E2E8F0" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px" }}>
              <span style={{ fontSize: "11px", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.5px", color: "#64748B" }}>
                Pilih Akun Demo (1-Klik Masuk)
              </span>
              <span
                style={{
                  fontSize: "10.5px",
                  fontWeight: 700,
                  backgroundColor: "#EFF6FF",
                  color: "#2563EB",
                  padding: "2px 8px",
                  borderRadius: "6px",
                }}
              >
                Quick Testing
              </span>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
              {allProfiles.slice(0, 4).map((prof) => (
                <button
                  key={prof.id}
                  onClick={() => handleQuickDemoSelect(prof)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "8px 10px",
                    backgroundColor: "#F8FAFC",
                    border: "1px solid #E2E8F0",
                    borderRadius: "12px",
                    textAlign: "left",
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "#93C5FD";
                    e.currentTarget.style.backgroundColor = "#EFF6FF";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "#E2E8F0";
                    e.currentTarget.style.backgroundColor = "#F8FAFC";
                  }}
                >
                  <div
                    style={{
                      width: "32px",
                      height: "32px",
                      borderRadius: "50%",
                      backgroundColor: "#2563EB",
                      color: "#FFFFFF",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: 800,
                      fontSize: "13px",
                      flexShrink: 0,
                    }}
                  >
                    {prof.avatarUrl ? (
                      <img
                        src={prof.avatarUrl}
                        alt={prof.fullName}
                        style={{ width: "100%", height: "100%", borderRadius: "50%", objectFit: "cover" }}
                      />
                    ) : (
                      prof.fullName.charAt(0)
                    )}
                  </div>
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <p style={{ margin: 0, fontSize: "11.5px", fontWeight: 800, color: "#1E293B", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                      {prof.fullName}
                    </p>
                    <p style={{ margin: 0, fontSize: "10px", color: "#64748B", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                      {prof.studyProgram.split(" ")[0]} • IPK {prof.gpa || "3.8"}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginView;

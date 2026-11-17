import React from "react";
import { useApp } from "../context/AppContext";
import {
  Settings,
  Users,
  RefreshCw,
  Database,
  CheckCircle2,
} from "lucide-react";

export const SettingsView = () => {
  const { currentProfile, allProfiles, switchProfile, resetDemoData } =
    useApp();

  return (
    <div
      style={{ padding: "24px 0 60px", maxWidth: "840px", margin: "0 auto" }}
    >
      <div style={{ marginBottom: "22px" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            color: "var(--color-primary)",
            fontWeight: 700,
            fontSize: "13px",
            marginBottom: "4px",
          }}
        >
          <Settings size={16} />
          <span>Pengaturan & Demo Switcher Hub</span>
        </div>
        <h1
          style={{ fontSize: "26px", fontWeight: 800, letterSpacing: "-0.5px" }}
        >
          Pengaturan Aplikasi & Simulasi Demo
        </h1>
        <p
          style={{
            fontSize: "13.5px",
            color: "var(--color-text-secondary)",
            marginTop: "2px",
          }}
        >
          Beralih antar-akun mahasiswa untuk menguji skenario pelamaran,
          penerimaan tim, rekomendasi SAW, dan chat
        </p>
      </div>

      {/* 1. Active Account Banner */}
      <div
        className="tm-card"
        style={{
          padding: "20px 24px",
          backgroundColor: "#FFFFFF",
          marginBottom: "20px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "12px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <div
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "50%",
              backgroundColor: "var(--color-primary)",
              color: "#FFFFFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "20px",
              fontWeight: 800,
              overflow: "hidden",
              flexShrink: 0,
            }}
          >
            {currentProfile.avatarUrl ? (
              <img
                src={currentProfile.avatarUrl}
                alt={currentProfile.fullName}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            ) : (
              currentProfile.fullName.charAt(0)
            )}
          </div>
          <div>
            <div
              style={{
                fontSize: "12px",
                color: "var(--color-primary)",
                fontWeight: 700,
              }}
            >
              AKUN MAHASISWA AKTIF SAAT INI
            </div>
            <div style={{ fontSize: "17px", fontWeight: 800 }}>
              {currentProfile.fullName}
            </div>
            <div
              style={{ fontSize: "12px", color: "var(--color-text-secondary)" }}
            >
              NIM: {currentProfile.studentNumberMock} •{" "}
              {currentProfile.studyProgram} (IPK {currentProfile.gpa.toFixed(2)}
              )
            </div>
          </div>
        </div>

        <span className="badge badge-success">Sesi Aktif</span>
      </div>

      {/* 2. Switcher 6 Akun Demo */}
      <div
        className="tm-card"
        style={{
          padding: "24px",
          backgroundColor: "#FFFFFF",
          marginBottom: "20px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            marginBottom: "6px",
          }}
        >
          <Users size={18} color="var(--color-primary)" />
          <h3 style={{ fontSize: "16px", fontWeight: 800 }}>
            Pilihan Cepat Switch Akun Mahasiswa Demo
          </h3>
        </div>
        <p
          style={{
            fontSize: "13px",
            color: "var(--color-text-secondary)",
            marginBottom: "18px",
          }}
        >
          Klik nama mahasiswa di bawah untuk langsung berpindah peran dan
          menguji fitur dari sudut pandang mahasiswa yang berbeda:
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "10px",
          }}
        >
          {allProfiles.map((p) => {
            const isSelected = p.id === currentProfile.id;

            return (
              <div
                key={p.id}
                onClick={() => switchProfile(p.id)}
                style={{
                  padding: "14px",
                  borderRadius: "14px",
                  border: isSelected
                    ? "2px solid var(--color-primary)"
                    : "1px solid var(--color-border)",
                  backgroundColor: isSelected
                    ? "var(--color-primary-pale)"
                    : "var(--color-surface-variant)",
                  cursor: "pointer",
                  transition: "all 0.15s ease",
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                }}
              >
                <div
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "50%",
                    backgroundColor: isSelected
                      ? "var(--color-primary)"
                      : "#CBD5E1",
                    color: "#FFFFFF",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "14px",
                    fontWeight: 800,
                  }}
                >
                  {p.fullName.charAt(0)}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      fontSize: "13.5px",
                      fontWeight: 800,
                      color: "var(--color-text-primary)",
                    }}
                  >
                    {p.fullName}
                  </div>
                  <div
                    style={{
                      fontSize: "11px",
                      color: "var(--color-text-secondary)",
                    }}
                  >
                    {p.studyProgram.split(" ")[0]} • IPK {p.gpa.toFixed(2)}
                  </div>
                </div>
                {isSelected && (
                  <CheckCircle2 size={16} color="var(--color-primary)" />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. Reset Demo Data */}
      <div
        className="tm-card"
        style={{
          padding: "24px",
          backgroundColor: "#FFFFFF",
          marginBottom: "20px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "14px",
        }}
      >
        <div>
          <h3
            style={{
              fontSize: "15px",
              fontWeight: 800,
              color: "var(--color-text-primary)",
            }}
          >
            Reset Seluruh Data Simulasi Demo
          </h3>
          <p
            style={{
              fontSize: "12.5px",
              color: "var(--color-text-secondary)",
              marginTop: "2px",
            }}
          >
            Kembalikan daftar lowongan, pelamar, percakapan chat, dan bookmark
            ke kondisi seed awal aplikasi
          </p>
        </div>

        <button
          onClick={() => {
            if (
              window.confirm(
                "Yakin ingin mereset seluruh data simulasi demo ke kondisi awal?",
              )
            ) {
              resetDemoData();
            }
          }}
          className="btn btn-danger btn-sm"
        >
          <RefreshCw size={14} />
          <span>Reset ke Seed Awal</span>
        </button>
      </div>

      {/* 4. Architecture Info Card (From PANDUAN_ARSITEKTUR_...) */}
      <div
        className="tm-card"
        style={{
          padding: "24px",
          backgroundColor: "#FFFFFF",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            marginBottom: "12px",
          }}
        >
          <Database size={18} color="var(--color-primary)" />
          <h3 style={{ fontSize: "16px", fontWeight: 800 }}>
            Informasi Ekosistem & Kesiapan Backend Terintegrasi
          </h3>
        </div>

        <p
          style={{
            fontSize: "13px",
            color: "var(--color-text-secondary)",
            lineHeight: 1.55,
            marginBottom: "16px",
          }}
        >
          Sesuai dokumen panduan arsitektur (
          <code>PANDUAN_ARSITEKTUR_MOBILE_WEB_DATABASE.md</code>), frontend ini
          telah dirancang dengan arsitektur data kontrak yang kompatibel dengan
          REST API Laravel Sanctum dan skema tabel MySQL bersama:
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "10px",
          }}
        >
          <div
            style={{
              padding: "10px 14px",
              borderRadius: "10px",
              backgroundColor: "var(--color-surface-variant)",
              fontSize: "12px",
            }}
          >
            <strong>1. Single Source of Truth:</strong> Tabel <code>users</code>
            , <code>projects</code>, dan <code>competitions</code> siap
            dikonsumsi bersama oleh Flutter Mobile dan Web.
          </div>
          <div
            style={{
              padding: "10px 14px",
              borderRadius: "10px",
              backgroundColor: "var(--color-surface-variant)",
              fontSize: "12px",
            }}
          >
            <strong>2. SPK SAW Engine:</strong> Logika 6 kriteria benefit
            normalisasi berjalan deterministik dengan hasil yang identik di
            mobile dan web.
          </div>
          <div
            style={{
              padding: "10px 14px",
              borderRadius: "10px",
              backgroundColor: "var(--color-surface-variant)",
              fontSize: "12px",
            }}
          >
            <strong>3. Design Tokens Singkron:</strong> Variabel CSS Cobalt{" "}
            <code>#2563EB</code>, Surface <code>#FFFFFF</code>, dan Inter
            typography 100% konsisten.
          </div>
        </div>
      </div>
    </div>
  );
};

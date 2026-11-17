import React from "react";
import { useApp } from "../context/AppContext";
import { Menu, Bell, MessageSquare, Plus, LogOut } from "lucide-react";

export const TopHeader = ({ onToggleSidebar }) => {
  const {
    activeTab,
    setActiveTab,
    currentProfile,
    logout,
    urgentCompCount,
    pendingInvitationCount,
    incomingJoinRequestCount,
    unreadMessageCount,
    setIsProjectFormOpen,
    setEditingProject,
  } = useApp();

  const totalNotifs =
    urgentCompCount + pendingInvitationCount + incomingJoinRequestCount;

  const getPageInfo = () => {
    switch (activeTab) {
      case "home":
        return {
          title: "Beranda Mahasiswa",
          breadcrumb: "TeamMatch / Beranda",
        };
      case "discovery":
        return {
          title: "Jelajah Proyek Kolaborasi",
          breadcrumb: "Proyek / Eksplorasi",
        };
      case "recommendations":
        return {
          title: "SPK Rekomendasi Rekan Tim (SAW)",
          breadcrumb: "Kecerdasan Tim / Rekomendasi SAW",
        };
      case "competitions":
        return {
          title: "Pusat Informasi Kompetisi & Lomba",
          breadcrumb: "Prestasi / Katalog Lomba",
        };
      case "my-projects":
        return {
          title: "Proyek Saya & Kelola Pelamar",
          breadcrumb: "Aktivitas / Proyek Tim",
        };
      case "invitations":
        return {
          title: "Undangan Bergabung",
          breadcrumb: "Aktivitas / Undangan Bergabung",
        };
      case "join-requests":
        return {
          title: "Permintaan Bergabung",
          breadcrumb: "Aktivitas / Permintaan Bergabung",
        };
      case "chat":
        return {
          title: "Pesan & Diskusi Privat",
          breadcrumb: "Komunikasi / Chat",
        };
      case "notifications":
        return { title: "Pusat Notifikasi", breadcrumb: "Akun / Notifikasi" };
      case "profile":
        return { title: "Profil Mahasiswa", breadcrumb: "Akun / Profil Saya" };
      case "settings":
        return {
          title: "Pengaturan & Demo Switcher",
          breadcrumb: "Sistem / Pengaturan",
        };
      default:
        return { title: "Portal Mahasiswa", breadcrumb: "TeamMatch" };
    }
  };

  const { title, breadcrumb } = getPageInfo();

  return (
    <header
      className="top-header"
      style={{
        position: "sticky",
        top: 0,
        zIndex: 900,
        backgroundColor: "rgba(255, 255, 255, 0.85)",
        backdropFilter: "blur(16px)",
        borderBottom: "1px solid var(--color-border)",
        height: "66px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 24px",
        transition: "all 0.2s ease",
      }}
    >
      {/* Left: Mobile Hamburger & Page Title Breadcrumb */}
      <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
        <button
          onClick={onToggleSidebar}
          className="btn-icon mobile-hamburger-btn"
          aria-label="Buka navigasi sidebar"
          style={{
            display: "none",
            border: "1px solid var(--color-border)",
            backgroundColor: "var(--color-surface)",
          }}
        >
          <Menu size={20} />
        </button>

        <div>
          <div
            style={{
              fontSize: "11px",
              fontWeight: 600,
              color: "var(--color-primary)",
              textTransform: "uppercase",
              letterSpacing: "0.04em",
              lineHeight: 1.1,
            }}
          >
            {breadcrumb}
          </div>
          <h1
            style={{
              fontSize: "17px",
              fontWeight: 800,
              color: "var(--color-text-primary)",
              letterSpacing: "-0.3px",
              marginTop: "1px",
              margin: 0,
            }}
          >
            {title}
          </h1>
        </div>
      </div>

      {/* Right: Quick Action Buttons & Status Indicators */}
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        {/* Quick Create Project Button (Desktop) */}
        <button
          onClick={() => {
            setEditingProject(null);
            setIsProjectFormOpen(true);
          }}
          className="btn btn-sm btn-outline header-create-btn"
          style={{
            borderColor: "var(--color-border)",
            fontWeight: 700,
            fontSize: "12.5px",
          }}
        >
          <Plus size={15} color="var(--color-primary)" />
          <span>Buat Proyek</span>
        </button>

        {/* Chat Icon Button */}
        <button
          onClick={() => setActiveTab("chat")}
          className="btn-icon"
          title="Buka Pesan Chat"
          style={{
            position: "relative",
            backgroundColor:
              activeTab === "chat"
                ? "var(--color-primary-light)"
                : "var(--color-surface)",
            color:
              activeTab === "chat"
                ? "var(--color-primary)"
                : "var(--color-text-primary)",
            border: "1px solid var(--color-border)",
          }}
        >
          <MessageSquare size={17} />
          {unreadMessageCount > 0 && (
            <span
              style={{
                position: "absolute",
                top: "-4px",
                right: "-4px",
                backgroundColor: "var(--color-primary)",
                color: "#fff",
                fontSize: "9.5px",
                fontWeight: 800,
                borderRadius: "999px",
                padding: "1px 5px",
                border: "2px solid #FFFFFF",
              }}
            >
              {unreadMessageCount}
            </span>
          )}
        </button>

        {/* Notification Bell */}
        <button
          onClick={() => setActiveTab("notifications")}
          className="btn-icon"
          title="Pusat Notifikasi"
          style={{
            position: "relative",
            backgroundColor:
              activeTab === "notifications"
                ? "var(--color-primary-light)"
                : "var(--color-surface)",
            color:
              activeTab === "notifications"
                ? "var(--color-primary)"
                : "var(--color-text-primary)",
            border: "1px solid var(--color-border)",
          }}
        >
          <Bell size={17} />
          {totalNotifs > 0 && (
            <span
              style={{
                position: "absolute",
                top: "6px",
                right: "6px",
                width: "8px",
                height: "8px",
                backgroundColor: "var(--color-error)",
                borderRadius: "50%",
                boxShadow: "0 0 0 2px #FFFFFF",
              }}
            />
          )}
        </button>

        {/* Profile Pill Shortcut */}
        <div
          onClick={() => setActiveTab("profile")}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            padding: "4px 10px 4px 4px",
            backgroundColor:
              activeTab === "profile"
                ? "var(--color-primary-pale)"
                : "var(--color-surface)",
            border:
              activeTab === "profile"
                ? "1px solid var(--color-primary)"
                : "1px solid var(--color-border)",
            borderRadius: "var(--radius-pill)",
            cursor: "pointer",
            transition: "all 0.18s ease",
          }}
          title="Lihat Profil Saya"
        >
          <div
            style={{
              width: "28px",
              height: "28px",
              borderRadius: "50%",
              backgroundColor: "var(--color-primary)",
              color: "#FFFFFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 700,
              fontSize: "12px",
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
          <span
            style={{
              fontSize: "12px",
              fontWeight: 700,
              color: "var(--color-text-primary)",
              maxWidth: "100px",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
            className="header-profile-name"
          >
            {currentProfile.fullName.split(" ")[0]}
          </span>
        </div>

        {/* Logout Action Button */}
        <button
          onClick={logout}
          className="btn-icon"
          title="Keluar dari Akun (Logout)"
          style={{
            border: "1px solid var(--color-border)",
            backgroundColor: "var(--color-surface)",
            color: "var(--color-text-secondary)",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = "var(--color-error)";
            e.currentTarget.style.borderColor = "#FCA5A5";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = "var(--color-text-secondary)";
            e.currentTarget.style.borderColor = "var(--color-border)";
          }}
        >
          <LogOut size={16} />
        </button>
      </div>
    </header>
  );
};

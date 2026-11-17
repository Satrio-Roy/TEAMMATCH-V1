import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import {
  Home,
  Compass,
  Sparkles,
  MessageSquare,
  User,
  Bell,
  FolderKanban,
  Trophy,
  ChevronDown,
  Layers,
  RefreshCw,
} from "lucide-react";

export const Navbar = () => {
  const {
    activeTab,
    setActiveTab,
    currentProfile,
    allProfiles,
    switchProfile,
    urgentCompCount,
    pendingInvitationCount,
    incomingJoinRequestCount,
    unreadMessageCount,
    resetDemoData,
  } = useApp();

  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const totalNotifs =
    urgentCompCount + pendingInvitationCount + incomingJoinRequestCount;

  return (
    <>
      {/* Top Desktop & Tablet Navbar */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 900,
          backgroundColor: "rgba(255, 255, 255, 0.88)",
          backdropFilter: "blur(16px)",
          borderBottom: "1px solid var(--color-border)",
          transition: "all 0.2s ease",
        }}
      >
        <div
          className="app-container"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: "68px",
          }}
        >
          {/* Logo Brand */}
          <div
            onClick={() => setActiveTab("home")}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              cursor: "pointer",
              userSelect: "none",
            }}
          >
            <div
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "12px",
                backgroundColor: "#FFFFFF",
                border: "1.5px solid #BFDBFE",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 4px 12px rgba(37, 99, 235, 0.15)",
                overflow: "hidden",
                padding: "2px",
              }}
            >
              <img
                src="/logo.png"
                alt="TeamMatch"
                style={{ width: "100%", height: "100%", objectFit: "contain" }}
              />
            </div>
            <div>
              <div
                style={{ display: "flex", alignItems: "center", gap: "6px" }}
              >
                <span
                  style={{
                    fontSize: "18px",
                    fontWeight: 800,
                    color: "var(--color-text-primary)",
                    letterSpacing: "-0.4px",
                  }}
                >
                  TeamMatch
                </span>
                <span
                  className="badge badge-primary"
                  style={{ fontSize: "10px", padding: "2px 6px" }}
                >
                  PJBL
                </span>
              </div>
              <div
                style={{
                  fontSize: "11px",
                  fontWeight: 500,
                  color: "var(--color-text-secondary)",
                  lineHeight: 1,
                }}
              >
                Portal Mahasiswa
              </div>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav
            style={{
              display: "flex",
              alignItems: "center",
              gap: "4px",
            }}
            className="desktop-nav"
          >
            <button
              onClick={() => setActiveTab("home")}
              className={`btn btn-sm ${activeTab === "home" ? "btn-primary" : "btn-outline"}`}
              style={{
                border: activeTab === "home" ? "none" : "1px solid transparent",
              }}
            >
              <Home size={16} />
              <span>Beranda</span>
            </button>

            <button
              onClick={() => setActiveTab("discovery")}
              className={`btn btn-sm ${activeTab === "discovery" ? "btn-primary" : "btn-outline"}`}
              style={{
                border:
                  activeTab === "discovery" ? "none" : "1px solid transparent",
              }}
            >
              <Compass size={16} />
              <span>Jelajah Proyek</span>
            </button>

            <button
              onClick={() => setActiveTab("competitions")}
              className={`btn btn-sm ${activeTab === "competitions" ? "btn-primary" : "btn-outline"}`}
              style={{
                border:
                  activeTab === "competitions"
                    ? "none"
                    : "1px solid transparent",
              }}
            >
              <Trophy size={16} />
              <span>Pusat Lomba</span>
              {urgentCompCount > 0 && (
                <span
                  style={{
                    backgroundColor: "var(--color-error)",
                    color: "#fff",
                    borderRadius: "999px",
                    fontSize: "10px",
                    padding: "1px 5px",
                    fontWeight: 700,
                  }}
                >
                  {urgentCompCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab("my-projects")}
              className={`btn btn-sm ${activeTab === "my-projects" ? "btn-primary" : "btn-outline"}`}
              style={{
                border:
                  activeTab === "my-projects"
                    ? "none"
                    : "1px solid transparent",
              }}
            >
              <FolderKanban size={16} />
              <span>Proyek Saya</span>
              {incomingJoinRequestCount > 0 && (
                <span
                  style={{
                    backgroundColor: "var(--color-warning)",
                    color: "#fff",
                    borderRadius: "999px",
                    fontSize: "10px",
                    padding: "1px 5px",
                    fontWeight: 700,
                  }}
                >
                  {incomingJoinRequestCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab("chat")}
              className={`btn btn-sm ${activeTab === "chat" ? "btn-primary" : "btn-outline"}`}
              style={{
                border: activeTab === "chat" ? "none" : "1px solid transparent",
              }}
            >
              <MessageSquare size={16} />
              <span>Chat</span>
              {unreadMessageCount > 0 && (
                <span
                  style={{
                    backgroundColor: "var(--color-primary)",
                    color: "#fff",
                    borderRadius: "999px",
                    fontSize: "10px",
                    padding: "1px 5px",
                    fontWeight: 700,
                  }}
                >
                  {unreadMessageCount}
                </span>
              )}
            </button>
          </nav>

          {/* Right Action Icons: Notifications & Demo User Switcher */}
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            {/* Notification Bell */}
            <div style={{ position: "relative" }}>
              <button
                onClick={() => setActiveTab("notifications")}
                className="btn-icon"
                title="Pusat Notifikasi"
                style={{
                  backgroundColor:
                    activeTab === "notifications"
                      ? "var(--color-primary-light)"
                      : "var(--color-surface)",
                  color:
                    activeTab === "notifications"
                      ? "var(--color-primary)"
                      : "var(--color-text-primary)",
                  position: "relative",
                }}
              >
                <Bell size={18} />
                {totalNotifs > 0 && (
                  <span
                    style={{
                      position: "absolute",
                      top: "7px",
                      right: "7px",
                      width: "8px",
                      height: "8px",
                      backgroundColor: "var(--color-error)",
                      borderRadius: "50%",
                      boxShadow: "0 0 0 2px #FFFFFF",
                    }}
                  />
                )}
              </button>
            </div>

            {/* User Profile Pill & Demo Switcher */}
            <div style={{ position: "relative" }}>
              <div
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "9px",
                  padding: "4px 12px 4px 5px",
                  backgroundColor: "var(--color-surface)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "var(--radius-pill)",
                  cursor: "pointer",
                  boxShadow: "var(--shadow-subtle)",
                  transition: "border-color 0.18s ease",
                }}
              >
                <div
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "50%",
                    backgroundColor: "var(--color-primary)",
                    color: "#FFFFFF",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: 700,
                    fontSize: "13px",
                    overflow: "hidden",
                    flexShrink: 0,
                  }}
                >
                  {currentProfile.avatarUrl ? (
                    <img
                      src={currentProfile.avatarUrl}
                      alt={currentProfile.fullName}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                  ) : (
                    currentProfile.fullName.charAt(0)
                  )}
                </div>
                <div style={{ textAlign: "left", lineHeight: 1.2 }}>
                  <div
                    style={{
                      fontSize: "12.5px",
                      fontWeight: 700,
                      color: "var(--color-text-primary)",
                      maxWidth: "120px",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {currentProfile.fullName}
                  </div>
                  <div
                    style={{
                      fontSize: "10.5px",
                      color: "var(--color-text-secondary)",
                      fontWeight: 500,
                    }}
                  >
                    {currentProfile.studyProgram.split(" ")[0]}
                  </div>
                </div>
                <ChevronDown size={14} color="var(--color-text-secondary)" />
              </div>

              {/* User Dropdown Menu */}
              {isUserMenuOpen && (
                <div
                  style={{
                    position: "absolute",
                    top: "calc(100% + 8px)",
                    right: 0,
                    width: "260px",
                    backgroundColor: "var(--color-surface)",
                    borderRadius: "16px",
                    border: "1px solid var(--color-border)",
                    boxShadow: "0 12px 30px rgba(15, 23, 42, 0.12)",
                    padding: "8px",
                    zIndex: 1000,
                    animation: "slideUp 0.18s ease",
                  }}
                >
                  <div
                    style={{
                      padding: "8px 12px",
                      borderBottom: "1px solid var(--color-border)",
                    }}
                  >
                    <div
                      style={{
                        fontSize: "11px",
                        color: "var(--color-text-muted)",
                        fontWeight: 600,
                      }}
                    >
                      AKUN MAHASISWA AKTIF
                    </div>
                    <div
                      style={{
                        fontWeight: 700,
                        fontSize: "13.5px",
                        marginTop: "2px",
                      }}
                    >
                      {currentProfile.fullName}
                    </div>
                    <div
                      style={{
                        fontSize: "11.5px",
                        color: "var(--color-text-secondary)",
                      }}
                    >
                      NIM: {currentProfile.studentNumberMock} • IPK{" "}
                      {currentProfile.gpa.toFixed(2)}
                    </div>
                  </div>

                  <div style={{ padding: "6px 0" }}>
                    <button
                      onClick={() => {
                        setActiveTab("profile");
                        setIsUserMenuOpen(false);
                      }}
                      style={{
                        width: "100%",
                        padding: "8px 12px",
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        border: "none",
                        background: "transparent",
                        borderRadius: "8px",
                        cursor: "pointer",
                        fontSize: "13px",
                        fontWeight: 500,
                        textAlign: "left",
                      }}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.backgroundColor =
                          "var(--color-surface-variant)")
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.backgroundColor = "transparent")
                      }
                    >
                      <User size={15} color="var(--color-primary)" />
                      <span>Lihat Profil Saya</span>
                    </button>

                    <button
                      onClick={() => {
                        setActiveTab("settings");
                        setIsUserMenuOpen(false);
                      }}
                      style={{
                        width: "100%",
                        padding: "8px 12px",
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        border: "none",
                        background: "transparent",
                        borderRadius: "8px",
                        cursor: "pointer",
                        fontSize: "13px",
                        fontWeight: 500,
                        textAlign: "left",
                      }}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.backgroundColor =
                          "var(--color-surface-variant)")
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.backgroundColor = "transparent")
                      }
                    >
                      <Layers size={15} color="var(--color-info)" />
                      <span>Pengaturan & Demo Hub</span>
                    </button>
                  </div>

                  {/* Quick Switch Accounts */}
                  <div
                    style={{
                      borderTop: "1px solid var(--color-border)",
                      padding: "8px 12px 4px",
                    }}
                  >
                    <div
                      style={{
                        fontSize: "11px",
                        color: "var(--color-text-muted)",
                        fontWeight: 600,
                        marginBottom: "6px",
                      }}
                    >
                      GANTI AKUN DEMO INSTAN:
                    </div>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: "4px",
                      }}
                    >
                      {allProfiles.map((p) => (
                        <button
                          key={p.id}
                          onClick={() => {
                            switchProfile(p.id);
                            setIsUserMenuOpen(false);
                          }}
                          style={{
                            padding: "4px 6px",
                            border:
                              p.id === currentProfile.id
                                ? "1px solid var(--color-primary)"
                                : "1px solid var(--color-border)",
                            backgroundColor:
                              p.id === currentProfile.id
                                ? "var(--color-primary-pale)"
                                : "transparent",
                            borderRadius: "6px",
                            fontSize: "11px",
                            fontWeight: p.id === currentProfile.id ? 700 : 500,
                            color:
                              p.id === currentProfile.id
                                ? "var(--color-primary)"
                                : "var(--color-text-primary)",
                            cursor: "pointer",
                            textAlign: "left",
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                          }}
                        >
                          {p.fullName.split(" ")[0]}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div
                    style={{
                      borderTop: "1px solid var(--color-border)",
                      marginTop: "8px",
                      paddingTop: "4px",
                    }}
                  >
                    <button
                      onClick={() => {
                        resetDemoData();
                        setIsUserMenuOpen(false);
                      }}
                      style={{
                        width: "100%",
                        padding: "8px 12px",
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        border: "none",
                        background: "transparent",
                        borderRadius: "8px",
                        cursor: "pointer",
                        fontSize: "12.5px",
                        color: "var(--color-text-secondary)",
                      }}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.backgroundColor =
                          "var(--color-surface-variant)")
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.backgroundColor = "transparent")
                      }
                    >
                      <RefreshCw size={14} />
                      <span>Reset Data Demo Awal</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Floating Bottom Navigation Dock for Mobile/Small Screens */}
      <div
        className="mobile-dock"
        style={{
          position: "fixed",
          bottom: "16px",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 890,
          backgroundColor: "#FFFFFF",
          borderRadius: "9999px",
          padding: "6px 12px",
          display: "none",
          alignItems: "center",
          gap: "8px",
          boxShadow: "var(--shadow-dock)",
          border: "1px solid var(--color-border)",
        }}
      >
        <button
          onClick={() => setActiveTab("home")}
          className={`btn-icon ${activeTab === "home" ? "btn-primary" : ""}`}
          style={{ width: "38px", height: "38px", border: "none" }}
        >
          <Home size={18} />
        </button>
        <button
          onClick={() => setActiveTab("discovery")}
          className={`btn-icon ${activeTab === "discovery" ? "btn-primary" : ""}`}
          style={{ width: "38px", height: "38px", border: "none" }}
        >
          <Compass size={18} />
        </button>
        <button
          onClick={() => setActiveTab("recommendations")}
          className={`btn-icon ${activeTab === "recommendations" ? "btn-primary" : ""}`}
          style={{ width: "38px", height: "38px", border: "none" }}
        >
          <Sparkles size={18} />
        </button>
        <button
          onClick={() => setActiveTab("chat")}
          className={`btn-icon ${activeTab === "chat" ? "btn-primary" : ""}`}
          style={{ width: "38px", height: "38px", border: "none" }}
        >
          <MessageSquare size={18} />
        </button>
        <button
          onClick={() => setActiveTab("profile")}
          className={`btn-icon ${activeTab === "profile" ? "btn-primary" : ""}`}
          style={{ width: "38px", height: "38px", border: "none" }}
        >
          <User size={18} />
        </button>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-dock {
            display: flex !important;
          }
        }
      `}</style>
    </>
  );
};

import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import {
  Home,
  Compass,
  Trophy,
  FolderKanban,
  Users,
  Mail,
  MessageSquare,
  User,
  Settings,
  PlusCircle,
  ChevronDown,
  RefreshCw,
  X,
  ChevronRight,
} from "lucide-react";

export const Sidebar = ({ isOpen, onClose }) => {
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
    setIsProjectFormOpen,
    setEditingProject,
    resetDemoData,
  } = useApp();

  const [isAccountMenuOpen, setIsAccountMenuOpen] = useState(false);

  const handleNavClick = (tab) => {
    setActiveTab(tab);
    onClose();
  };

  const handleOpenCreateProject = () => {
    setEditingProject(null);
    setIsProjectFormOpen(true);
    onClose();
  };

  return (
    <>
      {/* Mobile Backdrop Blur Overlay */}
      {isOpen && (
        <div
          onClick={onClose}
          aria-hidden="true"
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(15, 23, 42, 0.45)",
            backdropFilter: "blur(4px)",
            zIndex: 950,
            transition: "opacity 0.2s ease",
          }}
          className="sidebar-backdrop"
        />
      )}

      {/* Main Sidebar Element */}
      <aside
        className={`app-sidebar ${isOpen ? "open" : ""}`}
        style={{
          width: "264px",
          height: "100vh",
          position: "sticky",
          top: 0,
          left: 0,
          zIndex: 960,
          backgroundColor: "rgba(255, 255, 255, 0.96)",
          backdropFilter: "blur(20px)",
          borderRight: "1px solid var(--color-border)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          transition: "transform 0.25s cubic-bezier(0.16, 1, 0.3, 1)",
          overflowY: "auto",
          boxShadow: "4px 0 24px -4px rgba(15, 23, 42, 0.04)",
        }}
      >
        {/* Top Header & Brand */}
        <div>
          <div
            style={{
              padding: "20px 20px 16px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderBottom: "1px solid var(--color-border-subtle)",
            }}
          >
            <div
              onClick={() => handleNavClick("home")}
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
                  width: "42px",
                  height: "42px",
                  borderRadius: "12px",
                  backgroundColor: "#FFFFFF",
                  border: "1.5px solid #BFDBFE",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 4px 12px rgba(37, 99, 235, 0.15)",
                  flexShrink: 0,
                  overflow: "hidden",
                  padding: "3px",
                }}
              >
                <img
                  src="/logo.png"
                  alt="TeamMatch"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",
                  }}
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
                      lineHeight: 1.2,
                    }}
                  >
                    TeamMatch
                  </span>
                  <span
                    className="badge badge-primary"
                    style={{
                      fontSize: "10px",
                      padding: "2px 6px",
                      fontWeight: 700,
                    }}
                  >
                    PJBL
                  </span>
                </div>
                <div
                  style={{
                    fontSize: "11px",
                    fontWeight: 500,
                    color: "var(--color-text-secondary)",
                    marginTop: "2px",
                  }}
                >
                  Portal Mahasiswa
                </div>
              </div>
            </div>

            {/* Mobile Close Button */}
            <button
              onClick={onClose}
              className="btn-icon mobile-sidebar-close"
              aria-label="Tutup menu sidebar"
              style={{
                display: "none",
                width: "32px",
                height: "32px",
                border: "none",
              }}
            >
              <X size={18} />
            </button>
          </div>

          {/* Quick CTA Action: Buat Proyek Baru */}
          <div style={{ padding: "14px 16px 8px" }}>
            <button
              onClick={handleOpenCreateProject}
              className="btn btn-primary"
              style={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                boxShadow: "0 4px 14px rgba(37, 99, 235, 0.28)",
                fontSize: "13.5px",
                fontWeight: 700,
                padding: "11px 16px",
              }}
            >
              <PlusCircle size={18} />
              <span>Buat Proyek Baru</span>
            </button>
          </div>

          {/* Flat Grouped Navigation (Opsi 1: Rapi, Jelas, & 1-Klik) */}
          <nav
            style={{
              padding: "12px 12px 24px",
              display: "flex",
              flexDirection: "column",
              gap: "20px",
            }}
          >
            {/* Grup 1: Menu Utama */}
            <div>
              <div
                style={{
                  fontSize: "10.5px",
                  fontWeight: 700,
                  color: "var(--color-text-muted)",
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                  padding: "2px 10px 6px",
                }}
              >
                Menu Utama
              </div>
              <div
                style={{ display: "flex", flexDirection: "column", gap: "3px" }}
              >
                <SidebarItem
                  icon={<Home size={18} />}
                  label="Beranda"
                  active={activeTab === "home"}
                  onClick={() => handleNavClick("home")}
                />

                <SidebarItem
                  icon={<Compass size={18} />}
                  label="Jelajah Proyek"
                  active={activeTab === "discovery"}
                  onClick={() => handleNavClick("discovery")}
                />

                <SidebarItem
                  icon={<Trophy size={18} />}
                  label="Pusat Informasi Lomba"
                  badgeCount={urgentCompCount}
                  badgeColor="var(--color-error)"
                  active={activeTab === "competitions"}
                  onClick={() => handleNavClick("competitions")}
                />
              </div>
            </div>

            {/* Grup 2: Kolaborasi Tim (Inti Aktivitas Mahasiswa) */}
            <div>
              <div
                style={{
                  fontSize: "10.5px",
                  fontWeight: 700,
                  color: "var(--color-text-muted)",
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                  padding: "2px 10px 6px",
                }}
              >
                Kolaborasi Tim
              </div>
              <div
                style={{ display: "flex", flexDirection: "column", gap: "3px" }}
              >
                <SidebarItem
                  icon={<FolderKanban size={18} />}
                  label="Proyek Saya"
                  active={activeTab === "my-projects"}
                  onClick={() => handleNavClick("my-projects")}
                />

                <SidebarItem
                  icon={<Users size={18} />}
                  label="Permintaan Bergabung"
                  badgeCount={incomingJoinRequestCount}
                  badgeColor="var(--color-warning)"
                  active={activeTab === "join-requests"}
                  onClick={() => handleNavClick("join-requests")}
                />

                <SidebarItem
                  icon={<Mail size={18} />}
                  label="Undangan Bergabung"
                  badgeCount={pendingInvitationCount}
                  badgeColor="var(--color-primary)"
                  active={activeTab === "invitations"}
                  onClick={() => handleNavClick("invitations")}
                />
              </div>
            </div>

            {/* Grup 3: Komunikasi & Akun */}
            <div>
              <div
                style={{
                  fontSize: "10.5px",
                  fontWeight: 700,
                  color: "var(--color-text-muted)",
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                  padding: "2px 10px 6px",
                }}
              >
                Komunikasi & Akun
              </div>
              <div
                style={{ display: "flex", flexDirection: "column", gap: "3px" }}
              >
                <SidebarItem
                  icon={<MessageSquare size={18} />}
                  label="Pesan Chat"
                  badgeCount={unreadMessageCount}
                  badgeColor="var(--color-primary)"
                  active={activeTab === "chat"}
                  onClick={() => handleNavClick("chat")}
                />

                <SidebarItem
                  icon={<User size={18} />}
                  label="Profil Mahasiswa"
                  active={activeTab === "profile"}
                  onClick={() => handleNavClick("profile")}
                />

                <SidebarItem
                  icon={<Settings size={18} />}
                  label="Pengaturan & Demo"
                  active={activeTab === "settings"}
                  onClick={() => handleNavClick("settings")}
                />
              </div>
            </div>
          </nav>
        </div>

        {/* Bottom User Profile & Demo Switcher */}
        <div
          style={{
            borderTop: "1px solid var(--color-border)",
            padding: "12px 14px 16px",
            backgroundColor: "var(--color-surface)",
            position: "relative",
          }}
        >
          {/* Active Student Pill Card */}
          <div
            onClick={() => setIsAccountMenuOpen(!isAccountMenuOpen)}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "8px 10px",
              borderRadius: "12px",
              backgroundColor: isAccountMenuOpen
                ? "var(--color-surface-variant)"
                : "transparent",
              border: "1px solid var(--color-border-subtle)",
              cursor: "pointer",
              transition: "background-color 0.18s ease",
            }}
            title="Klik untuk ganti akun demo atau reset data"
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "50%",
                  background:
                    "linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)",
                  color: "#FFFFFF",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 700,
                  fontSize: "14px",
                  flexShrink: 0,
                  boxShadow: "0 2px 8px rgba(37, 99, 235, 0.25)",
                  overflow: "hidden",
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
              <div style={{ textAlign: "left", overflow: "hidden" }}>
                <div
                  style={{
                    fontSize: "13px",
                    fontWeight: 700,
                    color: "var(--color-text-primary)",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {currentProfile.fullName}
                </div>
                <div
                  style={{
                    fontSize: "11px",
                    color: "var(--color-text-secondary)",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {currentProfile.studyProgram.split(" ")[0]} • IPK{" "}
                  {currentProfile.gpa.toFixed(2)}
                </div>
              </div>
            </div>
            <ChevronDown
              size={16}
              color="var(--color-text-secondary)"
              style={{
                transform: isAccountMenuOpen ? "rotate(180deg)" : "none",
                transition: "transform 0.2s ease",
                flexShrink: 0,
              }}
            />
          </div>

          {/* Popover Menu: Switch Demo Account & Reset */}
          {isAccountMenuOpen && (
            <div
              style={{
                position: "absolute",
                bottom: "calc(100% + 8px)",
                left: "12px",
                right: "12px",
                backgroundColor: "var(--color-surface)",
                borderRadius: "16px",
                border: "1px solid var(--color-border)",
                boxShadow: "0 12px 32px rgba(15, 23, 42, 0.16)",
                padding: "10px",
                zIndex: 1000,
                animation: "slideUp 0.18s ease",
              }}
            >
              <div
                style={{
                  padding: "4px 6px 8px",
                  borderBottom: "1px solid var(--color-border-subtle)",
                }}
              >
                <div
                  style={{
                    fontSize: "10.5px",
                    color: "var(--color-text-muted)",
                    fontWeight: 700,
                  }}
                >
                  GANTI AKUN DEMO INSTAN
                </div>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "4px",
                  margin: "8px 0",
                }}
              >
                {allProfiles.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => {
                      switchProfile(p.id);
                      setIsAccountMenuOpen(false);
                    }}
                    style={{
                      padding: "6px 8px",
                      border:
                        p.id === currentProfile.id
                          ? "1px solid var(--color-primary)"
                          : "1px solid var(--color-border)",
                      backgroundColor:
                        p.id === currentProfile.id
                          ? "var(--color-primary-pale)"
                          : "transparent",
                      borderRadius: "8px",
                      fontSize: "11.5px",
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

              <div
                style={{
                  borderTop: "1px solid var(--color-border-subtle)",
                  paddingTop: "6px",
                }}
              >
                <button
                  onClick={() => {
                    resetDemoData();
                    setIsAccountMenuOpen(false);
                  }}
                  style={{
                    width: "100%",
                    padding: "6px 8px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "6px",
                    border: "none",
                    background: "transparent",
                    borderRadius: "8px",
                    cursor: "pointer",
                    fontSize: "11.5px",
                    color: "var(--color-text-secondary)",
                    fontWeight: 500,
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.backgroundColor =
                      "var(--color-surface-variant)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.backgroundColor = "transparent")
                  }
                >
                  <RefreshCw size={13} />
                  <span>Reset Data Demo Awal</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </aside>
    </>
  );
};

const SidebarItem = ({
  icon,
  label,
  active,
  onClick,
  badgeCount,
  badgeText,
  badgeColor,
}) => {
  return (
    <button
      onClick={onClick}
      className={`sidebar-nav-item ${active ? "active" : ""}`}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        width: "100%",
        padding: "9px 12px",
        borderRadius: "10px",
        border: "none",
        backgroundColor: active ? "var(--color-primary-pale)" : "transparent",
        color: active ? "var(--color-primary)" : "var(--color-text-primary)",
        fontWeight: active ? 700 : 500,
        fontSize: "13.5px",
        cursor: "pointer",
        transition: "all 0.16s ease",
        textAlign: "left",
        borderLeft: active
          ? "3px solid var(--color-primary)"
          : "3px solid transparent",
      }}
      onMouseEnter={(e) => {
        if (!active) {
          e.currentTarget.style.backgroundColor =
            "var(--color-surface-variant)";
        }
      }}
      onMouseLeave={(e) => {
        if (!active) {
          e.currentTarget.style.backgroundColor = "transparent";
        }
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "11px",
          flex: 1,
          overflow: "hidden",
        }}
      >
        <span
          style={{
            color: active
              ? "var(--color-primary)"
              : "var(--color-text-secondary)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          {icon}
        </span>
        <span
          style={{
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {label}
        </span>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "4px",
          flexShrink: 0,
        }}
      >
        {badgeText && (
          <span
            style={{
              backgroundColor: badgeColor || "var(--color-primary)",
              color: "#FFFFFF",
              borderRadius: "6px",
              fontSize: "10px",
              padding: "1px 6px",
              fontWeight: 800,
            }}
          >
            {badgeText}
          </span>
        )}

        {badgeCount !== undefined && badgeCount > 0 && (
          <span
            style={{
              width: "8px",
              height: "8px",
              borderRadius: "50%",
              backgroundColor: "#EF4444",
              display: "inline-block",
              flexShrink: 0,
            }}
            title={`${badgeCount} baru`}
          />
        )}

        {active && <ChevronRight size={14} color="var(--color-primary)" />}
      </div>
    </button>
  );
};

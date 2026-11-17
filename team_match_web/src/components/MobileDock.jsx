import React from "react";
import { useApp } from "../context/AppContext";
import { Home, Compass, Sparkles, MessageSquare, User } from "lucide-react";

export const MobileDock = () => {
  const { activeTab, setActiveTab, unreadMessageCount } = useApp();

  return (
    <div
      className="mobile-bottom-dock"
      style={{
        position: "fixed",
        bottom: "16px",
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 890,
        backgroundColor: "rgba(255, 255, 255, 0.95)",
        backdropFilter: "blur(16px)",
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
        title="Beranda"
      >
        <Home size={18} />
      </button>

      <button
        onClick={() => setActiveTab("discovery")}
        className={`btn-icon ${activeTab === "discovery" ? "btn-primary" : ""}`}
        style={{ width: "38px", height: "38px", border: "none" }}
        title="Jelajah Proyek"
      >
        <Compass size={18} />
      </button>

      <button
        onClick={() => setActiveTab("recommendations")}
        className={`btn-icon ${activeTab === "recommendations" ? "btn-primary" : ""}`}
        style={{ width: "38px", height: "38px", border: "none" }}
        title="Rekomendasi SAW"
      >
        <Sparkles size={18} />
      </button>

      <button
        onClick={() => setActiveTab("chat")}
        className={`btn-icon ${activeTab === "chat" ? "btn-primary" : ""}`}
        style={{
          width: "38px",
          height: "38px",
          border: "none",
          position: "relative",
        }}
        title="Pesan"
      >
        <MessageSquare size={18} />
        {unreadMessageCount > 0 && (
          <span
            style={{
              position: "absolute",
              top: "4px",
              right: "4px",
              width: "8px",
              height: "8px",
              backgroundColor: "var(--color-primary)",
              borderRadius: "50%",
              boxShadow: "0 0 0 2px #fff",
            }}
          />
        )}
      </button>

      <button
        onClick={() => setActiveTab("profile")}
        className={`btn-icon ${activeTab === "profile" ? "btn-primary" : ""}`}
        style={{ width: "38px", height: "38px", border: "none" }}
        title="Profil"
      >
        <User size={18} />
      </button>

      <style>{`
        @media (max-width: 860px) {
          .mobile-bottom-dock {
            display: flex !important;
          }
        }
      `}</style>
    </div>
  );
};

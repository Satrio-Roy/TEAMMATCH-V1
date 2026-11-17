import React, { useState, useMemo } from "react";
import { useApp } from "../context/AppContext";
import {
  Bell,
  Mail,
  Users,
  Trophy,
  ArrowRight,
  Clock,
  ChevronRight,
} from "lucide-react";

export const NotificationsView = () => {
  const {
    invitations,
    joinRequests,
    projects,
    currentProfile,
    allProfiles,
    competitions,
    setActiveTab,
    setSelectedCompetitionId,
  } = useApp();

  const [activeCategory, setActiveCategory] = useState("all");

  // Filter urgent competitions (< 7 days)
  const urgentCompetitions = competitions.filter((c) => {
    const diff = Math.ceil(
      (new Date(c.registrationDeadline).getTime() - Date.now()) /
        (1000 * 60 * 60 * 24),
    );
    return diff > 0 && diff <= 7;
  });

  // Invitations for current user
  const myInvitations = invitations.filter(
    (inv) => inv.invitedStudentId === currentProfile.id,
  );

  // Join requests for current user's projects
  const myProjectIds = projects
    .filter((p) => p.ownerId === currentProfile.id)
    .map((p) => p.id);
  const myIncomingRequests = joinRequests.filter((r) =>
    myProjectIds.includes(r.projectId),
  );

  // Competitions with reminder or upcoming deadline (< 14 days)
  const competitionReminders = competitions.filter((c) => {
    const diff = Math.ceil(
      (new Date(c.registrationDeadline).getTime() - Date.now()) /
        (1000 * 60 * 60 * 24),
    );
    return c.hasReminder || c.isBookmarked || (diff > 0 && diff <= 14);
  });

  // Build unified notifications list
  const unifiedNotifications = useMemo(() => {
    const items = [];

    // 1. Invitations
    myInvitations.forEach((inv) => {
      items.push({
        id: `inv_${inv.id}`,
        type: "invitation",
        title: inv.projectTitle,
        subtitle: `Undangan dari ${inv.inviterName} (Ketua Tim)`,
        badgeText: `Role: ${inv.roleOffered}`,
        badgeType: "sky",
        timestamp: inv.createdAt,
        actionLabel: "Lihat Undangan",
        onAction: () => setActiveTab("invitations"),
        rawDate: new Date(inv.createdAt || Date.now()).getTime(),
      });
    });

    // 2. Join Requests
    myIncomingRequests.forEach((req) => {
      const applicant = allProfiles.find((p) => p.id === req.studentId);
      const proj = projects.find((p) => p.id === req.projectId);
      items.push({
        id: `req_${req.id}`,
        type: "join_request",
        title: proj?.title || "Proyek PJBL",
        subtitle: `Permintaan bergabung dari ${applicant?.fullName || "Mahasiswa Pelamar"} (${applicant?.studyProgram || "Mahasiswa"})`,
        badgeText: `Posisi: ${req.roleApplied}`,
        badgeType: "warning",
        timestamp: req.createdAt,
        actionLabel: "Lihat Permintaan",
        onAction: () => setActiveTab("join-requests"),
        rawDate: new Date(req.createdAt || Date.now()).getTime(),
      });
    });

    // 3. Competition Deadline Reminders (Matching Flutter notifications_screen.dart)
    competitionReminders.forEach((comp) => {
      const diffDays = Math.ceil(
        (new Date(comp.registrationDeadline).getTime() - Date.now()) /
          (1000 * 60 * 60 * 24),
      );
      const isUrgent = diffDays <= 7;
      items.push({
        id: `comp_${comp.id}`,
        type: "competition",
        title: comp.title,
        subtitle: `${comp.organizer} • Tingkat ${comp.level}`,
        badgeText:
          diffDays <= 0 ? "Pendaftaran Ditutup" : `Sisa ${diffDays} Hari Lagi!`,
        badgeType: isUrgent ? "danger" : "primary",
        isUrgent,
        timestamp: `Batas Pendaftaran: ${comp.registrationDeadline}`,
        actionLabel: "Lihat Detail Lomba",
        onAction: () => setSelectedCompetitionId(comp.id),
        rawDate: new Date(comp.registrationDeadline).getTime(),
      });
    });

    // Sort: Urgent items first, then newer
    return items.sort((a, b) => {
      if (a.isUrgent && !b.isUrgent) return -1;
      if (!a.isUrgent && b.isUrgent) return 1;
      return b.rawDate - a.rawDate;
    });
  }, [
    myInvitations,
    myIncomingRequests,
    competitionReminders,
    allProfiles,
    projects,
    setActiveTab,
    setSelectedCompetitionId,
  ]);

  // Filter items by category
  const filteredNotifications = useMemo(() => {
    switch (activeCategory) {
      case "invitations":
        return unifiedNotifications.filter((i) => i.type === "invitation");
      case "join_requests":
        return unifiedNotifications.filter((i) => i.type === "join_request");
      case "competitions":
        return unifiedNotifications.filter((i) => i.type === "competition");
      default:
        return unifiedNotifications;
    }
  }, [unifiedNotifications, activeCategory]);

  return (
    <div style={{ padding: "24px 0 60px" }}>
      {/* Title */}
      <div style={{ marginBottom: "20px" }}>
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
          <Bell size={16} />
          <span>Pusat Notifikasi & Linimasa Terpadu</span>
        </div>
        <h1
          style={{ fontSize: "26px", fontWeight: 800, letterSpacing: "-0.5px" }}
        >
          Pusat Notifikasi
        </h1>
        <p
          style={{
            fontSize: "13.5px",
            color: "var(--color-text-secondary)",
            marginTop: "2px",
          }}
        >
          Linimasa terpadu untuk pengingat batas waktu kompetisi, undangan
          kolaborasi, dan lamaran proyek tim
        </p>
      </div>

      {/* Urgent Competition Alert Banner (Matching Flutter DeadlineCountdownBanner) */}
      {urgentCompetitions.length > 0 && (
        <div
          style={{
            padding: "16px 20px",
            background: "linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 100%)",
            border: "1.5px solid #BFDBFE",
            borderRadius: "16px",
            marginBottom: "22px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "12px",
            boxShadow: "var(--shadow-subtle)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                width: "42px",
                height: "42px",
                borderRadius: "50%",
                backgroundColor: "var(--color-primary)",
                color: "#FFFFFF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                boxShadow: "0 4px 10px rgba(37, 99, 235, 0.25)",
              }}
            >
              <Trophy size={20} />
            </div>
            <div>
              <div
                style={{ display: "flex", alignItems: "center", gap: "8px" }}
              >
                <span
                  style={{
                    fontSize: "15px",
                    fontWeight: 800,
                    color: "var(--color-text-primary)",
                  }}
                >
                  Peringatan Batas Waktu Kompetisi Mendesak
                </span>
                <span className="badge badge-danger">
                  {urgentCompetitions.length} Mendesak (&lt;7 Hari)
                </span>
              </div>
              <div
                style={{
                  fontSize: "12.5px",
                  color: "var(--color-text-secondary)",
                  marginTop: "2px",
                }}
              >
                Segera bentuk tim untuk{" "}
                <strong>{urgentCompetitions[0]?.title}</strong> sebelum
                pendaftaran berakhir!
              </div>
            </div>
          </div>

          <button
            onClick={() => setActiveTab("competitions")}
            className="btn btn-primary btn-sm"
            style={{ fontWeight: 700 }}
          >
            <span>Buka Katalog Lomba</span>
            <ChevronRight size={15} />
          </button>
        </div>
      )}

      {/* 4 Filter Pills (Sinkron 1:1 dengan notifications_screen.dart Flutter) */}
      <div
        style={{
          display: "flex",
          gap: "8px",
          overflowX: "auto",
          paddingBottom: "8px",
          marginBottom: "20px",
        }}
      >
        <button
          onClick={() => setActiveCategory("all")}
          style={{
            padding: "8px 16px",
            borderRadius: "999px",
            border:
              activeCategory === "all"
                ? "1.5px solid var(--color-primary)"
                : "1px solid var(--color-border)",
            backgroundColor:
              activeCategory === "all" ? "var(--color-primary)" : "#FFFFFF",
            color:
              activeCategory === "all"
                ? "#FFFFFF"
                : "var(--color-text-secondary)",
            fontSize: "13px",
            fontWeight: activeCategory === "all" ? 700 : 500,
            cursor: "pointer",
            transition: "all 0.16s ease",
            display: "flex",
            alignItems: "center",
            gap: "6px",
            whiteSpace: "nowrap",
          }}
        >
          <span>Semua</span>
          <span
            style={{
              padding: "1px 6px",
              borderRadius: "999px",
              fontSize: "11px",
              backgroundColor:
                activeCategory === "all"
                  ? "rgba(255, 255, 255, 0.25)"
                  : "var(--color-surface-variant)",
            }}
          >
            {unifiedNotifications.length}
          </span>
        </button>

        <button
          onClick={() => setActiveCategory("invitations")}
          style={{
            padding: "8px 16px",
            borderRadius: "999px",
            border:
              activeCategory === "invitations"
                ? "1.5px solid var(--color-primary)"
                : "1px solid var(--color-border)",
            backgroundColor:
              activeCategory === "invitations"
                ? "var(--color-primary)"
                : "#FFFFFF",
            color:
              activeCategory === "invitations"
                ? "#FFFFFF"
                : "var(--color-text-secondary)",
            fontSize: "13px",
            fontWeight: activeCategory === "invitations" ? 700 : 500,
            cursor: "pointer",
            transition: "all 0.16s ease",
            display: "flex",
            alignItems: "center",
            gap: "6px",
            whiteSpace: "nowrap",
          }}
        >
          <Mail size={14} />
          <span>Undangan</span>
          <span
            style={{
              padding: "1px 6px",
              borderRadius: "999px",
              fontSize: "11px",
              backgroundColor:
                activeCategory === "invitations"
                  ? "rgba(255, 255, 255, 0.25)"
                  : "var(--color-surface-variant)",
            }}
          >
            {myInvitations.length}
          </span>
        </button>

        <button
          onClick={() => setActiveCategory("join_requests")}
          style={{
            padding: "8px 16px",
            borderRadius: "999px",
            border:
              activeCategory === "join_requests"
                ? "1.5px solid var(--color-primary)"
                : "1px solid var(--color-border)",
            backgroundColor:
              activeCategory === "join_requests"
                ? "var(--color-primary)"
                : "#FFFFFF",
            color:
              activeCategory === "join_requests"
                ? "#FFFFFF"
                : "var(--color-text-secondary)",
            fontSize: "13px",
            fontWeight: activeCategory === "join_requests" ? 700 : 500,
            cursor: "pointer",
            transition: "all 0.16s ease",
            display: "flex",
            alignItems: "center",
            gap: "6px",
            whiteSpace: "nowrap",
          }}
        >
          <Users size={14} />
          <span>Permintaan</span>
          <span
            style={{
              padding: "1px 6px",
              borderRadius: "999px",
              fontSize: "11px",
              backgroundColor:
                activeCategory === "join_requests"
                  ? "rgba(255, 255, 255, 0.25)"
                  : "var(--color-surface-variant)",
            }}
          >
            {myIncomingRequests.length}
          </span>
        </button>

        <button
          onClick={() => setActiveCategory("competitions")}
          style={{
            padding: "8px 16px",
            borderRadius: "999px",
            border:
              activeCategory === "competitions"
                ? "1.5px solid var(--color-primary)"
                : "1px solid var(--color-border)",
            backgroundColor:
              activeCategory === "competitions"
                ? "var(--color-primary)"
                : "#FFFFFF",
            color:
              activeCategory === "competitions"
                ? "#FFFFFF"
                : "var(--color-text-secondary)",
            fontSize: "13px",
            fontWeight: activeCategory === "competitions" ? 700 : 500,
            cursor: "pointer",
            transition: "all 0.16s ease",
            display: "flex",
            alignItems: "center",
            gap: "6px",
            whiteSpace: "nowrap",
          }}
        >
          <Trophy size={14} />
          <span>Pengingat Lomba</span>
          <span
            style={{
              padding: "1px 6px",
              borderRadius: "999px",
              fontSize: "11px",
              backgroundColor:
                activeCategory === "competitions"
                  ? "rgba(255, 255, 255, 0.25)"
                  : "var(--color-surface-variant)",
            }}
          >
            {competitionReminders.length}
          </span>
        </button>
      </div>

      {/* Feed Linimasa Notifikasi */}
      {filteredNotifications.length === 0 ? (
        <div
          className="tm-card"
          style={{
            padding: "48px 24px",
            textAlign: "center",
            backgroundColor: "#FFFFFF",
          }}
        >
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "50%",
              backgroundColor: "var(--color-primary-pale)",
              color: "var(--color-primary)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 16px",
            }}
          >
            <Bell size={26} />
          </div>
          <h3
            style={{ fontSize: "18px", fontWeight: 800, marginBottom: "6px" }}
          >
            Tidak Ada Notifikasi
          </h3>
          <p
            style={{
              fontSize: "13px",
              color: "var(--color-text-secondary)",
              maxWidth: "380px",
              margin: "0 auto",
            }}
          >
            Belum ada pembaruan pada kategori ini. Notifikasi baru akan otomatis
            muncul di sini.
          </p>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {filteredNotifications.map((notif) => {
            const isComp = notif.type === "competition";
            const isInv = notif.type === "invitation";

            const iconBg = isComp ? "#FEF2F2" : isInv ? "#EFF6FF" : "#FEF3C7";
            const iconColor = isComp
              ? "#DC2626"
              : isInv
                ? "#2563EB"
                : "#D97706";

            return (
              <div
                key={notif.id}
                className="tm-card tm-card-interactive tm-card-blue-stroke"
                onClick={notif.onAction}
                style={{
                  padding: "18px 20px",
                  backgroundColor: "#FFFFFF",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: "14px",
                  cursor: "pointer",
                  borderRadius: "16px",
                  border: notif.isUrgent
                    ? "1.5px solid #FCA5A5"
                    : "1px solid var(--color-border)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "14px",
                    flex: 1,
                    minWidth: "280px",
                  }}
                >
                  {/* Category Circle Icon */}
                  <div
                    style={{
                      width: "44px",
                      height: "44px",
                      borderRadius: "50%",
                      backgroundColor: iconBg,
                      color: iconColor,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    {isComp ? (
                      <Trophy size={20} />
                    ) : isInv ? (
                      <Mail size={20} />
                    ) : (
                      <Users size={20} />
                    )}
                  </div>

                  {/* Title & Subtitle */}
                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        flexWrap: "wrap",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "15.5px",
                          fontWeight: 800,
                          color: "var(--color-text-primary)",
                          lineHeight: 1.35,
                        }}
                      >
                        {notif.title}
                      </span>
                      <span
                        className={`badge ${
                          notif.badgeType === "danger"
                            ? "badge-danger"
                            : notif.badgeType === "warning"
                              ? "badge-warning"
                              : notif.badgeType === "sky"
                                ? "badge-sky"
                                : "badge-primary"
                        }`}
                        style={{ fontSize: "11px", padding: "2px 8px" }}
                      >
                        {notif.badgeText}
                      </span>
                    </div>

                    <div
                      style={{
                        fontSize: "12.5px",
                        color: "var(--color-text-secondary)",
                        marginTop: "3px",
                      }}
                    >
                      {notif.subtitle}
                    </div>

                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                        fontSize: "11.5px",
                        color: "var(--color-text-muted)",
                        marginTop: "6px",
                      }}
                    >
                      <Clock size={12} />
                      <span>{notif.timestamp}</span>
                    </div>
                  </div>
                </div>

                {/* Right Action Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    notif.onAction();
                  }}
                  className={`btn btn-sm ${notif.isUrgent ? "btn-danger" : "btn-primary"}`}
                  style={{ fontWeight: 700, gap: "6px" }}
                >
                  <span>{notif.actionLabel}</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

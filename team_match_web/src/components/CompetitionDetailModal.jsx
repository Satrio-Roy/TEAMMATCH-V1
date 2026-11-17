import React from "react";
import { useApp } from "../context/AppContext";
import { X, Clock, Bell, Bookmark, Users } from "lucide-react";

export const CompetitionDetailModal = () => {
  const {
    selectedCompetitionId,
    setSelectedCompetitionId,
    competitions,
    toggleBookmarkCompetition,
    toggleReminderCompetition,
    setIsProjectFormOpen,
    setEditingProject,
  } = useApp();

  if (!selectedCompetitionId) return null;

  const comp = competitions.find((c) => c.id === selectedCompetitionId);
  if (!comp) return null;

  const handleCreateTeamForCompetition = () => {
    setSelectedCompetitionId(null);
    setEditingProject({
      id: "",
      ownerId: "",
      title: `Tim Lomba: ${comp.title}`,
      description: `Pencarian rekan tim kompetisi "${comp.title}" yang diselenggarakan oleh ${comp.organizer}. Fokus pada kategori ${comp.category} dengan target prestasi maksimal.`,
      category:
        comp.category === "UI/UX Design"
          ? "EdTech"
          : comp.category === "KTI"
            ? "IoT & Lingkungan"
            : "Artificial Intelligence",
      requiredSkills: comp.requiredSkills,
      skillSlots: comp.requiredSkills.reduce(
        (acc, s) => ({ ...acc, [s]: 1 }),
        {},
      ),
      targetPrograms: ["TRPL", "TRI", "TRE", "MI"],
      targetCohorts: [2022, 2023, 2024],
      memberSlots: 3,
      filledSlots: 1,
      deadline: comp.registrationDeadline,
      status: "open",
      criteriaWeights: {
        skill_match: 0.35,
        interest_match: 0.2,
        study_program_match: 0.1,
        availability: 0.15,
        experience: 0.1,
        gpa: 0.1,
      },
      createdAt: new Date().toISOString().split("T")[0],
    });
    setIsProjectFormOpen(true);
  };

  const deadlineDate = new Date(comp.registrationDeadline);
  const diffDays = Math.ceil(
    (deadlineDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24),
  );

  return (
    <div
      className="modal-overlay"
      onClick={() => setSelectedCompetitionId(null)}
    >
      <div
        className="modal-content"
        style={{ maxWidth: "640px" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          style={{
            padding: "24px",
            background: "linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 100%)",
            borderBottom: "1px solid #BFDBFE",
            position: "relative",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "12px",
            }}
          >
            <span className="badge badge-sky">{comp.category}</span>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <button
                onClick={() => toggleBookmarkCompetition(comp.id)}
                className="btn-icon"
                style={{
                  width: "36px",
                  height: "36px",
                  color: comp.isBookmarked ? "var(--color-primary)" : "inherit",
                  backgroundColor: comp.isBookmarked
                    ? "var(--color-primary-light)"
                    : "#FFFFFF",
                }}
              >
                <Bookmark
                  size={16}
                  fill={comp.isBookmarked ? "currentColor" : "none"}
                />
              </button>
              <button
                onClick={() => setSelectedCompetitionId(null)}
                className="btn-icon"
                style={{ width: "36px", height: "36px" }}
              >
                <X size={18} />
              </button>
            </div>
          </div>

          <h3
            style={{
              fontSize: "20px",
              fontWeight: 800,
              color: "var(--color-text-primary)",
              marginBottom: "6px",
            }}
          >
            {comp.title}
          </h3>
          <p style={{ fontSize: "13px", color: "var(--color-text-secondary)" }}>
            Penyelenggara: <strong>{comp.organizer}</strong> • Tingkat{" "}
            {comp.level}
          </p>

          {/* Countdown & Deadline Banner */}
          <div
            style={{
              marginTop: "16px",
              backgroundColor: "#FFFFFF",
              borderRadius: "12px",
              padding: "10px 14px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              boxShadow: "var(--shadow-subtle)",
              border: "1px solid var(--color-border)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <Clock size={16} color="var(--color-error)" />
              <span
                style={{
                  fontSize: "13px",
                  fontWeight: 700,
                  color: "var(--color-text-primary)",
                }}
              >
                {diffDays > 0
                  ? `Sisa ${diffDays} Hari Menuju Deadline`
                  : "Pendaftaran Ditutup"}
              </span>
            </div>
            <span
              style={{ fontSize: "12px", color: "var(--color-text-secondary)" }}
            >
              Batas: {comp.registrationDeadline}
            </span>
          </div>
        </div>

        {/* Body */}
        <div style={{ padding: "24px" }}>
          {/* Poster Banner */}
          {comp.posterUrl && (
            <div
              style={{
                width: "100%",
                maxHeight: "220px",
                borderRadius: "14px",
                overflow: "hidden",
                border: "1.5px solid #BFDBFE",
                marginBottom: "20px",
                backgroundColor: "#F1F5F9",
                cursor: "pointer",
              }}
              onClick={() => window.open(comp.posterUrl, "_blank")}
              title="Klik untuk melihat poster penuh"
            >
              <img
                src={comp.posterUrl}
                alt={comp.title}
                style={{
                  width: "100%",
                  height: "100%",
                  maxHeight: "220px",
                  objectFit: "cover",
                }}
              />
            </div>
          )}

          {/* Key Metrics: Biaya, Hadiah & Kuota Delegasi */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: comp.targetTeams
                ? "repeat(3, 1fr)"
                : "1fr 1fr",
              gap: "12px",
              marginBottom: "20px",
            }}
          >
            <div
              style={{
                padding: "12px",
                borderRadius: "12px",
                backgroundColor: "var(--color-surface-variant)",
                border: "1.5px solid #BFDBFE",
              }}
            >
              <div
                style={{
                  fontSize: "11px",
                  color: "var(--color-text-muted)",
                  fontWeight: 600,
                }}
              >
                TOTAL HADIAH:
              </div>
              <div
                style={{
                  fontSize: "14px",
                  fontWeight: 800,
                  color: "var(--color-primary-dark)",
                  marginTop: "2px",
                }}
              >
                {comp.prizePool.split("+")[0]}
              </div>
            </div>

            <div
              style={{
                padding: "12px",
                borderRadius: "12px",
                backgroundColor: "var(--color-surface-variant)",
                border: "1.5px solid #BFDBFE",
              }}
            >
              <div
                style={{
                  fontSize: "11px",
                  color: "var(--color-text-muted)",
                  fontWeight: 600,
                }}
              >
                BIAYA PENDAFTARAN:
              </div>
              <div
                style={{
                  fontSize: "14px",
                  fontWeight: 800,
                  color: "#166534",
                  marginTop: "2px",
                }}
              >
                {comp.registrationFee}
              </div>
            </div>

            {comp.targetTeams && (
              <div
                style={{
                  padding: "12px",
                  borderRadius: "12px",
                  backgroundColor: "var(--color-surface-variant)",
                  border: "1.5px solid #BFDBFE",
                }}
              >
                <div
                  style={{
                    fontSize: "11px",
                    color: "var(--color-text-muted)",
                    fontWeight: 600,
                  }}
                >
                  DELEGASI KAMPUS:
                </div>
                <div
                  style={{
                    fontSize: "14px",
                    fontWeight: 800,
                    color: "var(--color-primary)",
                    marginTop: "2px",
                  }}
                >
                  {comp.registeredTeams || 0} / {comp.targetTeams} Tim
                </div>
              </div>
            )}
          </div>

          {/* Description */}
          <div style={{ marginBottom: "20px" }}>
            <h4
              style={{ fontSize: "14px", fontWeight: 700, marginBottom: "6px" }}
            >
              Deskripsi Kompetisi
            </h4>
            <p
              style={{
                fontSize: "13.5px",
                color: "var(--color-text-secondary)",
                lineHeight: 1.55,
              }}
            >
              {comp.description}
            </p>
          </div>

          {/* Required Skills */}
          <div style={{ marginBottom: "20px" }}>
            <h4
              style={{ fontSize: "14px", fontWeight: 700, marginBottom: "8px" }}
            >
              Keahlian yang Dibutuhkan untuk Lomba Ini
            </h4>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
              {comp.requiredSkills.map((s, idx) => (
                <span key={idx} className="badge badge-sky">
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* Reminder Toggle Button */}
          <div
            style={{
              padding: "12px 16px",
              borderRadius: "14px",
              backgroundColor: comp.hasReminder
                ? "var(--color-primary-pale)"
                : "#F8FAFC",
              border: `1px solid ${comp.hasReminder ? "var(--color-primary-light)" : "var(--color-border)"}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "24px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <Bell
                size={18}
                color={
                  comp.hasReminder
                    ? "var(--color-primary)"
                    : "var(--color-text-secondary)"
                }
              />
              <div>
                <div style={{ fontSize: "13px", fontWeight: 700 }}>
                  Pengingat Deadline Lomba (H-7, H-3, H-1)
                </div>
                <div
                  style={{
                    fontSize: "11.5px",
                    color: "var(--color-text-secondary)",
                  }}
                >
                  {comp.hasReminder
                    ? "Pengingat aktif pada pusat notifikasi"
                    : "Aktifkan untuk menerima alert deadline"}
                </div>
              </div>
            </div>
            <button
              onClick={() => toggleReminderCompetition(comp.id)}
              className={`btn btn-sm ${comp.hasReminder ? "btn-primary" : "btn-outline"}`}
            >
              {comp.hasReminder ? "Aktif" : "Nyalakan"}
            </button>
          </div>

          {/* Main Action: Buat Tim Lomba Ini */}
          <button
            onClick={handleCreateTeamForCompetition}
            className="btn btn-primary btn-lg"
            style={{ width: "100%", justifyContent: "center" }}
          >
            <Users size={18} />
            <span>Buat Tim Lomba Ini Sekarang</span>
          </button>
        </div>
      </div>
    </div>
  );
};

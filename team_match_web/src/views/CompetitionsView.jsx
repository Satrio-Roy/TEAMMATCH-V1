import React, { useState, useMemo } from "react";
import { useApp } from "../context/AppContext";
import {
  Trophy,
  Search,
  Clock,
  Bookmark,
  Share2,
  Calendar,
  ArrowRight,
  Users,
} from "lucide-react";

export const CompetitionsView = () => {
  const {
    competitions,
    setSelectedCompetitionId,
    toggleBookmarkCompetition,
    showToast,
    urgentCompCount,
  } = useApp();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [selectedDeadlineFilter, setSelectedDeadlineFilter] = useState("semua");

  const categories = [
    "Semua",
    "UI/UX Design",
    "Software Dev",
    "Data Science",
    "Business",
    "KTI",
  ];

  const filteredCompetitions = useMemo(() => {
    return competitions.filter((comp) => {
      // 1. Search Query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchTitle = comp.title.toLowerCase().includes(q);
        const matchOrg = comp.organizer.toLowerCase().includes(q);
        if (!matchTitle && !matchOrg) return false;
      }

      // 2. Category
      if (selectedCategory !== "Semua" && comp.category !== selectedCategory) {
        return false;
      }

      // 3. Deadline Filter
      const diffDays = Math.ceil(
        (new Date(comp.registrationDeadline).getTime() - Date.now()) /
          (1000 * 60 * 60 * 24),
      );

      if (selectedDeadlineFilter === "urgent") {
        if (diffDays <= 0 || diffDays > 7) return false;
      }
      if (selectedDeadlineFilter === "thisMonth") {
        if (diffDays <= 0 || diffDays > 30) return false;
      }
      if (selectedDeadlineFilter === "saved" && !comp.isBookmarked) {
        return false;
      }

      return true;
    });
  }, [competitions, searchQuery, selectedCategory, selectedDeadlineFilter]);

  return (
    <div style={{ padding: "24px 0 60px" }}>
      {/* Title */}
      <div style={{ marginBottom: "18px" }}>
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
          <Trophy size={16} />
          <span>Katalog Kompetisi & Prestasi Mahasiswa</span>
        </div>
        <h1
          style={{ fontSize: "26px", fontWeight: 800, letterSpacing: "-0.5px" }}
        >
          Pusat Informasi Lomba Kampus
        </h1>
        <p
          style={{
            fontSize: "13.5px",
            color: "var(--color-text-secondary)",
            marginTop: "2px",
          }}
        >
          Eksplorasi ajang lomba nasional, aktifkan pengingat batas pendaftaran,
          dan bentuk tim langsung
        </p>
      </div>

      {/* Urgent Warning Banner */}
      {urgentCompCount > 0 && (
        <div
          style={{
            padding: "12px 18px",
            backgroundColor: "#FEF2F2",
            border: "1.5px solid #FECACA",
            borderRadius: "16px",
            marginBottom: "20px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            boxShadow: "var(--shadow-subtle)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <Clock size={18} color="var(--color-error)" />
            <span
              style={{ fontSize: "13px", fontWeight: 700, color: "#991B1B" }}
            >
              Perhatian: Terdapat {urgentCompCount} kompetisi bergengsi dengan
              batas pendaftaran kurang dari 7 hari lagi!
            </span>
          </div>

          <button
            onClick={() => setSelectedDeadlineFilter("urgent")}
            className="btn btn-danger btn-sm"
          >
            Filter Lomba Mendesak
          </button>
        </div>
      )}

      {/* Search & Filter Controls */}
      <div
        style={{
          display: "flex",
          gap: "10px",
          marginBottom: "16px",
          flexWrap: "wrap",
        }}
      >
        <div style={{ position: "relative", flex: 1, minWidth: "260px" }}>
          <Search
            size={18}
            color="var(--color-text-muted)"
            style={{
              position: "absolute",
              left: "16px",
              top: "50%",
              transform: "translateY(-50%)",
            }}
          />

          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari judul lomba atau penyelenggara (cth: Gemastik, BRI Hackathon)..."
            className="input-field"
            style={{ paddingLeft: "44px" }}
          />
        </div>

        {/* Deadline Filter Tabs */}
        <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
          <button
            onClick={() => setSelectedDeadlineFilter("semua")}
            className={`btn btn-sm ${selectedDeadlineFilter === "semua" ? "btn-primary" : "btn-outline"}`}
          >
            Semua Lomba
          </button>
          <button
            onClick={() => setSelectedDeadlineFilter("urgent")}
            className={`btn btn-sm ${selectedDeadlineFilter === "urgent" ? "btn-danger" : "btn-outline"}`}
          >
            <Clock size={14} />
            <span>Mendesak (&lt;7 Hari)</span>
          </button>
          <button
            onClick={() => setSelectedDeadlineFilter("thisMonth")}
            className={`btn btn-sm ${selectedDeadlineFilter === "thisMonth" ? "btn-primary" : "btn-outline"}`}
          >
            <Calendar size={14} />
            <span>Bulan Ini (&lt;30 Hari)</span>
          </button>
          <button
            onClick={() => setSelectedDeadlineFilter("saved")}
            className={`btn btn-sm ${selectedDeadlineFilter === "saved" ? "btn-secondary" : "btn-outline"}`}
          >
            <Bookmark size={14} />
            <span>Tersimpan</span>
          </button>
        </div>
      </div>

      {/* Category Pills */}
      <div
        style={{
          display: "flex",
          gap: "8px",
          overflowX: "auto",
          paddingBottom: "8px",
          marginBottom: "20px",
        }}
      >
        {categories.map((cat) => {
          const isSelected = selectedCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              style={{
                padding: "6px 14px",
                borderRadius: "var(--radius-pill)",
                border: isSelected
                  ? "1.5px solid var(--color-primary)"
                  : "1px solid var(--color-border)",
                backgroundColor: isSelected
                  ? "var(--color-primary)"
                  : "#FFFFFF",
                color: isSelected ? "#FFFFFF" : "var(--color-text-secondary)",
                fontSize: "12.5px",
                fontWeight: isSelected ? 700 : 500,
                cursor: "pointer",
                whiteSpace: "nowrap",
              }}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Competition Cards Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
          gap: "18px",
        }}
      >
        {filteredCompetitions.map((comp) => {
          const deadlineDate = new Date(comp.registrationDeadline);
          const diffDays = Math.ceil(
            (deadlineDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24),
          );
          const isUrgent = diffDays <= 7;

          return (
            <div
              key={comp.id}
              onClick={() => setSelectedCompetitionId(comp.id)}
              className="tm-card tm-card-interactive tm-card-blue-stroke"
              style={{
                backgroundColor: "#FFFFFF",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                cursor: "pointer",
                overflow: "hidden",
              }}
            >
              {/* Poster Cover Banner */}
              {comp.posterUrl && (
                <div
                  style={{
                    position: "relative",
                    height: "140px",
                    width: "100%",
                    backgroundColor: "#F1F5F9",
                  }}
                >
                  <img
                    src={comp.posterUrl}
                    alt={comp.title}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />

                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background:
                        "linear-gradient(to top, rgba(15, 23, 42, 0.45) 0%, transparent 60%)",
                    }}
                  />

                  {comp.targetTeams && (
                    <div
                      style={{
                        position: "absolute",
                        bottom: "10px",
                        left: "12px",
                        backgroundColor: "rgba(15, 23, 42, 0.75)",
                        backdropFilter: "blur(4px)",
                        color: "#FFFFFF",
                        fontSize: "11px",
                        fontWeight: 600,
                        padding: "3px 8px",
                        borderRadius: "9999px",
                        display: "flex",
                        alignItems: "center",
                        gap: "4px",
                      }}
                    >
                      <Users size={11} />
                      <span>
                        Delegasi: {comp.registeredTeams || 0}/{comp.targetTeams}{" "}
                        Tim
                      </span>
                    </div>
                  )}
                </div>
              )}

              <div style={{ padding: "20px 20px 4px 20px", flex: 1 }}>
                {/* Badges: Category & Urgency */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: "12px",
                  }}
                >
                  <span className="badge badge-sky">{comp.category}</span>
                  {isUrgent ? (
                    <span className="badge badge-danger">
                      <Clock size={11} />
                      <span>{diffDays} Hari Lagi!</span>
                    </span>
                  ) : (
                    <span className="badge badge-primary">
                      Batas {comp.registrationDeadline}
                    </span>
                  )}
                </div>

                <h3
                  style={{
                    fontSize: "17px",
                    fontWeight: 800,
                    color: "var(--color-text-primary)",
                    marginBottom: "4px",
                    lineHeight: 1.35,
                  }}
                >
                  {comp.title}
                </h3>
                <div
                  style={{
                    fontSize: "12px",
                    color: "var(--color-text-secondary)",
                    marginBottom: "12px",
                  }}
                >
                  {comp.organizer} • Tingkat {comp.level}
                </div>

                <p
                  style={{
                    fontSize: "13px",
                    color: "var(--color-text-secondary)",
                    lineHeight: 1.45,
                    marginBottom: "16px",
                    display: "-webkit-box",
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                  }}
                >
                  {comp.description}
                </p>

                {/* Prize Pool & Fee Box */}
                <div
                  style={{
                    backgroundColor: "var(--color-surface-variant)",
                    borderRadius: "10px",
                    padding: "8px 12px",
                    marginBottom: "14px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <span
                    style={{
                      fontSize: "11.5px",
                      color: "var(--color-text-muted)",
                      fontWeight: 600,
                    }}
                  >
                    HADIAH:
                  </span>
                  <span
                    style={{
                      fontSize: "13px",
                      fontWeight: 800,
                      color: "var(--color-primary-dark)",
                    }}
                  >
                    {comp.prizePool.split("+")[0]}
                  </span>
                </div>
              </div>

              {/* Bottom Actions */}
              <div
                style={{
                  borderTop: "1px solid var(--color-border-subtle)",
                  padding: "14px 20px 18px 20px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div
                  style={{ display: "flex", alignItems: "center", gap: "6px" }}
                >
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleBookmarkCompetition(comp.id);
                    }}
                    className="btn-icon"
                    style={{
                      width: "32px",
                      height: "32px",
                      color: comp.isBookmarked
                        ? "var(--color-primary)"
                        : "inherit",
                      backgroundColor: comp.isBookmarked
                        ? "var(--color-primary-light)"
                        : "transparent",
                    }}
                    title="Bookmark Lomba"
                  >
                    <Bookmark
                      size={15}
                      fill={comp.isBookmarked ? "currentColor" : "none"}
                    />
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      const shareText = `Ikuti kompetisi "${comp.title}" (${comp.organizer})! Batas pendaftaran: ${comp.registrationDeadline}. Kunjungi: https://teammatch.id/competitions/${comp.id}`;
                      if (navigator.clipboard) {
                        navigator.clipboard.writeText(shareText);
                      }
                      showToast(
                        `Tautan lomba "${comp.title}" berhasil disalin!`,
                      );
                    }}
                    className="btn-icon"
                    style={{
                      width: "32px",
                      height: "32px",
                    }}
                    title="Bagikan Lomba"
                  >
                    <Share2 size={15} />
                  </button>
                </div>

                <span
                  style={{
                    fontSize: "12px",
                    fontWeight: 700,
                    color: "var(--color-primary)",
                    display: "flex",
                    alignItems: "center",
                    gap: "4px",
                  }}
                >
                  <span>Detail & Buat Tim</span>
                  <ArrowRight size={14} />
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

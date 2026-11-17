import React from "react";
import { useApp } from "../context/AppContext";
import {
  Users,
  Calendar,
  Share2,
  Bookmark,
  ChevronRight,
  Image as ImageIcon,
} from "lucide-react";

export const ProjectCard = ({ project }) => {
  const {
    setSelectedProjectId,
    toggleBookmarkProject,
    bookmarkedProjectIds,
    showToast,
    allProfiles,
  } = useApp();

  const isBookmarked = bookmarkedProjectIds.includes(project.id);
  const owner = allProfiles.find((p) => p.id === project.ownerId);

  const handleShare = (e) => {
    e.stopPropagation();
    const url = `${window.location.origin}/#project-${project.id}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(url);
    }
    showToast("Tautan lowongan proyek disalin ke clipboard!");
  };

  const handleBookmark = (e) => {
    e.stopPropagation();
    toggleBookmarkProject(project.id);
  };

  const remainingSlots = Math.max(0, project.memberSlots - project.filledSlots);

  const getCategoryBadgeClass = (category) => {
    switch (category) {
      case "IoT & Lingkungan":
        return "badge-success";
      case "EdTech":
        return "badge-sky";
      case "Healthcare":
        return "badge-warning";
      case "Artificial Intelligence":
        return "badge-purple";
      default:
        return "badge-primary";
    }
  };

  return (
    <div
      onClick={() => setSelectedProjectId(project.id)}
      className="tm-card tm-card-interactive tm-card-blue-stroke"
      style={{
        padding: "20px",
        cursor: "pointer",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        height: "100%",
        position: "relative",
        backgroundColor: "#FFFFFF",
        overflow: "hidden",
      }}
    >
      <div>
        {/* Poster / Pamflet Proyek (Opsional) */}
        {project.posterUrl && (
          <div
            style={{
              position: "relative",
              height: "140px",
              margin: "-20px -20px 16px -20px",
              overflow: "hidden",
              backgroundColor: "#F1F5F9",
            }}
          >
            <img
              src={project.posterUrl}
              alt={project.title}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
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

            <div
              style={{
                position: "absolute",
                top: "10px",
                right: "10px",
                backgroundColor: "rgba(15, 23, 42, 0.7)",
                backdropFilter: "blur(4px)",
                color: "#FFFFFF",
                fontSize: "11px",
                fontWeight: 700,
                padding: "3px 8px",
                borderRadius: "9999px",
                display: "flex",
                alignItems: "center",
                gap: "4px",
              }}
            >
              <ImageIcon size={11} />
              <span>Pamflet Proyek</span>
            </div>
          </div>
        )}

        {/* Top Badges: Category & Slot Status */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "8px",
            marginBottom: "12px",
          }}
        >
          <span className={`badge ${getCategoryBadgeClass(project.category)}`}>
            {project.category}
          </span>

          <span
            className="badge"
            style={{
              backgroundColor:
                remainingSlots > 0 ? "var(--color-primary-pale)" : "#F1F5F9",
              color:
                remainingSlots > 0
                  ? "var(--color-primary)"
                  : "var(--color-text-muted)",
              border: `1px solid ${remainingSlots > 0 ? "var(--color-primary-light)" : "#E2E8F0"}`,
            }}
          >
            <Users size={12} />
            <span>
              {remainingSlots > 0
                ? `Sisa ${remainingSlots} dari ${project.memberSlots} Slot`
                : "Kuota Penuh"}
            </span>
          </span>
        </div>

        {/* Title */}
        <h3
          style={{
            fontSize: "17px",
            fontWeight: 800,
            color: "var(--color-text-primary)",
            lineHeight: 1.35,
            marginBottom: "8px",
          }}
        >
          {project.title}
        </h3>

        {/* Description Snippet */}
        <p
          style={{
            fontSize: "13.5px",
            color: "var(--color-text-secondary)",
            lineHeight: 1.45,
            marginBottom: "16px",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {project.description}
        </p>

        {/* Required Skills Chips */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "6px",
            marginBottom: "16px",
          }}
        >
          {project.requiredSkills.map((skill, idx) => (
            <span
              key={idx}
              style={{
                fontSize: "11.5px",
                fontWeight: 600,
                color: "var(--color-text-primary)",
                backgroundColor: "var(--color-surface-variant)",
                padding: "3px 9px",
                borderRadius: "8px",
                border: "1px solid #E2E8F0",
              }}
            >
              {skill}
              {project.skillSlots?.[skill]
                ? ` (${project.skillSlots[skill]} Org)`
                : ""}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom Footer: Inisiator & Actions */}
      <div
        style={{
          borderTop: "1px solid var(--color-border-subtle)",
          paddingTop: "12px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Creator Info */}
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <div
            style={{
              width: "28px",
              height: "28px",
              borderRadius: "50%",
              backgroundColor: "var(--color-primary-light)",
              color: "var(--color-primary-dark)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "12px",
              fontWeight: 800,
            }}
          >
            {owner ? owner.fullName.charAt(0) : "M"}
          </div>
          <div>
            <div
              style={{
                fontSize: "12px",
                fontWeight: 700,
                color: "var(--color-text-primary)",
                lineHeight: 1.1,
              }}
            >
              {owner ? owner.fullName : "Mahasiswa"}
            </div>
            <div
              style={{
                fontSize: "10.5px",
                color: "var(--color-text-muted)",
                display: "flex",
                alignItems: "center",
                gap: "4px",
              }}
            >
              <Calendar size={11} />
              <span>Batas {project.deadline}</span>
            </div>
          </div>
        </div>

        {/* Action Buttons: Share & Bookmark */}
        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <button
            onClick={handleShare}
            className="btn-icon"
            style={{ width: "34px", height: "34px" }}
            title="Bagikan Lowongan Proyek"
          >
            <Share2 size={15} />
          </button>

          <button
            onClick={handleBookmark}
            className="btn-icon"
            style={{
              width: "34px",
              height: "34px",
              color: isBookmarked
                ? "var(--color-primary)"
                : "var(--color-text-secondary)",
              backgroundColor: isBookmarked
                ? "var(--color-primary-pale)"
                : "var(--color-surface)",
              borderColor: isBookmarked
                ? "var(--color-primary-light)"
                : "var(--color-border)",
            }}
            title={isBookmarked ? "Hapus dari Tersimpan" : "Simpan Proyek"}
          >
            <Bookmark size={15} fill={isBookmarked ? "currentColor" : "none"} />
          </button>

          <div
            style={{
              width: "28px",
              height: "28px",
              borderRadius: "50%",
              backgroundColor: "var(--color-primary-pale)",
              color: "var(--color-primary)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <ChevronRight size={16} />
          </div>
        </div>
      </div>
    </div>
  );
};

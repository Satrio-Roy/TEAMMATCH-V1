import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { ProjectCard } from "../components/ProjectCard";
import { EditProfileModal } from "../components/EditProfileModal";
import { SubmitPortfolioModal } from "../components/SubmitPortfolioModal";
import {
  User,
  Edit,
  Bookmark,
  Clock,
  ExternalLink,
  Settings,
  Award,
  Calendar,
  X,
  CheckCircle,
  ShieldCheck,
  AlertTriangle,
  FileCheck,
} from "lucide-react";

export const ProfileView = () => {
  const { currentProfile, projects, bookmarkedProjectIds, setActiveTab } =
    useApp();

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isPortfolioModalOpen, setIsPortfolioModalOpen] = useState(false);
  const [activeTabSub, setActiveTabSub] = useState("about");
  const [selectedPortfolioItem, setSelectedPortfolioItem] = useState(null);

  const verif = currentProfile?.portfolioVerification || { status: "unsubmitted" };

  const myBookmarkedProjects = projects.filter((p) =>
    bookmarkedProjectIds.includes(p.id),
  );
  const myInitiatedProjects = projects.filter(
    (p) => p.ownerId === currentProfile.id,
  );
  const portfolioItems = currentProfile.portfolioItems || [];

  return (
    <div style={{ padding: "24px 0 60px" }}>
      {/* 1. Header Profile Hero Card */}
      <div
        className="tm-card tm-card-blue-stroke"
        style={{
          padding: "28px",
          background: "linear-gradient(135deg, #FFFFFF 0%, #F8FAFC 100%)",
          marginBottom: "20px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "18px",
          }}
        >
          {/* Avatar & Identity */}
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "76px",
                height: "76px",
                borderRadius: "50%",
                backgroundColor: "var(--color-primary)",
                color: "#FFFFFF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "30px",
                fontWeight: 900,
                boxShadow: "0 4px 16px rgba(37, 99, 235, 0.3)",
                border: "3px solid #FFFFFF",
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
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  flexWrap: "wrap",
                }}
              >
                <h2
                  style={{
                    fontSize: "22px",
                    fontWeight: 900,
                    color: "var(--color-text-primary)",
                  }}
                >
                  {currentProfile.fullName}
                </h2>
                <span className="badge badge-success">
                  <Clock size={11} />
                  <span>{currentProfile.availability}</span>
                </span>
                <span
                  className="badge"
                  style={{
                    backgroundColor:
                      currentProfile.teamStatus === "Sudah Punya Tim"
                        ? "#DCFCE7"
                        : "#EFF6FF",
                    color:
                      currentProfile.teamStatus === "Sudah Punya Tim"
                        ? "#166534"
                        : "var(--color-primary)",
                    border: `1px solid ${currentProfile.teamStatus === "Sudah Punya Tim" ? "#BBF7D0" : "#BFDBFE"}`,
                    fontWeight: 700,
                  }}
                >
                  <CheckCircle size={11} />
                  <span>{currentProfile.teamStatus || "Mencari Tim"}</span>
                </span>

                {/* Portfolio Verification Badge */}
                {verif.status === "verified" && (
                  <span
                    className="badge badge-success"
                    style={{
                      backgroundColor: "#DCFCE7",
                      color: "#166534",
                      border: "1px solid #BBF7D0",
                      fontWeight: 800,
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "4px",
                    }}
                  >
                    <ShieldCheck size={12} />
                    <span>✓ Portofolio Terverifikasi</span>
                  </span>
                )}
                {verif.status === "pending" && (
                  <span
                    className="badge"
                    style={{
                      backgroundColor: "#FEF3C7",
                      color: "#B45309",
                      border: "1px solid #FDE68A",
                      fontWeight: 800,
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "4px",
                    }}
                  >
                    <Clock size={12} />
                    <span>⏳ Menunggu Verifikasi Dosen</span>
                  </span>
                )}
                {verif.status === "revision" && (
                  <span
                    className="badge"
                    style={{
                      backgroundColor: "#FFE4E6",
                      color: "#BE123C",
                      border: "1px solid #FECDD3",
                      fontWeight: 800,
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "4px",
                    }}
                  >
                    <AlertTriangle size={12} />
                    <span>⚠️ Perlu Revisi Portofolio</span>
                  </span>
                )}
                {verif.status === "unsubmitted" && (
                  <span
                    className="badge"
                    style={{
                      backgroundColor: "#F1F5F9",
                      color: "#64748B",
                      border: "1px solid #CBD5E1",
                      fontWeight: 700,
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "4px",
                    }}
                  >
                    <span>Belum Diverifikasi</span>
                  </span>
                )}
              </div>

              <div
                style={{
                  fontSize: "13px",
                  color: "var(--color-text-secondary)",
                  marginTop: "4px",
                }}
              >
                NIM: {currentProfile.studentNumberMock} •{" "}
                {currentProfile.studyProgram} (Angkatan{" "}
                {currentProfile.cohortYear})
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <button
              onClick={() => setIsEditModalOpen(true)}
              className="btn btn-primary btn-sm"
            >
              <Edit size={14} />
              <span>Edit Profil Saya</span>
            </button>
            <button
              onClick={() => setActiveTab("settings")}
              className="btn btn-outline btn-sm"
            >
              <Settings size={14} />
              <span>Pengaturan Demo</span>
            </button>
          </div>
        </div>

        {/* 2. Stats Bar */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))",
            gap: "12px",
            marginTop: "24px",
            paddingTop: "20px",
            borderTop: "1px solid var(--color-border)",
          }}
        >
          <div style={{ textAlign: "center" }}>
            <div
              style={{
                fontSize: "20px",
                fontWeight: 900,
                color: "var(--color-primary-dark)",
              }}
            >
              {currentProfile.gpa.toFixed(2)}
            </div>
            <div
              style={{
                fontSize: "11px",
                color: "var(--color-text-muted)",
                fontWeight: 600,
              }}
            >
              NILAI IPK
            </div>
          </div>

          <div style={{ textAlign: "center" }}>
            <div
              style={{
                fontSize: "20px",
                fontWeight: 900,
                color: "var(--color-primary-dark)",
              }}
            >
              {currentProfile.hoursAvailable || 15} Jam
            </div>
            <div
              style={{
                fontSize: "11px",
                color: "var(--color-text-muted)",
                fontWeight: 600,
              }}
            >
              KOMITMEN / MINGGU
            </div>
          </div>

          <div style={{ textAlign: "center" }}>
            <div
              style={{
                fontSize: "20px",
                fontWeight: 900,
                color: "var(--color-primary-dark)",
              }}
            >
              {currentProfile.skills.length}
            </div>
            <div
              style={{
                fontSize: "11px",
                color: "var(--color-text-muted)",
                fontWeight: 600,
              }}
            >
              KEAHLIAN UTAMA
            </div>
          </div>

          <div style={{ textAlign: "center" }}>
            <div
              style={{
                fontSize: "20px",
                fontWeight: 900,
                color: "var(--color-primary-dark)",
              }}
            >
              {myInitiatedProjects.length}
            </div>
            <div
              style={{
                fontSize: "11px",
                color: "var(--color-text-muted)",
                fontWeight: 600,
              }}
            >
              PROYEK INISIASI
            </div>
          </div>

          <div style={{ textAlign: "center" }}>
            <div
              style={{
                fontSize: "20px",
                fontWeight: 900,
                color: "var(--color-primary-dark)",
              }}
            >
              {myBookmarkedProjects.length}
            </div>
            <div
              style={{
                fontSize: "11px",
                color: "var(--color-text-muted)",
                fontWeight: 600,
              }}
            >
              PROYEK TERSIMPAN
            </div>
          </div>
        </div>
      </div>

      {/* 1.5. Dedicated Portfolio Verification Banner Card */}
      <div
        className="tm-card tm-card-blue-stroke"
        style={{
          padding: "20px 24px",
          backgroundColor:
            verif.status === "verified"
              ? "#F0FDF4"
              : verif.status === "pending"
              ? "#FFFBEB"
              : verif.status === "revision"
              ? "#FFF1F2"
              : "#FFFFFF",
          border: `1.5px solid ${
            verif.status === "verified"
              ? "#86EFAC"
              : verif.status === "pending"
              ? "#FDE68A"
              : verif.status === "revision"
              ? "#FECDD3"
              : "#E2E8F0"
          }`,
          borderRadius: "16px",
          marginBottom: "20px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "16px",
        }}
      >
        <div style={{ display: "flex", alignItems: "flex-start", gap: "14px", flex: 1, minWidth: "280px" }}>
          <div
            style={{
              width: "44px",
              height: "44px",
              borderRadius: "12px",
              backgroundColor:
                verif.status === "verified"
                  ? "#DCFCE7"
                  : verif.status === "pending"
                  ? "#FEF3C7"
                  : verif.status === "revision"
                  ? "#FFE4E6"
                  : "var(--color-primary-light)",
              color:
                verif.status === "verified"
                  ? "#166534"
                  : verif.status === "pending"
                  ? "#B45309"
                  : verif.status === "revision"
                  ? "#BE123C"
                  : "var(--color-primary)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            {verif.status === "verified" ? (
              <ShieldCheck size={24} />
            ) : verif.status === "pending" ? (
              <Clock size={24} />
            ) : verif.status === "revision" ? (
              <AlertTriangle size={24} />
            ) : (
              <FileCheck size={24} />
            )}
          </div>

          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap", marginBottom: "4px" }}>
              <h3 style={{ fontSize: "15px", fontWeight: 800, color: "var(--color-text-primary)" }}>
                Validasi Portofolio Resmi Kampus
              </h3>

              {verif.status === "verified" && (
                <span className="badge badge-success" style={{ fontWeight: 800 }}>
                  ✓ Terverifikasi Dosen
                </span>
              )}
              {verif.status === "pending" && (
                <span className="badge" style={{ backgroundColor: "#FEF3C7", color: "#B45309", border: "1px solid #FDE68A", fontWeight: 800 }}>
                  ⏳ Sedang Ditinjau
                </span>
              )}
              {verif.status === "revision" && (
                <span className="badge" style={{ backgroundColor: "#FFE4E6", color: "#BE123C", border: "1px solid #FECDD3", fontWeight: 800 }}>
                  ⚠️ Perlu Revisi
                </span>
              )}
              {verif.status === "unsubmitted" && (
                <span className="badge" style={{ backgroundColor: "#F1F5F9", color: "#64748B", border: "1px solid #CBD5E1", fontWeight: 700 }}>
                  Belum Mengajukan
                </span>
              )}
            </div>

            {verif.status === "verified" && (
              <div>
                <p style={{ fontSize: "13px", fontWeight: 700, color: "#166534", marginBottom: "2px" }}>
                  {verif.title || "Portofolio Utama"}
                </p>
                {verif.link && (
                  <a
                    href={verif.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ fontSize: "12px", color: "var(--color-primary)", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "4px", marginBottom: "4px" }}
                  >
                    <span>{verif.link}</span>
                    <ExternalLink size={12} />
                  </a>
                )}
                <p style={{ fontSize: "12px", color: "#15803D" }}>
                  Telah divalidasi oleh Koordinator PJBL ({verif.verifiedAt || "Terverifikasi"}). Skor kriteria C5 pada SPK SAW aktif 100% (Maksimal).
                </p>
              </div>
            )}

            {verif.status === "pending" && (
              <div>
                <p style={{ fontSize: "13px", fontWeight: 700, color: "#92400E", marginBottom: "2px" }}>
                  {verif.title}
                </p>
                <p style={{ fontSize: "12px", color: "#B45309" }}>
                  Diajukan pada {verif.submittedAt || "Hari ini"}. Berkas Anda sedang mengantre untuk ditinjau oleh Koordinator PJBL Kampus.
                </p>
              </div>
            )}

            {verif.status === "revision" && (
              <div>
                <p style={{ fontSize: "13px", fontWeight: 700, color: "#9F1239", marginBottom: "2px" }}>
                  Catatan Reviewer: "{verif.reviewerNotes || "Mohon perbaiki tautan berkas portofolio Anda."}"
                </p>
                <p style={{ fontSize: "12px", color: "#BE123C" }}>
                  Harap perbaiki tautan/dokumen portofolio agar dapat disetujui dan mendongkrak skor rekomendasi tim.
                </p>
              </div>
            )}

            {verif.status === "unsubmitted" && (
              <p style={{ fontSize: "12.5px", color: "var(--color-text-secondary)", lineHeight: 1.5 }}>
                Unggah tautan proyek (GitHub / Figma / Drive) agar divalidasi oleh Dosen PJBL untuk memaksimalkan peluang lolos seleksi tim dan rekomendasi SPK SAW!
              </p>
            )}
          </div>
        </div>

        <div>
          <button
            onClick={() => setIsPortfolioModalOpen(true)}
            className={`btn ${verif.status === "revision" || verif.status === "unsubmitted" ? "btn-primary" : "btn-outline"} btn-sm`}
            style={{ fontWeight: 800 }}
          >
            {verif.status === "verified"
              ? "Perbarui Portofolio"
              : verif.status === "pending"
              ? "Lihat / Edit Pengajuan"
              : verif.status === "revision"
              ? "Perbaiki Portofolio Sekarang"
              : "+ Ajukan Portofolio"}
          </button>
        </div>
      </div>

      {/* Segmented Tab Bar Navigation */}
      <div
        style={{
          display: "flex",
          gap: "8px",
          borderBottom: "1.5px solid var(--color-border)",
          marginBottom: "20px",
        }}
      >
        <button
          onClick={() => setActiveTabSub("about")}
          style={{
            padding: "12px 20px",
            border: "none",
            background: "transparent",
            fontSize: "14px",
            fontWeight: 700,
            color:
              activeTabSub === "about"
                ? "var(--color-primary)"
                : "var(--color-text-secondary)",
            borderBottom:
              activeTabSub === "about"
                ? "3px solid var(--color-primary)"
                : "none",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "8px",
          }}
        >
          <User size={16} />
          <span>Tentang Diri</span>
        </button>

        <button
          onClick={() => setActiveTabSub("portfolio")}
          style={{
            padding: "12px 20px",
            border: "none",
            background: "transparent",
            fontSize: "14px",
            fontWeight: 700,
            color:
              activeTabSub === "portfolio"
                ? "var(--color-primary)"
                : "var(--color-text-secondary)",
            borderBottom:
              activeTabSub === "portfolio"
                ? "3px solid var(--color-primary)"
                : "none",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "8px",
          }}
        >
          <Award size={16} />
          <span>
            Portofolio & Simpanan (
            {portfolioItems.length + myBookmarkedProjects.length})
          </span>
        </button>
      </div>

      {/* SUB-TAB 1: TENTANG DIRI */}
      {activeTabSub === "about" && (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.2fr 1fr",
            gap: "18px",
          }}
          className="profile-grid"
        >
          {/* Bio & Skills */}
          <div
            className="tm-card tm-card-blue-stroke"
            style={{ padding: "24px", backgroundColor: "#FFFFFF" }}
          >
            <div style={{ marginBottom: "22px" }}>
              <h3
                style={{
                  fontSize: "15px",
                  fontWeight: 800,
                  marginBottom: "8px",
                  color: "var(--color-text-primary)",
                }}
              >
                Tentang Saya (Bio)
              </h3>
              <p
                style={{
                  fontSize: "13.5px",
                  color: "var(--color-text-secondary)",
                  lineHeight: 1.6,
                }}
              >
                {currentProfile.bio}
              </p>
            </div>

            <div style={{ marginBottom: "22px" }}>
              <h3
                style={{
                  fontSize: "15px",
                  fontWeight: 800,
                  marginBottom: "10px",
                  color: "var(--color-text-primary)",
                }}
              >
                Keahlian & Penguasaan Teknologi (Skills Tag)
              </h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                {currentProfile.skills.map((s) => (
                  <span
                    key={s}
                    style={{
                      padding: "5px 12px",
                      backgroundColor: "var(--color-primary-pale)",
                      color: "var(--color-primary)",
                      border: "1px solid var(--color-primary-light)",
                      borderRadius: "var(--radius-pill)",
                      fontSize: "12px",
                      fontWeight: 700,
                    }}
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3
                style={{
                  fontSize: "15px",
                  fontWeight: 800,
                  marginBottom: "10px",
                  color: "var(--color-text-primary)",
                }}
              >
                Minat & Topik Proyek yang Disukai
              </h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                {currentProfile.interests.map((int) => (
                  <span
                    key={int}
                    style={{
                      padding: "5px 12px",
                      backgroundColor: "var(--color-surface-variant)",
                      color: "var(--color-text-primary)",
                      border: "1px solid var(--color-border)",
                      borderRadius: "var(--radius-pill)",
                      fontSize: "12px",
                      fontWeight: 600,
                    }}
                  >
                    {int}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Portofolio Links & Detail Komitmen */}
          <div
            className="tm-card tm-card-blue-stroke"
            style={{ padding: "24px", backgroundColor: "#FFFFFF" }}
          >
            <h3
              style={{
                fontSize: "15px",
                fontWeight: 800,
                marginBottom: "8px",
                color: "var(--color-text-primary)",
              }}
            >
              Tautan Portofolio & Showcases
            </h3>
            <p
              style={{
                fontSize: "12.5px",
                color: "var(--color-text-secondary)",
                marginBottom: "16px",
              }}
            >
              Tautan yang digunakan oleh algoritma SAW untuk mengkalkulasi
              kriteria portofolio (C5)
            </p>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "8px",
                marginBottom: "24px",
              }}
            >
              {currentProfile.portfolioLinks &&
              currentProfile.portfolioLinks.length > 0 ? (
                currentProfile.portfolioLinks.map((link, i) => (
                  <a
                    key={i}
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      padding: "10px 14px",
                      borderRadius: "10px",
                      backgroundColor: "var(--color-surface-variant)",
                      border: "1px solid var(--color-border)",
                      color: "var(--color-primary)",
                      textDecoration: "none",
                      fontSize: "12.5px",
                      fontWeight: 600,
                    }}
                  >
                    <ExternalLink size={15} />
                    <span style={{ wordBreak: "break-all" }}>{link}</span>
                  </a>
                ))
              ) : (
                <p
                  style={{
                    fontSize: "12.5px",
                    color: "var(--color-text-muted)",
                  }}
                >
                  Belum ada tautan portofolio yang ditambahkan.
                </p>
              )}
            </div>

            <h3
              style={{
                fontSize: "15px",
                fontWeight: 800,
                marginBottom: "8px",
                color: "var(--color-text-primary)",
              }}
            >
              Informasi Akademik & PJBL
            </h3>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "10px",
              }}
            >
              <div
                style={{
                  padding: "10px",
                  backgroundColor: "#F8FAFC",
                  borderRadius: "10px",
                  border: "1px solid #E2E8F0",
                }}
              >
                <div
                  style={{
                    fontSize: "11px",
                    color: "var(--color-text-muted)",
                    fontWeight: 600,
                  }}
                >
                  PROGRAM STUDI
                </div>
                <div
                  style={{
                    fontSize: "13px",
                    fontWeight: 700,
                    marginTop: "2px",
                  }}
                >
                  {currentProfile.studyProgram}
                </div>
              </div>
              <div
                style={{
                  padding: "10px",
                  backgroundColor: "#F8FAFC",
                  borderRadius: "10px",
                  border: "1px solid #E2E8F0",
                }}
              >
                <div
                  style={{
                    fontSize: "11px",
                    color: "var(--color-text-muted)",
                    fontWeight: 600,
                  }}
                >
                  TAHUN ANGKATAN
                </div>
                <div
                  style={{
                    fontSize: "13px",
                    fontWeight: 700,
                    marginTop: "2px",
                  }}
                >
                  {currentProfile.cohortYear}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 2: PORTOFOLIO & SIMPANAN */}
      {activeTabSub === "portfolio" && (
        <div>
          {/* 1. Sertifikat & Prestasi Section */}
          <div style={{ marginBottom: "32px" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: "14px",
              }}
            >
              <div>
                <h3
                  style={{
                    fontSize: "18px",
                    fontWeight: 800,
                    color: "var(--color-text-primary)",
                  }}
                >
                  Sertifikat & Portofolio Karya
                </h3>
                <p
                  style={{
                    fontSize: "12.5px",
                    color: "var(--color-text-secondary)",
                    marginTop: "2px",
                  }}
                >
                  Bukti kompetensi resmi dan penghargaan lomba yang memperkuat
                  skor rekomendasi tim
                </p>
              </div>
              <span className="badge badge-sky" style={{ fontWeight: 700 }}>
                {portfolioItems.length} Berkas
              </span>
            </div>

            {portfolioItems.length === 0 ? (
              <div
                className="tm-card tm-card-blue-stroke"
                style={{
                  padding: "36px",
                  textAlign: "center",
                  backgroundColor: "#FFFFFF",
                }}
              >
                <Award
                  size={36}
                  color="var(--color-text-muted)"
                  style={{ margin: "0 auto 8px" }}
                />
                <h4 style={{ fontSize: "15px", fontWeight: 700 }}>
                  Belum Ada Sertifikat Ditambahkan
                </h4>
                <p
                  style={{
                    fontSize: "13px",
                    color: "var(--color-text-secondary)",
                    marginTop: "4px",
                  }}
                >
                  Gunakan tombol Edit Profil untuk mengunggah sertifikat dan
                  bukti portofolio Anda.
                </p>
              </div>
            ) : (
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
                  gap: "16px",
                }}
              >
                {portfolioItems.map((item) => (
                  <div
                    key={item.id}
                    className="tm-card tm-card-interactive tm-card-blue-stroke"
                    style={{
                      backgroundColor: "#FFFFFF",
                      overflow: "hidden",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      cursor: "pointer",
                    }}
                    onClick={() => setSelectedPortfolioItem(item)}
                  >
                    <div>
                      {/* Thumbnail Banner */}
                      <div
                        style={{
                          height: "140px",
                          backgroundColor: "#F1F5F9",
                          position: "relative",
                        }}
                      >
                        <img
                          src={item.imageUrl}
                          alt={item.title}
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

                        <div
                          style={{
                            position: "absolute",
                            bottom: "8px",
                            left: "10px",
                            color: "#FFFFFF",
                            fontSize: "11px",
                            fontWeight: 600,
                            display: "flex",
                            alignItems: "center",
                            gap: "4px",
                          }}
                        >
                          <Calendar size={12} />
                          <span>{item.date || "Terverifikasi"}</span>
                        </div>
                      </div>

                      {/* Info */}
                      <div style={{ padding: "16px" }}>
                        <h4
                          style={{
                            fontSize: "15px",
                            fontWeight: 800,
                            color: "var(--color-text-primary)",
                            marginBottom: "6px",
                            lineHeight: 1.35,
                          }}
                        >
                          {item.title}
                        </h4>
                        <p
                          style={{
                            fontSize: "12.5px",
                            color: "var(--color-text-secondary)",
                            lineHeight: 1.5,
                          }}
                        >
                          {item.description}
                        </p>
                      </div>
                    </div>

                    <div
                      style={{
                        padding: "12px 16px",
                        borderTop: "1px solid #F1F5F9",
                        display: "flex",
                        justifyContent: "flex-end",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "12px",
                          fontWeight: 700,
                          color: "var(--color-primary)",
                        }}
                      >
                        Lihat Sertifikat &rarr;
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* 2. Proyek Tersimpan Section */}
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: "14px",
              }}
            >
              <div>
                <h3
                  style={{
                    fontSize: "18px",
                    fontWeight: 800,
                    color: "var(--color-text-primary)",
                  }}
                >
                  Lowongan Proyek Tersimpan (Bookmark)
                </h3>
                <p
                  style={{
                    fontSize: "12.5px",
                    color: "var(--color-text-secondary)",
                    marginTop: "2px",
                  }}
                >
                  Daftar lowongan proyek yang Anda simpan untuk dilamar di
                  kemudian hari
                </p>
              </div>
              <span className="badge badge-primary" style={{ fontWeight: 700 }}>
                {myBookmarkedProjects.length} Proyek
              </span>
            </div>

            {myBookmarkedProjects.length === 0 ? (
              <div
                className="tm-card tm-card-blue-stroke"
                style={{
                  padding: "40px",
                  textAlign: "center",
                  backgroundColor: "#FFFFFF",
                }}
              >
                <Bookmark
                  size={36}
                  color="var(--color-text-muted)"
                  style={{ margin: "0 auto 10px" }}
                />
                <h4
                  style={{
                    fontSize: "16px",
                    fontWeight: 800,
                    marginBottom: "6px",
                  }}
                >
                  Belum Ada Lowongan Proyek yang Disimpan
                </h4>
                <p
                  style={{
                    fontSize: "13px",
                    color: "var(--color-text-secondary)",
                    marginBottom: "16px",
                  }}
                >
                  Tekan ikon Bookmark pada kartu proyek di tab Jelajah untuk
                  menyimpannya di sini.
                </p>
                <button
                  onClick={() => setActiveTab("discovery")}
                  className="btn btn-primary btn-sm"
                >
                  <span>Jelajah Proyek Sekarang</span>
                </button>
              </div>
            ) : (
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(330px, 1fr))",
                  gap: "18px",
                }}
              >
                {myBookmarkedProjects.map((p) => (
                  <ProjectCard key={p.id} project={p} />
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Certificate Preview Modal */}
      {selectedPortfolioItem && (
        <div
          className="modal-overlay"
          onClick={() => setSelectedPortfolioItem(null)}
        >
          <div
            className="modal-content"
            style={{ maxWidth: "640px", overflow: "hidden" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              style={{
                position: "relative",
                width: "100%",
                maxHeight: "360px",
                backgroundColor: "#0F172A",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <img
                src={selectedPortfolioItem.imageUrl}
                alt={selectedPortfolioItem.title}
                style={{
                  width: "100%",
                  maxHeight: "360px",
                  objectFit: "contain",
                }}
              />

              <button
                onClick={() => setSelectedPortfolioItem(null)}
                className="btn-icon"
                style={{
                  position: "absolute",
                  top: "12px",
                  right: "12px",
                  backgroundColor: "rgba(0, 0, 0, 0.65)",
                  color: "#FFFFFF",
                  border: "none",
                }}
              >
                <X size={18} />
              </button>
            </div>

            <div style={{ padding: "24px" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  marginBottom: "8px",
                }}
              >
                <span className="badge badge-sky">Sertifikat Resmi</span>
                {selectedPortfolioItem.date && (
                  <span
                    style={{
                      fontSize: "12px",
                      color: "var(--color-text-muted)",
                    }}
                  >
                    Diterbitkan: {selectedPortfolioItem.date}
                  </span>
                )}
              </div>
              <h3
                style={{
                  fontSize: "18px",
                  fontWeight: 800,
                  color: "var(--color-text-primary)",
                  marginBottom: "8px",
                }}
              >
                {selectedPortfolioItem.title}
              </h3>
              <p
                style={{
                  fontSize: "13.5px",
                  color: "var(--color-text-secondary)",
                  lineHeight: 1.6,
                  marginBottom: "20px",
                }}
              >
                {selectedPortfolioItem.description}
              </p>

              {selectedPortfolioItem.link && (
                <a
                  href={selectedPortfolioItem.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                  style={{ width: "100%", justifyContent: "center" }}
                >
                  <ExternalLink size={16} />
                  <span>Buka Kredensial / Tautan Eksternal</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Edit Profile Modal */}
      <EditProfileModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
      />

      <SubmitPortfolioModal
        isOpen={isPortfolioModalOpen}
        onClose={() => setIsPortfolioModalOpen(false)}
      />

      <style>{`
        @media (max-width: 768px) {
          .profile-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};

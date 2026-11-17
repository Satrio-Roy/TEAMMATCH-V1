import React, { useState, useMemo } from "react";
import { useApp } from "../context/AppContext";
import { rankCandidates, defaultCriteria } from "../utils/sawEngine";
import { SawBreakdownModal } from "../components/SawBreakdownModal";
import {
  Sparkles,
  Info,
  Calculator,
  MessageSquare,
  User,
  PlusCircle,
  Layers,
  Send,
  ShieldCheck,
} from "lucide-react";

export const RecommendationsView = () => {
  const {
    currentProfile,
    allProfiles,
    projects,
    setIsProjectFormOpen,
    setEditingProject,
    setSelectedCandidate,
    setInviteCandidateTarget,
    setActiveChatPartnerId,
    setActiveTab,
  } = useApp();

  // Find user's initiated projects
  const myProjects = useMemo(() => {
    return projects.filter((p) => p.ownerId === currentProfile.id);
  }, [projects, currentProfile]);

  // Selected project for SAW calculation
  const [selectedProjectId, setSelectedProjectId] = useState(() => {
    return myProjects.length > 0 ? myProjects[0].id : projects[0]?.id || "";
  });

  // Saw Breakdown Modal target
  const [breakdownTarget, setBreakdownTarget] = useState(null);

  // Active project
  const activeProject =
    projects.find((p) => p.id === selectedProjectId) || projects[0];

  // Candidates to evaluate: everyone except current user and existing project members
  const candidates = useMemo(() => {
    if (!activeProject) return [];
    const memberIds = (activeProject.members || []).map((m) => m.studentId);
    return allProfiles.filter(
      (p) => p.id !== currentProfile.id && !memberIds.includes(p.id),
    );
  }, [allProfiles, activeProject, currentProfile]);

  // Run SAW Algorithm
  const recommendations = useMemo(() => {
    if (!activeProject || candidates.length === 0) return [];
    return rankCandidates(candidates, activeProject);
  }, [candidates, activeProject]);

  const criteriaLabels = {
    skill_match: "Skill",
    interest_match: "Minat",
    study_program_match: "Prodi",
    availability: "Waktu",
    experience: "Portofolio",
    gpa: "IPK",
  };

  const handleChat = (candidateId) => {
    setActiveChatPartnerId(candidateId);
    setActiveTab("chat");
  };

  return (
    <div style={{ padding: "24px 0 60px" }}>
      {/* Top Section */}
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
          <Sparkles size={16} />
          <span>Sistem Pendukung Keputusan (SPK) SAW</span>
        </div>
        <h1
          style={{ fontSize: "26px", fontWeight: 800, letterSpacing: "-0.5px" }}
        >
          Rekomendasi Rekan Tim Terbimbing Algoritma
        </h1>
        <p
          style={{
            fontSize: "13.5px",
            color: "var(--color-text-secondary)",
            marginTop: "2px",
          }}
        >
          Peringkat kandidat dihitung otomatis berdasarkan normalisasi matriks
          keputusan dan bobot kriteria proyek Anda
        </p>
      </div>

      {/* Project Selector Bar */}
      <div
        className="tm-card"
        style={{
          padding: "16px 20px",
          backgroundColor: "#FFFFFF",
          marginBottom: "20px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "12px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            flex: 1,
            minWidth: "280px",
          }}
        >
          <div
            style={{
              width: "36px",
              height: "36px",
              borderRadius: "10px",
              backgroundColor: "var(--color-primary-pale)",
              color: "var(--color-primary)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Layers size={18} />
          </div>
          <div style={{ flex: 1 }}>
            <div
              style={{
                fontSize: "11px",
                color: "var(--color-text-muted)",
                fontWeight: 700,
              }}
            >
              PILIH PROYEK YANG SEDANG DIHITUNG:
            </div>
            {projects.length > 0 ? (
              <select
                value={selectedProjectId}
                onChange={(e) => setSelectedProjectId(e.target.value)}
                style={{
                  width: "100%",
                  border: "none",
                  background: "transparent",
                  fontWeight: 800,
                  fontSize: "15px",
                  color: "var(--color-text-primary)",
                  cursor: "pointer",
                  outline: "none",
                  padding: "2px 0",
                }}
              >
                {projects.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.title} (
                    {p.ownerId === currentProfile.id
                      ? "Inisiasi Saya"
                      : "Proyek Publik"}
                    )
                  </option>
                ))}
              </select>
            ) : (
              <span style={{ fontSize: "13px", fontWeight: 700 }}>
                Belum ada proyek
              </span>
            )}
          </div>
        </div>

        <button
          onClick={() => {
            setEditingProject(null);
            setIsProjectFormOpen(true);
          }}
          className="btn btn-secondary btn-sm"
        >
          <PlusCircle size={15} />
          <span>Buat Proyek Lain</span>
        </button>
      </div>

      {/* Notice Banner: Transparansi Rumus SPK SAW */}
      <div
        style={{
          backgroundColor: "var(--color-primary-pale)",
          border: "1px solid var(--color-primary-light)",
          borderRadius: "16px",
          padding: "16px 20px",
          marginBottom: "24px",
          display: "flex",
          gap: "14px",
        }}
      >
        <div
          style={{
            width: "36px",
            height: "36px",
            borderRadius: "50%",
            backgroundColor: "#DBEAFE",
            color: "var(--color-primary)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <Info size={18} />
        </div>
        <div>
          <h4
            style={{
              fontSize: "14px",
              fontWeight: 800,
              color: "var(--color-primary-dark)",
              marginBottom: "4px",
            }}
          >
            Transparansi Metode SPK Simple Additive Weighting (SAW)
          </h4>
          <p
            style={{
              fontSize: "12.5px",
              color: "var(--color-text-secondary)",
              lineHeight: 1.5,
              marginBottom: "8px",
            }}
          >
            Perhitungan dilakukan secara objektif melalui 2 tahap:{" "}
            <strong>(1) Normalisasi Matriks Benefit</strong> (r<sub>ij</sub> = x
            <sub>ij</sub> / max(x<sub>j</sub>)) dan{" "}
            <strong>(2) Pembobotan Nilai Preferensi</strong> (V<sub>i</sub> = ∑
            w<sub>j</sub> × r<sub>ij</sub>) pada 6 kriteria: Kecocokan Skill
            (C1), Minat/Topik (C2), Program Studi (C3), Ketersediaan Waktu (C4),
            Portofolio/Pengalaman (C5), dan IPK (C6).
          </p>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "8px",
              fontSize: "11.5px",
              fontWeight: 600,
            }}
          >
            {Object.entries(activeProject?.criteriaWeights || {}).map(
              ([k, w]) => (
                <span
                  key={k}
                  style={{
                    padding: "2px 8px",
                    borderRadius: "6px",
                    backgroundColor: "#FFFFFF",
                    color: "var(--color-primary-dark)",
                    border: "1px solid #BFDBFE",
                  }}
                >
                  {criteriaLabels[k] || k}: {Math.round(w * 100)}%
                </span>
              ),
            )}
          </div>
        </div>
      </div>

      {/* Results Ranking Feed */}
      <div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "14px",
          }}
        >
          <h3 style={{ fontSize: "17px", fontWeight: 800 }}>
            Hasil Perankingan Kandidat ({recommendations.length} Mahasiswa)
          </h3>
          <span
            style={{ fontSize: "12.5px", color: "var(--color-text-secondary)" }}
          >
            Skor tertinggi diurutkan di atas
          </span>
        </div>

        {recommendations.length === 0 ? (
          <div
            className="tm-card"
            style={{
              padding: "40px",
              textAlign: "center",
              backgroundColor: "#FFFFFF",
            }}
          >
            <p style={{ color: "var(--color-text-secondary)" }}>
              Tidak ada kandidat lain yang dapat dievaluasi untuk proyek ini.
            </p>
          </div>
        ) : (
          <div
            style={{ display: "flex", flexDirection: "column", gap: "14px" }}
          >
            {recommendations.map((rec, index) => {
              const rank = index + 1;
              const isTop = rank === 1;

              return (
                <div
                  key={rec.student.id}
                  className="tm-card tm-card-interactive tm-card-blue-stroke"
                  style={{
                    padding: "20px",
                    backgroundColor: "#FFFFFF",
                    border: isTop
                      ? "2px solid var(--color-primary)"
                      : "1.5px solid #BFDBFE",
                    boxShadow: isTop
                      ? "0 8px 24px rgba(37, 99, 235, 0.12)"
                      : "var(--shadow-card)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      flexWrap: "wrap",
                      gap: "14px",
                      marginBottom: "14px",
                    }}
                  >
                    {/* Rank Badge & Profile Info */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "14px",
                      }}
                    >
                      <div
                        style={{
                          width: "44px",
                          height: "44px",
                          borderRadius: "14px",
                          backgroundColor: isTop
                            ? "var(--color-primary)"
                            : "var(--color-surface-variant)",
                          color: isTop
                            ? "#FFFFFF"
                            : "var(--color-text-primary)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: "18px",
                          fontWeight: 900,
                          flexShrink: 0,
                        }}
                      >
                        #{rank}
                      </div>

                      <div>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                          }}
                        >
                          <h4
                            style={{
                              fontSize: "16.5px",
                              fontWeight: 800,
                              color: "var(--color-text-primary)",
                            }}
                          >
                            {rec.student.fullName}
                          </h4>
                          {rec.student.portfolioVerification?.status === "verified" && (
                            <span
                              className="badge"
                              title="Portofolio telah diverifikasi oleh Dosen PJBL"
                              style={{
                                backgroundColor: "#DCFCE7",
                                color: "#166534",
                                border: "1px solid #BBF7D0",
                                fontSize: "10.5px",
                                fontWeight: 800,
                                display: "inline-flex",
                                alignItems: "center",
                                gap: "3px",
                              }}
                            >
                              <ShieldCheck size={11} />
                              <span>Portofolio ACC</span>
                            </span>
                          )}
                          {isTop && (
                            <span
                              className="badge badge-success"
                              style={{ fontSize: "10.5px" }}
                            >
                              Rekomendasi Utama
                            </span>
                          )}
                        </div>

                        <div
                          style={{
                            fontSize: "12px",
                            color: "var(--color-text-secondary)",
                            marginTop: "2px",
                          }}
                        >
                          {rec.student.studyProgram} • Angkatan{" "}
                          {rec.student.cohortYear} • IPK{" "}
                          {rec.student.gpa.toFixed(2)} •{" "}
                          {rec.student.availability}
                        </div>
                      </div>
                    </div>

                    {/* Percentage Score Badge */}
                    <div
                      style={{
                        padding: "8px 16px",
                        borderRadius: "var(--radius-pill)",
                        backgroundColor: isTop
                          ? "var(--color-primary-pale)"
                          : "var(--color-surface-variant)",
                        border: `1.5px solid ${isTop ? "var(--color-primary-light)" : "var(--color-border)"}`,
                        textAlign: "right",
                      }}
                    >
                      <div
                        style={{
                          fontSize: "20px",
                          fontWeight: 900,
                          color: "var(--color-primary-dark)",
                          lineHeight: 1,
                        }}
                      >
                        {rec.matchPercentage}%
                      </div>
                      <div
                        style={{
                          fontSize: "10.5px",
                          fontWeight: 600,
                          color: "var(--color-text-muted)",
                        }}
                      >
                        Kecocokan Total
                      </div>
                    </div>
                  </div>

                  {/* Contributions Progress Bars */}
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns:
                        "repeat(auto-fit, minmax(130px, 1fr))",
                      gap: "8px",
                      backgroundColor: "var(--color-surface-variant)",
                      borderRadius: "12px",
                      padding: "12px",
                      marginBottom: "14px",
                    }}
                  >
                    {defaultCriteria.map((c) => {
                      const contrib = rec.criterionContributions[c.key] || 0;
                      const weight =
                        activeProject.criteriaWeights?.[c.key] || c.weight;
                      const ratio =
                        weight > 0
                          ? Math.min(100, Math.round((contrib / weight) * 100))
                          : 0;

                      return (
                        <div key={c.key}>
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              fontSize: "11px",
                              marginBottom: "3px",
                            }}
                          >
                            <span
                              style={{
                                color: "var(--color-text-secondary)",
                                fontWeight: 600,
                              }}
                            >
                              {criteriaLabels[c.key]}
                            </span>
                            <span
                              style={{
                                fontWeight: 700,
                                color: "var(--color-primary)",
                              }}
                            >
                              {ratio}%
                            </span>
                          </div>
                          <div
                            style={{
                              height: "4px",
                              backgroundColor: "#E2E8F0",
                              borderRadius: "999px",
                              overflow: "hidden",
                            }}
                          >
                            <div
                              style={{
                                height: "100%",
                                width: `${ratio}%`,
                                backgroundColor: "var(--color-primary)",
                                borderRadius: "999px",
                              }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Matched Skills & Action Buttons */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      flexWrap: "wrap",
                      gap: "10px",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                        flexWrap: "wrap",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "11.5px",
                          color: "var(--color-text-muted)",
                          fontWeight: 600,
                        }}
                      >
                        Skill Cocok:
                      </span>
                      {rec.matchedSkills.length > 0 ? (
                        rec.matchedSkills.map((s, i) => (
                          <span
                            key={i}
                            className="badge badge-sky"
                            style={{ fontSize: "11px" }}
                          >
                            {s}
                          </span>
                        ))
                      ) : (
                        <span
                          style={{
                            fontSize: "11.5px",
                            color: "var(--color-text-muted)",
                          }}
                        >
                          Belum ada overlap langsung
                        </span>
                      )}
                    </div>

                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                      }}
                    >
                      <button
                        onClick={() => setBreakdownTarget(rec)}
                        className="btn btn-outline btn-sm"
                        title="Lihat rincian rumus & matriks SAW"
                      >
                        <Calculator size={14} />
                        <span>Rincian Skor SAW</span>
                      </button>

                      <button
                        onClick={() => setSelectedCandidate(rec.student)}
                        className="btn btn-outline btn-sm"
                      >
                        <User size={14} />
                        <span>Profil</span>
                      </button>

                      <button
                        onClick={() => handleChat(rec.student.id)}
                        className="btn btn-outline btn-sm"
                      >
                        <MessageSquare size={14} />
                        <span>Chat</span>
                      </button>

                      <button
                        onClick={() =>
                          setInviteCandidateTarget({
                            candidate: rec.student,
                            project: activeProject,
                          })
                        }
                        className="btn btn-primary btn-sm"
                        title="Undang mahasiswa ini ke proyek Anda"
                      >
                        <Send size={14} />
                        <span>Undang</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Mathematical Breakdown Dialog */}
      {breakdownTarget && activeProject && (
        <SawBreakdownModal
          result={breakdownTarget}
          project={activeProject}
          onClose={() => setBreakdownTarget(null)}
        />
      )}
    </div>
  );
};

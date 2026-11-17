import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { ProjectSawModal } from "../components/ProjectSawModal";
import {
  FolderKanban,
  PlusCircle,
  Users,
  MessageSquare,
  Lock,
  Unlock,
  Trash2,
  Edit,
  ArrowRight,
  Eye,
  Calendar,
  Award,
  Sparkles,
} from "lucide-react";

export const MyProjectsView = () => {
  const {
    projects,
    currentProfile,
    allProfiles,
    joinRequests,
    updateProject,
    deleteProject,
    setIsProjectFormOpen,
    setEditingProject,
    setSelectedProjectId,
    setActiveChatPartnerId,
    setActiveTab,
  } = useApp();

  const [activeTab, setActiveTabLocal] = useState("owned");
  const [deletingProjectId, setDeletingProjectId] = useState(null);
  const [sawTargetProject, setSawTargetProject] = useState(null);

  // 1. Inisiasi Saya (Projects owned by current student)
  const myInitiatedProjects = projects.filter(
    (p) => p.ownerId === currentProfile.id,
  );

  // 2. Proyek yang Diikuti (Projects where current student is an active member, but not owner)
  const joinedProjects = projects.filter(
    (p) =>
      p.ownerId !== currentProfile.id &&
      p.members &&
      p.members.some((m) => m.studentId === currentProfile.id),
  );

  const handleOpenEdit = (project) => {
    setEditingProject(project);
    setIsProjectFormOpen(true);
  };

  const handleToggleProjectStatus = (project) => {
    const nextStatus = project.status === "open" ? "closed" : "open";
    updateProject(project.id, { status: nextStatus });
  };

  const handleConfirmDelete = () => {
    if (deletingProjectId) {
      deleteProject(deletingProjectId);
      setDeletingProjectId(null);
    }
  };

  const handleChat = (targetStudentId) => {
    setActiveChatPartnerId(targetStudentId);
    setActiveTab("chat");
  };

  return (
    <div style={{ padding: "24px 0 60px" }}>
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "20px",
          flexWrap: "wrap",
          gap: "12px",
        }}
      >
        <div>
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
            <FolderKanban size={16} />
            <span>Manajemen Portofolio & Proyek</span>
          </div>
          <h1
            style={{
              fontSize: "26px",
              fontWeight: 800,
              letterSpacing: "-0.5px",
            }}
          >
            Proyek Saya
          </h1>
          <p
            style={{
              fontSize: "13.5px",
              color: "var(--color-text-secondary)",
              marginTop: "2px",
            }}
          >
            Kelola lowongan proyek yang Anda inisiasi dan pantau proyek tim yang
            sedang Anda ikuti.
          </p>
        </div>

        <button
          onClick={() => {
            setEditingProject(null);
            setIsProjectFormOpen(true);
          }}
          className="btn btn-primary btn-sm"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            padding: "10px 18px",
            fontWeight: 700,
          }}
        >
          <PlusCircle size={16} />
          <span>Buat Proyek Baru</span>
        </button>
      </div>

      {/* Segmented TabBar (Sinkron 100% dengan my_projects_screen.dart Mobile) */}
      <div
        style={{
          display: "flex",
          gap: "8px",
          padding: "4px",
          backgroundColor: "var(--color-surface)",
          borderRadius: "16px",
          border: "1px solid var(--color-border)",
          marginBottom: "22px",
          maxWidth: "520px",
          boxShadow: "var(--shadow-subtle)",
        }}
      >
        <button
          onClick={() => setActiveTabLocal("owned")}
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
            padding: "9px 16px",
            borderRadius: "12px",
            border:
              activeTab === "owned"
                ? "1px solid var(--color-primary-light)"
                : "1px solid transparent",
            backgroundColor:
              activeTab === "owned"
                ? "var(--color-primary-pale)"
                : "transparent",
            color:
              activeTab === "owned"
                ? "var(--color-primary)"
                : "var(--color-text-secondary)",
            fontWeight: activeTab === "owned" ? 700 : 500,
            fontSize: "13.5px",
            cursor: "pointer",
            transition: "all 0.16s ease",
          }}
        >
          <FolderKanban size={16} />
          <span>Inisiasi Saya ({myInitiatedProjects.length})</span>
        </button>

        <button
          onClick={() => setActiveTabLocal("joined")}
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
            padding: "9px 16px",
            borderRadius: "12px",
            border:
              activeTab === "joined"
                ? "1px solid var(--color-primary-light)"
                : "1px solid transparent",
            backgroundColor:
              activeTab === "joined"
                ? "var(--color-primary-pale)"
                : "transparent",
            color:
              activeTab === "joined"
                ? "var(--color-primary)"
                : "var(--color-text-secondary)",
            fontWeight: activeTab === "joined" ? 700 : 500,
            fontSize: "13.5px",
            cursor: "pointer",
            transition: "all 0.16s ease",
          }}
        >
          <Users size={16} />
          <span>Proyek yang Diikuti ({joinedProjects.length})</span>
        </button>
      </div>

      {/* TAB 1: Inisiasi Saya (Sinkron dengan _buildOwnedProjectsTab Mobile) */}
      {activeTab === "owned" && (
        <div>
          {myInitiatedProjects.length === 0 ? (
            <div
              className="tm-card"
              style={{
                padding: "48px",
                textAlign: "center",
                backgroundColor: "#FFFFFF",
              }}
            >
              <div
                style={{
                  width: "54px",
                  height: "54px",
                  borderRadius: "50%",
                  backgroundColor: "var(--color-primary-light)",
                  color: "var(--color-primary)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 16px",
                }}
              >
                <FolderKanban size={26} />
              </div>
              <h3
                style={{
                  fontSize: "18px",
                  fontWeight: 800,
                  marginBottom: "6px",
                }}
              >
                Belum Ada Proyek Inisiasi
              </h3>
              <p
                style={{
                  fontSize: "13px",
                  color: "var(--color-text-secondary)",
                  maxWidth: "420px",
                  margin: "0 auto 20px",
                }}
              >
                Anda belum membuat lowongan proyek PJBL. Inisiasi proyek baru
                dan rekrut rekan tim yang kompeten.
              </p>
              <button
                onClick={() => {
                  setEditingProject(null);
                  setIsProjectFormOpen(true);
                }}
                className="btn btn-primary btn-sm"
              >
                Buat Proyek Baru
              </button>
            </div>
          ) : (
            <div
              style={{ display: "flex", flexDirection: "column", gap: "16px" }}
            >
              {myInitiatedProjects.map((p) => {
                const pendingApplicants = joinRequests.filter(
                  (r) => r.projectId === p.id && r.status === "pending",
                );
                const isOpen = p.status === "open";
                const members = p.members || [];

                return (
                  <div
                    key={p.id}
                    className="tm-card"
                    style={{
                      padding: "22px",
                      backgroundColor: "#FFFFFF",
                      border: "1px solid var(--color-border)",
                      borderRadius: "16px",
                    }}
                  >
                    {/* Category & Status Badges */}
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: "12px",
                      }}
                    >
                      <span className="badge badge-primary">{p.category}</span>
                      <span
                        style={{
                          padding: "4px 10px",
                          borderRadius: "8px",
                          fontSize: "12px",
                          fontWeight: 700,
                          backgroundColor: isOpen ? "#E8F5E9" : "#FFEBEE",
                          color: isOpen ? "#2E7D32" : "#C62828",
                        }}
                      >
                        {isOpen ? "Buka" : "Tutup"}
                      </span>
                    </div>

                    {/* Title */}
                    <h3
                      onClick={() => setSelectedProjectId(p.id)}
                      style={{
                        fontSize: "18px",
                        fontWeight: 800,
                        color: "var(--color-text-primary)",
                        marginBottom: "8px",
                        cursor: "pointer",
                        letterSpacing: "-0.3px",
                      }}
                    >
                      {p.title}
                    </h3>

                    {/* Slots & Deadline Row */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "16px",
                        marginBottom: "14px",
                        flexWrap: "wrap",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "6px",
                          fontSize: "13px",
                          color: "var(--color-text-secondary)",
                          fontWeight: 600,
                        }}
                      >
                        <Users size={16} color="var(--color-text-muted)" />
                        <span>
                          {p.filledSlots}/{p.memberSlots} Anggota Terisi
                        </span>
                      </div>

                      {p.deadline && (
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "6px",
                            fontSize: "13px",
                            color: "var(--color-text-muted)",
                          }}
                        >
                          <Calendar size={16} />
                          <span>Deadline: {p.deadline}</span>
                        </div>
                      )}
                    </div>

                    {/* Members Joined Box (Kotak Anggota Tim Bergabung) */}
                    <div
                      style={{
                        padding: "12px 14px",
                        backgroundColor: "var(--color-surface-variant)",
                        borderRadius: "10px",
                        border: "1px solid rgba(226, 232, 240, 0.8)",
                        marginBottom: "14px",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          marginBottom: "8px",
                        }}
                      >
                        <span
                          style={{
                            fontSize: "12px",
                            fontWeight: 700,
                            color: "var(--color-text-primary)",
                          }}
                        >
                          Anggota Tim Bergabung:
                        </span>
                        <span
                          style={{
                            fontSize: "11px",
                            color: "var(--color-text-muted)",
                          }}
                        >
                          {members.length} Orang
                        </span>
                      </div>

                      {members.length === 0 ? (
                        <p
                          style={{
                            fontSize: "12px",
                            color: "var(--color-text-muted)",
                            fontStyle: "italic",
                            margin: 0,
                          }}
                        >
                          Belum ada anggota tim yang bergabung. Bagikan tautan
                          proyek untuk mengundang rekan.
                        </p>
                      ) : (
                        <div
                          style={{
                            display: "flex",
                            flexWrap: "wrap",
                            gap: "6px",
                          }}
                        >
                          {members.map((m, idx) => (
                            <div
                              key={idx}
                              style={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: "6px",
                                padding: "4px 10px",
                                backgroundColor: "#FFFFFF",
                                border: "1px solid var(--color-border)",
                                borderRadius: "8px",
                                fontSize: "11.5px",
                              }}
                            >
                              <div
                                style={{
                                  width: "20px",
                                  height: "20px",
                                  borderRadius: "50%",
                                  backgroundColor: "var(--color-primary)",
                                  color: "#FFFFFF",
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  fontSize: "10px",
                                  fontWeight: 800,
                                }}
                              >
                                {m.studentName ? m.studentName[0] : "A"}
                              </div>
                              <span
                                style={{
                                  fontWeight: 600,
                                  color: "var(--color-text-primary)",
                                }}
                              >
                                {m.studentName || "Anggota"}
                              </span>
                              <span
                                style={{
                                  color: "var(--color-text-secondary)",
                                  fontSize: "10.5px",
                                }}
                              >
                                ({m.role})
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Pending Applicants Banner Shortcut (Sinkron dengan Mobile) */}
                    {pendingApplicants.length > 0 && (
                      <div
                        onClick={() => setActiveTab("join-requests")}
                        style={{
                          padding: "10px 14px",
                          backgroundColor: "#EFF6FF",
                          border: "1px solid #BFDBFE",
                          borderRadius: "8px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          cursor: "pointer",
                          marginBottom: "14px",
                          transition: "background-color 0.16s ease",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                          }}
                        >
                          <Users size={16} color="var(--color-primary)" />
                          <span
                            style={{
                              fontSize: "12.5px",
                              fontWeight: 700,
                              color: "var(--color-primary)",
                            }}
                          >
                            {pendingApplicants.length} pelamar menunggu respon
                            konfirmasi
                          </span>
                        </div>
                        <ArrowRight size={15} color="var(--color-primary)" />
                      </div>
                    )}

                    {/* Action Buttons Row */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        borderTop: "1px solid var(--color-border-subtle)",
                        paddingTop: "14px",
                        flexWrap: "wrap",
                        gap: "8px",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                          flexWrap: "wrap",
                        }}
                      >
                        <button
                          onClick={() => setSelectedProjectId(p.id)}
                          className="btn btn-outline btn-sm"
                          style={{ fontSize: "12.5px" }}
                        >
                          <Eye size={15} />
                          <span>Detail Proyek</span>
                        </button>

                        <button
                          onClick={() => setSawTargetProject(p)}
                          className="btn btn-primary btn-sm"
                          style={{
                            fontSize: "12.5px",
                            fontWeight: 700,
                            display: "flex",
                            alignItems: "center",
                            gap: "6px",
                          }}
                        >
                          <Sparkles size={14} />
                          <span>Lihat Rekomendasi Anggota (SAW)</span>
                        </button>
                      </div>

                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                        }}
                      >
                        <button
                          onClick={() => handleOpenEdit(p)}
                          className="btn btn-outline btn-sm"
                          style={{ fontSize: "12.5px" }}
                        >
                          <Edit size={14} />
                          <span>Edit</span>
                        </button>

                        <button
                          onClick={() => handleToggleProjectStatus(p)}
                          className="btn btn-outline btn-sm"
                          style={{
                            fontSize: "12.5px",
                            color: isOpen
                              ? "var(--color-warning)"
                              : "var(--color-success)",
                            borderColor: isOpen ? "#FDE68A" : "#BBF7D0",
                          }}
                        >
                          {isOpen ? <Lock size={14} /> : <Unlock size={14} />}
                          <span>
                            {isOpen ? "Tutup Lowongan" : "Buka Lowongan"}
                          </span>
                        </button>

                        <button
                          onClick={() => setDeletingProjectId(p.id)}
                          className="btn btn-danger btn-sm"
                          style={{
                            backgroundColor: "transparent",
                            color: "var(--color-error)",
                            borderColor: "var(--color-error)",
                            fontSize: "12.5px",
                          }}
                        >
                          <Trash2 size={14} />
                          <span>Hapus</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: Proyek yang Diikuti (Sinkron dengan _buildJoinedProjectsTab Mobile) */}
      {activeTab === "joined" && (
        <div>
          {joinedProjects.length === 0 ? (
            <div
              className="tm-card"
              style={{
                padding: "48px",
                textAlign: "center",
                backgroundColor: "#FFFFFF",
              }}
            >
              <div
                style={{
                  width: "54px",
                  height: "54px",
                  borderRadius: "50%",
                  backgroundColor: "var(--color-surface-variant)",
                  color: "var(--color-text-muted)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 16px",
                }}
              >
                <Users size={26} />
              </div>
              <h3
                style={{
                  fontSize: "18px",
                  fontWeight: 800,
                  marginBottom: "6px",
                }}
              >
                Belum Mengikuti Proyek
              </h3>
              <p
                style={{
                  fontSize: "13px",
                  color: "var(--color-text-secondary)",
                  maxWidth: "420px",
                  margin: "0 auto 20px",
                }}
              >
                Anda belum bergabung dalam proyek tim manapun. Cari dan ajukan
                minat bergabung ke proyek yang sesuai di menu Jelajah.
              </p>
              <button
                onClick={() => setActiveTab("discovery")}
                className="btn btn-primary btn-sm"
              >
                Jelajah Lowongan Proyek
              </button>
            </div>
          ) : (
            <div
              style={{ display: "flex", flexDirection: "column", gap: "16px" }}
            >
              {joinedProjects.map((p) => {
                const myMemberEntry = p.members?.find(
                  (m) => m.studentId === currentProfile.id,
                ) || {
                  studentId: currentProfile.id,
                  role: "Anggota Tim",
                  joinedAt: "",
                };

                const ownerProfile = allProfiles.find(
                  (s) => s.id === p.ownerId,
                );
                const otherMembers = (p.members || []).filter(
                  (m) => m.studentId !== currentProfile.id,
                );

                return (
                  <div
                    key={p.id}
                    className="tm-card"
                    style={{
                      padding: "22px",
                      backgroundColor: "#FFFFFF",
                      border: "1px solid var(--color-border)",
                      borderRadius: "16px",
                    }}
                  >
                    {/* Top Row: Category & Anggota Tim Aktif Badge */}
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: "12px",
                      }}
                    >
                      <span className="badge badge-primary">{p.category}</span>
                      <span
                        style={{
                          padding: "4px 10px",
                          borderRadius: "8px",
                          fontSize: "11px",
                          fontWeight: 700,
                          backgroundColor: "#E8F5E9",
                          color: "#2E7D32",
                        }}
                      >
                        Anggota Tim Aktif
                      </span>
                    </div>

                    {/* Project Title */}
                    <h3
                      onClick={() => setSelectedProjectId(p.id)}
                      style={{
                        fontSize: "18px",
                        fontWeight: 800,
                        color: "var(--color-text-primary)",
                        marginBottom: "8px",
                        cursor: "pointer",
                        letterSpacing: "-0.3px",
                      }}
                    >
                      {p.title}
                    </h3>

                    {/* Ketua Proyek Row */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        marginBottom: "14px",
                      }}
                    >
                      <div
                        style={{
                          width: "26px",
                          height: "26px",
                          borderRadius: "50%",
                          backgroundColor: "#DCFCE7",
                          color: "#166534",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontWeight: 700,
                          fontSize: "11px",
                        }}
                      >
                        {ownerProfile?.fullName
                          ? ownerProfile.fullName[0]
                          : "K"}
                      </div>
                      <span
                        style={{
                          fontSize: "13px",
                          color: "var(--color-text-secondary)",
                          fontWeight: 600,
                        }}
                      >
                        Ketua:{" "}
                        <strong>{ownerProfile?.fullName || "Ketua Tim"}</strong>
                      </span>
                    </div>

                    {/* Highlight Peran Pengguna (Peran / Posisi Anda) */}
                    <div
                      style={{
                        padding: "12px 14px",
                        backgroundColor: "#EFF6FF",
                        borderRadius: "10px",
                        border: "1px solid #BFDBFE",
                        display: "flex",
                        alignItems: "center",
                        gap: "12px",
                        marginBottom: "14px",
                      }}
                    >
                      <Award size={22} color="var(--color-primary)" />
                      <div>
                        <div
                          style={{
                            fontSize: "11px",
                            color: "var(--color-text-muted)",
                          }}
                        >
                          Peran / Posisi Anda:
                        </div>
                        <div
                          style={{
                            fontSize: "14px",
                            fontWeight: 800,
                            color: "var(--color-primary)",
                          }}
                        >
                          {myMemberEntry.role}
                        </div>
                      </div>
                    </div>

                    {/* Rekan Tim Lain */}
                    {otherMembers.length > 0 && (
                      <div
                        style={{
                          display: "flex",
                          alignItems: "flex-start",
                          gap: "8px",
                          fontSize: "12.5px",
                          color: "var(--color-text-secondary)",
                          marginBottom: "16px",
                        }}
                      >
                        <Users
                          size={16}
                          color="var(--color-text-muted)"
                          style={{ marginTop: "2px", flexShrink: 0 }}
                        />
                        <div>
                          <span>Rekan Tim: </span>
                          <strong
                            style={{ color: "var(--color-text-primary)" }}
                          >
                            {otherMembers
                              .map(
                                (m) =>
                                  `${m.studentName || "Anggota"} (${m.role})`,
                              )
                              .join(", ")}
                          </strong>
                        </div>
                      </div>
                    )}

                    {/* Action Buttons Row */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        borderTop: "1px solid var(--color-border-subtle)",
                        paddingTop: "14px",
                        flexWrap: "wrap",
                        gap: "8px",
                      }}
                    >
                      <button
                        onClick={() => setSelectedProjectId(p.id)}
                        className="btn btn-outline btn-sm"
                        style={{ fontSize: "12.5px" }}
                      >
                        <Eye size={15} />
                        <span>Detail Proyek</span>
                      </button>

                      {ownerProfile && (
                        <button
                          onClick={() => handleChat(ownerProfile.id)}
                          className="btn btn-primary btn-sm"
                          style={{ fontSize: "12.5px" }}
                        >
                          <MessageSquare size={14} />
                          <span>
                            Chat Ketua Tim (
                            {ownerProfile.fullName.split(" ")[0]})
                          </span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Confirmation Modal for Project Deletion */}
      {deletingProjectId && (
        <div
          className="modal-overlay"
          onClick={() => setDeletingProjectId(null)}
        >
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
            style={{ maxWidth: "440px" }}
          >
            <div style={{ padding: "24px" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  marginBottom: "14px",
                }}
              >
                <div
                  style={{
                    width: "38px",
                    height: "38px",
                    borderRadius: "50%",
                    backgroundColor: "#FEE2E2",
                    color: "#DC2626",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Trash2 size={20} />
                </div>
                <div>
                  <h3 style={{ fontSize: "17px", fontWeight: 800 }}>
                    Hapus Proyek
                  </h3>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "var(--color-text-secondary)",
                    }}
                  >
                    Tindakan ini permanen
                  </p>
                </div>
              </div>

              <p
                style={{
                  fontSize: "13px",
                  color: "var(--color-text-secondary)",
                  marginBottom: "20px",
                  lineHeight: 1.5,
                }}
              >
                Apakah Anda yakin ingin menghapus proyek ini? Seluruh data
                lowongan dan pendaftaran terkait akan dihapus.
              </p>

              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  gap: "10px",
                }}
              >
                <button
                  onClick={() => setDeletingProjectId(null)}
                  className="btn btn-outline btn-sm"
                >
                  Batal
                </button>
                <button
                  onClick={handleConfirmDelete}
                  className="btn btn-danger btn-sm"
                >
                  Ya, Hapus Proyek
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Modal Rekomendasi Anggota SPK SAW Terarah */}
      {sawTargetProject && (
        <ProjectSawModal
          project={sawTargetProject}
          onClose={() => setSawTargetProject(null)}
        />
      )}
    </div>
  );
};

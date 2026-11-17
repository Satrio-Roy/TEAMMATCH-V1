import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { JoinRequestDetailModal } from "../components/JoinRequestDetailModal";
import {
  Users,
  UserPlus,
  MessageSquare,
  X,
  Clock,
  Send,
  AlertCircle,
  Briefcase,
  Info,
  Eye,
} from "lucide-react";

export const JoinRequestsView = () => {
  const {
    projects,
    currentProfile,
    allProfiles,
    joinRequests,
    cancelJoinRequest,
    setSelectedProjectId,
    setActiveChatPartnerId,
    setActiveTab,
  } = useApp();

  const [activeTab, setActiveSubTab] = useState("incoming");
  const [selectedDetailReq, setSelectedDetailReq] = useState(null);

  // Modal dialog states
  const [cancelingReq, setCancelingReq] = useState(null);

  // 1. My Initiated Project IDs
  const myInitiatedProjects = projects.filter(
    (p) => p.ownerId === currentProfile.id,
  );
  const myProjectIds = myInitiatedProjects.map((p) => p.id);

  // 2. Incoming Requests (People applying to MY projects)
  const incomingRequests = joinRequests.filter((r) =>
    myProjectIds.includes(r.projectId),
  );
  const pendingIncomingCount = incomingRequests.filter(
    (r) => r.status === "pending",
  ).length;

  // 3. Outgoing Requests (Current user applying to OTHER projects)
  const outgoingRequests = joinRequests.filter(
    (r) => r.studentId === currentProfile.id,
  );

  const handleOpenCancel = (reqId, projectTitle) => {
    setCancelingReq({ id: reqId, projectTitle });
  };

  const handleConfirmCancel = () => {
    if (!cancelingReq) return;
    cancelJoinRequest(cancelingReq.id);
    setCancelingReq(null);
  };

  const handleChat = (userId) => {
    setActiveChatPartnerId(userId);
    setActiveTab("chat");
  };

  return (
    <div style={{ padding: "24px 0 60px" }}>
      {/* Header */}
      <div style={{ marginBottom: "22px" }}>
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
          <Users size={16} />
          <span>Kolaborasi Tim PJBL</span>
        </div>
        <h1
          style={{ fontSize: "26px", fontWeight: 800, letterSpacing: "-0.5px" }}
        >
          Permintaan Bergabung
        </h1>
        <p
          style={{
            fontSize: "13.5px",
            color: "var(--color-text-secondary)",
            marginTop: "2px",
          }}
        >
          Kelola lamaran masuk dari mahasiswa lain untuk proyek Anda dan pantau
          permohonan yang Anda ajukan.
        </p>
      </div>

      {/* Segmented TabBar (Sinkron 1:1 dengan JoinRequestsScreen Mobile) */}
      <div
        style={{
          display: "flex",
          gap: "8px",
          padding: "4px",
          backgroundColor: "var(--color-surface)",
          borderRadius: "16px",
          border: "1px solid var(--color-border)",
          marginBottom: "22px",
          maxWidth: "460px",
          boxShadow: "var(--shadow-subtle)",
        }}
      >
        {/* Tab 1: Permintaan Masuk */}
        <button
          onClick={() => setActiveSubTab("incoming")}
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
            padding: "9px 16px",
            borderRadius: "12px",
            border:
              activeTab === "incoming"
                ? "1px solid var(--color-primary-light)"
                : "1px solid transparent",
            backgroundColor:
              activeTab === "incoming"
                ? "var(--color-primary-pale)"
                : "transparent",
            color:
              activeTab === "incoming"
                ? "var(--color-primary)"
                : "var(--color-text-secondary)",
            fontWeight: activeTab === "incoming" ? 700 : 500,
            fontSize: "13px",
            cursor: "pointer",
            transition: "all 0.16s ease",
          }}
        >
          <UserPlus size={15} />
          <span>Permintaan Masuk</span>
          {pendingIncomingCount > 0 && (
            <span
              style={{
                backgroundColor: "var(--color-primary)",
                color: "#fff",
                borderRadius: "999px",
                fontSize: "10.5px",
                padding: "1px 6px",
                fontWeight: 800,
              }}
            >
              {pendingIncomingCount}
            </span>
          )}
        </button>

        {/* Tab 2: Permintaan Keluar (Identik dengan Mobile: Permintaan Keluar & Amber badge) */}
        <button
          onClick={() => setActiveSubTab("outgoing")}
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
            padding: "9px 16px",
            borderRadius: "12px",
            border:
              activeTab === "outgoing"
                ? "1px solid var(--color-primary-light)"
                : "1px solid transparent",
            backgroundColor:
              activeTab === "outgoing"
                ? "var(--color-primary-pale)"
                : "transparent",
            color:
              activeTab === "outgoing"
                ? "var(--color-primary)"
                : "var(--color-text-secondary)",
            fontWeight: activeTab === "outgoing" ? 700 : 500,
            fontSize: "13px",
            cursor: "pointer",
            transition: "all 0.16s ease",
          }}
        >
          <Send size={15} />
          <span>Permintaan Keluar</span>
          {outgoingRequests.length > 0 && (
            <span
              style={{
                backgroundColor: "#D97706",
                color: "#FFFFFF",
                borderRadius: "999px",
                fontSize: "10.5px",
                padding: "1px 6px",
                fontWeight: 800,
              }}
            >
              {outgoingRequests.length}
            </span>
          )}
        </button>
      </div>

      {/* ========================================================================= */}
      {/* TAB 1: PERMINTAAN MASUK (Mahasiswa lain melamar ke proyek saya)           */}
      {/* ========================================================================= */}
      {activeTab === "incoming" && (
        <div>
          {incomingRequests.length === 0 ? (
            <div
              className="tm-card"
              style={{
                padding: "52px 24px",
                textAlign: "center",
                backgroundColor: "#FFFFFF",
              }}
            >
              <div
                style={{
                  width: "56px",
                  height: "56px",
                  borderRadius: "50%",
                  backgroundColor: "#FEF3C7",
                  color: "#D97706",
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
                Belum Ada Permintaan Masuk
              </h3>
              <p
                style={{
                  fontSize: "13px",
                  color: "var(--color-text-secondary)",
                  maxWidth: "440px",
                  margin: "0 auto 18px",
                  lineHeight: 1.5,
                }}
              >
                Belum ada mahasiswa yang melamar bergabung ke proyek tim yang
                Anda kelola. Daftarnya akan tampil di sini ketika pelamar
                mengajukan posisi keahlian.
              </p>
              <button
                onClick={() => setActiveTab("my-projects")}
                className="btn btn-primary btn-sm"
              >
                Kelola Proyek Saya
              </button>
            </div>
          ) : (
            <div
              style={{ display: "flex", flexDirection: "column", gap: "14px" }}
            >
              {incomingRequests.map((req) => {
                const applicant = allProfiles.find(
                  (p) => p.id === req.studentId,
                );
                const applicantName =
                  applicant?.fullName || "Mahasiswa Pelamar";
                const targetProject = projects.find(
                  (p) => p.id === req.projectId,
                );
                const projectTitle =
                  targetProject?.title || `Proyek #${req.projectId}`;
                const role = req.roleApplied;
                const isPending = req.status === "pending";
                const isAccepted = req.status === "accepted";
                const isRejected = req.status === "rejected";

                return (
                  <div
                    key={req.id}
                    className="tm-card"
                    style={{
                      padding: "20px",
                      backgroundColor: "#FFFFFF",
                      borderRadius: "18px",
                      border: isPending
                        ? "1.2px solid var(--color-primary-light)"
                        : "1px solid var(--color-border)",
                      boxShadow: "var(--shadow-subtle)",
                    }}
                  >
                    {/* Header Row: Circle Icon + Project & Applicant Info + Status Chip */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "14px",
                        marginBottom: "12px",
                      }}
                    >
                      <div
                        style={{
                          width: "42px",
                          height: "42px",
                          borderRadius: "50%",
                          backgroundColor: "#FEF3C7",
                          color: "#D97706",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        <UserPlus size={20} />
                      </div>

                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div
                          style={{
                            fontSize: "14.5px",
                            fontWeight: 700,
                            color: "var(--color-text-primary)",
                            lineHeight: 1.3,
                            marginBottom: "4px",
                          }}
                        >
                          {projectTitle}
                        </div>
                        <div
                          style={{
                            fontSize: "13px",
                            fontWeight: 600,
                            color: "var(--color-primary)",
                            marginBottom: "2px",
                          }}
                        >
                          Pelamar: {applicantName}
                        </div>
                        <div
                          style={{
                            fontSize: "12px",
                            color: "var(--color-text-secondary)",
                          }}
                        >
                          Role dilamar: {role}
                        </div>
                      </div>

                      {/* Status Chip */}
                      <div>
                        {isPending && (
                          <span
                            style={{
                              padding: "4px 10px",
                              borderRadius: "8px",
                              backgroundColor: "#FEF3C7",
                              color: "#92400E",
                              fontSize: "11px",
                              fontWeight: 700,
                              display: "inline-block",
                            }}
                          >
                            Menunggu Tanggapan
                          </span>
                        )}
                        {isAccepted && (
                          <span
                            style={{
                              padding: "4px 10px",
                              borderRadius: "8px",
                              backgroundColor: "rgba(22, 163, 74, 0.12)",
                              color: "var(--color-success)",
                              fontSize: "11px",
                              fontWeight: 700,
                              display: "inline-block",
                            }}
                          >
                            Diterima
                          </span>
                        )}
                        {isRejected && (
                          <span
                            style={{
                              padding: "4px 10px",
                              borderRadius: "8px",
                              backgroundColor: "rgba(220, 38, 38, 0.12)",
                              color: "var(--color-error)",
                              fontSize: "11px",
                              fontWeight: 700,
                              display: "inline-block",
                            }}
                          >
                            Ditolak
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Request Date */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                        fontSize: "11.5px",
                        color: "var(--color-text-muted)",
                        marginBottom: "10px",
                      }}
                    >
                      <Clock size={13} />
                      <span>Diajukan {req.createdAt}</span>
                    </div>

                    {/* Applicant Message */}
                    {req.message && (
                      <div
                        style={{
                          width: "100%",
                          padding: "12px 14px",
                          borderRadius: "10px",
                          backgroundColor: "var(--color-background)",
                          border: "1px solid var(--color-border)",
                          fontSize: "12.5px",
                          fontStyle: "italic",
                          color: "var(--color-text-primary)",
                          lineHeight: 1.45,
                          marginBottom: "12px",
                        }}
                      >
                        "{req.message}"
                      </div>
                    )}

                    {/* Response Note (if responded with note) */}
                    {req.responseNote && (
                      <div
                        style={{
                          padding: "10px 12px",
                          borderRadius: "10px",
                          backgroundColor: isRejected
                            ? "rgba(220, 38, 38, 0.08)"
                            : "rgba(22, 163, 74, 0.08)",
                          border: isRejected
                            ? "1px solid rgba(220, 38, 38, 0.25)"
                            : "1px solid rgba(22, 163, 74, 0.25)",
                          fontSize: "12px",
                          color: isRejected
                            ? "var(--color-error)"
                            : "var(--color-success)",
                          marginBottom: "12px",
                        }}
                      >
                        <strong>Catatan:</strong> {req.responseNote}
                      </div>
                    )}

                    {/* Tombol Tunggal: Lihat Detail Permintaan Masuk (Aksi lain di dalam modal detail) */}
                    <div
                      style={{
                        borderTop: "1px solid var(--color-border-subtle)",
                        paddingTop: "14px",
                      }}
                    >
                      <button
                        onClick={() => setSelectedDetailReq(req)}
                        className="btn btn-primary btn-sm"
                        style={{
                          width: "100%",
                          justifyContent: "center",
                          fontWeight: 700,
                          gap: "6px",
                        }}
                      >
                        <Eye size={15} />
                        <span>Lihat Detail Permintaan</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 2: PERMINTAAN KELUAR (Lamaran yang Saya Ajukan ke Proyek Lain)        */}
      {/* ========================================================================= */}
      {activeTab === "outgoing" && (
        <div>
          {outgoingRequests.length === 0 ? (
            <div
              className="tm-card"
              style={{
                padding: "52px 24px",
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
                <Send size={26} />
              </div>
              <h3
                style={{
                  fontSize: "18px",
                  fontWeight: 800,
                  marginBottom: "6px",
                }}
              >
                Belum Ada Permintaan Keluar
              </h3>
              <p
                style={{
                  fontSize: "13px",
                  color: "var(--color-text-secondary)",
                  maxWidth: "440px",
                  margin: "0 auto 18px",
                  lineHeight: 1.5,
                }}
              >
                Anda belum mengajukan lamaran ke proyek manapun. Temukan proyek
                menarik di Jelajah Proyek dan ajukan peran yang sesuai dengan
                keahlian Anda!
              </p>
              <button
                onClick={() => setActiveTab("discovery")}
                className="btn btn-primary btn-sm"
              >
                Jelajah Proyek
              </button>
            </div>
          ) : (
            <div
              style={{ display: "flex", flexDirection: "column", gap: "14px" }}
            >
              {outgoingRequests.map((req) => {
                const targetProject = projects.find(
                  (p) => p.id === req.projectId,
                );
                const projectTitle =
                  targetProject?.title || `Proyek #${req.projectId}`;
                const ownerId = targetProject?.ownerId || "student-2";
                const role = req.roleApplied;
                const isPending = req.status === "pending";
                const isAccepted = req.status === "accepted";
                const isRejected = req.status === "rejected";
                const isCancelled = req.status === "cancelled";

                return (
                  <div
                    key={req.id}
                    className="tm-card"
                    style={{
                      padding: "20px",
                      backgroundColor: "#FFFFFF",
                      borderRadius: "18px",
                      border: "1px solid var(--color-border)",
                      boxShadow: "var(--shadow-subtle)",
                    }}
                  >
                    {/* Header Row: Circle Icon + Project & Role Info + Status Chip */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "14px",
                        marginBottom: "12px",
                      }}
                    >
                      <div
                        style={{
                          width: "42px",
                          height: "42px",
                          borderRadius: "50%",
                          backgroundColor: "#EFF6FF",
                          color: "#2563EB",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        <Briefcase size={20} />
                      </div>

                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div
                          onClick={() => setSelectedProjectId(req.projectId)}
                          style={{
                            fontSize: "14.5px",
                            fontWeight: 700,
                            color: "var(--color-text-primary)",
                            lineHeight: 1.3,
                            marginBottom: "4px",
                            cursor: "pointer",
                          }}
                        >
                          {projectTitle}
                        </div>
                        <div
                          style={{
                            fontSize: "13px",
                            fontWeight: 600,
                            color: "var(--color-primary)",
                          }}
                        >
                          Role yang diajukan: {role}
                        </div>
                      </div>

                      {/* Status Chip */}
                      <div>
                        {isPending && (
                          <span
                            style={{
                              padding: "4px 10px",
                              borderRadius: "8px",
                              backgroundColor: "#FEF3C7",
                              color: "#92400E",
                              fontSize: "11px",
                              fontWeight: 700,
                              display: "inline-block",
                            }}
                          >
                            Menunggu Respon
                          </span>
                        )}
                        {isAccepted && (
                          <span
                            style={{
                              padding: "4px 10px",
                              borderRadius: "8px",
                              backgroundColor: "rgba(22, 163, 74, 0.12)",
                              color: "var(--color-success)",
                              fontSize: "11px",
                              fontWeight: 700,
                              display: "inline-block",
                            }}
                          >
                            Diterima
                          </span>
                        )}
                        {isRejected && (
                          <span
                            style={{
                              padding: "4px 10px",
                              borderRadius: "8px",
                              backgroundColor: "rgba(220, 38, 38, 0.12)",
                              color: "var(--color-error)",
                              fontSize: "11px",
                              fontWeight: 700,
                              display: "inline-block",
                            }}
                          >
                            Ditolak
                          </span>
                        )}
                        {isCancelled && (
                          <span
                            style={{
                              padding: "4px 10px",
                              borderRadius: "8px",
                              backgroundColor: "rgba(100, 116, 139, 0.12)",
                              color: "var(--color-text-muted)",
                              fontSize: "11px",
                              fontWeight: 700,
                              display: "inline-block",
                            }}
                          >
                            Dibatalkan
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Date */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                        fontSize: "11.5px",
                        color: "var(--color-text-muted)",
                        marginBottom: "10px",
                      }}
                    >
                      <Clock size={13} />
                      <span>Diajukan {req.createdAt}</span>
                    </div>

                    {/* Motivation Message */}
                    {req.message && (
                      <div
                        style={{
                          width: "100%",
                          padding: "12px 14px",
                          borderRadius: "10px",
                          backgroundColor: "var(--color-surface-variant)",
                          border: "1px solid var(--color-border)",
                          fontSize: "12.5px",
                          color: "var(--color-text-primary)",
                          lineHeight: 1.45,
                          marginBottom: "12px",
                        }}
                      >
                        <div
                          style={{
                            fontSize: "11px",
                            fontWeight: 700,
                            color: "var(--color-text-muted)",
                            marginBottom: "3px",
                            textTransform: "uppercase",
                          }}
                        >
                          Pesan Motivasi Anda:
                        </div>
                        "{req.message}"
                      </div>
                    )}

                    {/* Rejection Reason Callout if Rejected (Identik Mobile) */}
                    {isRejected && (
                      <div
                        style={{
                          padding: "12px 14px",
                          borderRadius: "12px",
                          backgroundColor: "rgba(220, 38, 38, 0.08)",
                          border: "1px solid rgba(220, 38, 38, 0.3)",
                          display: "flex",
                          alignItems: "flex-start",
                          gap: "10px",
                          marginBottom: "14px",
                        }}
                      >
                        <AlertCircle
                          size={16}
                          color="var(--color-error)"
                          style={{ marginTop: "2px", flexShrink: 0 }}
                        />
                        <div>
                          <div
                            style={{
                              fontSize: "11px",
                              fontWeight: 800,
                              color: "var(--color-error)",
                              marginBottom: "2px",
                            }}
                          >
                            Alasan Ditolak:
                          </div>
                          <div
                            style={{
                              fontSize: "12px",
                              color: "var(--color-text-primary)",
                              lineHeight: 1.4,
                            }}
                          >
                            {req.responseNote ||
                              "Kebutuhan tim proyek telah terpenuhi."}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Action Buttons: Detail Proyek & Chat + Batalkan Permintaan */}
                    <div
                      style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}
                    >
                      <button
                        onClick={() => setSelectedProjectId(req.projectId)}
                        className="btn btn-outline btn-sm"
                        style={{
                          flex: 1,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: "6px",
                          borderColor: "var(--color-border)",
                          color: "var(--color-text-primary)",
                        }}
                      >
                        <Info size={14} />
                        <span>Detail Proyek</span>
                      </button>

                      <button
                        onClick={() => handleChat(ownerId)}
                        className="btn btn-outline btn-sm"
                        style={{
                          flex: 1,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: "6px",
                          borderColor: "var(--color-primary)",
                          color: "var(--color-primary)",
                        }}
                      >
                        <MessageSquare size={14} />
                        <span>Chat</span>
                      </button>

                      {isPending && (
                        <button
                          onClick={() => handleOpenCancel(req.id, projectTitle)}
                          className="btn btn-danger btn-sm"
                          style={{
                            backgroundColor: "transparent",
                            borderColor: "var(--color-error)",
                            color: "var(--color-error)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: "6px",
                          }}
                        >
                          <X size={14} />
                          <span>Batalkan Permintaan</span>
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

      {/* ========================================================================= */}
      {/* DIALOG: Batalkan Permintaan (Sinkron dengan dialog cancel join request)   */}
      {/* ========================================================================= */}
      {cancelingReq && (
        <div className="modal-overlay" onClick={() => setCancelingReq(null)}>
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
                    backgroundColor: "#FEF3C7",
                    color: "#D97706",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <AlertCircle size={22} />
                </div>
                <div>
                  <h3 style={{ fontSize: "17px", fontWeight: 800 }}>
                    Batalkan Permintaan
                  </h3>
                  <div
                    style={{
                      fontSize: "12px",
                      color: "var(--color-text-secondary)",
                    }}
                  >
                    Tarik kembali lamaran yang diajukan
                  </div>
                </div>
              </div>

              <p
                style={{
                  fontSize: "13px",
                  color: "var(--color-text-primary)",
                  lineHeight: 1.5,
                  marginBottom: "22px",
                }}
              >
                Apakah Anda yakin ingin membatalkan permohonan bergabung ke
                proyek <strong>"{cancelingReq.projectTitle}"</strong>?
              </p>

              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  gap: "10px",
                }}
              >
                <button
                  onClick={() => setCancelingReq(null)}
                  className="btn btn-outline btn-sm"
                >
                  Batal
                </button>
                <button
                  onClick={handleConfirmCancel}
                  className="btn btn-danger btn-sm"
                  style={{
                    backgroundColor: "var(--color-error)",
                    color: "#FFFFFF",
                  }}
                >
                  Ya, Batalkan
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Modal Detail Permintaan Bergabung (Sinkron 1:1 dengan Android) */}
      {selectedDetailReq && (
        <JoinRequestDetailModal
          request={selectedDetailReq}
          onClose={() => setSelectedDetailReq(null)}
        />
      )}
    </div>
  );
};

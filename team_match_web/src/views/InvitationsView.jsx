import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { InvitationDetailModal } from "../components/InvitationDetailModal";
import {
  Mail,
  X,
  MessageSquare,
  Inbox,
  Send,
  Clock,
  User,
  Info,
  AlertTriangle,
  Eye,
} from "lucide-react";

export const InvitationsView = () => {
  const {
    invitations,
    currentProfile,
    allProfiles,
    cancelInvitation,
    setActiveChatPartnerId,
    setActiveTab,
    setSelectedProjectId,
  } = useApp();

  const [activeSubTab, setActiveSubTab] = useState("incoming");
  const [selectedDetailInv, setSelectedDetailInv] = useState(null);

  // Confirmation Modals State
  const [cancelDialogInv, setCancelDialogInv] = useState(null);

  // 1. Incoming Invitations (Undangan yang masuk ke akun mahasiswa aktif)
  const incomingInvitations = invitations.filter(
    (inv) => inv.invitedStudentId === currentProfile.id,
  );
  const pendingIncomingCount = incomingInvitations.filter(
    (inv) => inv.status === "pending",
  ).length;

  // 2. Sent Invitations (Undangan yang dikirim oleh mahasiswa aktif ke mahasiswa lain)
  const sentInvitations = invitations.filter(
    (inv) => inv.inviterStudentId === currentProfile.id,
  );

  const handleChat = (targetStudentId) => {
    setActiveChatPartnerId(targetStudentId);
    setActiveTab("chat");
  };

  const handleConfirmCancel = () => {
    if (cancelDialogInv) {
      cancelInvitation(cancelDialogInv.id);
      setCancelDialogInv(null);
    }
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
          <Mail size={16} />
          <span>Kolaborasi Tim PJBL</span>
        </div>
        <h1
          style={{ fontSize: "26px", fontWeight: 800, letterSpacing: "-0.5px" }}
        >
          Undangan Bergabung
        </h1>
        <p
          style={{
            fontSize: "13.5px",
            color: "var(--color-text-secondary)",
            marginTop: "2px",
          }}
        >
          Kelola tawaran kolaborasi proyek dari mahasiswa lain dan pantau
          undangan yang Anda kirimkan.
        </p>
      </div>

      {/* Segmented TabBar (Sinkron dengan InvitationsScreen Mobile - Pure Blue Theme) */}
      <div
        style={{
          display: "flex",
          gap: "8px",
          padding: "4px",
          backgroundColor: "#FFFFFF",
          borderRadius: "16px",
          border: "1px solid var(--color-border)",
          marginBottom: "20px",
          maxWidth: "460px",
          boxShadow: "var(--shadow-subtle)",
        }}
      >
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
              activeSubTab === "incoming"
                ? "1px solid var(--color-primary-light)"
                : "1px solid transparent",
            backgroundColor:
              activeSubTab === "incoming"
                ? "var(--color-primary-pale)"
                : "transparent",
            color:
              activeSubTab === "incoming"
                ? "var(--color-primary)"
                : "var(--color-text-secondary)",
            fontWeight: activeSubTab === "incoming" ? 700 : 500,
            fontSize: "13px",
            cursor: "pointer",
            transition: "all 0.16s ease",
          }}
        >
          <Inbox size={15} />
          <span>Undangan Masuk</span>
          {pendingIncomingCount > 0 && (
            <span
              style={{
                backgroundColor: "var(--color-primary)",
                color: "#FFFFFF",
                borderRadius: "999px",
                fontSize: "10.5px",
                padding: "2px 7px",
                fontWeight: 800,
              }}
            >
              {pendingIncomingCount}
            </span>
          )}
        </button>

        <button
          onClick={() => setActiveSubTab("sent")}
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
            padding: "9px 16px",
            borderRadius: "12px",
            border:
              activeSubTab === "sent"
                ? "1px solid var(--color-primary-light)"
                : "1px solid transparent",
            backgroundColor:
              activeSubTab === "sent"
                ? "var(--color-primary-pale)"
                : "transparent",
            color:
              activeSubTab === "sent"
                ? "var(--color-primary)"
                : "var(--color-text-secondary)",
            fontWeight: activeSubTab === "sent" ? 700 : 500,
            fontSize: "13px",
            cursor: "pointer",
            transition: "all 0.16s ease",
          }}
        >
          <Send size={15} />
          <span>Undangan Keluar</span>
          {sentInvitations.length > 0 && (
            <span
              style={{
                backgroundColor: "var(--color-secondary)",
                color: "#FFFFFF",
                borderRadius: "999px",
                fontSize: "10.5px",
                padding: "2px 7px",
                fontWeight: 700,
              }}
            >
              {sentInvitations.length}
            </span>
          )}
        </button>
      </div>

      {/* Tab 1: Undangan Masuk */}
      {activeSubTab === "incoming" && (
        <div>
          {incomingInvitations.length === 0 ? (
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
                <Mail size={26} />
              </div>
              <h3
                style={{
                  fontSize: "18px",
                  fontWeight: 800,
                  marginBottom: "6px",
                }}
              >
                Belum Ada Undangan Masuk
              </h3>
              <p
                style={{
                  fontSize: "13px",
                  color: "var(--color-text-secondary)",
                  maxWidth: "420px",
                  margin: "0 auto 20px",
                  lineHeight: 1.5,
                }}
              >
                Anda belum menerima undangan bergabung dari pemilik proyek
                manapun.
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
              style={{ display: "flex", flexDirection: "column", gap: "14px" }}
            >
              {incomingInvitations.map((inv) => {
                const isPending = inv.status === "pending";

                return (
                  <div
                    key={inv.id}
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
                    {/* Header Row: Icon, Project & Role */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "12px",
                        marginBottom: "12px",
                      }}
                    >
                      <div
                        style={{
                          width: "42px",
                          height: "42px",
                          borderRadius: "50%",
                          backgroundColor: "var(--color-primary-pale)",
                          color: "var(--color-primary)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        <Mail size={20} />
                      </div>

                      <div style={{ flex: 1 }}>
                        <h3
                          onClick={() => setSelectedProjectId(inv.projectId)}
                          style={{
                            fontSize: "16px",
                            fontWeight: 800,
                            color: "var(--color-text-primary)",
                            cursor: "pointer",
                            lineHeight: 1.35,
                          }}
                        >
                          {inv.projectTitle}
                        </h3>
                        <div
                          style={{
                            fontSize: "13px",
                            fontWeight: 600,
                            color: "var(--color-primary)",
                            marginTop: "3px",
                          }}
                        >
                          Role ditawarkan: {inv.roleOffered}
                        </div>
                      </div>

                      {/* Status Chip */}
                      <span
                        className={`badge ${
                          inv.status === "accepted"
                            ? "badge-success"
                            : inv.status === "rejected"
                              ? "badge-danger"
                              : "badge-warning"
                        }`}
                        style={{ fontSize: "11.5px", padding: "4px 10px" }}
                      >
                        {inv.status === "accepted"
                          ? "Diterima"
                          : inv.status === "rejected"
                            ? "Ditolak"
                            : "Menunggu Respon"}
                      </span>
                    </div>

                    {/* Inviter Info & Date */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        fontSize: "12px",
                        color: "var(--color-text-muted)",
                        marginBottom: "12px",
                        flexWrap: "wrap",
                        gap: "6px",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "6px",
                        }}
                      >
                        <User size={14} />
                        <span>
                          Pengundang: <strong>{inv.inviterName}</strong> (Ketua
                          Tim)
                        </span>
                      </div>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "5px",
                        }}
                      >
                        <Clock size={13} />
                        <span>{inv.createdAt}</span>
                      </div>
                    </div>

                    {/* Invitation Message Box */}
                    {inv.message && (
                      <div
                        style={{
                          padding: "12px 14px",
                          backgroundColor: "#F8FAFC",
                          borderRadius: "10px",
                          border: "1px solid var(--color-border)",
                          fontSize: "12.5px",
                          fontStyle: "italic",
                          color: "var(--color-text-primary)",
                          lineHeight: 1.45,
                          marginBottom: "12px",
                        }}
                      >
                        "{inv.message}"
                      </div>
                    )}

                    {/* Rejection Reason Box (if declined) */}
                    {inv.status === "rejected" && inv.declineReason && (
                      <div
                        style={{
                          padding: "10px 14px",
                          backgroundColor: "rgba(239, 68, 68, 0.08)",
                          borderRadius: "10px",
                          border: "1px solid rgba(239, 68, 68, 0.25)",
                          fontSize: "12px",
                          color: "var(--color-error)",
                          marginBottom: "12px",
                        }}
                      >
                        <strong>Alasan menolak:</strong> {inv.declineReason}
                      </div>
                    )}

                    {/* Tombol Tunggal: Lihat Detail Undangan (Aksi lain di dalam modal detail) */}
                    <div
                      style={{
                        borderTop: "1px solid var(--color-border-subtle)",
                        paddingTop: "14px",
                      }}
                    >
                      <button
                        onClick={() => setSelectedDetailInv(inv)}
                        className="btn btn-primary btn-sm"
                        style={{
                          width: "100%",
                          justifyContent: "center",
                          fontWeight: 700,
                          gap: "6px",
                        }}
                      >
                        <Eye size={15} />
                        <span>Lihat Detail Undangan</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Tab 2: Undangan Keluar */}
      {activeSubTab === "sent" && (
        <div>
          {sentInvitations.length === 0 ? (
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
                  backgroundColor: "var(--color-surface-variant)",
                  color: "var(--color-text-muted)",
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
                Belum Ada Undangan Keluar
              </h3>
              <p
                style={{
                  fontSize: "13px",
                  color: "var(--color-text-secondary)",
                  maxWidth: "420px",
                  margin: "0 auto 20px",
                  lineHeight: 1.5,
                }}
              >
                Anda belum mengajukan undangan bergabung ke mahasiswa lain untuk
                proyek Anda.
              </p>
              <button
                onClick={() => setActiveTab("recommendations")}
                className="btn btn-primary btn-sm"
              >
                Cari Mahasiswa Rekomendasi
              </button>
            </div>
          ) : (
            <div
              style={{ display: "flex", flexDirection: "column", gap: "14px" }}
            >
              {sentInvitations.map((inv) => {
                const targetStudent = allProfiles.find(
                  (p) => p.id === inv.invitedStudentId,
                );
                const isPending = inv.status === "pending";

                return (
                  <div
                    key={inv.id}
                    className="tm-card"
                    style={{
                      padding: "20px",
                      backgroundColor: "#FFFFFF",
                      borderRadius: "18px",
                      border: "1px solid var(--color-border)",
                      boxShadow: "var(--shadow-subtle)",
                    }}
                  >
                    {/* Header Row */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "12px",
                        marginBottom: "12px",
                      }}
                    >
                      <div
                        style={{
                          width: "42px",
                          height: "42px",
                          borderRadius: "50%",
                          backgroundColor: "var(--color-primary-pale)",
                          color: "var(--color-primary)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        <Send size={20} />
                      </div>

                      <div style={{ flex: 1 }}>
                        <h3
                          onClick={() => setSelectedProjectId(inv.projectId)}
                          style={{
                            fontSize: "16px",
                            fontWeight: 800,
                            color: "var(--color-text-primary)",
                            cursor: "pointer",
                            lineHeight: 1.35,
                          }}
                        >
                          {inv.projectTitle}
                        </h3>
                        <div
                          style={{
                            fontSize: "13px",
                            fontWeight: 600,
                            color: "var(--color-primary)",
                            marginTop: "3px",
                          }}
                        >
                          Posisi Ditawarkan: {inv.roleOffered}
                        </div>
                      </div>

                      <span
                        className={`badge ${
                          inv.status === "accepted"
                            ? "badge-success"
                            : inv.status === "rejected"
                              ? "badge-danger"
                              : "badge-warning"
                        }`}
                        style={{ fontSize: "11.5px", padding: "4px 10px" }}
                      >
                        {inv.status === "accepted"
                          ? "Diterima Kandidat"
                          : inv.status === "rejected"
                            ? "Ditolak Kandidat"
                            : "Menunggu Respon"}
                      </span>
                    </div>

                    {/* Invitee Info & Date */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        fontSize: "12px",
                        color: "var(--color-text-muted)",
                        marginBottom: "12px",
                        flexWrap: "wrap",
                        gap: "6px",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "6px",
                        }}
                      >
                        <User size={14} />
                        <span>
                          Mengundang:{" "}
                          <strong>
                            {targetStudent?.fullName ||
                              inv.invitedStudentName ||
                              "Kandidat"}
                          </strong>{" "}
                          ({targetStudent?.studyProgram || "Mahasiswa"})
                        </span>
                      </div>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "5px",
                        }}
                      >
                        <Clock size={13} />
                        <span>{inv.createdAt}</span>
                      </div>
                    </div>

                    {/* Message Box */}
                    {inv.message && (
                      <div
                        style={{
                          padding: "12px 14px",
                          backgroundColor: "#F8FAFC",
                          borderRadius: "10px",
                          border: "1px solid var(--color-border)",
                          fontSize: "12.5px",
                          fontStyle: "italic",
                          color: "var(--color-text-primary)",
                          lineHeight: 1.45,
                          marginBottom: "12px",
                        }}
                      >
                        "{inv.message}"
                      </div>
                    )}

                    {/* Rejection Note from Candidate if any */}
                    {inv.status === "rejected" && inv.declineReason && (
                      <div
                        style={{
                          padding: "10px 14px",
                          backgroundColor: "rgba(239, 68, 68, 0.08)",
                          borderRadius: "10px",
                          border: "1px solid rgba(239, 68, 68, 0.25)",
                          fontSize: "12px",
                          color: "var(--color-error)",
                          marginBottom: "12px",
                        }}
                      >
                        <strong>Alasan penolakan dari kandidat:</strong>{" "}
                        {inv.declineReason}
                      </div>
                    )}

                    {/* Actions */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "flex-end",
                        gap: "8px",
                        borderTop: "1px solid var(--color-border-subtle)",
                        paddingTop: "12px",
                        flexWrap: "wrap",
                      }}
                    >
                      <button
                        onClick={() => setSelectedDetailInv(inv)}
                        className="btn btn-primary btn-sm"
                        style={{ fontWeight: 700, gap: "6px" }}
                      >
                        <Eye size={14} />
                        <span>Lihat Detail Undangan</span>
                      </button>

                      <button
                        onClick={() => setSelectedProjectId(inv.projectId)}
                        className="btn btn-outline btn-sm"
                      >
                        <Info size={14} />
                        <span>Detail Proyek</span>
                      </button>

                      {targetStudent && (
                        <button
                          onClick={() => handleChat(targetStudent.id)}
                          className="btn btn-outline btn-sm"
                          style={{
                            color: "var(--color-primary)",
                            borderColor: "var(--color-primary-light)",
                          }}
                        >
                          <MessageSquare size={14} />
                          <span>Chat Kandidat</span>
                        </button>
                      )}

                      {isPending && (
                        <button
                          onClick={() => setCancelDialogInv(inv)}
                          className="btn btn-outline btn-sm"
                          style={{
                            color: "var(--color-error)",
                            borderColor: "var(--color-error)",
                          }}
                        >
                          <X size={14} />
                          <span>Batalkan Undangan</span>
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

      {/* Confirmation Dialog: Batalkan Undangan Terkirim */}
      {cancelDialogInv && (
        <div
          className="modal-overlay"
          style={{ zIndex: 1100 }}
          onClick={() => setCancelDialogInv(null)}
        >
          <div
            className="modal-content"
            style={{ maxWidth: "440px", padding: "24px", borderRadius: "20px" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                marginBottom: "12px",
              }}
            >
              <AlertTriangle size={22} color="var(--color-warning)" />
              <h4 style={{ fontSize: "17px", fontWeight: 800 }}>
                Batalkan Undangan
              </h4>
            </div>
            <p
              style={{
                fontSize: "13.5px",
                color: "var(--color-text-secondary)",
                lineHeight: 1.5,
                marginBottom: "20px",
              }}
            >
              Apakah Anda yakin ingin membatalkan undangan ke proyek{" "}
              <strong>"{cancelDialogInv.projectTitle}"</strong>?
            </p>
            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                gap: "10px",
              }}
            >
              <button
                type="button"
                onClick={() => setCancelDialogInv(null)}
                className="btn btn-outline"
              >
                Kembali
              </button>
              <button
                type="button"
                onClick={handleConfirmCancel}
                className="btn btn-danger"
                style={{
                  backgroundColor: "var(--color-error)",
                  borderColor: "var(--color-error)",
                  color: "#FFFFFF",
                }}
              >
                Ya, Batalkan
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Modal Detail Undangan (Sinkron dengan invitation_detail_screen.dart Android) */}
      {selectedDetailInv && (
        <InvitationDetailModal
          invitation={selectedDetailInv}
          onClose={() => setSelectedDetailInv(null)}
        />
      )}
    </div>
  );
};

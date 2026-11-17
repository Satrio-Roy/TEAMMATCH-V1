import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { X, MessageSquare, Check, Clock, ArrowRight } from "lucide-react";

export const InvitationDetailModal = ({ invitation, onClose }) => {
  const {
    currentProfile,
    allProfiles,
    projects,
    respondInvitation,
    cancelInvitation,
    setSelectedProjectId,
    setSelectedCandidate,
    setActiveChatPartnerId,
    setActiveTab,
    showToast,
  } = useApp();

  const [showDeclineReasonModal, setShowDeclineReasonModal] = useState(false);
  const [declineReasonText, setDeclineReasonText] = useState("");
  const [showCancelConfirm, setShowCancelConfirm] = useState(false);

  if (!invitation) return null;

  const isIncoming = invitation.invitedStudentId === currentProfile.id;
  const isPending = invitation.status === "pending";
  const isAccepted = invitation.status === "accepted";
  const isRejected = invitation.status === "rejected";

  // Find inviter or invitee profile
  const otherUserId = isIncoming
    ? invitation.inviterStudentId
    : invitation.invitedStudentId;
  const otherProfile = allProfiles.find((p) => p.id === otherUserId);
  const otherName = isIncoming
    ? invitation.inviterName
    : invitation.invitedStudentName;

  // Find project
  const project = projects.find((p) => p.id === invitation.projectId);

  const handleOpenProfile = () => {
    if (otherProfile) {
      setSelectedCandidate(otherProfile);
    }
  };

  const handleOpenChat = () => {
    onClose();
    setActiveChatPartnerId(otherUserId);
    setActiveTab("chat");
  };

  const handleOpenProject = () => {
    setSelectedProjectId(invitation.projectId);
  };

  const handleAccept = () => {
    respondInvitation(invitation.id, "accepted");
    showToast("Undangan bergabung berhasil diterima!", "success");
    onClose();
  };

  const handleDeclineConfirm = () => {
    respondInvitation(
      invitation.id,
      "rejected",
      declineReasonText.trim() || undefined,
    );
    setShowDeclineReasonModal(false);
    showToast("Undangan telah ditolak.");
    onClose();
  };

  const handleCancelConfirm = () => {
    cancelInvitation(invitation.id);
    setShowCancelConfirm(false);
    showToast("Undangan berhasil dibatalkan.");
    onClose();
  };

  return (
    <>
      <div className="modal-overlay" onClick={onClose} style={{ zIndex: 980 }}>
        <div
          className="modal-content"
          style={{
            maxWidth: "600px",
            maxHeight: "90vh",
            display: "flex",
            flexDirection: "column",
          }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div
            style={{
              padding: "18px 22px",
              borderBottom: "1px solid var(--color-border)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              backgroundColor: "#FFFFFF",
              position: "sticky",
              top: 0,
              zIndex: 10,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <button
                onClick={onClose}
                className="btn-icon"
                style={{ width: "32px", height: "32px" }}
              >
                <X size={18} />
              </button>
              <h3
                style={{
                  fontSize: "17px",
                  fontWeight: 800,
                  color: "var(--color-text-primary)",
                }}
              >
                Detail Undangan Bergabung
              </h3>
            </div>

            <span
              style={{
                padding: "4px 12px",
                borderRadius: "999px",
                fontSize: "11.5px",
                fontWeight: 700,
                backgroundColor: isPending
                  ? "#FEF3C7"
                  : isAccepted
                    ? "#E8F5E9"
                    : "#FFEBEE",
                color: isPending
                  ? "#D97706"
                  : isAccepted
                    ? "#2E7D32"
                    : "#C62828",
              }}
            >
              {isPending
                ? "Menunggu Konfirmasi"
                : isAccepted
                  ? "Diterima"
                  : "Ditolak"}
            </span>
          </div>

          {/* Modal Body */}
          <div style={{ padding: "22px", overflowY: "auto", flex: 1 }}>
            {/* Project Summary Card */}
            <div
              className="tm-card"
              style={{
                padding: "16px",
                backgroundColor: "#FFFFFF",
                borderRadius: "16px",
                border: "1px solid var(--color-border)",
                marginBottom: "16px",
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
                  className="badge badge-primary"
                  style={{ fontSize: "11px", padding: "2px 8px" }}
                >
                  {project?.category || "Proyek PJBL"}
                </span>
                <button
                  onClick={handleOpenProject}
                  style={{
                    border: "none",
                    background: "none",
                    color: "var(--color-primary)",
                    fontSize: "12px",
                    fontWeight: 700,
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: "4px",
                  }}
                >
                  <span>Buka Proyek</span>
                  <ArrowRight size={13} />
                </button>
              </div>

              <h4
                style={{
                  fontSize: "16px",
                  fontWeight: 800,
                  color: "var(--color-text-primary)",
                  marginBottom: "8px",
                }}
              >
                {invitation.projectTitle}
              </h4>

              <div
                style={{ display: "flex", alignItems: "center", gap: "8px" }}
              >
                <span
                  style={{ fontSize: "12px", color: "var(--color-text-muted)" }}
                >
                  Role yang ditawarkan:
                </span>
                <span
                  style={{
                    padding: "3px 10px",
                    backgroundColor: "var(--color-primary-pale)",
                    border: "1px solid var(--color-primary-light)",
                    borderRadius: "8px",
                    fontSize: "12px",
                    fontWeight: 700,
                    color: "var(--color-primary)",
                  }}
                >
                  {invitation.roleOffered}
                </span>
              </div>
            </div>

            {/* Other Person Profile Card */}
            <div
              className="tm-card"
              style={{
                padding: "16px",
                backgroundColor: "#FFFFFF",
                borderRadius: "16px",
                border: "1px solid var(--color-border)",
                marginBottom: "16px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "12px",
              }}
            >
              <div
                style={{ display: "flex", alignItems: "center", gap: "12px" }}
              >
                <div
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "50%",
                    backgroundColor: "var(--color-primary-pale)",
                    color: "var(--color-primary)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: 800,
                    fontSize: "16px",
                    border: "1.5px solid var(--color-primary-light)",
                  }}
                >
                  {otherName ? otherName[0] : "M"}
                </div>
                <div>
                  <div
                    style={{
                      fontSize: "11px",
                      color: "var(--color-text-muted)",
                      fontWeight: 600,
                    }}
                  >
                    {isIncoming
                      ? "Pengundang (Inisiator Proyek)"
                      : "Mahasiswa yang Diundang"}
                  </div>
                  <div
                    style={{
                      fontSize: "14.5px",
                      fontWeight: 800,
                      color: "var(--color-text-primary)",
                    }}
                  >
                    {otherName}
                  </div>
                  <div
                    style={{
                      fontSize: "12px",
                      color: "var(--color-text-secondary)",
                      marginTop: "1px",
                    }}
                  >
                    {otherProfile?.studyProgram || "Mahasiswa Kampus"}
                  </div>
                </div>
              </div>

              <div
                style={{ display: "flex", alignItems: "center", gap: "6px" }}
              >
                <button
                  onClick={handleOpenProfile}
                  className="btn btn-outline btn-sm"
                  style={{ fontSize: "12px", padding: "6px 12px" }}
                >
                  Lihat Profil
                </button>
                <button
                  onClick={handleOpenChat}
                  className="btn btn-outline btn-sm"
                  style={{
                    width: "32px",
                    height: "32px",
                    padding: 0,
                    justifyContent: "center",
                    color: "var(--color-primary)",
                    borderColor: "var(--color-primary-light)",
                  }}
                  title="Chat Privat"
                >
                  <MessageSquare size={14} />
                </button>
              </div>
            </div>

            {/* Invitation Message Card */}
            <div
              style={{
                backgroundColor: "var(--color-surface)",
                border: "1px solid var(--color-border)",
                borderRadius: "14px",
                padding: "16px",
                marginBottom: "16px",
              }}
            >
              <div
                style={{
                  fontSize: "11.5px",
                  fontWeight: 700,
                  color: "var(--color-text-muted)",
                  marginBottom: "8px",
                }}
              >
                PESAN PENGANTAR UNDANGAN:
              </div>
              <p
                style={{
                  fontSize: "13px",
                  fontStyle: "italic",
                  color: "var(--color-text-primary)",
                  lineHeight: 1.5,
                  margin: 0,
                }}
              >
                "
                {invitation.message ||
                  "Kami mengundang Anda bergabung di tim proyek PJBL kami."}
                "
              </p>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "5px",
                  marginTop: "10px",
                  fontSize: "11.5px",
                  color: "var(--color-text-muted)",
                }}
              >
                <Clock size={12} />
                <span>Dikirimkan pada {invitation.createdAt}</span>
              </div>
            </div>

            {/* Rejection reason box if rejected */}
            {isRejected && invitation.declineReason && (
              <div
                style={{
                  padding: "12px 14px",
                  backgroundColor: "rgba(239, 68, 68, 0.08)",
                  border: "1px solid rgba(239, 68, 68, 0.25)",
                  borderRadius: "12px",
                  fontSize: "12.5px",
                  color: "var(--color-error)",
                  marginBottom: "16px",
                }}
              >
                <strong>Alasan Penolakan:</strong> {invitation.declineReason}
              </div>
            )}
          </div>

          {/* Bottom Actions Bar */}
          <div
            style={{
              padding: "16px 22px",
              borderTop: "1px solid var(--color-border)",
              backgroundColor: "#FFFFFF",
              position: "sticky",
              bottom: 0,
              zIndex: 10,
            }}
          >
            {isIncoming ? (
              isPending ? (
                <div style={{ display: "flex", gap: "10px" }}>
                  <button
                    onClick={() => {
                      setDeclineReasonText("");
                      setShowDeclineReasonModal(true);
                    }}
                    className="btn btn-outline btn-md"
                    style={{
                      flex: 1,
                      justifyContent: "center",
                      color: "var(--color-error)",
                      borderColor: "#FECACA",
                    }}
                  >
                    <X size={16} />
                    <span>Tolak Undangan</span>
                  </button>
                  <button
                    onClick={handleAccept}
                    className="btn btn-primary btn-md"
                    style={{
                      flex: 1,
                      justifyContent: "center",
                      fontWeight: 700,
                    }}
                  >
                    <Check size={16} />
                    <span>Terima Undangan</span>
                  </button>
                </div>
              ) : (
                <div
                  style={{
                    padding: "10px 14px",
                    textAlign: "center",
                    borderRadius: "10px",
                    backgroundColor: isAccepted ? "#E8F5E9" : "#FFEBEE",
                    color: isAccepted ? "#2E7D32" : "#C62828",
                    fontWeight: 700,
                    fontSize: "13px",
                  }}
                >
                  {isAccepted
                    ? "Anda telah bergabung ke dalam proyek ini"
                    : "Undangan ini telah ditolak"}
                </div>
              )
            ) : (
              isPending && (
                <button
                  onClick={() => setShowCancelConfirm(true)}
                  className="btn btn-outline btn-md"
                  style={{
                    width: "100%",
                    justifyContent: "center",
                    color: "var(--color-error)",
                    borderColor: "#FECACA",
                  }}
                >
                  Batalkan Undangan Ini
                </button>
              )
            )}
          </div>
        </div>
      </div>

      {/* Decline Reason Modal */}
      {showDeclineReasonModal && (
        <div
          className="modal-overlay"
          onClick={() => setShowDeclineReasonModal(false)}
          style={{ zIndex: 1000 }}
        >
          <div
            className="modal-content"
            style={{ maxWidth: "420px", padding: "22px" }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3
              style={{ fontSize: "17px", fontWeight: 800, marginBottom: "6px" }}
            >
              Tolak Undangan
            </h3>
            <p
              style={{
                fontSize: "13px",
                color: "var(--color-text-secondary)",
                marginBottom: "14px",
              }}
            >
              Apakah Anda yakin ingin menolak undangan bergabung ke proyek "
              {invitation.projectTitle}"?
            </p>

            <div style={{ marginBottom: "16px" }}>
              <label
                style={{
                  display: "block",
                  fontSize: "12px",
                  fontWeight: 700,
                  marginBottom: "6px",
                }}
              >
                ALASAN MENOLAK (OPSIONAL):
              </label>
              <textarea
                value={declineReasonText}
                onChange={(e) => setDeclineReasonText(e.target.value)}
                placeholder="Tulis alasan menolak..."
                className="textarea-field"
                rows={3}
              />
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                gap: "8px",
              }}
            >
              <button
                onClick={() => setShowDeclineReasonModal(false)}
                className="btn btn-outline btn-sm"
              >
                Batal
              </button>
              <button
                onClick={handleDeclineConfirm}
                className="btn btn-danger btn-sm"
              >
                Ya, Tolak Undangan
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Cancel Confirmation Modal */}
      {showCancelConfirm && (
        <div
          className="modal-overlay"
          onClick={() => setShowCancelConfirm(false)}
          style={{ zIndex: 1000 }}
        >
          <div
            className="modal-content"
            style={{ maxWidth: "400px", padding: "22px" }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3
              style={{ fontSize: "17px", fontWeight: 800, marginBottom: "6px" }}
            >
              Batalkan Undangan
            </h3>
            <p
              style={{
                fontSize: "13px",
                color: "var(--color-text-secondary)",
                marginBottom: "18px",
              }}
            >
              Apakah Anda yakin ingin membatalkan undangan yang telah dikirim ke{" "}
              {otherName}?
            </p>

            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                gap: "8px",
              }}
            >
              <button
                onClick={() => setShowCancelConfirm(false)}
                className="btn btn-outline btn-sm"
              >
                Batal
              </button>
              <button
                onClick={handleCancelConfirm}
                className="btn btn-danger btn-sm"
              >
                Ya, Batalkan
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

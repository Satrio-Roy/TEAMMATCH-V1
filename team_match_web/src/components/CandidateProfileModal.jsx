import React from "react";
import { useApp } from "../context/AppContext";
import {
  X,
  MessageSquare,
  ExternalLink,
  Award,
  Clock,
  Send,
  ShieldCheck,
} from "lucide-react";

export const CandidateProfileModal = () => {
  const {
    selectedCandidate,
    setSelectedCandidate,
    setInviteCandidateTarget,
    setActiveChatPartnerId,
    setActiveTab,
  } = useApp();

  if (!selectedCandidate) return null;

  const handleSendMessage = () => {
    setActiveChatPartnerId(selectedCandidate.id);
    setSelectedCandidate(null);
    setActiveTab("chat");
  };

  return (
    <div className="modal-overlay" onClick={() => setSelectedCandidate(null)}>
      <div
        className="modal-content"
        style={{ maxWidth: "580px" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Hero Card */}
        <div
          style={{
            padding: "24px",
            background: "linear-gradient(135deg, #DBEAFE 0%, #EFF6FF 100%)",
            borderBottom: "1px solid #BFDBFE",
            position: "relative",
          }}
        >
          <button
            onClick={() => setSelectedCandidate(null)}
            className="btn-icon"
            style={{
              position: "absolute",
              top: "16px",
              right: "16px",
              width: "34px",
              height: "34px",
            }}
          >
            <X size={18} />
          </button>

          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "64px",
                height: "64px",
                borderRadius: "50%",
                backgroundColor: "var(--color-primary)",
                color: "#FFFFFF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "26px",
                fontWeight: 800,
                boxShadow: "0 4px 14px rgba(37, 99, 235, 0.3)",
              }}
            >
              {selectedCandidate.fullName.charAt(0)}
            </div>

            <div>
              <h3
                style={{
                  fontSize: "20px",
                  fontWeight: 800,
                  color: "var(--color-text-primary)",
                }}
              >
                {selectedCandidate.fullName}
              </h3>
              <div
                style={{
                  fontSize: "13px",
                  color: "var(--color-text-secondary)",
                  marginTop: "2px",
                }}
              >
                NIM: {selectedCandidate.studentNumberMock} •{" "}
                {selectedCandidate.studyProgram} (Angkatan{" "}
                {selectedCandidate.cohortYear})
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  marginTop: "6px",
                }}
              >
                <span className="badge badge-success">
                  <Clock size={11} />
                  <span>{selectedCandidate.availability}</span>
                </span>
                <span className="badge badge-sky">
                  <Award size={11} />
                  <span>IPK {selectedCandidate.gpa.toFixed(2)}</span>
                </span>
                {selectedCandidate.portfolioVerification?.status === "verified" && (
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
                    <ShieldCheck size={11} />
                    <span>✓ Portofolio Terverifikasi</span>
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Body */}
        <div style={{ padding: "24px" }}>
          {/* Bio */}
          <div style={{ marginBottom: "20px" }}>
            <h4
              style={{ fontSize: "14px", fontWeight: 700, marginBottom: "6px" }}
            >
              Tentang Kandidat
            </h4>
            <p
              style={{
                fontSize: "13.5px",
                color: "var(--color-text-secondary)",
                lineHeight: 1.55,
              }}
            >
              {selectedCandidate.bio}
            </p>
          </div>

          {/* Keahlian (Skills) */}
          <div style={{ marginBottom: "20px" }}>
            <h4
              style={{ fontSize: "14px", fontWeight: 700, marginBottom: "8px" }}
            >
              Daftar Keahlian Utama (Skills)
            </h4>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
              {selectedCandidate.skills.map((s, i) => (
                <span
                  key={i}
                  style={{
                    padding: "4px 10px",
                    backgroundColor: "var(--color-primary-pale)",
                    color: "var(--color-primary)",
                    borderRadius: "8px",
                    fontSize: "12px",
                    fontWeight: 600,
                    border: "1px solid var(--color-primary-light)",
                  }}
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* Minat & Topik */}
          <div style={{ marginBottom: "20px" }}>
            <h4
              style={{ fontSize: "14px", fontWeight: 700, marginBottom: "8px" }}
            >
              Minat & Topik Proyek yang Disukai
            </h4>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
              {selectedCandidate.interests.map((int, i) => (
                <span
                  key={i}
                  style={{
                    padding: "4px 10px",
                    backgroundColor: "var(--color-surface-variant)",
                    color: "var(--color-text-primary)",
                    borderRadius: "8px",
                    fontSize: "12px",
                    fontWeight: 600,
                    border: "1px solid var(--color-border)",
                  }}
                >
                  {int}
                </span>
              ))}
            </div>
          </div>

          {/* Portfolio Links */}
          {selectedCandidate.portfolioLinks &&
            selectedCandidate.portfolioLinks.length > 0 && (
              <div style={{ marginBottom: "24px" }}>
                <h4
                  style={{
                    fontSize: "14px",
                    fontWeight: 700,
                    marginBottom: "8px",
                  }}
                >
                  Tautan Portofolio & Repositori
                </h4>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "6px",
                  }}
                >
                  {selectedCandidate.portfolioLinks.map((link, i) => (
                    <a
                      key={i}
                      href={link}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        fontSize: "13px",
                        color: "var(--color-primary)",
                        textDecoration: "none",
                        padding: "8px 12px",
                        borderRadius: "8px",
                        backgroundColor: "var(--color-surface-variant)",
                        border: "1px solid var(--color-border)",
                      }}
                    >
                      <ExternalLink size={14} />
                      <span style={{ wordBreak: "break-all" }}>{link}</span>
                    </a>
                  ))}
                </div>
              </div>
            )}

          {/* Sertifikat & Portofolio Karya */}
          {selectedCandidate.portfolioItems &&
            selectedCandidate.portfolioItems.length > 0 && (
              <div style={{ marginBottom: "24px" }}>
                <h4
                  style={{
                    fontSize: "14px",
                    fontWeight: 700,
                    marginBottom: "10px",
                    color: "var(--color-text-primary)",
                  }}
                >
                  Sertifikat & Portofolio Resmi (
                  {selectedCandidate.portfolioItems.length})
                </h4>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px",
                  }}
                >
                  {selectedCandidate.portfolioItems.map((item) => (
                    <div
                      key={item.id}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "12px",
                        padding: "10px",
                        borderRadius: "10px",
                        backgroundColor: "var(--color-surface-variant)",
                        border: "1px solid var(--color-border)",
                      }}
                    >
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        style={{
                          width: "48px",
                          height: "48px",
                          borderRadius: "8px",
                          objectFit: "cover",
                        }}
                      />

                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div
                          style={{
                            fontSize: "13px",
                            fontWeight: 700,
                            color: "var(--color-text-primary)",
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                          }}
                        >
                          {item.title}
                        </div>
                        <div
                          style={{
                            fontSize: "11.5px",
                            color: "var(--color-text-secondary)",
                            marginTop: "2px",
                          }}
                        >
                          {item.description}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          {/* Action Buttons */}
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <button
              onClick={() => {
                setInviteCandidateTarget({ candidate: selectedCandidate });
                setSelectedCandidate(null);
              }}
              className="btn btn-primary btn-lg"
              style={{ width: "100%", justifyContent: "center" }}
            >
              <Send size={18} />
              <span>Undang Bergabung ke Proyek</span>
            </button>
            <button
              onClick={handleSendMessage}
              className="btn btn-outline"
              style={{
                width: "100%",
                justifyContent: "center",
                padding: "10px 16px",
              }}
            >
              <MessageSquare size={16} />
              <span>Kirim Pesan Chat</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

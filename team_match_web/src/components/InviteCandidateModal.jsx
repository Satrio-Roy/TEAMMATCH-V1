import React, { useState, useEffect } from "react";
import { useApp } from "../context/AppContext";
import { X, Send, FolderKanban, PlusCircle } from "lucide-react";

export const InviteCandidateModal = () => {
  const {
    inviteCandidateTarget,
    setInviteCandidateTarget,
    projects,
    currentProfile,
    sendInvitation,
    setEditingProject,
    setIsProjectFormOpen,
  } = useApp();

  // Eligible projects (owned by current student & open)
  const myOpenProjects = projects.filter(
    (p) => p.ownerId === currentProfile.id && p.status === "open",
  );

  const [selectedProjectId, setSelectedProjectId] = useState("");
  const [roleOffered, setRoleOffered] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (inviteCandidateTarget) {
      const initialProj =
        inviteCandidateTarget.project &&
        inviteCandidateTarget.project.ownerId === currentProfile.id
          ? inviteCandidateTarget.project
          : myOpenProjects.length > 0
            ? myOpenProjects[0]
            : null;

      if (initialProj) {
        setSelectedProjectId(initialProj.id);
        const roles =
          initialProj.requiredSkills && initialProj.requiredSkills.length > 0
            ? initialProj.requiredSkills
            : ["Anggota Tim"];
        const defaultRole = roles[0];
        setRoleOffered(defaultRole);
        const candidateFirstName =
          inviteCandidateTarget.candidate.fullName.split(" ")[0];
        setMessage(
          `Halo ${candidateFirstName}, kami tertarik mengajak Anda bergabung di tim "${initialProj.title}" untuk posisi ${defaultRole}.`,
        );
      } else {
        setSelectedProjectId("");
        setRoleOffered("");
        setMessage("");
      }
    }
  }, [inviteCandidateTarget, currentProfile.id, projects]);

  if (!inviteCandidateTarget) return null;

  const candidate = inviteCandidateTarget.candidate;
  const currentSelectedProj = projects.find((p) => p.id === selectedProjectId);
  const availableRoles =
    currentSelectedProj?.requiredSkills &&
    currentSelectedProj.requiredSkills.length > 0
      ? currentSelectedProj.requiredSkills
      : ["Anggota Tim", "Frontend", "Backend", "UI/UX"];

  const handleProjectChange = (projId) => {
    setSelectedProjectId(projId);
    const proj = projects.find((p) => p.id === projId);
    if (proj) {
      const defaultRole =
        proj.requiredSkills && proj.requiredSkills.length > 0
          ? proj.requiredSkills[0]
          : "Anggota Tim";
      setRoleOffered(defaultRole);
      const candidateFirstName = candidate.fullName.split(" ")[0];
      setMessage(
        `Halo ${candidateFirstName}, kami tertarik mengajak Anda bergabung di tim "${proj.title}" untuk posisi ${defaultRole}.`,
      );
    }
  };

  const handleRoleChange = (role) => {
    setRoleOffered(role);
    if (currentSelectedProj) {
      const candidateFirstName = candidate.fullName.split(" ")[0];
      setMessage(
        `Halo ${candidateFirstName}, kami tertarik mengajak Anda bergabung di tim "${currentSelectedProj.title}" untuk posisi ${role}.`,
      );
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedProjectId) return;
    sendInvitation(
      selectedProjectId,
      candidate.id,
      roleOffered,
      message.trim(),
    );
    setInviteCandidateTarget(null);
  };

  return (
    <div
      className="modal-overlay"
      style={{ zIndex: 1050 }}
      onClick={() => setInviteCandidateTarget(null)}
    >
      <div
        className="modal-content"
        style={{ maxWidth: "540px", borderRadius: "20px" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          style={{
            padding: "20px 24px",
            borderBottom: "1px solid var(--color-border)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div>
            <h3 style={{ fontSize: "17px", fontWeight: 800 }}>
              Undang Kandidat Bergabung
            </h3>
            <p
              style={{
                fontSize: "12.5px",
                color: "var(--color-text-secondary)",
                marginTop: "2px",
              }}
            >
              Ajak <strong>{candidate.fullName}</strong> bergabung ke salah satu
              proyek Anda
            </p>
          </div>
          <button
            type="button"
            onClick={() => setInviteCandidateTarget(null)}
            className="btn-icon"
            style={{ width: "34px", height: "34px" }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Content */}
        {myOpenProjects.length === 0 ? (
          <div style={{ padding: "36px 24px", textAlign: "center" }}>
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
              <FolderKanban size={26} />
            </div>
            <h4
              style={{ fontSize: "16px", fontWeight: 700, marginBottom: "6px" }}
            >
              Tidak Ada Proyek Aktif
            </h4>
            <p
              style={{
                fontSize: "13px",
                color: "var(--color-text-secondary)",
                maxWidth: "380px",
                margin: "0 auto 20px",
                lineHeight: 1.5,
              }}
            >
              Anda belum memiliki proyek terbuka untuk mengundang kandidat.
              Silakan buat proyek baru terlebih dahulu.
            </p>
            <div
              style={{ display: "flex", justifyContent: "center", gap: "10px" }}
            >
              <button
                type="button"
                onClick={() => setInviteCandidateTarget(null)}
                className="btn btn-outline"
              >
                Tutup
              </button>
              <button
                type="button"
                onClick={() => {
                  setInviteCandidateTarget(null);
                  setEditingProject(null);
                  setIsProjectFormOpen(true);
                }}
                className="btn btn-primary"
              >
                <PlusCircle size={16} />
                <span>Buat Proyek Baru</span>
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ padding: "24px" }}>
            {/* Project Select */}
            <div style={{ marginBottom: "16px" }}>
              <label
                style={{
                  display: "block",
                  fontSize: "13px",
                  fontWeight: 700,
                  marginBottom: "6px",
                }}
              >
                Pilih Proyek Anda *
              </label>
              <select
                value={selectedProjectId}
                onChange={(e) => handleProjectChange(e.target.value)}
                className="input-field"
                required
              >
                {myOpenProjects.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.title} ({p.filledSlots}/{p.memberSlots} Anggota)
                  </option>
                ))}
              </select>
            </div>

            {/* Role Offered */}
            <div style={{ marginBottom: "16px" }}>
              <label
                style={{
                  display: "block",
                  fontSize: "13px",
                  fontWeight: 700,
                  marginBottom: "6px",
                }}
              >
                Peran / Posisi yang Ditawarkan *
              </label>
              <select
                value={roleOffered}
                onChange={(e) => handleRoleChange(e.target.value)}
                className="input-field"
                required
              >
                {availableRoles.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>

            {/* Message */}
            <div style={{ marginBottom: "22px" }}>
              <label
                style={{
                  display: "block",
                  fontSize: "13px",
                  fontWeight: 700,
                  marginBottom: "6px",
                }}
              >
                Pesan Ajakan Bergabung *
              </label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tuliskan alasan mengapa Anda memilih kandidat ini..."
                className="textarea-field"
                rows={4}
                required
              />
            </div>

            {/* Actions */}
            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                gap: "10px",
              }}
            >
              <button
                type="button"
                onClick={() => setInviteCandidateTarget(null)}
                className="btn btn-outline"
              >
                Batal
              </button>
              <button type="submit" className="btn btn-primary">
                <Send size={16} />
                <span>Kirim Undangan</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

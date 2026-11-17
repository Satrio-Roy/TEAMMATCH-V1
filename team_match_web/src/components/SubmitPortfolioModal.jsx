import React, { useState, useEffect } from "react";
import { useApp } from "../context/AppContext";
import {
  X,
  Upload,
  Check,
  AlertTriangle,
  FileCheck,
  ExternalLink,
  ShieldCheck,
  Trash2
} from "lucide-react";

export const SubmitPortfolioModal = ({ isOpen, onClose }) => {
  const { currentProfile, submitPortfolioVerification, showToast } = useApp();

  const currentVerif = currentProfile?.portfolioVerification || {
    status: "unsubmitted",
    title: "",
    link: "",
    description: "",
    fileUrl: null,
    reviewerNotes: ""
  };

  const [title, setTitle] = useState(currentVerif.title || "");
  const [link, setLink] = useState(currentVerif.link || "");
  const [description, setDescription] = useState(currentVerif.description || "");
  const [fileUrl, setFileUrl] = useState(currentVerif.fileUrl || null);

  useEffect(() => {
    if (isOpen) {
      const v = currentProfile?.portfolioVerification || {};
      setTitle(v.title || "");
      setLink(v.link || "");
      setDescription(v.description || "");
      setFileUrl(v.fileUrl || null);
    }
  }, [isOpen, currentProfile]);

  if (!isOpen) return null;

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 8 * 1024 * 1024) {
        showToast("Ukuran berkas maksimal 8 MB", "error");
        return;
      }
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result;
        if (result) {
          setFileUrl(result);
          showToast("Bukti portofolio/sertifikat berhasil dimuat!");
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !link.trim() || !description.trim()) {
      showToast("Mohon lengkapi judul, link, dan deskripsi", "error");
      return;
    }

    submitPortfolioVerification({
      title: title.trim(),
      link: link.trim(),
      description: description.trim(),
      fileUrl
    });

    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content"
        style={{ maxWidth: "580px" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div
          style={{
            padding: "20px 24px",
            borderBottom: "1px solid var(--color-border)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "50%",
                backgroundColor: "var(--color-primary-light)",
                color: "var(--color-primary)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <ShieldCheck size={20} />
            </div>
            <div>
              <h3 style={{ fontSize: "17px", fontWeight: 800 }}>
                {currentVerif.status === "revision"
                  ? "Perbaiki Pengajuan Portofolio"
                  : "Ajukan Verifikasi Portofolio"}
              </h3>
              <p style={{ fontSize: "12px", color: "var(--color-text-secondary)" }}>
                Diverifikasi resmi oleh Koordinator PJBL Kampus
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="btn-icon"
            style={{ width: "34px", height: "34px" }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal Body */}
        <form onSubmit={handleSubmit} style={{ padding: "24px" }}>
          {/* Reviewer Note Warning (if in revision state) */}
          {currentVerif.status === "revision" && currentVerif.reviewerNotes && (
            <div
              style={{
                padding: "14px 16px",
                backgroundColor: "#FFF1F2",
                border: "1px solid #FECDD3",
                borderRadius: "12px",
                marginBottom: "20px",
                display: "flex",
                gap: "12px",
                alignItems: "flex-start",
              }}
            >
              <AlertTriangle size={18} color="#E11D48" style={{ flexShrink: 0, marginTop: "2px" }} />
              <div>
                <h4 style={{ fontSize: "13px", fontWeight: 800, color: "#9F1239", marginBottom: "2px" }}>
                  Catatan Evaluasi dari Dosen Reviewer:
                </h4>
                <p style={{ fontSize: "12.5px", color: "#BE123C", lineHeight: 1.5 }}>
                  "{currentVerif.reviewerNotes}"
                </p>
              </div>
            </div>
          )}

          {/* Academic Benefit Banner */}
          <div
            style={{
              padding: "12px 14px",
              backgroundColor: "var(--color-primary-pale)",
              border: "1px solid var(--color-primary-light)",
              borderRadius: "12px",
              marginBottom: "18px",
              fontSize: "12px",
              color: "var(--color-primary-dark)",
              lineHeight: 1.5,
              display: "flex",
              alignItems: "center",
              gap: "10px",
            }}
          >
            <FileCheck size={18} color="var(--color-primary)" style={{ flexShrink: 0 }} />
            <span>
              Portofolio yang disetujui akan menaikkan nilai kriteria <strong>C5 (Portofolio Proyek)</strong> secara maksimal pada sistem perankingan SPK SAW kampus!
            </span>
          </div>

          {/* Judul Portofolio */}
          <div style={{ marginBottom: "16px" }}>
            <label
              style={{
                display: "block",
                fontSize: "13px",
                fontWeight: 700,
                marginBottom: "6px",
              }}
            >
              Judul Portofolio / Karya Unggulan *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Contoh: Aplikasi Smart Waste Management Berbasis Flutter & IoT"
              className="input-field"
            />
          </div>

          {/* Tautan Portofolio */}
          <div style={{ marginBottom: "16px" }}>
            <label
              style={{
                display: "block",
                fontSize: "13px",
                fontWeight: 700,
                marginBottom: "6px",
              }}
            >
              Tautan Proyek (GitHub / Figma / Google Drive / Website) *
            </label>
            <input
              type="url"
              required
              value={link}
              onChange={(e) => setLink(e.target.value)}
              placeholder="https://github.com/username/project atau https://figma.com/file/..."
              className="input-field"
            />
            <span style={{ fontSize: "11px", color: "var(--color-text-muted)", marginTop: "4px", display: "block" }}>
              Pastikan tautan Google Drive / Figma memiliki hak akses publik ("Siapa saja yang memiliki link").
            </span>
          </div>

          {/* Deskripsi & Kontribusi */}
          <div style={{ marginBottom: "16px" }}>
            <label
              style={{
                display: "block",
                fontSize: "13px",
                fontWeight: 700,
                marginBottom: "6px",
              }}
            >
              Deskripsi Proyek & Peran Kontribusi Anda *
            </label>
            <textarea
              required
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Jelaskan peran Anda, arsitektur, bahasa pemrograman, atau tools yang Anda kuasai dalam proyek ini..."
              className="textarea-field"
              style={{ minHeight: "80px" }}
            />
          </div>

          {/* Upload Screenshot / Sertifikat Pendukung */}
          <div
            style={{
              padding: "14px",
              backgroundColor: "var(--color-surface-variant)",
              borderRadius: "14px",
              border: "1px solid var(--color-border)",
              marginBottom: "22px",
            }}
          >
            <div style={{ fontSize: "13px", fontWeight: 700, marginBottom: "4px" }}>
              Berkas / Screenshot Pendukung (Opsional)
            </div>
            <p style={{ fontSize: "11.5px", color: "var(--color-text-secondary)", marginBottom: "10px" }}>
              Lampirkan tangkapan layar antarmuka atau sertifikat kompetensi (JPG, PNG maks 8 MB).
            </p>

            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              {fileUrl ? (
                <div style={{ position: "relative", width: "70px", height: "70px", borderRadius: "10px", overflow: "hidden", border: "1px solid var(--color-border)" }}>
                  <img src={fileUrl} alt="Preview" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  <button
                    type="button"
                    onClick={() => setFileUrl(null)}
                    style={{
                      position: "absolute",
                      top: "2px",
                      right: "2px",
                      background: "rgba(0,0,0,0.6)",
                      color: "#fff",
                      border: "none",
                      borderRadius: "50%",
                      width: "20px",
                      height: "20px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                    }}
                  >
                    <X size={12} />
                  </button>
                </div>
              ) : null}

              <label
                className="btn btn-secondary btn-sm"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  cursor: "pointer",
                  fontWeight: 700,
                }}
              >
                <Upload size={14} />
                <span>{fileUrl ? "Ganti Berkas" : "Pilih Berkas dari Komputer"}</span>
                <input
                  type="file"
                  accept="image/*"
                  style={{ display: "none" }}
                  onChange={handleFileUpload}
                />
              </label>
            </div>
          </div>

          {/* Action Buttons */}
          <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
            <button type="button" onClick={onClose} className="btn btn-outline">
              Batal
            </button>
            <button type="submit" className="btn btn-primary">
              <Check size={16} />
              <span>
                {currentVerif.status === "revision"
                  ? "Kirim Ulang Verifikasi"
                  : "Ajukan Verifikasi Sekarang"}
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import {
  X,
  ShieldCheck,
  ExternalLink,
  AlertTriangle,
  Check,
  Calendar,
  User,
  FileText,
  Image as ImageIcon
} from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';

export default function PortfolioReviewModal({ payload }) {
  const { students, verifyPortfolio, requestPortfolioRevision, closeModal, showToast } = useAdmin();
  const studentId = payload;
  const student = students.find(s => s.id === studentId);

  const verif = student?.portfolioVerification || {
    status: 'unsubmitted',
    title: '',
    link: '',
    description: '',
    fileUrl: null,
    reviewerNotes: ''
  };

  const [notes, setNotes] = useState(verif.reviewerNotes || '');
  const [showRejectForm, setShowRejectForm] = useState(false);

  if (!student) return null;

  const handleApprove = () => {
    verifyPortfolio(student.id);
  };

  const handleRequestRevision = () => {
    if (!notes.trim()) {
      showToast('Mohon tuliskan catatan perbaikan untuk mahasiswa', 'warning');
      return;
    }
    requestPortfolioRevision(student.id, notes.trim());
  };

  return (
    <div className="relative bg-white rounded-3xl p-6 md:p-8 max-w-2xl w-full shadow-2xl animate-modal-pop border border-slate-200 max-h-[90vh] overflow-y-auto">
      {/* Modal Top Bar */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-5">
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-bold rounded-full flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
            <span>Moderasi & Verifikasi Portofolio</span>
          </span>
          {verif.status === 'verified' && (
            <span className="badge-pill bg-emerald-50 text-emerald-700 border border-emerald-200">
              ✓ Terverifikasi Dosen
            </span>
          )}
          {verif.status === 'pending' && (
            <span className="badge-pill bg-amber-50 text-amber-700 border border-amber-200 animate-pulse">
              ⏳ Menunggu Review
            </span>
          )}
          {verif.status === 'revision' && (
            <span className="badge-pill bg-rose-50 text-rose-700 border border-rose-200">
              ⚠️ Perlu Revisi
            </span>
          )}
          {verif.status === 'unsubmitted' && (
            <span className="badge-pill bg-slate-100 text-slate-600 border border-slate-200">
              Belum Mengajukan
            </span>
          )}
        </div>
        <button
          onClick={closeModal}
          className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Student Profile Identity Card */}
      <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl flex items-center justify-between gap-4 mb-5">
        <div className="flex items-center gap-3">
          <img
            src={student.avatar}
            alt={student.name}
            className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-xs"
            onError={(e) => {
              e.target.src = 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150';
            }}
          />
          <div>
            <h4 className="text-sm font-bold text-slate-900">{student.name}</h4>
            <p className="text-xs text-slate-500">
              NIM: {student.nim} • {student.prodi} (Angkatan {student.cohort})
            </p>
            <p className="text-[11px] text-slate-400">{student.email}</p>
          </div>
        </div>
        <div className="text-right">
          <span className="text-[10px] uppercase font-bold text-slate-400 block">IPK Kumulatif</span>
          <span className="text-base font-black text-slate-900">{student.gpa.toFixed(2)}</span>
        </div>
      </div>

      {/* Submitted Portfolio Details */}
      <div className="space-y-4 mb-6">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
            Judul Portofolio / Karya
          </span>
          <h3 className="text-base font-black text-slate-900">
            {verif.title || '(Mahasiswa belum mengisi judul portofolio)'}
          </h3>
          {verif.submittedAt && (
            <p className="text-xs text-slate-400 flex items-center gap-1 mt-1">
              <Calendar className="w-3.5 h-3.5" />
              <span>Diajukan pada: <strong>{verif.submittedAt}</strong></span>
            </p>
          )}
        </div>

        {/* Project Link */}
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
            Tautan Repositori / Karya
          </span>
          {verif.link ? (
            <div className="flex items-center gap-2">
              <a
                href={verif.link}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-xl text-xs font-semibold flex items-center gap-2 border border-blue-200/80 transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span className="truncate max-w-md">{verif.link}</span>
              </a>
              <span className="text-[11px] text-slate-400">
                (Klik untuk menguji validitas tautan)
              </span>
            </div>
          ) : (
            <p className="text-xs text-slate-400 italic">Belum melampirkan tautan URL.</p>
          )}
        </div>

        {/* Description */}
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
            Deskripsi Proyek & Peran Kontribusi Mahasiswa
          </span>
          <div className="p-3.5 bg-slate-50 border border-slate-200/70 rounded-xl text-slate-700 text-xs leading-relaxed whitespace-pre-line">
            {verif.description || '(Tidak ada deskripsi rincian yang dilampirkan)'}
          </div>
        </div>

        {/* Attached Screenshot / Certificate */}
        {verif.fileUrl && (
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
              Berkas / Sertifikat Bukti Fisik
            </span>
            <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-900 max-h-56">
              <img
                src={verif.fileUrl}
                alt="Lampiran Portofolio"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-3">
                <a
                  href={verif.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1 bg-white/90 backdrop-blur rounded-lg text-xs font-bold text-slate-900 flex items-center gap-1 shadow"
                >
                  <ExternalLink className="w-3 h-3 text-blue-600" />
                  <span>Buka Berkas Penuh</span>
                </a>
              </div>
            </div>
          </div>
        )}

        {/* Reviewer Note Form (if Revision or Toggle) */}
        {(showRejectForm || verif.status === 'revision') && (
          <div className="p-4 bg-rose-50 border border-rose-200 rounded-2xl space-y-2">
            <label className="block text-xs font-bold text-rose-900 flex items-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
              <span>Catatan Evaluasi / Alasan Perbaikan untuk Mahasiswa:</span>
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Contoh: Tautan Google Drive terkunci (butuh hak akses publik), atau sertifikat belum terlampir..."
              className="w-full px-3 py-2 bg-white border border-rose-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-rose-500"
            />
            <p className="text-[10px] text-rose-700">
              Catatan ini akan langsung tampil di halaman profil mahasiswa sebagai panduan perbaikan.
            </p>
          </div>
        )}
      </div>

      {/* Academic Impact Info Banner */}
      <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl mb-6 text-emerald-900 text-xs flex items-center gap-2">
        <Check className="w-4 h-4 text-emerald-600 flex-shrink-0" />
        <span>
          Jika disetujui, nilai kriteria <strong>C5 (Portofolio Proyek)</strong> mahasiswa pada algoritma SPK SAW otomatis bernilai penuh <strong>(1.00)</strong>.
        </span>
      </div>

      {/* Footer Action Buttons */}
      <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
        <button
          onClick={closeModal}
          className="w-full sm:w-auto px-4 py-2.5 border border-slate-200 text-slate-600 hover:bg-slate-50 rounded-xl text-xs font-bold transition-colors cursor-pointer"
        >
          Tutup
        </button>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          {!showRejectForm && verif.status !== 'revision' ? (
            <button
              onClick={() => setShowRejectForm(true)}
              className="flex-1 sm:flex-initial px-4 py-2.5 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <AlertTriangle className="w-4 h-4 text-rose-600" />
              <span>Minta Revisi</span>
            </button>
          ) : (
            <button
              onClick={handleRequestRevision}
              className="flex-1 sm:flex-initial px-4 py-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold shadow-md shadow-rose-500/20 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <AlertTriangle className="w-4 h-4" />
              <span>Kirim Catatan Revisi</span>
            </button>
          )}

          <button
            onClick={handleApprove}
            className="flex-1 sm:flex-initial px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-black shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <Check className="w-4 h-4 stroke-[3]" />
            <span>Setujui & ACC Portofolio</span>
          </button>
        </div>
      </div>
    </div>
  );
}

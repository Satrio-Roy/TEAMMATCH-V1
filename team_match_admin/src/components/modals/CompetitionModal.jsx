import React, { useState, useRef } from 'react';
import { X, Upload } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';

export default function CompetitionModal({ payload }) {
  const { addCompetition, updateCompetition, closeModal, showToast } = useAdmin();
  const isEdit = payload && payload.mode === 'edit';
  const comp = payload && payload.comp ? payload.comp : null;

  const [title, setTitle] = useState(comp ? comp.title : '');
  const [category, setCategory] = useState(comp ? comp.category : 'Software Development');
  const [status, setStatus] = useState(comp ? comp.status : 'Aktif');
  const [deadline, setDeadline] = useState(comp ? comp.deadline : '2026-12-01');
  const [targetTeams, setTargetTeams] = useState(comp ? comp.targetTeams : 3);
  const [organizer, setOrganizer] = useState(comp ? comp.organizer : '');
  const [posterUrl, setPosterUrl] = useState(
    comp && comp.posterUrl ? comp.posterUrl : 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800'
  );
  const [description, setDescription] = useState(comp ? comp.description : '');

  const fileInputRef = useRef(null);

  const handleFileUpload = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;

    if (file.size > 8 * 1024 * 1024) {
      showToast('Ukuran file maksimal 8MB', 'warning');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const base64Url = event.target.result;
      setPosterUrl(base64Url);
      showToast('Foto pamflet berhasil dimuat dari file komputer!', 'info');
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const data = {
      title,
      category,
      status,
      deadline,
      targetTeams: parseInt(targetTeams, 10) || 3,
      organizer,
      posterUrl: posterUrl || 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800',
      description: description || 'Kompetisi kemahasiswaan nasional.'
    };

    if (isEdit && comp) {
      updateCompetition(comp.id, data);
    } else {
      addCompetition(data);
    }
  };

  return (
    <div className="relative bg-white rounded-3xl p-6 md:p-8 max-w-xl w-full shadow-2xl animate-modal-pop border border-slate-200 max-h-[90vh] overflow-y-auto">
      <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-5">
        <div>
          <h3 className="font-bold text-slate-900 text-base">
            {isEdit ? 'Edit Informasi Kompetisi' : 'Tambah Kompetisi / Lomba Baru'}
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            {isEdit
              ? 'Perbarui tanggal deadline, deskripsi, atau foto pamflet lomba.'
              : 'Publikasikan informasi lomba untuk dijajaki oleh tim mahasiswa.'}
          </p>
        </div>
        <button
          onClick={closeModal}
          className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        <div>
          <label className="block font-semibold text-slate-700 mb-1">Nama Kompetisi:</label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Contoh: Gemastik XX 2027"
            className="w-full px-3 py-2 border border-slate-200 rounded-xl text-slate-800 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Kategori Bidang:</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3 py-2 border border-slate-200 rounded-xl text-slate-800 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
            >
              <option value="Software Development">Software Development</option>
              <option value="IoT & Smart City">IoT & Smart City</option>
              <option value="UI/UX Design">UI/UX Design</option>
              <option value="AI & Data Science">AI & Data Science</option>
            </select>
          </div>
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Status Lomba:</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full px-3 py-2 border border-slate-200 rounded-xl text-slate-800 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
            >
              <option value="Aktif">Aktif</option>
              <option value="Mendesak">Mendesak</option>
              <option value="Mendatang">Mendatang</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Batas Waktu (Deadline):</label>
            <input
              type="date"
              required
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              className="w-full px-3 py-2 border border-slate-200 rounded-xl text-slate-800 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Target Kuota Delegasi (Tim):</label>
            <input
              type="number"
              min="1"
              max="20"
              required
              value={targetTeams}
              onChange={(e) => setTargetTeams(e.target.value)}
              className="w-full px-3 py-2 border border-slate-200 rounded-xl text-slate-800 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block font-semibold text-slate-700 mb-1">Instansi Penyelenggara:</label>
          <input
            type="text"
            required
            value={organizer}
            onChange={(e) => setOrganizer(e.target.value)}
            placeholder="Contoh: Puspresnas / Kemendikbudristek"
            className="w-full px-3 py-2 border border-slate-200 rounded-xl text-slate-800 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>

        {/* Upload Foto dari File Komputer */}
        <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-2.5">
          <label className="block font-bold text-slate-800">Poster / Pamflet Lomba:</label>
          <div className="flex items-center gap-3">
            <div className="w-16 h-16 rounded-xl overflow-hidden border border-slate-200 flex-shrink-0 bg-white shadow-xs">
              <img
                src={posterUrl}
                alt="Preview"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800';
                }}
              />
            </div>
            <div className="flex-1">
              <input
                type="file"
                ref={fileInputRef}
                accept="image/*"
                className="hidden"
                onChange={handleFileUpload}
              />
              <button
                type="button"
                onClick={() => fileInputRef.current && fileInputRef.current.click()}
                className="px-3.5 py-2 bg-white hover:bg-slate-100 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 flex items-center gap-2 shadow-xs transition-colors cursor-pointer"
              >
                <Upload className="w-4 h-4 text-blue-600" />
                <span>Pilih Foto dari Komputer (File)</span>
              </button>
              <p className="text-[10px] text-slate-400 mt-1">Mendukung format JPG, PNG, atau WebP (Maks 8MB).</p>
            </div>
          </div>
          <div>
            <label className="block text-[11px] font-medium text-slate-500 mb-0.5">Atau tautan URL poster:</label>
            <input
              type="url"
              value={posterUrl}
              onChange={(e) => setPosterUrl(e.target.value)}
              placeholder="https://images.unsplash.com/..."
              className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-slate-700 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block font-semibold text-slate-700 mb-1">Deskripsi & Syarat Delegasi:</label>
          <textarea
            rows="3"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Tuliskan gambaran lomba dan divisi yang dilombakan..."
            className="w-full px-3 py-2 border border-slate-200 rounded-xl text-slate-800 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none leading-relaxed"
          ></textarea>
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={closeModal}
            className="px-4 py-2 border border-slate-200 text-slate-600 rounded-xl hover:bg-slate-50 font-bold transition-colors cursor-pointer"
          >
            Batal
          </button>
          <button
            type="submit"
            className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold shadow-md shadow-blue-500/20 transition-colors cursor-pointer"
          >
            {isEdit ? 'Simpan Perubahan' : 'Publikasikan Lomba'}
          </button>
        </div>
      </form>
    </div>
  );
}

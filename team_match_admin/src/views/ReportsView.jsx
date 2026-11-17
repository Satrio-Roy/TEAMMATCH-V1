import React from 'react';
import { Printer, Download } from 'lucide-react';
import { useAdmin } from '../context/AdminContext';

export default function ReportsView() {
  const { projects, showToast } = useAdmin();

  const handlePrint = () => {
    window.print();
  };

  const handleExportCsv = () => {
    let csv = 'No,Judul Proyek,Kategori,Ketua Tim,Program Studi,Kuota Terisi,Kapasitas,Status,Batas Waktu\n';

    projects.forEach((p, i) => {
      const cleanTitle = (p.title || '').replace(/"/g, '""');
      const cleanCat = (p.category || '').replace(/"/g, '""');
      const cleanOwner = (p.ownerName || '').replace(/"/g, '""');
      const cleanProdi = (p.prodi || '').replace(/"/g, '""');
      csv += `"${i + 1}","${cleanTitle}","${cleanCat}","${cleanOwner}","${cleanProdi}","${p.filledSlots}","${p.memberSlots}","${p.status}","${p.deadline}"\n`;
    });

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `Laporan_PJBL_TeamMatch_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showToast('Laporan CSV berhasil diunduh!', 'success');
  };

  const todayStr = new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(new Date());

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-xl font-black text-slate-900 tracking-tight">Laporan Rekapitulasi PJBL & IKU Kampus</h2>
          <p className="text-xs text-slate-500 mt-0.5">Ekspor rekapitulasi data partisipasi proyek untuk kebutuhan akreditasi dan IKU Perguruan Tinggi.</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handlePrint}
            className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Cetak / PDF</span>
          </button>
          <button
            onClick={handleExportCsv}
            className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Unduh CSV / Excel</span>
          </button>
        </div>
      </div>

      {/* Institutional Report Header (for print & preview) */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs card-print">
        <div className="flex items-center justify-between border-b pb-4 mb-4 border-slate-200">
          <div className="flex items-center gap-3">
            <img
              src="/assets/img/logo.png"
              alt="Logo"
              className="w-12 h-12 object-contain rounded-lg border border-slate-100"
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
            <div>
              <h3 className="text-base font-black text-slate-900">REKAPITULASI PELAKSANAAN PROYEK BERBASIS PEMBELAJARAN (PJBL)</h3>
              <p className="text-xs text-slate-500">Semester Ganjil Tahun Akademik 2026/2027 — Platform TeamMatch</p>
            </div>
          </div>
          <div className="text-right text-xs text-slate-400">
            <p>Tanggal Cetak: <span id="printDate">{todayStr}</span></p>
            <p>Pengelola: Unit Koordinator PJBL</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[10px] font-bold uppercase tracking-wider text-slate-600">
                <th className="py-2.5 px-3">No</th>
                <th className="py-2.5 px-3">Judul Proyek</th>
                <th className="py-2.5 px-3">Kategori</th>
                <th className="py-2.5 px-3">Ketua Tim (Prodi)</th>
                <th className="py-2.5 px-3 text-center">Keterisian Kuota</th>
                <th className="py-2.5 px-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {projects.map((p, idx) => (
                <tr key={p.id} className="border-b border-slate-200">
                  <td className="py-2.5 px-3 text-xs text-slate-600">{idx + 1}</td>
                  <td className="py-2.5 px-3 text-xs font-medium text-slate-900">{p.title}</td>
                  <td className="py-2.5 px-3 text-xs text-slate-700">{p.category}</td>
                  <td className="py-2.5 px-3 text-xs text-slate-700">{p.ownerName} ({p.prodi})</td>
                  <td className="py-2.5 px-3 text-xs text-center font-bold text-slate-800">{p.filledSlots}/{p.memberSlots}</td>
                  <td className="py-2.5 px-3 text-xs text-slate-600 uppercase font-semibold">{p.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8 pt-4 border-t border-slate-200 flex justify-end text-xs text-slate-600">
          <div className="text-center w-64 space-y-12">
            <p>Mengetahui,<br /><strong>Koordinator PJBL Kampus</strong></p>
            <p className="font-bold underline">
              Dr. Ir. Hendra, M.T.<br />
              <span className="font-normal no-underline text-slate-400">NIP. 19780512 200501 1 002</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

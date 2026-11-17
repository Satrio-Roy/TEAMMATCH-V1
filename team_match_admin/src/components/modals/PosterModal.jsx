import React from 'react';
import { X, ZoomIn } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';

export default function PosterModal({ payload }) {
  const { closeModal } = useAdmin();
  if (!payload || !payload.url) return null;

  return (
    <div className="relative bg-white rounded-2xl overflow-hidden max-w-2xl w-full shadow-2xl animate-modal-pop border border-slate-200">
      <div className="p-4 border-b border-slate-100 flex items-center justify-between">
        <h3 className="font-bold text-slate-900 text-sm truncate max-w-md">{payload.title || 'Pamflet Promosi Resmi'}</h3>
        <button
          onClick={closeModal}
          className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-500 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
      <div className="p-4 bg-slate-900 flex items-center justify-center">
        <img
          src={payload.url}
          alt={payload.title}
          className="max-h-[70vh] rounded-lg object-contain shadow-lg"
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800';
          }}
        />
      </div>
      <div className="p-3 bg-slate-50 flex items-center justify-between text-xs text-slate-500">
        <span>Pratinjau Pamflet Proyek Resmi</span>
        <a
          href={payload.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 font-semibold hover:underline"
        >
          Buka Gambar Asli &rarr;
        </a>
      </div>
    </div>
  );
}

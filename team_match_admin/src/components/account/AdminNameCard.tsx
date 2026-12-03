import React, { useState, useEffect } from 'react';
import { Loader2 } from 'lucide-react';

interface AdminNameCardProps {
  currentName: string;
  onSaveName: (newName: string) => Promise<boolean>;
}

/**
 * Kartu pengaturan nama akun administrator TeamMatch.
 */
export const AdminNameCard: React.FC<AdminNameCardProps> = ({
  currentName,
  onSaveName,
}) => {
  const [nameInput, setNameInput] = useState(currentName);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    setNameInput(currentName);
  }, [currentName]);

  const trimmed = nameInput.trim();
  let errorMsg = '';
  if (trimmed.length === 0) {
    errorMsg = 'Nama admin tidak boleh kosong.';
  } else if (trimmed.length < 3) {
    errorMsg = 'Nama admin minimal 3 karakter.';
  } else if (trimmed.length > 50) {
    errorMsg = 'Nama admin maksimal 50 karakter.';
  }

  const isUnchanged = trimmed === currentName.trim();
  const isDisabled = isSaving || errorMsg !== '' || isUnchanged;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isDisabled) return;
    setIsSaving(true);
    await onSaveName(trimmed);
    setIsSaving(false);
  };

  return (
    <div
      style={{
        backgroundColor: '#FFFFFF',
        borderRadius: '16px',
        padding: '24px',
        border: '1px solid #E2E8F0',
        boxShadow: '0 1px 3px rgba(15, 23, 42, 0.05)',
      }}
    >
      <div
        style={{
          fontSize: '11px',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.06em',
          color: '#64748B',
        }}
      >
        NAMA ADMIN SAAT INI
      </div>
      <div
        style={{
          fontSize: '18px',
          fontWeight: 800,
          color: '#0F172A',
          marginTop: '4px',
        }}
      >
        {currentName}
      </div>

      <div
        style={{
          height: '1px',
          backgroundColor: '#E2E8F0',
          margin: '18px 0',
        }}
      />

      <form onSubmit={handleSubmit}>
        <label
          htmlFor="admin-name-input"
          style={{
            display: 'block',
            fontSize: '13px',
            fontWeight: 600,
            color: '#0F172A',
            marginBottom: '8px',
          }}
        >
          Nama Admin
        </label>
        <input
          id="admin-name-input"
          type="text"
          value={nameInput}
          onChange={(e) => setNameInput(e.target.value)}
          placeholder="Masukkan nama admin..."
          style={{
            width: '100%',
            padding: '10px 14px',
            borderRadius: '12px',
            border: `1px solid ${errorMsg ? '#DC2626' : '#CBD5E1'}`,
            fontSize: '14px',
            color: '#0F172A',
            outline: 'none',
            backgroundColor: '#FFFFFF',
            boxSizing: 'border-box',
          }}
        />
        {errorMsg && (
          <p
            style={{
              fontSize: '12px',
              color: '#DC2626',
              marginTop: '6px',
              marginBottom: 0,
            }}
          >
            {errorMsg}
          </p>
        )}

        <div
          style={{
            display: 'flex',
            justifyContent: 'flex-end',
            marginTop: '16px',
          }}
        >
          <button
            type="submit"
            disabled={isDisabled}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 20px',
              borderRadius: '12px',
              border: 'none',
              backgroundColor: isDisabled ? '#93C5FD' : '#2563EB',
              color: '#FFFFFF',
              fontSize: '13.5px',
              fontWeight: 600,
              cursor: isDisabled ? 'not-allowed' : 'pointer',
              transition: 'background-color 0.15s ease',
            }}
          >
            {isSaving && <Loader2 size={15} className="animate-spin" />}
            <span>{isSaving ? 'Menyimpan...' : 'Simpan Perubahan'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};

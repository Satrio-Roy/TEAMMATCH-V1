import React, { useState, useEffect } from 'react';
import { Eye, EyeOff, Loader2, Lock } from 'lucide-react';

interface AdminNameCardProps {
  currentName: string;
  onSaveName: (newName: string) => Promise<boolean>;
  onSavePassword: (
    currentPassword: string,
    newPassword: string
  ) => Promise<{ success: boolean; message?: string }>;
}

/**
 * Kartu pengaturan nama & kata sandi akun administrator TeamMatch.
 */
export const AdminNameCard: React.FC<AdminNameCardProps> = ({
  currentName,
  onSaveName,
  onSavePassword,
}) => {
  const [nameInput, setNameInput] = useState(currentName);
  const [isSaving, setIsSaving] = useState(false);

  // State Ubah Kata Sandi
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrentPw, setShowCurrentPw] = useState(false);
  const [showNewPw, setShowNewPw] = useState(false);
  const [showConfirmPw, setShowConfirmPw] = useState(false);
  const [pwError, setPwError] = useState('');
  const [isSavingPw, setIsSavingPw] = useState(false);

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

  const isPwFormReady =
    currentPassword.length > 0 &&
    newPassword.length >= 6 &&
    confirmPassword.length > 0 &&
    !isSavingPw;

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwError('');

    if (!currentPassword) {
      setPwError('Masukkan kata sandi saat ini.');
      return;
    }
    if (newPassword.length < 6) {
      setPwError('Kata sandi baru minimal 6 karakter.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setPwError('Konfirmasi kata sandi baru tidak cocok.');
      return;
    }

    setIsSavingPw(true);
    const res = await onSavePassword(currentPassword, newPassword);
    setIsSavingPw(false);

    if (!res.success) {
      setPwError(res.message || 'Gagal memperbarui kata sandi.');
      return;
    }

    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setShowCurrentPw(false);
    setShowNewPw(false);
    setShowConfirmPw(false);
  };

  const inputWrapperStyle: React.CSSProperties = {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
  };

  const pwInputStyle: React.CSSProperties = {
    width: '100%',
    padding: '10px 42px 10px 14px',
    borderRadius: '12px',
    border: '1px solid #CBD5E1',
    fontSize: '14px',
    color: '#0F172A',
    outline: 'none',
    backgroundColor: '#FFFFFF',
    boxSizing: 'border-box',
  };

  const eyeBtnStyle: React.CSSProperties = {
    position: 'absolute',
    right: '10px',
    background: 'transparent',
    border: 'none',
    color: '#64748B',
    cursor: 'pointer',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '4px',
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

      {/* Form Ubah Nama Admin */}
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

      {/* Divider */}
      <div
        style={{
          height: '1px',
          backgroundColor: '#E2E8F0',
          margin: '24px 0',
        }}
      />

      {/* Form Ubah Kata Sandi Admin */}
      <form onSubmit={handlePasswordSubmit}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            marginBottom: '14px',
          }}
        >
          <Lock size={15} color="#2563EB" />
          <span
            style={{
              fontSize: '13px',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              color: '#0F172A',
            }}
          >
            Ubah Kata Sandi Admin
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div>
            <label
              htmlFor="admin-current-password"
              style={{
                display: 'block',
                fontSize: '13px',
                fontWeight: 600,
                color: '#0F172A',
                marginBottom: '6px',
              }}
            >
              Kata Sandi Saat Ini
            </label>
            <div style={inputWrapperStyle}>
              <input
                id="admin-current-password"
                type={showCurrentPw ? 'text' : 'password'}
                value={currentPassword}
                onChange={(e) => {
                  setCurrentPassword(e.target.value);
                  setPwError('');
                }}
                placeholder="Masukkan kata sandi saat ini..."
                style={pwInputStyle}
              />
              <button
                type="button"
                onClick={() => setShowCurrentPw((v) => !v)}
                style={eyeBtnStyle}
                aria-label="Tampilkan kata sandi saat ini"
              >
                {showCurrentPw ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '12px',
            }}
          >
            <div>
              <label
                htmlFor="admin-new-password"
                style={{
                  display: 'block',
                  fontSize: '13px',
                  fontWeight: 600,
                  color: '#0F172A',
                  marginBottom: '6px',
                }}
              >
                Kata Sandi Baru
              </label>
              <div style={inputWrapperStyle}>
                <input
                  id="admin-new-password"
                  type={showNewPw ? 'text' : 'password'}
                  value={newPassword}
                  onChange={(e) => {
                    setNewPassword(e.target.value);
                    setPwError('');
                  }}
                  placeholder="Minimal 6 karakter..."
                  style={pwInputStyle}
                />
                <button
                  type="button"
                  onClick={() => setShowNewPw((v) => !v)}
                  style={eyeBtnStyle}
                  aria-label="Tampilkan kata sandi baru"
                >
                  {showNewPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div>
              <label
                htmlFor="admin-confirm-password"
                style={{
                  display: 'block',
                  fontSize: '13px',
                  fontWeight: 600,
                  color: '#0F172A',
                  marginBottom: '6px',
                }}
              >
                Konfirmasi Kata Sandi Baru
              </label>
              <div style={inputWrapperStyle}>
                <input
                  id="admin-confirm-password"
                  type={showConfirmPw ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    setPwError('');
                  }}
                  placeholder="Ulangi kata sandi baru..."
                  style={pwInputStyle}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPw((v) => !v)}
                  style={eyeBtnStyle}
                  aria-label="Tampilkan konfirmasi kata sandi"
                >
                  {showConfirmPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
          </div>
        </div>

        {pwError && (
          <p
            style={{
              fontSize: '12px',
              color: '#DC2626',
              marginTop: '8px',
              marginBottom: 0,
            }}
          >
            {pwError}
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
            disabled={!isPwFormReady}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 20px',
              borderRadius: '12px',
              border: 'none',
              backgroundColor: !isPwFormReady ? '#93C5FD' : '#2563EB',
              color: '#FFFFFF',
              fontSize: '13.5px',
              fontWeight: 600,
              cursor: !isPwFormReady ? 'not-allowed' : 'pointer',
              transition: 'background-color 0.15s ease',
            }}
          >
            {isSavingPw && <Loader2 size={15} className="animate-spin" />}
            <span>{isSavingPw ? 'Menyimpan...' : 'Perbarui Kata Sandi'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};

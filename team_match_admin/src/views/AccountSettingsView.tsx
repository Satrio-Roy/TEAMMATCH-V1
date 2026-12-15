import React, { useState } from 'react';
import { useAdmin } from '../context/AdminContext';
import type { StudentProfile } from '../types';
import { AdminNameCard } from '../components/account/AdminNameCard';
import { StudentAccountList } from '../components/account/StudentAccountList';
import { ResetPasswordModal } from '../components/account/ResetPasswordModal';

/**
 * Halaman Pengaturan Akun pada Portal Admin TeamMatch.
 */
export const AccountSettingsView: React.FC = () => {
  const { students, adminName, updateAdminName, updateAdminPassword, resetStudentPassword } = useAdmin();

  const [resetTarget, setResetTarget] = useState<StudentProfile | null>(null);
  const [tempPassword, setTempPassword] = useState<string | null>(null);
  const [isResetting, setIsResetting] = useState(false);

  const handleConfirmReset = async () => {
    if (!resetTarget) return;
    setIsResetting(true);
    const newPass = await resetStudentPassword(resetTarget);
    setIsResetting(false);
    if (newPass) {
      setTempPassword(newPass);
    }
  };

  const handleCloseModal = () => {
    if (isResetting) return;
    setResetTarget(null);
    setTempPassword(null);
  };

  return (
    <div
      style={{
        minHeight: '100%',
        padding: '32px 16px 64px',
        background: 'linear-gradient(135deg, #BAE6FD 0%, #EFF6FF 45%, #F8FAFC 100%)',
      }}
    >
      <div style={{ maxWidth: '750px', margin: '0 auto' }}>
        {/* Section 1: Pengaturan Nama Admin */}
        <section style={{ marginBottom: '48px' }}>
          <div style={{ textAlign: 'center', marginBottom: '20px' }}>
            <h2
              style={{
                fontSize: '22px',
                fontWeight: 800,
                color: '#0F172A',
                margin: 0,
              }}
            >
              Pengaturan Akun Admin
            </h2>
            <p
              style={{
                fontSize: '13.5px',
                color: '#64748B',
                marginTop: '6px',
                marginBottom: 0,
              }}
            >
              Kelola nama dan kata sandi yang digunakan pada akun administrator TeamMatch.
            </p>
          </div>

          <AdminNameCard
            currentName={adminName}
            onSaveName={updateAdminName}
            onSavePassword={updateAdminPassword}
          />
        </section>

        {/* Section 2: Pengelolaan Akun Mahasiswa */}
        <section>
          <div style={{ textAlign: 'center', marginBottom: '20px' }}>
            <h2
              style={{
                fontSize: '22px',
                fontWeight: 800,
                color: '#0F172A',
                margin: 0,
              }}
            >
              Pengelolaan Akun Mahasiswa
            </h2>
            <p
              style={{
                fontSize: '13.5px',
                color: '#64748B',
                marginTop: '6px',
                marginBottom: 0,
              }}
            >
              Kelola akun mahasiswa yang terdaftar di TeamMatch dan lakukan reset kata sandi apabila diperlukan.
            </p>
          </div>

          <StudentAccountList
            students={students}
            onResetPassword={(student) => {
              setTempPassword(null);
              setResetTarget(student);
            }}
          />
        </section>
      </div>

      {/* Modal Konfirmasi & Hasil Reset Password */}
      <ResetPasswordModal
        student={resetTarget}
        tempPassword={tempPassword}
        isLoading={isResetting}
        onConfirm={handleConfirmReset}
        onClose={handleCloseModal}
      />
    </div>
  );
};

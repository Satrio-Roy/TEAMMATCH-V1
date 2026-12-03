import React from 'react';
import type { StudentProfile } from '../../types';

interface StudentRowProps {
  student: StudentProfile;
  onResetPassword: (student: StudentProfile) => void;
}

/**
 * Baris tunggal data mahasiswa dengan tombol Reset Password.
 */
export const StudentRow: React.FC<StudentRowProps> = ({
  student,
  onResetPassword,
}) => {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '12px',
        padding: '14px 8px',
        borderBottom: '1px solid #F1F5F9',
        transition: 'background-color 0.15s ease',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.backgroundColor = '#F8FAFC';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = 'transparent';
      }}
    >
      <div style={{ minWidth: 0, flex: 1 }}>
        <div
          style={{
            fontSize: '14px',
            fontWeight: 700,
            color: '#0F172A',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {student.name}
        </div>
        <div
          style={{
            fontSize: '12.5px',
            color: '#64748B',
            marginTop: '2px',
          }}
        >
          NIM: {student.nim} • {student.prodi}
        </div>
      </div>

      <button
        type="button"
        onClick={() => onResetPassword(student)}
        style={{
          padding: '7px 14px',
          borderRadius: '8px',
          border: '1px solid #FECACA',
          backgroundColor: '#FEF2F2',
          color: '#DC2626',
          fontSize: '12.5px',
          fontWeight: 600,
          cursor: 'pointer',
          flexShrink: 0,
          transition: 'all 0.15s ease',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = '#FEE2E2';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = '#FEF2F2';
        }}
      >
        Reset Password
      </button>
    </div>
  );
};

import React, { useState, useEffect, useMemo } from 'react';
import { Search } from 'lucide-react';
import type { StudentProfile } from '../../types';
import { StudentRow } from './StudentRow';
import { Pagination } from './Pagination';

interface StudentAccountListProps {
  students: StudentProfile[];
  onResetPassword: (student: StudentProfile) => void;
}

/**
 * Daftar akun mahasiswa dengan pencarian debounce 300ms dan pagination 10 item/halaman.
 */
export const StudentAccountList: React.FC<StudentAccountListProps> = ({
  students,
  onResetPassword,
}) => {
  const [searchInput, setSearchInput] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const perPage = 10;

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchInput.trim().toLowerCase());
      setCurrentPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const filteredStudents = useMemo(() => {
    if (!debouncedQuery) return students;
    return students.filter(
      (s) =>
        s.name.toLowerCase().includes(debouncedQuery) ||
        s.nim.toLowerCase().includes(debouncedQuery) ||
        s.prodi.toLowerCase().includes(debouncedQuery),
    );
  }, [students, debouncedQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredStudents.length / perPage));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedStudents = filteredStudents.slice(
    (safePage - 1) * perPage,
    safePage * perPage,
  );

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
      {/* Input Pencarian */}
      <div style={{ position: 'relative', marginBottom: '12px' }}>
        <Search
          size={16}
          color="#94A3B8"
          style={{
            position: 'absolute',
            left: '14px',
            top: '50%',
            transform: 'translateY(-50%)',
          }}
        />
        <input
          type="text"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          placeholder="Cari nama, NIM, atau program studi mahasiswa..."
          style={{
            width: '100%',
            padding: '10px 14px 10px 40px',
            borderRadius: '12px',
            border: '1px solid #E2E8F0',
            fontSize: '13.5px',
            color: '#0F172A',
            outline: 'none',
            backgroundColor: '#FFFFFF',
            boxSizing: 'border-box',
          }}
        />
      </div>

      {/* Daftar Mahasiswa */}
      {paginatedStudents.length === 0 ? (
        <div
          style={{
            padding: '36px 16px',
            textAlign: 'center',
            color: '#64748B',
            fontSize: '13.5px',
          }}
        >
          Tidak ada mahasiswa yang cocok dengan pencarian Anda.
        </div>
      ) : (
        <div>
          {paginatedStudents.map((student) => (
            <StudentRow
              key={student.id}
              student={student}
              onResetPassword={onResetPassword}
            />
          ))}
        </div>
      )}

      {/* Footer Pagination */}
      <Pagination
        currentPage={safePage}
        totalPages={totalPages}
        totalItems={filteredStudents.length}
        perPage={perPage}
        onPageChange={setCurrentPage}
      />
    </div>
  );
};

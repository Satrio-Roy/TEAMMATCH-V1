import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import {
  Trophy,
  Search,
  Clock,
  Bookmark,
  Calendar,
  Landmark,
  SlidersHorizontal,
  AlertCircle,
  AlertTriangle,
  ChevronRight,
  BellRing,
  X,
} from 'lucide-react';

export const CompetitionsView: React.FC = () => {
  const {
    competitions,
    setSelectedCompetitionId,
    toggleBookmarkCompetition,
    urgentCompCount,
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [selectedDeadlineFilter, setSelectedDeadlineFilter] = useState<
    'semua' | 'urgent' | 'thisMonth' | 'saved'
  >('semua');
  const [sortBy, setSortBy] = useState<'deadlineAsc' | 'prizeDesc'>('deadlineAsc');
  const [selectedLevel, setSelectedLevel] = useState<string>('Semua');
  const [onlyFree, setOnlyFree] = useState<boolean>(false);
  const [isFilterModalOpen, setIsFilterModalOpen] = useState<boolean>(false);

  const categories = ['Semua', 'UI/UX Design', 'Software Dev', 'Data Science', 'IoT & Smart City', 'Business', 'KTI'];

  const [referenceNow] = useState(() => Date.now());

  const filteredCompetitions = useMemo(() => {
    const list = competitions.filter((comp) => {
      // 1. Search Query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchTitle = comp.title.toLowerCase().includes(q);
        const matchOrg = comp.organizer.toLowerCase().includes(q);
        const matchCat = comp.category.toLowerCase().includes(q);
        const matchDesc = comp.description.toLowerCase().includes(q);
        const matchSkill = comp.requiredSkills.some((s) => s.toLowerCase().includes(q));
        if (!matchTitle && !matchOrg && !matchCat && !matchDesc && !matchSkill) return false;
      }

      // 2. Category
      if (selectedCategory !== 'Semua') {
        const cat = comp.category.toLowerCase().trim();
        const target = selectedCategory.toLowerCase().trim();
        const matchesAlias =
          (target === 'software dev' && cat.includes('software')) ||
          (target === 'data science' && cat.includes('data science')) ||
          (target === 'iot & smart city' && cat.includes('iot')) ||
          (target === 'ui/ux design' && cat.includes('ui/ux')) ||
          (target === 'business' && (cat.includes('business') || cat.includes('bisnis'))) ||
          (target === 'kti' && cat.includes('kti'));
        if (cat !== target && !matchesAlias) {
          return false;
        }
      }

      // 3. Level
      if (selectedLevel !== 'Semua' && (comp.level || 'Nasional').toLowerCase() !== selectedLevel.toLowerCase()) {
        return false;
      }

      // 4. Only Free
      if (onlyFree && !comp.registrationFee.toLowerCase().includes('gratis')) {
        return false;
      }

      // 5. Deadline Filter
      const diffDays = Math.ceil(
        (new Date(comp.registrationDeadline).getTime() - referenceNow) / (1000 * 60 * 60 * 24)
      );

      if (selectedDeadlineFilter === 'urgent' && (diffDays < 0 || diffDays > 7)) {
        return false;
      }
      if (selectedDeadlineFilter === 'thisMonth' && (diffDays < 0 || diffDays > 30)) {
        return false;
      }
      if (selectedDeadlineFilter === 'saved' && !comp.isBookmarked) {
        return false;
      }

      return true;
    });

    if (sortBy === 'prizeDesc') {
      return [...list].sort((a, b) => {
        const numA = parseInt(a.prizePool.replace(/\D/g, ''), 10) || 0;
        const numB = parseInt(b.prizePool.replace(/\D/g, ''), 10) || 0;
        return numB - numA;
      });
    }

    return [...list].sort(
      (a, b) =>
        new Date(a.registrationDeadline).getTime() - new Date(b.registrationDeadline).getTime()
    );
  }, [
    competitions,
    searchQuery,
    selectedCategory,
    selectedDeadlineFilter,
    selectedLevel,
    onlyFree,
    sortBy,
    referenceNow,
  ]);

  const hasActiveFilter =
    searchQuery.trim() !== '' ||
    selectedCategory !== 'Semua' ||
    selectedDeadlineFilter !== 'semua' ||
    selectedLevel !== 'Semua' ||
    onlyFree;

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('Semua');
    setSelectedDeadlineFilter('semua');
    setSelectedLevel('Semua');
    setOnlyFree(false);
    setSortBy('deadlineAsc');
    setIsFilterModalOpen(false);
  };

  return (
    <div style={{ padding: '16px 0 60px' }}>
      {/* Header */}
      <div style={{ marginBottom: '18px' }}>
        <h1 style={{ fontSize: '22px', fontWeight: 800, color: 'var(--color-text-primary)', letterSpacing: '-0.4px', lineHeight: 1.25 }}>
          Pusat Informasi Lomba
        </h1>
        <p style={{ fontSize: '13px', color: 'var(--color-text-secondary)', marginTop: '2px' }}>
          Katalog Terpusat &amp; Pengingat Deadline
        </p>
      </div>

      {/* Search Bar (Pill Rounded) */}
      <div style={{ position: 'relative', marginBottom: '14px' }}>
        <Search
          size={17}
          color="var(--color-text-muted)"
          style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)' }}
        />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Cari lomba, penyelenggara, atau keahlian"
          className="input-field"
          style={{
            height: '46px',
            paddingLeft: '44px',
            paddingRight: searchQuery ? '40px' : '16px',
            borderRadius: '9999px',
            fontSize: '13.5px',
            backgroundColor: '#FFFFFF',
          }}
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            style={{
              position: 'absolute',
              right: '14px',
              top: '50%',
              transform: 'translateY(-50%)',
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--color-text-muted)',
              display: 'inline-flex',
              alignItems: 'center',
            }}
          >
            <X size={16} />
          </button>
        )}
      </div>

      {/* Row 1: Deadline Filter Chips */}
      <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '8px', marginBottom: '4px' }}>
        <button
          type="button"
          onClick={() => setSelectedDeadlineFilter('semua')}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '7px 14px',
            borderRadius: '9999px',
            fontSize: '12.5px',
            fontWeight: 700,
            whiteSpace: 'nowrap',
            cursor: 'pointer',
            border: `1.5px solid ${selectedDeadlineFilter === 'semua' ? '#93C5FD' : '#E2E8F0'}`,
            backgroundColor: selectedDeadlineFilter === 'semua' ? '#EFF6FF' : '#FFFFFF',
            color: selectedDeadlineFilter === 'semua' ? '#1D4ED8' : 'var(--color-text-secondary)',
          }}
        >
          <span>Semua</span>
        </button>

        <button
          type="button"
          onClick={() => setSelectedDeadlineFilter('urgent')}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '7px 14px',
            borderRadius: '9999px',
            fontSize: '12.5px',
            fontWeight: 700,
            whiteSpace: 'nowrap',
            cursor: 'pointer',
            border: `1.5px solid ${selectedDeadlineFilter === 'urgent' ? '#FCA5A5' : '#E2E8F0'}`,
            backgroundColor: selectedDeadlineFilter === 'urgent' ? '#FEE2E2' : '#FFFFFF',
            color: selectedDeadlineFilter === 'urgent' ? '#DC2626' : 'var(--color-text-primary)',
          }}
        >
          <BellRing size={14} color="#EF4444" />
          <span>Mendesak (&lt;7 Hari)</span>
        </button>

        <button
          type="button"
          onClick={() => setSelectedDeadlineFilter('thisMonth')}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '7px 14px',
            borderRadius: '9999px',
            fontSize: '12.5px',
            fontWeight: 700,
            whiteSpace: 'nowrap',
            cursor: 'pointer',
            border: `1.5px solid ${selectedDeadlineFilter === 'thisMonth' ? '#93C5FD' : '#E2E8F0'}`,
            backgroundColor: selectedDeadlineFilter === 'thisMonth' ? '#DBEAFE' : '#FFFFFF',
            color: selectedDeadlineFilter === 'thisMonth' ? '#1D4ED8' : 'var(--color-text-primary)',
          }}
        >
          <Calendar size={14} />
          <span>Bulan Ini (&lt;30 Hari)</span>
        </button>

        <button
          type="button"
          onClick={() => setSelectedDeadlineFilter('saved')}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '7px 14px',
            borderRadius: '9999px',
            fontSize: '12.5px',
            fontWeight: 700,
            whiteSpace: 'nowrap',
            cursor: 'pointer',
            border: `1.5px solid ${selectedDeadlineFilter === 'saved' ? '#93C5FD' : '#E2E8F0'}`,
            backgroundColor: selectedDeadlineFilter === 'saved' ? '#DBEAFE' : '#FFFFFF',
            color: selectedDeadlineFilter === 'saved' ? '#1D4ED8' : 'var(--color-text-primary)',
          }}
        >
          <Bookmark size={14} />
          <span>Tersimpan</span>
        </button>
      </div>

      {/* Row 2: Category Filter Chips */}
      <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '10px', marginBottom: '10px' }}>
        {categories.map((cat) => {
          const isSelected = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              style={{
                padding: '6px 14px',
                borderRadius: '9999px',
                fontSize: '12.5px',
                fontWeight: isSelected ? 700 : 500,
                whiteSpace: 'nowrap',
                cursor: 'pointer',
                border: `1.5px solid ${isSelected ? '#6EE7B7' : '#E2E8F0'}`,
                backgroundColor: isSelected ? '#ECFDF5' : '#FFFFFF',
                color: isSelected ? '#059669' : 'var(--color-text-secondary)',
              }}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Row 3: Counter & Filter & Urutkan Button */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', marginBottom: '14px', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--color-text-primary)' }}>
            Menampilkan {filteredCompetitions.length} Lomba
          </span>
          {hasActiveFilter && (
            <button
              type="button"
              onClick={resetFilters}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--color-primary)',
                fontSize: '12px',
                fontWeight: 700,
                cursor: 'pointer',
                textDecoration: 'underline',
              }}
            >
              Reset
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={() => setIsFilterModalOpen(true)}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '7px',
            padding: '7px 14px',
            borderRadius: '9999px',
            backgroundColor: '#FFFFFF',
            border: '1px solid #CBD5E1',
            fontSize: '12.5px',
            fontWeight: 700,
            color: 'var(--color-text-primary)',
            cursor: 'pointer',
            boxShadow: '0 2px 6px rgba(15, 23, 42, 0.04)',
          }}
        >
          <SlidersHorizontal size={14} />
          <span>Filter &amp; Urutkan</span>
        </button>
      </div>

      {/* Urgent Warning Banner (Coral-Pink Card) */}
      {urgentCompCount > 0 && selectedDeadlineFilter !== 'urgent' && (
        <div
          style={{
            padding: '16px 18px',
            backgroundColor: '#FFF1F2',
            border: '1px solid #FECDD3',
            borderRadius: '20px',
            marginBottom: '18px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '14px',
            flexWrap: 'wrap',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', minWidth: 0, flex: 1 }}>
            <div
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '50%',
                backgroundColor: '#FFFFFF',
                color: '#F43F5E',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                boxShadow: '0 2px 8px rgba(244, 63, 94, 0.12)',
              }}
            >
              <AlertCircle size={22} />
            </div>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: '14px', fontWeight: 800, color: '#E11D48', lineHeight: 1.3 }}>
                Perhatian: {urgentCompCount} Lomba Segera Ditutup!
              </div>
              <div style={{ fontSize: '12px', color: 'var(--color-text-primary)', marginTop: '2px' }}>
                Deadline kurang dari 7 hari. Jangan sampai terlambat mendaftar!
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setSelectedDeadlineFilter('urgent')}
            style={{
              padding: '9px 18px',
              borderRadius: '9999px',
              backgroundColor: '#F43F5E',
              color: '#FFFFFF',
              border: 'none',
              fontSize: '12.5px',
              fontWeight: 700,
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              boxShadow: '0 4px 12px rgba(244, 63, 94, 0.25)',
            }}
          >
            Lihat Lomba
          </button>
        </div>
      )}

      {/* Competition Cards Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '18px' }}>
        {filteredCompetitions.map((comp) => {
          const diffDays = Math.ceil(
            (new Date(comp.registrationDeadline).getTime() - referenceNow) / (1000 * 60 * 60 * 24)
          );
          const isExpired = diffDays < 0;
          const isCritical = !isExpired && diffDays <= 3;
          const isUrgent = !isExpired && diffDays <= 7;
          const isFree = comp.registrationFee.toLowerCase().includes('gratis');
          const parsedDeadline = comp.registrationDeadline ? new Date(comp.registrationDeadline) : null;
          const deadlineText =
            parsedDeadline && !Number.isNaN(parsedDeadline.getTime())
              ? parsedDeadline.toLocaleDateString('id-ID', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric',
                })
              : comp.registrationDeadline || '-';

          let urgencyText = `Buka s/d ${comp.registrationDeadline}`;
          if (isExpired) {
            urgencyText = 'Pendaftaran Ditutup';
          } else if (diffDays === 0) {
            urgencyText = 'Tutup Hari Ini';
          } else if (diffDays === 1) {
            urgencyText = 'Tutup Besok (H-1)';
          } else if (diffDays <= 3) {
            urgencyText = `Tersisa ${diffDays} Hari (Mendesak)`;
          } else if (diffDays <= 7) {
            urgencyText = `Tersisa ${diffDays} Hari`;
          }

          return (
            <div
              key={comp.id}
              onClick={() => setSelectedCompetitionId(comp.id)}
              className="tm-card tm-card-interactive"
              style={{
                borderRadius: '22px',
                backgroundColor: '#FFFFFF',
                padding: '18px 20px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                cursor: 'pointer',
                border: isCritical
                  ? '1.5px solid rgba(244, 63, 94, 0.35)'
                  : '1px solid var(--color-border)',
              }}
            >
              <div>
                {/* Header Badges: Category, Level & Urgency */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap', marginBottom: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                    <span style={{ padding: '4px 10px', borderRadius: '9999px', backgroundColor: 'var(--color-primary-pale)', border: '1px solid var(--color-primary-light)', color: 'var(--color-primary)', fontSize: '11px', fontWeight: 700 }}>
                      {comp.category}
                    </span>
                    <span style={{ padding: '4px 10px', borderRadius: '9999px', backgroundColor: 'var(--color-surface-variant)', border: '1px solid var(--color-border)', color: 'var(--color-text-secondary)', fontSize: '10.5px', fontWeight: 600 }}>
                      {comp.level}
                    </span>
                  </div>

                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      padding: '4px 10px',
                      borderRadius: '9999px',
                      fontSize: '11px',
                      fontWeight: 700,
                      backgroundColor: isUrgent ? '#FFF1F2' : '#EFF6FF',
                      border: `1px solid ${isUrgent ? '#FECDD3' : '#BFDBFE'}`,
                      color: isUrgent ? '#E11D48' : '#1D4ED8',
                    }}
                  >
                    {isUrgent && <AlertTriangle size={12} />}
                    <span>{urgencyText}</span>
                  </span>
                </div>

                {/* Title */}
                <h3 style={{ fontSize: '16.5px', fontWeight: 800, color: 'var(--color-text-primary)', marginBottom: '6px', lineHeight: 1.35 }}>
                  {comp.title}
                </h3>

                {/* Organizer */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12.5px', color: 'var(--color-text-secondary)', marginBottom: '12px' }}>
                  <Landmark size={14} color="var(--color-text-muted)" style={{ flexShrink: 0 }} />
                  <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {comp.organizer}
                  </span>
                </div>

                {/* Prize Pool & Fee Pills */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
                  {comp.prizePool && (
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '4px 11px', borderRadius: '9999px', backgroundColor: '#FEF3C7', border: '1px solid #FDE68A', color: '#B45309', fontSize: '11.5px', fontWeight: 700 }}>
                      <Trophy size={13} />
                      <span>{comp.prizePool}</span>
                    </span>
                  )}

                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      padding: '4px 11px',
                      borderRadius: '9999px',
                      fontSize: '11.5px',
                      fontWeight: 700,
                      backgroundColor: isFree ? '#DCFCE7' : '#EFF6FF',
                      border: `1px solid ${isFree ? '#BBF7D0' : '#BFDBFE'}`,
                      color: isFree ? '#15803D' : '#1D4ED8',
                    }}
                  >
                    {comp.registrationFee}
                  </span>
                </div>

                {/* Hashtag Skills */}
                {comp.requiredSkills.length > 0 && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '12px' }}>
                    {comp.requiredSkills.slice(0, 3).map((skill, idx) => (
                      <span
                        key={idx}
                        style={{
                          padding: '3px 9px',
                          borderRadius: '9999px',
                          backgroundColor: 'var(--color-surface-variant)',
                          border: '1px solid var(--color-border)',
                          color: 'var(--color-text-secondary)',
                          fontSize: '10.5px',
                          fontWeight: 500,
                        }}
                      >
                        #{skill}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Footer */}
              <div
                style={{
                  borderTop: '1px solid var(--color-border-subtle)',
                  paddingTop: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '12px', color: comp.hasReminder ? 'var(--color-primary)' : 'var(--color-text-muted)', fontWeight: 600 }}>
                  {comp.hasReminder ? <BellRing size={14} /> : <Clock size={14} />}
                  <span>
                    {comp.hasReminder ? `Pengingat Aktif • ${deadlineText}` : `Batas Pendaftaran: ${deadlineText}`}
                  </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleBookmarkCompetition(comp.id);
                    }}
                    className="btn-icon"
                    style={{
                      width: '32px',
                      height: '32px',
                      border: 'none',
                      backgroundColor: 'transparent',
                      color: comp.isBookmarked ? 'var(--color-primary)' : 'var(--color-text-muted)',
                    }}
                    title="Simpan Lomba"
                  >
                    <Bookmark size={16} fill={comp.isBookmarked ? 'currentColor' : 'none'} />
                  </button>
                  <ChevronRight size={15} color="var(--color-text-muted)" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Filter & Urutkan Modal */}
      {isFilterModalOpen && (
        <div className="modal-overlay" onClick={() => setIsFilterModalOpen(false)} style={{ zIndex: 1050 }}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '440px', padding: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
              <h3 style={{ fontSize: '16px', fontWeight: 800, color: 'var(--color-text-primary)' }}>
                Filter &amp; Urutkan Lomba
              </h3>
              <button type="button" onClick={() => setIsFilterModalOpen(false)} className="btn-icon" style={{ width: '32px', height: '32px' }}>
                <X size={16} />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: 'var(--color-text-secondary)', marginBottom: '5px' }}>
                  Urutkan Berdasarkan
                </label>
                <select value={sortBy} onChange={(e) => setSortBy(e.target.value as 'deadlineAsc' | 'prizeDesc')} className="input-field">
                  <option value="deadlineAsc">Batas Pendaftaran Terdekat</option>
                  <option value="prizeDesc">Total Hadiah Terbesar</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: 'var(--color-text-secondary)', marginBottom: '5px' }}>
                  Tingkat Kompetisi
                </label>
                <select value={selectedLevel} onChange={(e) => setSelectedLevel(e.target.value)} className="input-field">
                  <option value="Semua">Semua Tingkat</option>
                  <option value="Nasional">Nasional</option>
                  <option value="Internasional">Internasional</option>
                  <option value="Regional">Regional</option>
                  <option value="Universitas">Universitas</option>
                </select>
              </div>

              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', fontWeight: 600, cursor: 'pointer' }}>
                <input type="checkbox" checked={onlyFree} onChange={(e) => setOnlyFree(e.target.checked)} />
                <span>Hanya Tampilkan Lomba Gratis</span>
              </label>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '20px' }}>
              <button type="button" onClick={resetFilters} className="btn btn-sm btn-outline">Reset</button>
              <button type="button" onClick={() => setIsFilterModalOpen(false)} className="btn btn-sm btn-primary">Terapkan</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

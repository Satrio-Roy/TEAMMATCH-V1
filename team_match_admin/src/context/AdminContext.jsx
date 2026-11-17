import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  initLocalStorage,
  loadProjects,
  saveProjects,
  loadStudents,
  saveStudents,
  loadCompetitions,
  saveCompetitions,
  loadSawWeights,
  saveSawWeights as saveWeightsToStorage,
  loadActivityLogs,
  saveActivityLogs,
  loadBroadcasts,
  saveBroadcasts,
  resetAllMockData,
} from '../data/dataStore';

const AdminContext = createContext(null);

export function AdminProvider({ children }) {
  const [activeView, setActiveView] = useState('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [prodiFilter, setProdiFilter] = useState('all');

  const [projects, setProjects] = useState([]);
  const [students, setStudents] = useState([]);
  const [competitions, setCompetitions] = useState([]);
  const [sawWeights, setSawWeights] = useState({
    skill_match: 0.30,
    interest_match: 0.20,
    study_program_match: 0.15,
    availability: 0.15,
    experience: 0.10,
    gpa: 0.10
  });
  const [activityLogs, setActivityLogs] = useState([]);
  const [broadcasts, setBroadcasts] = useState([]);
  const [toasts, setToasts] = useState([]);

  // Admin Auth State
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('tm_admin_auth_session') === 'true';
  });
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('tm_admin_user');
    return saved ? JSON.parse(saved) : {
      name: 'Dr. Hendra, M.T.',
      role: 'Koordinator PJBL Kampus',
      nip: '198504122010121002',
      initials: 'DH'
    };
  });

  // Modals state
  const [activeModal, setActiveModal] = useState({
    name: null, // 'projectDetail' | 'poster' | 'intervention' | 'studentDetail' | 'competition' | 'deleteProject' | 'deleteCompetition'
    payload: null
  });

  // Initialize data on mount
  useEffect(() => {
    initLocalStorage();
    setProjects(loadProjects());
    setStudents(loadStudents());
    setCompetitions(loadCompetitions());
    setSawWeights(loadSawWeights());
    setActivityLogs(loadActivityLogs());
    setBroadcasts(loadBroadcasts());
  }, []);

  const showToast = useCallback((message, type = 'success') => {
    const id = 'toast-' + Date.now() + '-' + Math.random().toString(36).substr(2, 4);
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3800);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  const addLog = useCallback((action, detail, type = 'info') => {
    const newLog = {
      id: 'log-' + Date.now(),
      action,
      detail,
      time: 'Baru saja',
      type
    };
    setActivityLogs(prev => {
      const updated = [newLog, ...prev].slice(0, 20);
      saveActivityLogs(updated);
      return updated;
    });
  }, []);

  const openModal = useCallback((name, payload = null) => {
    setActiveModal({ name, payload });
  }, []);

  const closeModal = useCallback(() => {
    setActiveModal({ name: null, payload: null });
  }, []);

  // Project Actions
  const approveProject = useCallback((projectId) => {
    setProjects(prev => {
      const updated = prev.map(p => {
        if (p.id === projectId) {
          return { ...p, status: 'approved' };
        }
        return p;
      });
      saveProjects(updated);
      const proj = prev.find(p => p.id === projectId);
      if (proj) {
        addLog('Status Proyek Diperbarui', `Proyek "${proj.title}" diubah menjadi APPROVED`, 'success');
        showToast(`Proyek "${proj.title}" resmi disetujui (ACC) & dipublikasikan!`, 'success');
      }
      return updated;
    });
  }, [addLog, showToast]);

  const rejectProject = useCallback((projectId) => {
    setProjects(prev => {
      const updated = prev.map(p => {
        if (p.id === projectId) {
          return { ...p, status: 'rejected' };
        }
        return p;
      });
      saveProjects(updated);
      const proj = prev.find(p => p.id === projectId);
      if (proj) {
        addLog('Status Proyek Diperbarui', `Proyek "${proj.title}" diubah menjadi REJECTED`, 'warning');
        showToast(`Proyek "${proj.title}" telah ditolak`, 'warning');
      }
      return updated;
    });
  }, [addLog, showToast]);

  const deleteProject = useCallback((projectId, reason = 'Pelanggaran Ketentuan Kampus') => {
    const projToDelete = projects.find(p => p.id === projectId);
    if (!projToDelete) return;

    // Reset students enrolled in this project
    setStudents(prevStudents => {
      const updatedStudents = prevStudents.map(s => {
        if (s.activeProjectId === projectId) {
          return { ...s, activeProjectId: null, statusTeam: 'Belum Ada Tim' };
        }
        return s;
      });
      saveStudents(updatedStudents);
      return updatedStudents;
    });

    setProjects(prevProjects => {
      const updatedProjects = prevProjects.filter(p => p.id !== projectId);
      saveProjects(updatedProjects);
      return updatedProjects;
    });

    addLog('Proyek Di-Take Down', `Proyek "${projToDelete.title}" dihapus permanen. Alasan: ${reason}`, 'warning');
    showToast(`Proyek "${projToDelete.title}" berhasil di-take down permanen karena ${reason}`, 'warning');
    closeModal();
  }, [projects, addLog, showToast, closeModal]);

  const assignStudentToProject = useCallback((projectId, studentId, roleName) => {
    const proj = projects.find(p => p.id === projectId);
    const stud = students.find(s => s.id === studentId);

    if (proj && stud) {
      if (proj.members.some(m => m.id === studentId)) {
        showToast('Mahasiswa sudah terdaftar dalam proyek ini', 'warning');
        return false;
      }

      const updatedMembers = [...proj.members, { id: stud.id, name: stud.name, role: roleName || 'Anggota Tim' }];
      const newFilled = updatedMembers.length;
      const newUrgency = newFilled >= proj.memberSlots ? 'none' : proj.urgency;

      setProjects(prev => {
        const updated = prev.map(p => {
          if (p.id === projectId) {
            return {
              ...p,
              members: updatedMembers,
              filledSlots: newFilled,
              urgency: newUrgency
            };
          }
          return p;
        });
        saveProjects(updated);
        return updated;
      });

      setStudents(prev => {
        const updated = prev.map(s => {
          if (s.id === studentId) {
            return {
              ...s,
              statusTeam: 'Anggota Tim',
              activeProjectId: proj.id
            };
          }
          return s;
        });
        saveStudents(updated);
        return updated;
      });

      addLog('Intervensi Tim Sukses', `Dosen memasangkan ${stud.name} (${roleName}) ke proyek "${proj.title}"`, 'success');
      showToast(`Mahasiswa ${stud.name} berhasil dipasangkan ke dalam proyek!`, 'success');
      closeModal();
      return true;
    }
    return false;
  }, [projects, students, addLog, showToast, closeModal]);

  // Portfolio Verification Actions
  const verifyPortfolio = useCallback((studentId) => {
    let studentName = '';
    setStudents(prev => {
      const updated = prev.map(s => {
        if (s.id === studentId) {
          studentName = s.name;
          const currentVerif = s.portfolioVerification || {};
          return {
            ...s,
            portfolioVerification: {
              ...currentVerif,
              status: 'verified',
              verifiedAt: new Date().toISOString().split('T')[0],
              reviewerNotes: 'Portofolio memenuhi syarat dan telah disetujui oleh Koordinator PJBL.'
            }
          };
        }
        return s;
      });
      saveStudents(updated);

      try {
        const studentRaw = localStorage.getItem("tm_profiles");
        if (studentRaw) {
          const profiles = JSON.parse(studentRaw);
          const updatedProfiles = profiles.map(p => {
            if (p.id === studentId) {
              const currentV = p.portfolioVerification || {};
              return {
                ...p,
                portfolioVerification: {
                  ...currentV,
                  status: 'verified',
                  verifiedAt: new Date().toISOString().split('T')[0],
                  reviewerNotes: 'Portofolio memenuhi syarat dan telah disetujui oleh Koordinator PJBL.'
                }
              };
            }
            return p;
          });
          localStorage.setItem("tm_profiles", JSON.stringify(updatedProfiles));
        }
      } catch {
        // ignore
      }

      return updated;
    });

    addLog('Portofolio Terverifikasi', `Portofolio ${studentName || studentId} resmi disetujui (ACC)`, 'success');
    showToast(`Portofolio ${studentName || 'mahasiswa'} berhasil disetujui & diverifikasi!`, 'success');
    closeModal();
  }, [addLog, showToast, closeModal]);

  const requestPortfolioRevision = useCallback((studentId, reviewerNotes) => {
    let studentName = '';
    setStudents(prev => {
      const updated = prev.map(s => {
        if (s.id === studentId) {
          studentName = s.name;
          const currentVerif = s.portfolioVerification || {};
          return {
            ...s,
            portfolioVerification: {
              ...currentVerif,
              status: 'revision',
              reviewerNotes
            }
          };
        }
        return s;
      });
      saveStudents(updated);

      try {
        const studentRaw = localStorage.getItem("tm_profiles");
        if (studentRaw) {
          const profiles = JSON.parse(studentRaw);
          const updatedProfiles = profiles.map(p => {
            if (p.id === studentId) {
              const currentV = p.portfolioVerification || {};
              return {
                ...p,
                portfolioVerification: {
                  ...currentV,
                  status: 'revision',
                  reviewerNotes
                }
              };
            }
            return p;
          });
          localStorage.setItem("tm_profiles", JSON.stringify(updatedProfiles));
        }
      } catch {
        // ignore
      }

      return updated;
    });

    addLog('Revisi Portofolio', `Catatan revisi dikirimkan ke ${studentName || studentId}`, 'warning');
    showToast(`Catatan perbaikan portofolio berhasil dikirim ke mahasiswa!`, 'warning');
    closeModal();
  }, [addLog, showToast, closeModal]);

  // Competition Actions
  const addCompetition = useCallback((compData) => {
    const newComp = {
      ...compData,
      id: 'comp-' + Date.now(),
      registeredTeams: compData.registeredTeams || 0,
      registeredTeamsList: compData.registeredTeamsList || [],
      status: compData.status || 'Aktif'
    };

    setCompetitions(prev => {
      const updated = [newComp, ...prev];
      saveCompetitions(updated);
      return updated;
    });

    addLog('Katalog Lomba Ditambah', `Lomba "${newComp.title}" berhasil dipublikasikan ke mahasiswa`, 'success');
    showToast(`Kompetisi "${newComp.title}" berhasil dipublikasikan!`, 'success');
    closeModal();
  }, [addLog, showToast, closeModal]);

  const updateCompetition = useCallback((compId, updatedData) => {
    setCompetitions(prev => {
      const updated = prev.map(c => {
        if (c.id === compId) {
          return { ...c, ...updatedData };
        }
        return c;
      });
      saveCompetitions(updated);
      return updated;
    });

    const comp = competitions.find(c => c.id === compId);
    addLog('Lomba Diperbarui', `Informasi kompetisi "${comp ? comp.title : compId}" berhasil diperbarui`, 'info');
    showToast(`Kompetisi berhasil diperbarui!`, 'success');
    closeModal();
  }, [competitions, addLog, showToast, closeModal]);

  const deleteCompetition = useCallback((compId) => {
    const compToDelete = competitions.find(c => c.id === compId);
    setCompetitions(prev => {
      const updated = prev.filter(c => c.id !== compId);
      saveCompetitions(updated);
      return updated;
    });

    if (compToDelete) {
      addLog('Lomba Dihapus', `Kompetisi "${compToDelete.title}" telah dihapus dari katalog`, 'warning');
      showToast(`Kompetisi "${compToDelete.title}" berhasil dihapus dari katalog`, 'warning');
    }
    closeModal();
  }, [competitions, addLog, showToast, closeModal]);

  // SAW Weights Actions
  const saveSawWeights = useCallback((newWeights) => {
    setSawWeights(newWeights);
    saveWeightsToStorage(newWeights);
    addLog('Bobot SPK SAW Diperbarui', 'Konfigurasi 6 kriteria algoritma pencocokan disimpan', 'info');
    showToast('Konfigurasi bobot SAW berhasil disimpan!', 'success');
  }, [addLog, showToast]);

  // SIAKAD Sync Simulation
  const syncSiakad = useCallback(() => {
    showToast('Menghubungkan ke API SIAKAD Kampus...', 'info');
    setTimeout(() => {
      showToast('Sinkronisasi Berhasil: 8 Mahasiswa & Riwayat KRS Terkini Diperbarui!', 'success');
      addLog('Sinkronisasi SIAKAD', 'Pembaruan data 8 mahasiswa aktif semester ganjil', 'info');
    }, 1200);
  }, [showToast, addLog]);

  // Broadcast Push Notifications
  const sendBroadcast = useCallback((title, message, target = 'Semua Mahasiswa', priority = 'normal') => {
    const newBcast = {
      id: 'bcast-' + Date.now(),
      title,
      message,
      target,
      priority,
      sentAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      sender: 'Dr. Hendra, M.T. (Koordinator PJBL)',
      readCount: 0
    };
    setBroadcasts(prev => {
      const updated = [newBcast, ...prev];
      saveBroadcasts(updated);
      return updated;
    });
    addLog('Broadcast Dikirim', `Pengumuman "${title}" disiarkan ke ${target}`, 'info');
    showToast(`Broadcast "${title}" berhasil dikirimkan ke mahasiswa!`, 'success');
  }, [addLog, showToast]);

  // Admin Authentication Actions
  const login = useCallback((adminUser = null) => {
    if (adminUser) {
      setCurrentUser(adminUser);
      localStorage.setItem('tm_admin_user', JSON.stringify(adminUser));
    }
    setIsAuthenticated(true);
    localStorage.setItem('tm_admin_auth_session', 'true');
    showToast(`Selamat datang, ${adminUser?.name || 'Admin'}!`, 'success');
  }, [showToast]);

  const logout = useCallback(() => {
    setIsAuthenticated(false);
    localStorage.removeItem('tm_admin_auth_session');
    showToast('Anda telah keluar dari Portal Admin.', 'info');
  }, [showToast]);

  // Reset Data to Factory Mock
  const resetData = useCallback(() => {
    resetAllMockData();
    setProjects(loadProjects());
    setStudents(loadStudents());
    setCompetitions(loadCompetitions());
    setSawWeights(loadSawWeights());
    setActivityLogs(loadActivityLogs());
    setBroadcasts(loadBroadcasts());
    showToast('Data berhasil di-reset ke setelan awal!', 'info');
  }, [showToast]);

  const pendingPortfoliosCount = students.filter(s => s.portfolioVerification?.status === 'pending').length;
  const urgentProjectsCount = projects.filter(p => p.urgency === 'high' || p.status === 'pending').length;
  const unreadNotifsCount = pendingPortfoliosCount + urgentProjectsCount;

  const value = {
    activeView,
    setActiveView,
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    prodiFilter,
    setProdiFilter,
    projects,
    students,
    competitions,
    sawWeights,
    activityLogs,
    broadcasts,
    sendBroadcast,
    pendingPortfoliosCount,
    urgentProjectsCount,
    unreadNotifsCount,
    isAuthenticated,
    currentUser,
    login,
    logout,
    toasts,
    showToast,
    removeToast,
    activeModal,
    openModal,
    closeModal,
    approveProject,
    rejectProject,
    deleteProject,
    assignStudentToProject,
    addCompetition,
    updateCompetition,
    deleteCompetition,
    saveSawWeights,
    verifyPortfolio,
    requestPortfolioRevision,
    syncSiakad,
    resetData,
  };

  return (
    <AdminContext.Provider value={value}>
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const ctx = useContext(AdminContext);
  if (!ctx) throw new Error('useAdmin must be used within an AdminProvider');
  return ctx;
}

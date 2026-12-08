import React, { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type {
  StudentProfile,
  PortfolioItem,
  Project,
  JoinRequest,
  ProjectInvitation,
  Competition,
  Conversation,
  Message,
} from '../types';
import {
  initialProfiles,
  initialProjects,
  initialJoinRequests,
  initialInvitations,
  initialCompetitions,
  initialConversations,
  initialMessages,
} from '../data/mockSeedData';

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'info' | 'error';
}

interface AppContextType {
  // Profiles & Auth
  isAuthenticated: boolean;
  currentUserEmail: string;
  login: (email: string, password?: string) => { success: boolean; role: 'student' | 'admin'; message?: string };
  logout: () => void;
  currentProfile: StudentProfile;
  allProfiles: StudentProfile[];
  switchProfile: (profileId: string) => void;
  updateProfile: (updated: Partial<StudentProfile>) => void;
  submitPortfolioItem: (item: Omit<PortfolioItem, 'id' | 'verificationStatus'>) => void;
  deletePortfolioItem: (itemId: string) => void;

  // Projects
  projects: Project[];
  bookmarkedProjectIds: string[];
  toggleBookmarkProject: (projectId: string) => void;
  createProject: (newProject: Omit<Project, 'id' | 'createdAt' | 'ownerId'>) => void;
  updateProject: (id: string, updated: Partial<Project>) => void;
  deleteProject: (id: string) => void;

  // Join Requests
  joinRequests: JoinRequest[];
  applyToProject: (projectId: string, roleApplied: string, message: string) => void;
  respondJoinRequest: (requestId: string, status: 'accepted' | 'rejected', note?: string) => void;
  cancelJoinRequest: (requestId: string) => void;

  // Invitations
  invitations: ProjectInvitation[];
  respondInvitation: (invitationId: string, status: 'accepted' | 'rejected', declineReason?: string) => void;
  sendInvitation: (projectId: string, invitedStudentId: string, roleOffered: string, message: string) => void;
  cancelInvitation: (invitationId: string) => void;

  // Competitions
  competitions: Competition[];
  toggleBookmarkCompetition: (compId: string) => void;
  toggleReminderCompetition: (compId: string) => void;

  // Chat & Messaging
  conversations: Conversation[];
  messages: Message[];
  activeChatPartnerId: string | null;
  setActiveChatPartnerId: (partnerId: string | null) => void;
  sendMessage: (receiverId: string, body: string) => void;
  togglePinConversation: (partnerId: string) => void;
  deleteConversation: (partnerId: string) => void;

  // Navigation & Modals
  activeTab: string;
  setActiveTab: (tab: string) => void;
  selectedProjectId: string | null;
  setSelectedProjectId: (id: string | null) => void;
  shareProjectId: string | null;
  setShareProjectId: (id: string | null) => void;
  selectedCandidate: StudentProfile | null;
  setSelectedCandidate: (candidate: StudentProfile | null) => void;
  inviteCandidateTarget: { candidate: StudentProfile; project?: Project } | null;
  setInviteCandidateTarget: (target: { candidate: StudentProfile; project?: Project } | null) => void;
  selectedCompetitionId: string | null;
  setSelectedCompetitionId: (id: string | null) => void;
  isProjectFormOpen: boolean;
  setIsProjectFormOpen: (open: boolean) => void;
  editingProject: Project | null;
  setEditingProject: (project: Project | null) => void;

  // Badges & Counters
  urgentCompCount: number;
  pendingInvitationCount: number;
  incomingJoinRequestCount: number;
  unreadMessageCount: number;

  // System & Toast
  toasts: Toast[];
  showToast: (message: string, type?: 'success' | 'info' | 'error') => void;
  resetDemoData: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Auth
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem('tm_auth_student') === 'true';
  });
  const [currentUserEmail, setCurrentUserEmail] = useState<string>(() => {
    return localStorage.getItem('tm_user_email') || 'ahmad.fauzan@student.ac.id';
  });

  // Profiles
  const [allProfiles, setAllProfiles] = useState<StudentProfile[]>(() => {
    const saved = localStorage.getItem('tm_profiles');
    return saved ? JSON.parse(saved) : initialProfiles;
  });
  const [currentProfileId, setCurrentProfileId] = useState<string>(() => {
    return localStorage.getItem('tm_current_id') || 'student-1';
  });

  const currentProfile = allProfiles.find((p) => p.id === currentProfileId) || allProfiles[0];

  // Projects
  const [projects, setProjects] = useState<Project[]>(() => {
    const saved = localStorage.getItem('tm_projects');
    return saved ? JSON.parse(saved) : initialProjects;
  });
  const [bookmarkedProjectIds, setBookmarkedProjectIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('tm_bookmarks');
    return saved ? JSON.parse(saved) : ['proj-2'];
  });

  // Join Requests
  const [joinRequests, setJoinRequests] = useState<JoinRequest[]>(() => {
    const saved = localStorage.getItem('tm_requests');
    return saved ? JSON.parse(saved) : initialJoinRequests;
  });

  // Invitations
  const [invitations, setInvitations] = useState<ProjectInvitation[]>(() => {
    const saved = localStorage.getItem('tm_invitations');
    return saved ? JSON.parse(saved) : initialInvitations;
  });

  // Competitions
  const [competitions, setCompetitions] = useState<Competition[]>(() => {
    const saved = localStorage.getItem('tm_competitions');
    return saved ? JSON.parse(saved) : initialCompetitions;
  });

  // Chat
  const [conversations, setConversations] = useState<Conversation[]>(() => {
    const saved = localStorage.getItem('tm_conversations');
    return saved ? JSON.parse(saved) : initialConversations;
  });
  const [messages, setMessages] = useState<Message[]>(() => {
    const saved = localStorage.getItem('tm_messages');
    return saved ? JSON.parse(saved) : initialMessages;
  });

  // Navigation & Modals
  const [activeTab, setActiveTab] = useState<string>(() => {
    if (typeof window === 'undefined') return 'home';
    const params = new URLSearchParams(window.location.search);
    return params.get('activeTab') || 'home';
  });
  const [activeChatPartnerId, setActiveChatPartnerId] = useState<string | null>(null);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(() => {
    if (typeof window === 'undefined') return null;
    const params = new URLSearchParams(window.location.search);
    const fromQuery = params.get('project');
    if (fromQuery) return fromQuery;
    const hash = window.location.hash;
    if (hash.startsWith('#project-')) {
      return hash.replace('#project-', '') || null;
    }
    return null;
  });
  const [shareProjectId, setShareProjectId] = useState<string | null>(null);
  const [selectedCandidate, setSelectedCandidate] = useState<StudentProfile | null>(null);
  const [selectedCompetitionId, setSelectedCompetitionId] = useState<string | null>(null);
  const [isProjectFormOpen, setIsProjectFormOpen] = useState<boolean>(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [inviteCandidateTarget, setInviteCandidateTarget] = useState<{ candidate: StudentProfile; project?: Project } | null>(null);

  // Toast
  const [toasts, setToasts] = useState<Toast[]>([]);

  // Sync to LocalStorage
  useEffect(() => {
    localStorage.setItem('tm_profiles', JSON.stringify(allProfiles));
  }, [allProfiles]);
  useEffect(() => {
    localStorage.setItem('tm_current_id', currentProfileId);
  }, [currentProfileId]);
  useEffect(() => {
    localStorage.setItem('tm_projects', JSON.stringify(projects));
  }, [projects]);
  useEffect(() => {
    localStorage.setItem('tm_bookmarks', JSON.stringify(bookmarkedProjectIds));
  }, [bookmarkedProjectIds]);
  useEffect(() => {
    localStorage.setItem('tm_requests', JSON.stringify(joinRequests));
  }, [joinRequests]);
  useEffect(() => {
    localStorage.setItem('tm_invitations', JSON.stringify(invitations));
  }, [invitations]);
  useEffect(() => {
    localStorage.setItem('tm_competitions', JSON.stringify(competitions));
  }, [competitions]);
  useEffect(() => {
    localStorage.setItem('tm_messages', JSON.stringify(messages));
  }, [messages]);

  const showToast = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    const id = Date.now().toString() + Math.random().toString();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  };

  const switchProfile = (profileId: string) => {
    const found = allProfiles.find((p) => p.id === profileId);
    if (found) {
      setCurrentProfileId(profileId);
      showToast(`Beralih ke akun ${found.fullName}`);
    }
  };

  const updateProfile = (updated: Partial<StudentProfile>) => {
    const merged = { ...currentProfile, ...updated };
    setAllProfiles((prev) =>
      prev.map((p) => (p.id === currentProfile.id ? merged : p))
    );
    // Sinkronkan ke API Laravel PostgreSQL agar status ketersediaan & profil sama di Web dan Mobile
    if (/^\d+$/.test(String(currentProfile.id))) {
      fetch(`http://127.0.0.1:8000/api/mahasiswa/${encodeURIComponent(currentProfile.id)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          bio: merged.bio,
          jurusan: merged.studyProgram,
          study_program: merged.studyProgram,
          keahlian: merged.skills,
          skills: merged.skills,
          ketersediaan: merged.availability,
          availability: merged.availability,
          ipk: merged.gpa,
          gpa: merged.gpa,
          tautan: merged.portfolioLinks,
          portfolio_links: merged.portfolioLinks,
        }),
      }).catch(() => {});
    }
    showToast('Profil berhasil diperbarui!');
  };

  const submitPortfolioItem = (itemData: Omit<PortfolioItem, 'id' | 'verificationStatus'>) => {
    const newItem: PortfolioItem = {
      ...itemData,
      id: `cert-${Date.now()}`,
      verificationStatus: 'pending',
      reviewerNotes: 'Menunggu peninjauan & verifikasi oleh Dosen / Admin.',
    };

    setAllProfiles((prev) =>
      prev.map((p) => {
        if (p.id !== currentProfile.id) return p;
        const currentItems = p.portfolioItems || [];
        const updatedItems = [...currentItems, newItem];
        const updatedLinks = itemData.link && !p.portfolioLinks.includes(itemData.link)
          ? [...p.portfolioLinks, itemData.link]
          : p.portfolioLinks;
        return {
          ...p,
          portfolioItems: updatedItems,
          portfolioLinks: updatedLinks,
          portfolioVerificationStatus: 'pending',
        };
      })
    );

    showToast('Portofolio berhasil diajukan dan sedang menunggu verifikasi Dosen!');
  };

  const deletePortfolioItem = (itemId: string) => {
    setAllProfiles((prev) =>
      prev.map((p) => {
        if (p.id !== currentProfile.id) return p;
        const updatedItems = (p.portfolioItems || []).filter((item) => item.id !== itemId);
        return {
          ...p,
          portfolioItems: updatedItems,
        };
      })
    );
    showToast('Berkas portofolio berhasil dihapus.');
  };

  const toggleBookmarkProject = (projectId: string) => {
    setBookmarkedProjectIds((prev) => {
      const exists = prev.includes(projectId);
      if (exists) {
        showToast('Proyek dihapus dari koleksi tersimpan', 'info');
        return prev.filter((id) => id !== projectId);
      } else {
        showToast('Proyek berhasil disimpan ke Profil!');
        return [...prev, projectId];
      }
    });
    if (/^\d+$/.test(String(currentProfile.id)) && /^\d+$/.test(String(projectId))) {
      fetch(`http://127.0.0.1:8000/api/proyek/${encodeURIComponent(projectId)}/bookmark`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          user_id: currentProfile.id,
          student_id: currentProfile.id,
        }),
      }).catch(() => {});
    }
  };

  const createProject = (newProjectData: Omit<Project, 'id' | 'createdAt' | 'ownerId'>) => {
    const newProj: Project = {
      ...newProjectData,
      id: `proj-${Date.now()}`,
      ownerId: currentProfile.id,
      createdAt: new Date().toISOString().split('T')[0],
      filledSlots: 1,
      members: [
        {
          studentId: currentProfile.id,
          studentName: currentProfile.fullName,
          role: 'Inisiator Proyek',
          joinedAt: new Date().toISOString().split('T')[0],
        },
      ],
    };
    setProjects((prev) => [newProj, ...prev]);
    if (newProjectData.competitionId) {
      setCompetitions((prev) =>
        prev.map((c) =>
          c.id === newProjectData.competitionId
            ? { ...c, registeredTeams: (c.registeredTeams || 0) + 1 }
            : c
        )
      );
    }
    showToast('Lowongan proyek baru berhasil diterbitkan!');
  };

  const updateProject = (id: string, updated: Partial<Project>) => {
    setProjects((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updated } : p))
    );
    showToast('Perubahan lowongan proyek berhasil disimpan!');
  };

  const deleteProject = (id: string) => {
    const target = projects.find((p) => p.id === id);
    setProjects((prev) => prev.filter((p) => p.id !== id));
    if (target?.competitionId) {
      setCompetitions((prev) =>
        prev.map((c) =>
          c.id === target.competitionId
            ? { ...c, registeredTeams: Math.max(0, (c.registeredTeams || 0) - 1) }
            : c
        )
      );
    }
    showToast('Proyek berhasil dihapus', 'info');
  };

  const applyToProject = (projectId: string, roleApplied: string, message: string) => {
    const targetProject = projects.find((p) => p.id === projectId);
    if (!targetProject) return;

    const newReq: JoinRequest = {
      id: `req-${Date.now()}`,
      projectId,
      studentId: currentProfile.id,
      roleApplied,
      message,
      status: 'pending',
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
    };
    setJoinRequests((prev) => [newReq, ...prev]);
    showToast(`Lamaran untuk posisi "${roleApplied}" berhasil dikirim!`);
  };

  const respondJoinRequest = (requestId: string, status: 'accepted' | 'rejected', note?: string) => {
    setJoinRequests((prev) =>
      prev.map((r) =>
        r.id === requestId ? { ...r, status, responseNote: note } : r
      )
    );

    if (status === 'accepted') {
      const req = joinRequests.find((r) => r.id === requestId);
      if (req) {
        const applicant = allProfiles.find((p) => p.id === req.studentId);
        setProjects((prev) =>
          prev.map((p) => {
            if (p.id === req.projectId) {
              const currentMembers = p.members || [];
              return {
                ...p,
                filledSlots: Math.min(p.memberSlots, p.filledSlots + 1),
                members: [
                  ...currentMembers,
                  {
                    studentId: req.studentId,
                    studentName: applicant?.fullName || 'Anggota Baru',
                    role: req.roleApplied,
                    joinedAt: new Date().toISOString().split('T')[0],
                  },
                ],
              };
            }
            return p;
          })
        );
      }
      showToast('Permohonan bergabung diterima! Kuota tim bertambah.');
    } else {
      showToast('Permohonan bergabung telah ditolak.', 'info');
    }
  };

  const cancelJoinRequest = (requestId: string) => {
    setJoinRequests((prev) =>
      prev.map((r) => (r.id === requestId ? { ...r, status: 'cancelled' } : r))
    );
    showToast('Pengajuan bergabung telah dibatalkan', 'info');
  };

  const respondInvitation = (
    invitationId: string,
    status: 'accepted' | 'rejected',
    declineReason?: string
  ) => {
    const inv = invitations.find((i) => i.id === invitationId);
    setInvitations((prev) =>
      prev.map((i) => (i.id === invitationId ? { ...i, status, declineReason } : i))
    );

    if (status === 'accepted') {
      if (inv) {
        setProjects((prev) =>
          prev.map((p) => {
            if (p.id === inv.projectId) {
              const currentMembers = p.members || [];
              const alreadyMember = currentMembers.some((m) => m.studentId === inv.invitedStudentId);
              if (alreadyMember) return p;
              return {
                ...p,
                filledSlots: Math.min(p.memberSlots, p.filledSlots + 1),
                members: [
                  ...currentMembers,
                  {
                    studentId: inv.invitedStudentId,
                    studentName: currentProfile.fullName,
                    role: inv.roleOffered,
                    joinedAt: new Date().toISOString().split('T')[0],
                  },
                ],
              };
            }
            return p;
          })
        );
      }
      showToast(`Selamat! Anda telah bergabung ke proyek "${inv?.projectTitle || ''}".`);
    } else {
      showToast('Undangan berhasil ditolak.', 'info');
    }
  };

  const sendInvitation = (
    projectId: string,
    invitedStudentId: string,
    roleOffered: string,
    message: string
  ) => {
    const proj = projects.find((p) => p.id === projectId);
    const candidate = allProfiles.find((p) => p.id === invitedStudentId);
    if (!proj || !candidate) {
      showToast('Gagal mengirim undangan. Data tidak valid.', 'error');
      return;
    }

    const newInv: ProjectInvitation = {
      id: `inv-${Date.now()}`,
      projectId,
      projectTitle: proj.title,
      inviterStudentId: currentProfile.id,
      inviterName: currentProfile.fullName,
      invitedStudentId,
      invitedStudentName: candidate.fullName,
      roleOffered,
      message,
      status: 'pending',
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
    };

    setInvitations((prev) => [newInv, ...prev]);
    showToast(`Undangan berhasil dikirim ke ${candidate.fullName}!`);
  };

  const cancelInvitation = (invitationId: string) => {
    setInvitations((prev) => prev.filter((inv) => inv.id !== invitationId));
    showToast('Undangan berhasil dibatalkan', 'info');
  };

  const toggleBookmarkCompetition = (compId: string) => {
    setCompetitions((prev) =>
      prev.map((c) =>
        c.id === compId ? { ...c, isBookmarked: !c.isBookmarked } : c
      )
    );
    const target = competitions.find((c) => c.id === compId);
    showToast(
      target?.isBookmarked ? 'Lomba dihapus dari bookmark' : 'Lomba berhasil disimpan ke bookmark!'
    );
  };

  const toggleReminderCompetition = (compId: string) => {
    setCompetitions((prev) =>
      prev.map((c) =>
        c.id === compId ? { ...c, hasReminder: !c.hasReminder } : c
      )
    );
    const target = competitions.find((c) => c.id === compId);
    showToast(
      target?.hasReminder
        ? 'Pengingat deadline lomba dinonaktifkan'
        : 'Pengingat deadline lomba diaktifkan (H-7, H-3, H-1)!'
    );
  };

  const sendMessage = (receiverId: string, body: string) => {
    const newMsg: Message = {
      id: `msg-${Date.now()}`,
      conversationId: `conv-${currentProfile.id}-${receiverId}`,
      senderId: currentProfile.id,
      body,
      sentAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      isRead: false,
    };

    setMessages((prev) => [...prev, newMsg]);

    // Update or create conversation
    setConversations((prev) => {
      const existing = prev.find(
        (c) =>
          c.participantIds.includes(currentProfile.id) &&
          c.participantIds.includes(receiverId)
      );
      if (existing) {
        return prev.map((c) =>
          c.id === existing.id
            ? { ...c, lastMessage: newMsg, updatedAt: newMsg.sentAt }
            : c
        );
      } else {
        const newConv: Conversation = {
          id: `conv-${Date.now()}`,
          participantIds: [currentProfile.id, receiverId],
          lastMessage: newMsg,
          updatedAt: newMsg.sentAt,
        };
        return [newConv, ...prev];
      }
    });

    // Simulated Auto-Reply from Partner
    const partner = allProfiles.find((p) => p.id === receiverId);
    if (partner) {
      setTimeout(() => {
        const replies = [
          `Halo ${currentProfile.fullName.split(' ')[0]}! Terima kasih pesannya, profilmu sangat cocok untuk proyek kami.`,
          `Bisa diskusi singkat mengenai jadwal dan pembagian tugasnya?`,
          `Siap, mari kita koordinasikan lebih lanjut untuk pengerjaan proyek ini!`,
        ];
        const replyText = replies[Math.floor(Math.random() * replies.length)];
        const replyMsg: Message = {
          id: `msg-reply-${Date.now()}`,
          conversationId: `conv-${currentProfile.id}-${receiverId}`,
          senderId: receiverId,
          body: replyText,
          sentAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
          isRead: false,
        };
        setMessages((m) => [...m, replyMsg]);
        showToast(`Pesan baru dari ${partner.fullName}`);
      }, 1500);
    }
  };

  const togglePinConversation = (partnerId: string) => {
    setConversations((prev) => {
      const existing = prev.find(
        (c) =>
          c.participantIds.includes(currentProfile.id) &&
          c.participantIds.includes(partnerId)
      );
      if (existing) {
        return prev.map((c) =>
          c.id === existing.id ? { ...c, isPinned: !c.isPinned } : c
        );
      } else {
        const newConv: Conversation = {
          id: `conv-${Date.now()}`,
          participantIds: [currentProfile.id, partnerId],
          updatedAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
          isPinned: true,
        };
        return [newConv, ...prev];
      }
    });
    showToast('Status sematan obrolan diperbarui!');
  };

  const deleteConversation = (partnerId: string) => {
    setConversations((prev) =>
      prev.filter(
        (c) =>
          !(
            c.participantIds.includes(currentProfile.id) &&
            c.participantIds.includes(partnerId)
          )
      )
    );
    setMessages((prev) =>
      prev.filter(
        (m) =>
          !(
            (m.senderId === currentProfile.id && m.conversationId.includes(partnerId)) ||
            (m.senderId === partnerId && m.conversationId.includes(currentProfile.id))
          )
      )
    );
    showToast('Riwayat percakapan berhasil dihapus!');
  };

  const resetDemoData = () => {
    localStorage.removeItem('tm_profiles');
    localStorage.removeItem('tm_current_id');
    localStorage.removeItem('tm_projects');
    localStorage.removeItem('tm_bookmarks');
    localStorage.removeItem('tm_requests');
    localStorage.removeItem('tm_invitations');
    localStorage.removeItem('tm_competitions');
    localStorage.removeItem('tm_messages');
    localStorage.removeItem('tm_conversations');

    setAllProfiles(initialProfiles);
    setCurrentProfileId('student-1');
    setProjects(initialProjects);
    setBookmarkedProjectIds(['proj-2']);
    setJoinRequests(initialJoinRequests);
    setInvitations(initialInvitations);
    setCompetitions(initialCompetitions);
    setConversations(initialConversations);
    setMessages(initialMessages);

    showToast('Data demo berhasil direset ke kondisi awal!');
  };

  // Auth actions
  const login = (email: string, _password?: string) => {
    const trimmed = email.trim().toLowerCase();
    const isAdmin =
      trimmed.includes('admin') ||
      trimmed.includes('dosen') ||
      trimmed.includes('koordinator') ||
      trimmed.endsWith('@kampus.ac.id');

    if (isAdmin) {
      return {
        success: false,
        role: 'admin' as const,
        message: 'Akun terdeteksi sebagai Akun Admin / Dosen. Silakan masuk melalui Portal Admin (Port 5174).',
      };
    }

    // Match student profile if email matches name or fallback to current
    const matchedProfile =
      allProfiles.find((p) => {
        const namePart = p.fullName.toLowerCase().replace(/\s+/g, '.');
        return trimmed.includes(namePart) || (p.studentNumberMock && trimmed.includes(p.studentNumberMock));
      }) || allProfiles[0];

    setCurrentProfileId(matchedProfile.id);
    localStorage.setItem('tm_current_id', matchedProfile.id);
    setIsAuthenticated(true);
    setCurrentUserEmail(trimmed);
    localStorage.setItem('tm_auth_student', 'true');
    localStorage.setItem('tm_user_email', trimmed);

    showToast(`Selamat datang kembali, ${matchedProfile.fullName}!`, 'success');
    return { success: true, role: 'student' as const };
  };

  const logout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('tm_auth_student');
    showToast('Anda telah berhasil keluar dari akun.', 'info');
  };

  // Badge calculations
  const urgentCompCount = competitions.filter(
    (c) => c.registrationDeadline && new Date(c.registrationDeadline).getTime() - Date.now() < 7 * 86400000
  ).length;

  const pendingInvitationCount = invitations.filter(
    (i) => i.invitedStudentId === currentProfile.id && i.status === 'pending'
  ).length;

  const myInitiatedProjectIds = projects.filter((p) => p.ownerId === currentProfile.id).map((p) => p.id);
  const incomingJoinRequestCount = joinRequests.filter(
    (r) => myInitiatedProjectIds.includes(r.projectId) && r.status === 'pending'
  ).length;

  const unreadMessageCount = messages.filter(
    (m) => m.senderId !== currentProfile.id && !m.isRead
  ).length;

  return (
    <AppContext.Provider
      value={{
        isAuthenticated,
        currentUserEmail,
        login,
        logout,
        currentProfile,
        allProfiles,
        switchProfile,
        updateProfile,
        submitPortfolioItem,
        deletePortfolioItem,
        projects,
        bookmarkedProjectIds,
        toggleBookmarkProject,
        createProject,
        updateProject,
        deleteProject,
        joinRequests,
        applyToProject,
        respondJoinRequest,
        cancelJoinRequest,
        invitations,
        respondInvitation,
        sendInvitation,
        cancelInvitation,
        competitions,
        toggleBookmarkCompetition,
        toggleReminderCompetition,
        conversations,
        messages,
        activeChatPartnerId,
        setActiveChatPartnerId,
        sendMessage,
        togglePinConversation,
        deleteConversation,
        activeTab,
        setActiveTab,
        selectedProjectId,
        setSelectedProjectId,
        shareProjectId,
        setShareProjectId,
        selectedCandidate,
        setSelectedCandidate,
        inviteCandidateTarget,
        setInviteCandidateTarget,
        selectedCompetitionId,
        setSelectedCompetitionId,
        isProjectFormOpen,
        setIsProjectFormOpen,
        editingProject,
        setEditingProject,
        urgentCompCount,
        pendingInvitationCount,
        incomingJoinRequestCount,
        unreadMessageCount,
        toasts,
        showToast,
        resetDemoData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

import React, { createContext, useContext, useState, useEffect } from "react";
import {
  initialProfiles,
  initialProjects,
  initialJoinRequests,
  initialInvitations,
  initialCompetitions,
  initialConversations,
  initialMessages,
} from "../data/mockSeedData";

const AppContext = createContext(undefined);

export const AppProvider = ({ children }) => {
  // Profiles
  const [allProfiles, setAllProfiles] = useState(() => {
    const saved = localStorage.getItem("tm_profiles");
    return saved ? JSON.parse(saved) : initialProfiles;
  });
  const [currentProfileId, setCurrentProfileId] = useState(() => {
    return localStorage.getItem("tm_current_id") || "student-1";
  });
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem("tm_auth_session") === "true";
  });

  const login = (profileId = null) => {
    if (profileId) {
      setCurrentProfileId(profileId);
      localStorage.setItem("tm_current_id", profileId);
    }
    setIsAuthenticated(true);
    localStorage.setItem("tm_auth_session", "true");
  };

  const logout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem("tm_auth_session");
  };

  const currentProfile =
    allProfiles.find((p) => p.id === currentProfileId) || allProfiles[0];

  // Projects
  const [projects, setProjects] = useState(() => {
    const saved = localStorage.getItem("tm_projects");
    return saved ? JSON.parse(saved) : initialProjects;
  });
  const [bookmarkedProjectIds, setBookmarkedProjectIds] = useState(() => {
    const saved = localStorage.getItem("tm_bookmarks");
    return saved ? JSON.parse(saved) : ["proj-2"];
  });

  // Join Requests
  const [joinRequests, setJoinRequests] = useState(() => {
    const saved = localStorage.getItem("tm_requests");
    return saved ? JSON.parse(saved) : initialJoinRequests;
  });

  // Invitations
  const [invitations, setInvitations] = useState(() => {
    const saved = localStorage.getItem("tm_invitations");
    return saved ? JSON.parse(saved) : initialInvitations;
  });

  // Competitions
  const [competitions, setCompetitions] = useState(() => {
    const saved = localStorage.getItem("tm_competitions");
    return saved ? JSON.parse(saved) : initialCompetitions;
  });

  // Chat
  const [conversations, setConversations] = useState(() => {
    const saved = localStorage.getItem("tm_conversations");
    return saved ? JSON.parse(saved) : initialConversations;
  });
  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem("tm_messages");
    return saved ? JSON.parse(saved) : initialMessages;
  });

  // Navigation & Modals
  const [activeTab, setActiveTab] = useState("home");
  const [activeChatPartnerId, setActiveChatPartnerId] = useState(null);
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [selectedCompetitionId, setSelectedCompetitionId] = useState(null);
  const [isProjectFormOpen, setIsProjectFormOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [inviteCandidateTarget, setInviteCandidateTarget] = useState(null);

  // Toast
  const [toasts, setToasts] = useState([]);

  // Sync to LocalStorage
  useEffect(() => {
    localStorage.setItem("tm_profiles", JSON.stringify(allProfiles));
  }, [allProfiles]);
  useEffect(() => {
    localStorage.setItem("tm_current_id", currentProfileId);
  }, [currentProfileId]);
  useEffect(() => {
    localStorage.setItem("tm_projects", JSON.stringify(projects));
  }, [projects]);
  useEffect(() => {
    localStorage.setItem("tm_bookmarks", JSON.stringify(bookmarkedProjectIds));
  }, [bookmarkedProjectIds]);
  useEffect(() => {
    localStorage.setItem("tm_requests", JSON.stringify(joinRequests));
  }, [joinRequests]);
  useEffect(() => {
    localStorage.setItem("tm_invitations", JSON.stringify(invitations));
  }, [invitations]);
  useEffect(() => {
    localStorage.setItem("tm_competitions", JSON.stringify(competitions));
  }, [competitions]);
  useEffect(() => {
    localStorage.setItem("tm_messages", JSON.stringify(messages));
  }, [messages]);

  const showToast = (message, type = "success") => {
    const id = Date.now().toString() + Math.random().toString();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  };

  const switchProfile = (profileId) => {
    const found = allProfiles.find((p) => p.id === profileId);
    if (found) {
      setCurrentProfileId(profileId);
      showToast(`Beralih ke akun ${found.fullName}`);
    }
  };

  const updateProfile = (updated) => {
    setAllProfiles((prev) =>
      prev.map((p) => (p.id === currentProfile.id ? { ...p, ...updated } : p)),
    );
    showToast("Profil berhasil diperbarui!");
  };

  const submitPortfolioVerification = ({ title, link, description, fileUrl }) => {
    const newVerification = {
      status: "pending",
      title: title || "Portofolio Proyek Mahasiswa",
      link: link || "",
      description: description || "",
      fileUrl: fileUrl || null,
      submittedAt: new Date().toISOString().split("T")[0],
      verifiedAt: null,
      reviewerNotes: "",
    };

    setAllProfiles((prev) =>
      prev.map((p) =>
        p.id === currentProfile.id
          ? { ...p, portfolioVerification: newVerification }
          : p
      )
    );

    // Sync to admin storage if exists
    try {
      const adminRaw = localStorage.getItem("tm_admin_students_v1");
      if (adminRaw) {
        const adminStudents = JSON.parse(adminRaw);
        const updatedAdmin = adminStudents.map((s) =>
          s.id === currentProfile.id
            ? { ...s, portfolioVerification: newVerification }
            : s
        );
        localStorage.setItem("tm_admin_students_v1", JSON.stringify(updatedAdmin));
      }
    } catch {
      // Ignore
    }

    showToast("Portofolio berhasil diajukan untuk verifikasi Dosen/Admin!");
  };

  const toggleBookmarkProject = (projectId) => {
    setBookmarkedProjectIds((prev) => {
      const exists = prev.includes(projectId);
      if (exists) {
        showToast("Proyek dihapus dari koleksi tersimpan", "info");
        return prev.filter((id) => id !== projectId);
      } else {
        showToast("Proyek berhasil disimpan ke Profil!");
        return [...prev, projectId];
      }
    });
  };

  const createProject = (newProjectData) => {
    const newProj = {
      ...newProjectData,
      id: `proj-${Date.now()}`,
      ownerId: currentProfile.id,
      createdAt: new Date().toISOString().split("T")[0],
      filledSlots: 1,
      members: [
        {
          studentId: currentProfile.id,
          studentName: currentProfile.fullName,
          role: "Inisiator Proyek",
          joinedAt: new Date().toISOString().split("T")[0],
        },
      ],
    };
    setProjects((prev) => [newProj, ...prev]);
    showToast("Lowongan proyek baru berhasil diterbitkan!");
  };

  const updateProject = (id, updated) => {
    setProjects((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updated } : p)),
    );
    showToast("Perubahan lowongan proyek berhasil disimpan!");
  };

  const deleteProject = (id) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
    showToast("Proyek berhasil dihapus", "info");
  };

  const applyToProject = (projectId, roleApplied, message) => {
    const targetProject = projects.find((p) => p.id === projectId);
    if (!targetProject) return;

    const newReq = {
      id: `req-${Date.now()}`,
      projectId,
      studentId: currentProfile.id,
      roleApplied,
      message,
      status: "pending",
      createdAt: new Date().toISOString().replace("T", " ").substring(0, 16),
    };
    setJoinRequests((prev) => [newReq, ...prev]);
    showToast(`Lamaran untuk posisi "${roleApplied}" berhasil dikirim!`);
  };

  const respondJoinRequest = (requestId, status, note) => {
    setJoinRequests((prev) =>
      prev.map((r) =>
        r.id === requestId ? { ...r, status, responseNote: note } : r,
      ),
    );

    if (status === "accepted") {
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
                    studentName: applicant?.fullName || "Anggota Baru",
                    role: req.roleApplied,
                    joinedAt: new Date().toISOString().split("T")[0],
                  },
                ],
              };
            }
            return p;
          }),
        );
      }
      showToast("Permohonan bergabung diterima! Kuota tim bertambah.");
    } else {
      showToast("Permohonan bergabung telah ditolak.", "info");
    }
  };

  const cancelJoinRequest = (requestId) => {
    setJoinRequests((prev) =>
      prev.map((r) => (r.id === requestId ? { ...r, status: "cancelled" } : r)),
    );
    showToast("Pengajuan bergabung telah dibatalkan", "info");
  };

  const respondInvitation = (invitationId, status, declineReason) => {
    const inv = invitations.find((i) => i.id === invitationId);
    setInvitations((prev) =>
      prev.map((i) =>
        i.id === invitationId ? { ...i, status, declineReason } : i,
      ),
    );

    if (status === "accepted") {
      if (inv) {
        setProjects((prev) =>
          prev.map((p) => {
            if (p.id === inv.projectId) {
              const currentMembers = p.members || [];
              const alreadyMember = currentMembers.some(
                (m) => m.studentId === inv.invitedStudentId,
              );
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
                    joinedAt: new Date().toISOString().split("T")[0],
                  },
                ],
              };
            }
            return p;
          }),
        );
      }
      showToast(
        `Selamat! Anda telah bergabung ke proyek "${inv?.projectTitle || ""}".`,
      );
    } else {
      showToast("Undangan berhasil ditolak.", "info");
    }
  };

  const sendInvitation = (
    projectId,
    invitedStudentId,
    roleOffered,
    message,
  ) => {
    const proj = projects.find((p) => p.id === projectId);
    const candidate = allProfiles.find((p) => p.id === invitedStudentId);
    if (!proj || !candidate) {
      showToast("Gagal mengirim undangan. Data tidak valid.", "error");
      return;
    }

    const newInv = {
      id: `inv-${Date.now()}`,
      projectId,
      projectTitle: proj.title,
      inviterStudentId: currentProfile.id,
      inviterName: currentProfile.fullName,
      invitedStudentId,
      invitedStudentName: candidate.fullName,
      roleOffered,
      message,
      status: "pending",
      createdAt: new Date().toISOString().replace("T", " ").substring(0, 16),
    };

    setInvitations((prev) => [newInv, ...prev]);
    showToast(`Undangan berhasil dikirim ke ${candidate.fullName}!`);
  };

  const cancelInvitation = (invitationId) => {
    setInvitations((prev) => prev.filter((inv) => inv.id !== invitationId));
    showToast("Undangan berhasil dibatalkan", "info");
  };

  const toggleBookmarkCompetition = (compId) => {
    setCompetitions((prev) =>
      prev.map((c) =>
        c.id === compId ? { ...c, isBookmarked: !c.isBookmarked } : c,
      ),
    );
    const target = competitions.find((c) => c.id === compId);
    showToast(
      target?.isBookmarked
        ? "Lomba dihapus dari bookmark"
        : "Lomba berhasil disimpan ke bookmark!",
    );
  };

  const toggleReminderCompetition = (compId) => {
    setCompetitions((prev) =>
      prev.map((c) =>
        c.id === compId ? { ...c, hasReminder: !c.hasReminder } : c,
      ),
    );
    const target = competitions.find((c) => c.id === compId);
    showToast(
      target?.hasReminder
        ? "Pengingat deadline lomba dinonaktifkan"
        : "Pengingat deadline lomba diaktifkan (H-7, H-3, H-1)!",
    );
  };

  const sendMessage = (receiverId, body) => {
    const newMsg = {
      id: `msg-${Date.now()}`,
      conversationId: `conv-${currentProfile.id}-${receiverId}`,
      senderId: currentProfile.id,
      body,
      sentAt: new Date().toISOString().replace("T", " ").substring(0, 16),
      isRead: false,
    };

    setMessages((prev) => [...prev, newMsg]);

    // Update or create conversation
    setConversations((prev) => {
      const existing = prev.find(
        (c) =>
          c.participantIds.includes(currentProfile.id) &&
          c.participantIds.includes(receiverId),
      );
      if (existing) {
        return prev.map((c) =>
          c.id === existing.id
            ? { ...c, lastMessage: newMsg, updatedAt: newMsg.sentAt }
            : c,
        );
      } else {
        const newConv = {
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
          `Halo ${currentProfile.fullName.split(" ")[0]}! Terima kasih pesannya, profilmu sangat cocok untuk proyek kami.`,
          `Bisa diskusi singkat mengenai jadwal dan pembagian tugasnya?`,
          `Siap, mari kita koordinasikan lebih lanjut untuk pengerjaan PJBL ini!`,
        ];
        const replyText = replies[Math.floor(Math.random() * replies.length)];
        const replyMsg = {
          id: `msg-reply-${Date.now()}`,
          conversationId: `conv-${currentProfile.id}-${receiverId}`,
          senderId: receiverId,
          body: replyText,
          sentAt: new Date().toISOString().replace("T", " ").substring(0, 16),
          isRead: false,
        };
        setMessages((m) => [...m, replyMsg]);
        showToast(`Pesan baru dari ${partner.fullName}`);
      }, 1500);
    }
  };

  const togglePinConversation = (partnerId) => {
    setConversations((prev) => {
      const existing = prev.find(
        (c) =>
          c.participantIds.includes(currentProfile.id) &&
          c.participantIds.includes(partnerId),
      );
      if (existing) {
        return prev.map((c) =>
          c.id === existing.id ? { ...c, isPinned: !c.isPinned } : c,
        );
      } else {
        const newConv = {
          id: `conv-${Date.now()}`,
          participantIds: [currentProfile.id, partnerId],
          updatedAt: new Date()
            .toISOString()
            .replace("T", " ")
            .substring(0, 16),
          isPinned: true,
        };
        return [newConv, ...prev];
      }
    });
    showToast("Status sematan obrolan diperbarui!");
  };

  const deleteConversation = (partnerId) => {
    setConversations((prev) =>
      prev.filter(
        (c) =>
          !(
            c.participantIds.includes(currentProfile.id) &&
            c.participantIds.includes(partnerId)
          ),
      ),
    );
    setMessages((prev) =>
      prev.filter(
        (m) =>
          !(
            (m.senderId === currentProfile.id &&
              m.conversationId.includes(partnerId)) ||
            (m.senderId === partnerId &&
              m.conversationId.includes(currentProfile.id))
          ),
      ),
    );
    showToast("Riwayat percakapan berhasil dihapus!");
  };

  const resetDemoData = () => {
    localStorage.removeItem("tm_profiles");
    localStorage.removeItem("tm_current_id");
    localStorage.removeItem("tm_projects");
    localStorage.removeItem("tm_bookmarks");
    localStorage.removeItem("tm_requests");
    localStorage.removeItem("tm_invitations");
    localStorage.removeItem("tm_competitions");
    localStorage.removeItem("tm_messages");
    localStorage.removeItem("tm_conversations");

    setAllProfiles(initialProfiles);
    setCurrentProfileId("student-1");
    setProjects(initialProjects);
    setBookmarkedProjectIds(["proj-2"]);
    setJoinRequests(initialJoinRequests);
    setInvitations(initialInvitations);
    setCompetitions(initialCompetitions);
    setConversations(initialConversations);
    setMessages(initialMessages);

    showToast("Data demo berhasil direset ke kondisi awal!");
  };

  // Badge calculations
  const urgentCompCount = competitions.filter(
    (c) =>
      c.registrationDeadline &&
      new Date(c.registrationDeadline).getTime() - Date.now() < 7 * 86400000,
  ).length;

  const pendingInvitationCount = invitations.filter(
    (i) => i.invitedStudentId === currentProfile.id && i.status === "pending",
  ).length;

  const myInitiatedProjectIds = projects
    .filter((p) => p.ownerId === currentProfile.id)
    .map((p) => p.id);
  const incomingJoinRequestCount = joinRequests.filter(
    (r) =>
      myInitiatedProjectIds.includes(r.projectId) && r.status === "pending",
  ).length;

  const unreadMessageCount = messages.filter(
    (m) => m.senderId !== currentProfile.id && !m.isRead,
  ).length;

  return (
    <AppContext.Provider
      value={{
        currentProfile,
        allProfiles,
        switchProfile,
        updateProfile,
        submitPortfolioVerification,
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
        isAuthenticated,
        login,
        logout,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};

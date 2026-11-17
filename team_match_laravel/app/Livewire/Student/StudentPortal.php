<?php

namespace App\Livewire\Student;

use App\Models\Project;
use App\Models\Student;
use App\Models\Competition;
use App\Models\ProjectMember;
use App\Models\JoinRequest;
use App\Models\ProjectInvitation;
use App\Models\Message;
use App\Models\StudentBookmark;
use App\Models\ActivityLog;
use App\Services\SawCalculationService;
use Livewire\Component;
use Livewire\Attributes\Url;
use Livewire\Attributes\Layout;

#[Layout('layouts.student')]
class StudentPortal extends Component
{
    #[Url]
    public string $activeTab = 'home';

    // Current Student Account (Switchable demo)
    public string $currentStudentId = 'student-1';

    // Discovery & Search Filters
    public string $searchQuery = '';
    public string $selectedCategory = 'Semua';
    public string $filterProgram = 'Semua';
    public string $filterCohort = 'Semua';
    public string $filterStatus = 'Semua';
    public bool $isFilterDrawerOpen = false;

    // Sub-tab Navigation
    public string $myProjectsSubTab = 'initiated'; // 'initiated' | 'joined'
    public string $joinReqSubTab = 'incoming';     // 'incoming' | 'outgoing'
    public string $invitationSubTab = 'incoming';  // 'incoming' | 'sent'
    public string $profileSubTab = 'about';        // 'about' | 'portfolio'

    // Chat State
    public string $chatSearchQuery = '';
    public string $chatFilter = 'all';             // 'all' | 'unread' | 'pinned'
    public ?string $activeChatPartnerId = 'student-2';
    public string $messageText = '';
    public array $pinnedChatUserIds = ['student-2'];

    // SAW Recommendations State
    public string $sawProjectId = 'proj-1';
    public string $sawWeightPreset = 'standar';
    public array $customSawWeights = [];
    public ?string $breakdownCandidateId = null;
    public ?string $breakdownProjectId = null;

    // Modals
    public ?string $selectedProjectId = null;
    public ?string $selectedCandidateId = null;
    public ?string $selectedCompetitionId = null;
    public ?array $selectedCertificateItem = null;

    // Apply Project Modal Form
    public string $applyRole = '';
    public string $applyMessage = 'Halo, saya tertarik bergabung pada proyek ini dan memiliki keterampilan yang relevan.';

    // Project Form Modal
    public bool $isProjectFormOpen = false;
    public ?string $editingProjectId = null;
    public string $formTitle = '';
    public string $formDescription = '';
    public string $formCategory = 'IoT & Lingkungan';
    public int $formMemberSlots = 4;
    public string $formDeadline = '';
    public string $formPosterUrl = '';
    public string $formRequiredSkillsInput = '';
    public array $formTargetPrograms = ['Teknik Informatika'];
    public array $formTargetCohorts = [2022];
    public array $formCriteriaWeights = [
        'skill_match' => 0.30,
        'interest_match' => 0.20,
        'study_program_match' => 0.15,
        'availability' => 0.15,
        'experience' => 0.10,
        'gpa' => 0.10,
    ];

    // Invite Candidate Modal
    public ?string $inviteCandidateTargetId = null;
    public string $inviteCandidateProjectId = 'proj-1';
    public string $inviteRoleOffered = 'Frontend Developer';
    public string $inviteMessage = 'Halo! Portofolio dan keahlianmu sangat cocok dengan kriteria tim kami. Tertarik untuk bergabung?';

    // Decline / Reject Modals
    public ?string $declineInvModalId = null;
    public string $declineInvReason = 'Jadwal kuliah dan beban proyek saat ini sudah penuh.';
    public ?string $rejectJoinReqModalId = null;
    public string $rejectJoinReqReason = 'Mohon maaf, kuota untuk posisi ini sudah terpenuhi.';
    public ?string $cancelJoinReqModalId = null;
    public ?string $cancelInvModalId = null;

    // Edit Profile Modal
    public bool $isEditProfileModalOpen = false;
    public string $editBio = '';
    public int $editHoursAvailable = 15;
    public string $editSkillsInput = '';
    public string $editInterestsInput = '';

    // Competitions Filters
    public string $compCategoryFilter = 'Semua';
    public string $compSearchQuery = '';

    // Toasts
    public array $toasts = [];

    public function mount()
    {
        $this->formDeadline = date('Y-m-d', strtotime('+30 days'));
        $this->customSawWeights = [
            'skill_match' => 0.30,
            'interest_match' => 0.20,
            'study_program_match' => 0.15,
            'availability' => 0.15,
            'experience' => 0.10,
            'gpa' => 0.10,
        ];
    }

    public function setTab(string $tab)
    {
        $this->activeTab = $tab;
        $this->closeAllModals();
    }

    public function showToast(string $message, string $type = 'success')
    {
        $this->toasts[] = [
            'id' => uniqid('toast_'),
            'message' => $message,
            'type' => $type,
        ];
    }

    public function removeToast(string $id)
    {
        $this->toasts = array_values(array_filter($this->toasts, fn($t) => $t['id'] !== $id));
    }

    // Account Switcher
    public function switchAccount(string $studentId)
    {
        $student = Student::find($studentId);
        if ($student) {
            $this->currentStudentId = $student->id;
            // Select first other student as default chat partner
            $other = Student::where('id', '!=', $student->id)->first();
            $this->activeChatPartnerId = $other ? $other->id : null;

            // Set default owned project for recommendations if exists
            $myProj = Project::where('owner_id', $student->id)->first();
            if ($myProj) {
                $this->sawProjectId = $myProj->id;
                $this->inviteCandidateProjectId = $myProj->id;
            }

            $this->showToast("Beralih ke akun mahasiswa: {$student->name} ({$student->nim})");
        }
    }

    public function resetDemoData()
    {
        \Illuminate\Support\Facades\Artisan::call('migrate:fresh --seed');
        $this->mount();
        $this->showToast('Seluruh data demonstrasi berhasil direset ke kondisi awal!');
    }

    // Sub-tab Setters
    public function setMyProjectsSubTab(string $tab)
    {
        $this->myProjectsSubTab = $tab;
    }

    public function setJoinReqSubTab(string $tab)
    {
        $this->joinReqSubTab = $tab;
    }

    public function setInvitationSubTab(string $tab)
    {
        $this->invitationSubTab = $tab;
    }

    public function setProfileSubTab(string $tab)
    {
        $this->profileSubTab = $tab;
    }

    // Filter Drawer
    public function toggleFilterDrawer()
    {
        $this->isFilterDrawerOpen = !$this->isFilterDrawerOpen;
    }

    public function resetDiscoveryFilters()
    {
        $this->filterProgram = 'Semua';
        $this->filterCohort = 'Semua';
        $this->filterStatus = 'Semua';
        $this->searchQuery = '';
        $this->selectedCategory = 'Semua';
        $this->isFilterDrawerOpen = false;
        $this->showToast('Filter jelajah proyek direset.');
    }

    // Chat Functions
    public function selectChatPartner(string $partnerId)
    {
        $this->activeChatPartnerId = $partnerId;
        // Mark messages as read
        Message::where('sender_id', $partnerId)
            ->where('receiver_id', $this->currentStudentId)
            ->where('is_read', false)
            ->update(['is_read' => true]);
    }

    public function sendMessage()
    {
        $text = trim($this->messageText);
        if (!$text || !$this->activeChatPartnerId) {
            return;
        }

        $id = 'msg-' . time() . '-' . rand(100, 999);
        $convId = 'conv-' . min($this->currentStudentId, $this->activeChatPartnerId) . '-' . max($this->currentStudentId, $this->activeChatPartnerId);

        Message::create([
            'id' => $id,
            'conversation_id' => $convId,
            'sender_id' => $this->currentStudentId,
            'receiver_id' => $this->activeChatPartnerId,
            'body' => $text,
            'is_read' => false,
            'sent_at' => now(),
        ]);

        $this->messageText = '';
    }

    public function sendQuickReply(string $text)
    {
        $this->messageText = $text;
        $this->sendMessage();
    }

    public function togglePinChat(string $partnerId)
    {
        if (in_array($partnerId, $this->pinnedChatUserIds)) {
            $this->pinnedChatUserIds = array_values(array_diff($this->pinnedChatUserIds, [$partnerId]));
            $this->showToast('Obrolan dilepas dari sematan');
        } else {
            $this->pinnedChatUserIds[] = $partnerId;
            $this->showToast('Obrolan disematkan di daftar teratas');
        }
    }

    public function deleteChatHistory(string $partnerId)
    {
        Message::where(function($q) use ($partnerId) {
            $q->where('sender_id', $this->currentStudentId)->where('receiver_id', $partnerId);
        })->orWhere(function($q) use ($partnerId) {
            $q->where('sender_id', $partnerId)->where('receiver_id', $this->currentStudentId);
        })->delete();

        $this->showToast('Riwayat percakapan berhasil dihapus.');
    }

    public function openChatWith(string $partnerId)
    {
        $this->activeChatPartnerId = $partnerId;
        $this->activeTab = 'chat';
        $this->closeAllModals();
    }

    // Apply to Project
    public function openProjectDetail(string $id)
    {
        $this->selectedProjectId = $id;
        $proj = Project::find($id);
        if ($proj && !empty($proj->required_skills)) {
            $this->applyRole = $proj->required_skills[0] ?? 'Anggota Tim';
        } else {
            $this->applyRole = 'Anggota Tim';
        }
    }

    public function submitApply(string $projectId)
    {
        $existing = JoinRequest::where('project_id', $projectId)
            ->where('student_id', $this->currentStudentId)
            ->where('status', 'pending')
            ->first();

        if ($existing) {
            $this->showToast('Anda sudah memiliki lamaran aktif yang menunggu konfirmasi untuk proyek ini.', 'warning');
            return;
        }

        $newId = 'req-' . time() . '-' . rand(100, 999);
        JoinRequest::create([
            'id' => $newId,
            'project_id' => $projectId,
            'student_id' => $this->currentStudentId,
            'role_applied' => $this->applyRole ?: 'Anggota Tim',
            'message' => $this->applyMessage,
            'status' => 'pending',
            'created_at' => now(),
        ]);

        $this->showToast('Lamaran bergabung berhasil dikirimkan ke Ketua Proyek!');
        $this->closeAllModals();
    }

    public function cancelJoinRequest(string $requestId)
    {
        $req = JoinRequest::find($requestId);
        if ($req) {
            $req->delete();
            $this->showToast('Permintaan bergabung telah dibatalkan.');
        }
    }

    public function acceptJoinRequest(string $requestId)
    {
        $req = JoinRequest::with('project', 'student')->find($requestId);
        if ($req && $req->project) {
            $req->update(['status' => 'accepted']);

            ProjectMember::create([
                'project_id' => $req->project_id,
                'student_id' => $req->student_id,
                'name' => $req->student->name,
                'role' => $req->role_applied,
                'joined_at' => date('Y-m-d'),
            ]);

            $req->project->increment('filled_slots');

            $req->student->update([
                'status_team' => 'Anggota Tim',
                'active_project_id' => $req->project_id,
            ]);

            $this->showToast("Lamaran {$req->student->name} diterima! Mahasiswa resmi bergabung ke tim.");
        }
    }

    public function openRejectJoinReqModal(string $requestId)
    {
        $this->rejectJoinReqModalId = $requestId;
        $this->rejectJoinReqReason = 'Mohon maaf, kuota untuk posisi ini sudah terpenuhi oleh pelamar lain.';
    }

    public function submitRejectJoinReq()
    {
        if ($this->rejectJoinReqModalId) {
            $req = JoinRequest::find($this->rejectJoinReqModalId);
            if ($req) {
                $req->update([
                    'status' => 'rejected',
                    'response_note' => $this->rejectJoinReqReason,
                ]);
                $this->showToast("Permintaan bergabung ditolak.");
            }
        }
        $this->rejectJoinReqModalId = null;
    }

    // Invitations
    public function openInviteCandidateModal(string $candidateId)
    {
        $this->inviteCandidateTargetId = $candidateId;
        $myProjs = Project::where('owner_id', $this->currentStudentId)->get();
        if ($myProjs->isNotEmpty()) {
            $this->inviteCandidateProjectId = $myProjs->first()->id;
        }
    }

    public function submitInvitation()
    {
        if (!$this->inviteCandidateTargetId || !$this->inviteCandidateProjectId) {
            return;
        }

        $project = Project::find($this->inviteCandidateProjectId);
        $curr = Student::find($this->currentStudentId);

        $newId = 'inv-' . time() . '-' . rand(100, 999);
        ProjectInvitation::create([
            'id' => $newId,
            'project_id' => $project->id,
            'project_title' => $project->title,
            'invited_student_id' => $this->inviteCandidateTargetId,
            'inviter_student_id' => $curr->id,
            'inviter_name' => $curr->name,
            'role_offered' => $this->inviteRoleOffered,
            'message' => $this->inviteMessage,
            'status' => 'pending',
            'created_at' => now(),
        ]);

        $invitedStudent = Student::find($this->inviteCandidateTargetId);
        $this->showToast("Undangan kolaborasi berhasil dikirimkan ke {$invitedStudent->name}!");
        $this->inviteCandidateTargetId = null;
    }

    public function acceptInvitation(string $invitationId)
    {
        $inv = ProjectInvitation::with('project')->find($invitationId);
        if ($inv && $inv->project) {
            $inv->update(['status' => 'accepted']);

            $curr = Student::find($this->currentStudentId);

            ProjectMember::create([
                'project_id' => $inv->project_id,
                'student_id' => $curr->id,
                'name' => $curr->name,
                'role' => $inv->role_offered,
                'joined_at' => date('Y-m-d'),
            ]);

            $inv->project->increment('filled_slots');

            $curr->update([
                'status_team' => 'Anggota Tim',
                'active_project_id' => $inv->project_id,
            ]);

            $this->showToast("Selamat! Anda telah resmi bergabung pada proyek '{$inv->project_title}'!");
        }
    }

    public function openDeclineInvModal(string $invitationId)
    {
        $this->declineInvModalId = $invitationId;
        $this->declineInvReason = 'Jadwal kuliah dan beban tugas PJBL saat ini sudah penuh.';
    }

    public function submitDeclineInvitation()
    {
        if ($this->declineInvModalId) {
            $inv = ProjectInvitation::find($this->declineInvModalId);
            if ($inv) {
                $inv->update([
                    'status' => 'rejected',
                    'decline_reason' => $this->declineInvReason,
                ]);
                $this->showToast("Tawaran undangan proyek telah ditolak.");
            }
        }
        $this->declineInvModalId = null;
    }

    public function cancelInvitation(string $invitationId)
    {
        $inv = ProjectInvitation::find($invitationId);
        if ($inv) {
            $inv->delete();
            $this->showToast('Undangan berhasil ditarik/dibatalkan.');
        }
    }

    // SAW Weight Presets
    public function setSawPreset(string $preset)
    {
        $this->sawWeightPreset = $preset;
        switch ($preset) {
            case 'akademik':
                $this->customSawWeights = [
                    'skill_match' => 0.20,
                    'interest_match' => 0.15,
                    'study_program_match' => 0.20,
                    'availability' => 0.10,
                    'experience' => 0.10,
                    'gpa' => 0.25,
                ];
                $this->showToast("Preset bobot 'Fokus Akademik' diterapkan!");
                break;
            case 'pengalaman':
                $this->customSawWeights = [
                    'skill_match' => 0.25,
                    'interest_match' => 0.15,
                    'study_program_match' => 0.10,
                    'availability' => 0.15,
                    'experience' => 0.30,
                    'gpa' => 0.05,
                ];
                $this->showToast("Preset bobot 'Fokus Pengalaman' diterapkan!");
                break;
            case 'teknis':
                $this->customSawWeights = [
                    'skill_match' => 0.40,
                    'interest_match' => 0.20,
                    'study_program_match' => 0.10,
                    'availability' => 0.15,
                    'experience' => 0.10,
                    'gpa' => 0.05,
                ];
                $this->showToast("Preset bobot 'Fokus Keahlian Teknis' diterapkan!");
                break;
            case 'standar':
            default:
                $this->customSawWeights = [
                    'skill_match' => 0.30,
                    'interest_match' => 0.20,
                    'study_program_match' => 0.15,
                    'availability' => 0.15,
                    'experience' => 0.10,
                    'gpa' => 0.10,
                ];
                $this->showToast("Preset bobot 'Standar Berimbang' diterapkan!");
                break;
        }
    }

    // Saw Breakdown Modal
    public function openSawBreakdown(string $studentId, string $projectId)
    {
        $this->breakdownCandidateId = $studentId;
        $this->breakdownProjectId = $projectId;
    }

    public function closeSawBreakdown()
    {
        $this->breakdownCandidateId = null;
        $this->breakdownProjectId = null;
    }

    // Candidate Detail Modal
    public function openCandidateDetail(string $id)
    {
        $this->selectedCandidateId = $id;
    }

    // Project Form (Create / Edit)
    public function openProjectForm(?string $id = null)
    {
        $curr = Student::find($this->currentStudentId);
        if ($id) {
            $proj = Project::find($id);
            if ($proj) {
                $this->editingProjectId = $proj->id;
                $this->formTitle = $proj->title;
                $this->formDescription = $proj->description;
                $this->formCategory = $proj->category;
                $this->formMemberSlots = $proj->member_slots;
                $this->formDeadline = $proj->deadline ?: date('Y-m-d', strtotime('+30 days'));
                $this->formPosterUrl = $proj->poster_url ?: '';
                $this->formRequiredSkillsInput = implode(', ', $proj->required_skills ?: []);
                $this->formTargetPrograms = $proj->target_programs ?: [$curr->prodi];
                $this->formTargetCohorts = $proj->target_cohorts ?: [$curr->cohort];
            }
        } else {
            $this->editingProjectId = null;
            $this->formTitle = '';
            $this->formDescription = '';
            $this->formCategory = 'IoT & Lingkungan';
            $this->formMemberSlots = 4;
            $this->formDeadline = date('Y-m-d', strtotime('+30 days'));
            $this->formPosterUrl = 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800';
            $this->formRequiredSkillsInput = 'Flutter, UI/UX, Backend API';
            $this->formTargetPrograms = [$curr->prodi];
            $this->formTargetCohorts = [$curr->cohort];
        }
        $this->isProjectFormOpen = true;
    }

    public function submitProjectForm()
    {
        $curr = Student::find($this->currentStudentId);
        $skills = array_filter(array_map('trim', explode(',', $this->formRequiredSkillsInput)));

        if ($this->editingProjectId) {
            $proj = Project::find($this->editingProjectId);
            if ($proj) {
                $proj->update([
                    'title' => $this->formTitle,
                    'description' => $this->formDescription,
                    'category' => $this->formCategory,
                    'member_slots' => $this->formMemberSlots,
                    'deadline' => $this->formDeadline,
                    'poster_url' => $this->formPosterUrl ?: null,
                    'target_programs' => $this->formTargetPrograms,
                    'target_cohorts' => $this->formTargetCohorts,
                    'required_skills' => $skills,
                ]);
                $this->showToast("Proyek '{$this->formTitle}' berhasil diperbarui!");
            }
        } else {
            $newId = 'proj-' . (Project::count() + 1);
            Project::create([
                'id' => $newId,
                'title' => $this->formTitle,
                'description' => $this->formDescription,
                'category' => $this->formCategory,
                'owner_id' => $curr->id,
                'owner_name' => $curr->name,
                'prodi' => $curr->prodi,
                'poster_url' => $this->formPosterUrl ?: null,
                'member_slots' => $this->formMemberSlots,
                'filled_slots' => 1,
                'deadline' => $this->formDeadline,
                'status' => 'open',
                'urgency' => 'none',
                'target_programs' => $this->formTargetPrograms,
                'target_cohorts' => $this->formTargetCohorts,
                'required_skills' => $skills,
                'criteria_weights' => $this->formCriteriaWeights,
            ]);

            ProjectMember::create([
                'project_id' => $newId,
                'student_id' => $curr->id,
                'name' => $curr->name,
                'role' => 'Inisiator Proyek',
                'joined_at' => date('Y-m-d'),
            ]);

            $this->showToast("Proyek baru '{$this->formTitle}' berhasil diinisiasi!");
        }

        $this->closeAllModals();
        $this->activeTab = 'my-projects';
    }

    public function toggleCloseProject(string $id)
    {
        $proj = Project::find($id);
        if ($proj) {
            $newStatus = $proj->status === 'open' ? 'completed' : 'open';
            $proj->update(['status' => $newStatus]);
            $msg = $newStatus === 'completed' ? 'Proyek ditutup / selesai' : 'Proyek dibuka kembali untuk lamaran baru';
            $this->showToast($msg);
        }
    }

    public function deleteProject(string $id)
    {
        $proj = Project::find($id);
        if ($proj) {
            $title = $proj->title;
            ProjectMember::where('project_id', $proj->id)->delete();
            JoinRequest::where('project_id', $proj->id)->delete();
            ProjectInvitation::where('project_id', $proj->id)->delete();
            $proj->delete();
            $this->showToast("Proyek '{$title}' berhasil dihapus.");
        }
        $this->closeAllModals();
    }

    // Profile Edit
    public function openEditProfileModal()
    {
        $curr = Student::find($this->currentStudentId);
        $this->editBio = $curr->bio ?? '';
        $this->editHoursAvailable = $curr->hours_available ?? 15;
        $this->editSkillsInput = implode(', ', $curr->skills ?? []);
        $this->editInterestsInput = implode(', ', $curr->interests ?? []);
        $this->isEditProfileModalOpen = true;
    }

    public function submitEditProfile()
    {
        $curr = Student::find($this->currentStudentId);
        if ($curr) {
            $skills = array_filter(array_map('trim', explode(',', $this->editSkillsInput)));
            $interests = array_filter(array_map('trim', explode(',', $this->editInterestsInput)));

            $curr->update([
                'bio' => $this->editBio,
                'hours_available' => $this->editHoursAvailable,
                'skills' => $skills,
                'interests' => $interests,
            ]);

            $this->showToast('Profil mahasiswa berhasil diperbarui!');
        }
        $this->isEditProfileModalOpen = false;
    }

    public function openCertificateModal(string $itemId)
    {
        $curr = Student::find($this->currentStudentId);
        $items = $curr->portfolio_items ?? [];
        foreach ($items as $item) {
            if ($item['id'] === $itemId) {
                $this->selectedCertificateItem = $item;
                break;
            }
        }
    }

    // Bookmarks & Reminders & Sharing
    public function shareProject(string $projectId)
    {
        $this->showToast('Tautan lowongan proyek disalin ke clipboard!');
    }

    public function toggleProjectBookmark(string $projectId)
    {
        $bm = StudentBookmark::where('student_id', $this->currentStudentId)
            ->where('type', 'project')
            ->where('item_id', $projectId)
            ->first();

        if ($bm) {
            $bm->delete();
            $this->showToast('Dihapus dari simpanan profil.');
        } else {
            StudentBookmark::create([
                'student_id' => $this->currentStudentId,
                'type' => 'project',
                'item_id' => $projectId,
            ]);
            $this->showToast('Lowongan proyek disimpan ke profil Anda!');
        }
    }

    public function toggleCompetitionBookmark(string $compId)
    {
        $bm = StudentBookmark::where('student_id', $this->currentStudentId)
            ->where('type', 'competition')
            ->where('item_id', $compId)
            ->first();

        if ($bm) {
            $bm->delete();
            $this->showToast('Lomba dihapus dari bookmark.');
        } else {
            StudentBookmark::create([
                'student_id' => $this->currentStudentId,
                'type' => 'competition',
                'item_id' => $compId,
            ]);
            $this->showToast('Lomba disimpan ke bookmark Anda!');
        }
    }

    public function toggleCompetitionReminder(string $compId)
    {
        $bm = StudentBookmark::where('student_id', $this->currentStudentId)
            ->where('type', 'competition')
            ->where('item_id', $compId)
            ->first();

        if ($bm) {
            $bm->update(['has_reminder' => !$bm->has_reminder]);
            $this->showToast($bm->has_reminder ? 'Pengingat deadline lomba diaktifkan!' : 'Pengingat dinonaktifkan.');
        } else {
            StudentBookmark::create([
                'student_id' => $this->currentStudentId,
                'type' => 'competition',
                'item_id' => $compId,
                'has_reminder' => true,
            ]);
            $this->showToast('Pengingat deadline lomba diaktifkan!');
        }
    }

    public function openCompetitionDetail(string $id)
    {
        $this->selectedCompetitionId = $id;
    }

    public function closeAllModals()
    {
        $this->selectedProjectId = null;
        $this->selectedCandidateId = null;
        $this->selectedCompetitionId = null;
        $this->isProjectFormOpen = false;
        $this->isEditProfileModalOpen = false;
        $this->selectedCertificateItem = null;
        $this->declineInvModalId = null;
        $this->rejectJoinReqModalId = null;
        $this->cancelJoinReqModalId = null;
        $this->cancelInvModalId = null;
        $this->inviteCandidateTargetId = null;
        $this->breakdownCandidateId = null;
        $this->breakdownProjectId = null;
    }

    public function render()
    {
        $currentStudent = Student::find($this->currentStudentId) ?: Student::first();
        $allStudents = Student::all();

        // 1. Discovery Projects Filter
        $projectsQuery = Project::with('members', 'owner');
        if ($this->selectedCategory !== 'Semua') {
            $projectsQuery->where('category', $this->selectedCategory);
        }
        if ($this->filterProgram !== 'Semua') {
            $projectsQuery->whereJsonContains('target_programs', $this->filterProgram);
        }
        if ($this->filterCohort !== 'Semua') {
            $projectsQuery->whereJsonContains('target_cohorts', (int) $this->filterCohort);
        }
        if ($this->filterStatus === 'Buka') {
            $projectsQuery->where('status', 'open');
        } elseif ($this->filterStatus === 'Penuh') {
            $projectsQuery->whereRaw('filled_slots >= member_slots');
        }
        if (!empty($this->searchQuery)) {
            $q = '%' . $this->searchQuery . '%';
            $projectsQuery->where(function ($sub) use ($q) {
                $sub->where('title', 'like', $q)
                    ->orWhere('description', 'like', $q)
                    ->orWhere('owner_name', 'like', $q);
            });
        }
        $discoveryProjects = $projectsQuery->get();

        // 2. Competitions
        $compQuery = Competition::query();
        if ($this->compCategoryFilter !== 'Semua') {
            $compQuery->where('category', $this->compCategoryFilter);
        }
        if (!empty($this->compSearchQuery)) {
            $q = '%' . $this->compSearchQuery . '%';
            $compQuery->where(function($sub) use ($q) {
                $sub->where('title', 'like', $q)
                    ->orWhere('organizer', 'like', $q)
                    ->orWhere('category', 'like', $q);
            });
        }
        $competitions = $compQuery->get();

        // Urgent competitions (deadline <= 14 days)
        $urgentCompetitions = $competitions->filter(function($c) {
            $diff = ceil((strtotime($c->deadline) - time()) / 86400);
            return $diff > 0 && $diff <= 14;
        });

        // 3. SAW Recommendation
        $sawProject = Project::find($this->sawProjectId) ?: Project::first();
        $recommendations = [];
        if ($sawProject) {
            $existingMemberIds = $sawProject->members->pluck('student_id')->toArray();
            $candidates = Student::where('id', '!=', $this->currentStudentId)
                ->whereNotIn('id', $existingMemberIds)
                ->get();
            $recommendations = SawCalculationService::rankCandidates($candidates, $sawProject, $this->customSawWeights);
        }

        // Breakdown Target for SawBreakdownModal
        $breakdownData = null;
        if ($this->breakdownCandidateId && $sawProject) {
            $breakdownStudent = Student::find($this->breakdownCandidateId);
            if ($breakdownStudent) {
                $allCandidatesForCalc = Student::where('id', '!=', $this->currentStudentId)->get();
                $allRanked = SawCalculationService::rankCandidates($allCandidatesForCalc, $sawProject, $this->customSawWeights);
                foreach ($allRanked as $ranked) {
                    if ($ranked['student']->id === $this->breakdownCandidateId) {
                        $breakdownData = $ranked;
                        break;
                    }
                }
            }
        }

        // 4. My Projects
        $myInitiated = Project::with('members')->where('owner_id', $this->currentStudentId)->get();
        $myJoinedIds = ProjectMember::where('student_id', $this->currentStudentId)->pluck('project_id');
        $myJoined = Project::with('members')->whereIn('id', $myJoinedIds)->where('owner_id', '!=', $this->currentStudentId)->get();

        // 5. Join Requests
        $myInitiatedProjectIds = $myInitiated->pluck('id');
        $incomingJoinRequests = JoinRequest::with('project', 'student')
            ->whereIn('project_id', $myInitiatedProjectIds)
            ->latest()
            ->get();
        $outgoingJoinRequests = JoinRequest::with('project', 'student')
            ->where('student_id', $this->currentStudentId)
            ->latest()
            ->get();

        // 6. Invitations
        $incomingInvitations = ProjectInvitation::with('project')
            ->where('invited_student_id', $this->currentStudentId)
            ->latest()
            ->get();
        $sentInvitations = ProjectInvitation::with('project', 'invitedStudent')
            ->where('inviter_student_id', $this->currentStudentId)
            ->latest()
            ->get();

        // 7. Bookmarks
        $bookmarkedProjectIds = StudentBookmark::where('student_id', $this->currentStudentId)
            ->where('type', 'project')
            ->pluck('item_id')
            ->toArray();
        $bookmarkedCompIds = StudentBookmark::where('student_id', $this->currentStudentId)
            ->where('type', 'competition')
            ->pluck('item_id')
            ->toArray();
        $reminderCompIds = StudentBookmark::where('student_id', $this->currentStudentId)
            ->where('type', 'competition')
            ->where('has_reminder', true)
            ->pluck('item_id')
            ->toArray();

        // Bookmarked projects for Profile
        $bookmarkedProjects = Project::whereIn('id', $bookmarkedProjectIds)->get();

        // 8. Chat Conversations
        $otherStudents = Student::where('id', '!=', $this->currentStudentId)->get();
        $chatPartners = $otherStudents->map(function($student) {
            $lastMsg = Message::where(function($q) use ($student) {
                $q->where('sender_id', $this->currentStudentId)->where('receiver_id', $student->id);
            })->orWhere(function($q) use ($student) {
                $q->where('sender_id', $student->id)->where('receiver_id', $this->currentStudentId);
            })->latest()->first();

            $unreadCount = Message::where('sender_id', $student->id)
                ->where('receiver_id', $this->currentStudentId)
                ->where('is_read', false)
                ->count();

            $isPinned = in_array($student->id, $this->pinnedChatUserIds);

            return [
                'student' => $student,
                'lastMessage' => $lastMsg,
                'unreadCount' => $unreadCount,
                'isPinned' => $isPinned,
            ];
        })->sortByDesc(function($item) {
            return ($item['isPinned'] ? 10000000000 : 0) + ($item['lastMessage'] ? $item['lastMessage']->created_at->timestamp : 0);
        });

        // Filtered chat partners
        if (!empty($this->chatSearchQuery)) {
            $q = strtolower($this->chatSearchQuery);
            $chatPartners = $chatPartners->filter(function($cp) use ($q) {
                return str_contains(strtolower($cp['student']->name), $q) || str_contains(strtolower($cp['student']->prodi), $q);
            });
        }
        if ($this->chatFilter === 'pinned') {
            $chatPartners = $chatPartners->filter(fn($cp) => $cp['isPinned']);
        } elseif ($this->chatFilter === 'unread') {
            $chatPartners = $chatPartners->filter(fn($cp) => $cp['unreadCount'] > 0);
        }

        // Active chat partner messages
        $activeChatPartner = Student::find($this->activeChatPartnerId);
        $currentChatMessages = [];
        if ($activeChatPartner) {
            $currentChatMessages = Message::where(function($q) use ($activeChatPartner) {
                $q->where('sender_id', $this->currentStudentId)->where('receiver_id', $activeChatPartner->id);
            })->orWhere(function($q) use ($activeChatPartner) {
                $q->where('sender_id', $activeChatPartner->id)->where('receiver_id', $this->currentStudentId);
            })->orderBy('created_at', 'asc')->get();
        }

        // 9. Badges
        $pendingInvitationCount = $incomingInvitations->where('status', 'pending')->count();
        $incomingJoinRequestCount = $incomingJoinRequests->where('status', 'pending')->count();
        $urgentCompCount = $urgentCompetitions->count();
        $unreadMessageCount = Message::where('receiver_id', $this->currentStudentId)
            ->where('is_read', false)
            ->count();

        // 10. Notifications feed
        $notifications = ActivityLog::latest()->take(10)->get();

        return view('livewire.student.student-portal', [
            'currentStudent' => $currentStudent,
            'allStudents' => $allStudents,
            'projects' => $discoveryProjects,
            'discoveryProjects' => $discoveryProjects,
            'competitions' => $competitions,
            'urgentCompetitions' => $urgentCompetitions,
            'recommendations' => $recommendations,
            'sawProject' => $sawProject,
            'breakdownData' => $breakdownData,
            'myInitiated' => $myInitiated,
            'myJoined' => $myJoined,
            'incomingJoinRequests' => $incomingJoinRequests,
            'outgoingJoinRequests' => $outgoingJoinRequests,
            'incomingInvitations' => $incomingInvitations,
            'sentInvitations' => $sentInvitations,
            'bookmarkedProjectIds' => $bookmarkedProjectIds,
            'bookmarkedCompIds' => $bookmarkedCompIds,
            'reminderCompIds' => $reminderCompIds,
            'bookmarkedProjects' => $bookmarkedProjects,
            'chatPartners' => $chatPartners,
            'activeChatPartner' => $activeChatPartner,
            'currentChatMessages' => $currentChatMessages,
            'pendingInvitationCount' => $pendingInvitationCount,
            'incomingJoinRequestCount' => $incomingJoinRequestCount,
            'urgentCompCount' => $urgentCompCount,
            'unreadMessageCount' => $unreadMessageCount,
            'notifications' => $notifications,
        ]);
    }
}

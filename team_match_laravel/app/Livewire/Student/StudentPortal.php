<?php

namespace App\Livewire\Student;

use App\Models\Project;
use App\Models\Student;
use App\Models\Category;
use App\Models\MemberCriteria;
use App\Models\MatchingResult;
use App\Models\ProjectCriteria;
use App\Models\SawWeight;
use App\Models\ProjectMember;
use App\Models\ProjectRecommendation;
use App\Models\JoinRequest;
use App\Models\Message;
use App\Models\Notification;
use App\Models\Profile;
use App\Models\StudentBookmark;
use App\Services\SawCalculationService;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Str;
use Livewire\WithFileUploads;
use Livewire\Attributes\Locked;
use Livewire\Attributes\Middleware;
use Livewire\Component;
use Livewire\Attributes\Url;
use Livewire\Attributes\Layout;

#[Layout('layouts.student')]
#[Middleware('auth')]
#[Middleware('portal:student')]
class StudentPortal extends Component
{
    use WithFileUploads;
    #[Url]
    public string $activeTab = 'home';

    // Current Student Account (Switchable demo)
    #[Locked]
    public string $currentStudentId = '';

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
    public ?string $activeChatPartnerId = null;
    public string $messageText = '';
    public array $pinnedChatUserIds = ['student-2'];

    // SAW Recommendations State
    public string $sawProjectId = '';
    public string $sawWeightPreset = 'standar';
    public array $customSawWeights = [];
    public ?string $breakdownCandidateId = null;
    public ?string $breakdownProjectId = null;

    // Modals
    #[Url(as: 'project')]
    public ?string $selectedProjectId = null;
    public ?string $shareProjectId = null;
    public ?string $selectedCandidateId = null;
    public ?string $selectedCompetitionId = null;
    public ?array $selectedCertificateItem = null;

    // Apply Project Modal Form
    public string $applyRole = '';
    public string $applyMessage = '';

    // Project Form Modal
    public bool $isProjectFormOpen = false;
    public ?string $editingProjectId = null;
    public ?string $formCompetitionId = null;
    public string $formTitle = '';
    public string $formDescription = '';
    public string $formCategory = 'IoT & Lingkungan';
    public int $formMemberSlots = 4;
    public string $formDeadline = '';
    public string $formPosterUrl = '';
    public $formPosterFile = null;
    public string $formRequiredSkillsInput = '';
    public array $formSkillSlots = [];
    public array $formTargetPrograms = ['TRPL'];
    public array $formTargetCohorts = [2022];
    public string $formSawPreset = 'Standar Berimbang';
    public array $formSawPercentages = [
        'skill_match' => 30,
        'study_program_match' => 25,
        'availability' => 15,
        'experience' => 25,
        'gpa' => 5,
    ];
    public array $formCriteriaWeights = [
        'skill_match' => 0.30,
        'study_program_match' => 0.25,
        'availability' => 0.15,
        'experience' => 0.25,
        'gpa' => 0.05,
    ];

    // Invite Candidate Modal
    public ?string $inviteCandidateTargetId = null;
    public string $inviteCandidateProjectId = '';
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
    public $editAvatarFile = null;
    public string $editBio = '';
    public string $editProdi = 'TRI';
    public string $editAvailability = 'Tersedia';
    public string $editGpa = '3.50';
    public array $editSelectedSkills = [];
    public string $editExternalLinks = '';

    // Berkas Portofolio Baru (di dalam modal Edit Profile)
    public $newPortfolioFile = null;
    public string $newPortfolioTitle = '';
    public string $newPortfolioUrl = '';
    public string $newPortfolioDesc = '';

    // Portfolio Revision
    public ?string $revisionPortfolioId = null;
    public $revisionPortfolioFile = null;
    public string $revisionPortfolioTitle = '';
    public string $revisionPortfolioUrl = '';
    public string $revisionAdminNotes = '';
    public string $revisionStudentNote = '';

    public array $officialSkillsList = [
        'Backend',
        'Frontend',
        'UI/UX',
        'Mobile Dev',
        'Flutter',
        'IoT',
        'Machine Learning',
        'Data Science',
        'DevOps',
        'Analisis kualitas pangan',
        'Pengolahan produk pangan',
        'Budidaya tanaman',
        'Kultur jaringan tanaman',
        'Manajemen budidaya perkebunan',
        'Pengendalian hama tanaman',
        'Perhitungan pajak',
        'Penyusunan laporan keuangan',
        'Analisis usaha tani',
        'Manajemen pemasaran produk pertanian',
    ];

    // Competitions Filters
    public string $compCategoryFilter = 'Semua';
    public string $compSearchQuery = '';
    public string $compDeadlineFilter = 'semua'; // 'semua' | 'urgent' | 'thisMonth' | 'saved'
    public string $compSortBy = 'deadlineAsc';   // 'deadlineAsc' | 'newest' | 'prizeDesc'
    public string $compLevelFilter = 'Semua';
    public bool $compOnlyFree = false;
    public bool $isCompFilterModalOpen = false;

    // Toasts
    public array $toasts = [];

    public function mount()
    {
        $this->currentStudentId = (string) auth()->id();
        $this->activeChatPartnerId = $this->currentStudentId !== ''
            ? (string) (Student::query()->where('id', '!=', $this->currentStudentId)->value('id') ?? '')
            : null;
        $this->sawProjectId = (string) (Project::query()->value('id') ?? '');
        $this->inviteCandidateProjectId = $this->sawProjectId;
        $this->formDeadline = date('Y-m-d', strtotime('+30 days'));
        $this->customSawWeights = [
            'skill_match' => 0.30,
            'interest_match' => 0.20,
            'study_program_match' => 0.15,
            'availability' => 0.15,
            'experience' => 0.10,
            'gpa' => 0.10,
        ];

        if (!empty($this->selectedProjectId)) {
            $proj = Project::find($this->selectedProjectId);
            if ($proj) {
                $this->openProjectDetail((string) $proj->id);
            } else {
                $this->selectedProjectId = null;
            }
        }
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

    public function resetDemoData()
    {
        $this->showToast('Reset data dinonaktifkan agar data database tidak terhapus.', 'warning');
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
        $myId = (int) ($this->currentStudentId ?: auth()->id());
        if ($myId && $partnerId) {
            Message::where('pengirim_id', (int) $partnerId)
                ->where('penerima_id', $myId)
                ->where('dibaca', false)
                ->update(['dibaca' => true]);
        }
    }

    public function closeChat(): void
    {
        $this->activeChatPartnerId = null;
    }

    public function sendMessage()
    {
        $text = trim($this->messageText);
        if (!$text || !$this->activeChatPartnerId) {
            return;
        }

        $myId = (int) ($this->currentStudentId ?: auth()->id());

        Message::create([
            'pengirim_id' => $myId,
            'penerima_id' => (int) $this->activeChatPartnerId,
            'pesan' => $text,
            'waktu' => now()->setTimezone('Asia/Jakarta'),
            'dibaca' => false,
        ]);

        $this->messageText = '';
        $this->dispatch('message-sent');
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
        $myId = (int) ($this->currentStudentId ?: auth()->id());
        Message::where(function($q) use ($partnerId, $myId) {
            $q->where('pengirim_id', $myId)->where('penerima_id', (int) $partnerId);
        })->orWhere(function($q) use ($partnerId, $myId) {
            $q->where('pengirim_id', (int) $partnerId)->where('penerima_id', $myId);
        })->delete();

        $this->showToast('Riwayat percakapan berhasil dihapus.');
    }

    public function deleteMessage(int $messageId)
    {
        $myId = (int) ($this->currentStudentId ?: auth()->id());
        $message = Message::find($messageId);

        if (!$message) {
            $this->showToast('Pesan tidak ditemukan.', 'error');
            return;
        }

        // Otorisasi: Pastikan pengguna hanya dapat menghapus pesan miliknya sendiri
        if ((int) $message->pengirim_id !== $myId) {
            $this->showToast('Anda tidak memiliki izin untuk menghapus pesan ini.', 'error');
            return;
        }

        $message->delete();
        $this->showToast('Pesan berhasil dihapus.');
    }

    public function openChatWith(string $partnerId)
    {
        $this->activeChatPartnerId = $partnerId;
        $this->activeTab = 'chat';
        $this->closeAllModals();
    }

    public function setCompDeadlineFilter(string $filter): void
    {
        $this->compDeadlineFilter = $filter;
    }

    public function setCompCategoryFilter(string $category): void
    {
        $this->compCategoryFilter = $category;
    }

    public function toggleCompFilterModal(): void
    {
        $this->isCompFilterModalOpen = !$this->isCompFilterModalOpen;
    }

    public function resetCompFilters(): void
    {
        $this->compSearchQuery = '';
        $this->compCategoryFilter = 'Semua';
        $this->compDeadlineFilter = 'semua';
        $this->compSortBy = 'deadlineAsc';
        $this->compLevelFilter = 'Semua';
        $this->compOnlyFree = false;
        $this->isCompFilterModalOpen = false;
    }

    // Apply to Project
    public function openProjectDetail(string $id)
    {
        $this->selectedProjectId = $id;
        $this->applyMessage = '';
        $proj = Project::find($id);
        if ($proj && !empty($proj->required_skills)) {
            $this->applyRole = $proj->required_skills[0] ?? 'Anggota Tim';
        } else {
            $this->applyRole = 'Anggota Tim';
        }
    }

    public function submitApply(string $projectId)
    {
        $myUserId = (int) ($this->currentStudentId ?: auth()->id());
        $project = Project::find($projectId);

        if (!$project) {
            $this->showToast('Proyek tidak ditemukan.', 'warning');
            return;
        }

        if ((int) $project->pembuat_id === $myUserId) {
            $this->showToast('Anda tidak dapat mengajukan lamaran ke proyek yang Anda buat sendiri.', 'warning');
            return;
        }

        $alreadyMember = JoinRequest::where('proyek_id', $projectId)
            ->where('user_id', $myUserId)
            ->whereIn('status', ['diterima', 'accepted'])
            ->exists();

        if ($alreadyMember) {
            $this->showToast('Anda sudah terdaftar sebagai anggota tim pada proyek ini.', 'warning');
            return;
        }

        $existing = JoinRequest::where('proyek_id', $projectId)
            ->where('user_id', $this->currentStudentId)
            ->where('jenis_pengajuan', 'lamaran')
            ->where('status', 'menunggu')
            ->first();

        if ($existing) {
            $this->showToast('Anda sudah memiliki lamaran aktif yang menunggu konfirmasi untuk proyek ini.', 'warning');
            return;
        }

        $joinReq = JoinRequest::create([
            'proyek_id' => $projectId,
            'user_id' => $this->currentStudentId,
            'jenis_pengajuan' => 'lamaran',
            'deskripsi' => $this->applyMessage,
            'tanggal' => now(),
            'status' => 'menunggu',
        ]);

        try {
            \App\Services\NotificationService::notifyJoinRequestReceived($joinReq);
            \App\Services\NotificationService::notifyJoinRequestSent($joinReq);
        } catch (\Throwable $e) {
            // Abaikan gagal notifikasi agar aksi utama tetap jalan
        }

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
            $req->update(['status' => 'diterima']);
            try {
                \App\Services\NotificationService::notifyJoinRequestStatusUpdated($req, 'diterima');
            } catch (\Throwable $e) {}

            $this->showToast("Lamaran {$req->student?->name} diterima. Database saat ini tidak menyimpan daftar anggota tim per mahasiswa.");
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
                    'status' => 'ditolak',
                    'deskripsi' => trim(($req->deskripsi ? $req->deskripsi . "\n\n" : '') . 'Catatan: ' . $this->rejectJoinReqReason),
                ]);
                try {
                    \App\Services\NotificationService::notifyJoinRequestStatusUpdated($req, 'ditolak', $this->rejectJoinReqReason);
                } catch (\Throwable $e) {}
                $this->showToast("Permintaan bergabung ditolak.");
            }
        }
        $this->rejectJoinReqModalId = null;
    }

    // Invitations
    public function openInviteCandidateModal(string $candidateId)
    {
        $this->selectedCandidateId = null; // Tutup popup profil agar tidak tertimpa
        $this->inviteCandidateTargetId = $candidateId;
        $userId = (int) ($this->currentStudentId ?: auth()->id());
        $myProjs = Project::where('pembuat_id', $userId)->get();
        if ($this->sawProjectId && $myProjs->contains('id', (int) $this->sawProjectId)) {
            $this->inviteCandidateProjectId = (string) $this->sawProjectId;
        } elseif ($myProjs->isNotEmpty()) {
            $this->inviteCandidateProjectId = (string) $myProjs->first()->id;
        }
    }

    public function submitInvitation()
    {
        if (!$this->inviteCandidateTargetId || !$this->inviteCandidateProjectId) {
            return;
        }

        $project = Project::find($this->inviteCandidateProjectId);
        if (!$project) {
            $this->showToast('Proyek tidak ditemukan.', 'warning');
            return;
        }

        // Cek duplikasi undangan/lamaran aktif: hanya boleh 1x hingga diterima atau ditolak
        $existing = JoinRequest::where('proyek_id', $project->id)
            ->where('user_id', $this->inviteCandidateTargetId)
            ->whereIn('status', ['menunggu', 'pending', 'diterima'])
            ->first();

        if ($existing) {
            $msg = $existing->status === 'diterima'
                ? 'Mahasiswa ini sudah menjadi anggota tim proyek tersebut.'
                : 'Undangan sudah dikirim (Status Undangan: Menunggu). Tunggu diterima atau ditolak sebelum mengajukan kembali.';
            $this->showToast($msg, 'warning');
            $this->inviteCandidateTargetId = null;
            return;
        }

        $inv = JoinRequest::create([
            'proyek_id' => $project->id,
            'user_id' => $this->inviteCandidateTargetId,
            'jenis_pengajuan' => 'undangan',
            'deskripsi' => trim($this->inviteRoleOffered . ': ' . $this->inviteMessage),
            'tanggal' => now(),
            'status' => 'menunggu',
        ]);

        try {
            \App\Services\NotificationService::notifyInvitationReceived($inv);
            \App\Services\NotificationService::notifyInvitationSent($inv);
        } catch (\Throwable $e) {}

        $invitedStudent = Student::find($this->inviteCandidateTargetId);
        $this->showToast("Undangan kolaborasi berhasil dikirimkan ke {$invitedStudent?->name}!");
        $this->inviteCandidateTargetId = null;
    }

    public function acceptInvitation(string $invitationId)
    {
        $inv = JoinRequest::with('project')
            ->where('jenis_pengajuan', 'undangan')
            ->find($invitationId);
        if ($inv && $inv->project) {
            $inv->update(['status' => 'diterima']);
            try {
                \App\Services\NotificationService::notifyInvitationStatusUpdated($inv, 'diterima');
            } catch (\Throwable $e) {}
            $this->showToast("Undangan untuk '{$inv->project->title}' diterima. Database saat ini tidak menyimpan daftar anggota tim per mahasiswa.");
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
            $inv = JoinRequest::where('jenis_pengajuan', 'undangan')->find($this->declineInvModalId);
            if ($inv) {
                $inv->update([
                    'status' => 'ditolak',
                    'deskripsi' => trim(($inv->deskripsi ? $inv->deskripsi . "\n\n" : '') . 'Alasan penolakan: ' . $this->declineInvReason),
                ]);
                try {
                    \App\Services\NotificationService::notifyInvitationStatusUpdated($inv, 'ditolak', $this->declineInvReason);
                } catch (\Throwable $e) {}
                $this->showToast("Tawaran undangan proyek telah ditolak.");
            }
        }
        $this->declineInvModalId = null;
    }

    public function cancelInvitation(string $invitationId)
    {
        $inv = JoinRequest::where('jenis_pengajuan', 'undangan')->find($invitationId);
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

    public function openSawForProject(string $projectId)
    {
        $this->sawProjectId = (string) $projectId;
        $this->activeTab = 'recommendations';
    }

    // Candidate Detail Modal
    public function openCandidateDetail(string $id)
    {
        $this->selectedCandidateId = $id;
    }

    // Project Form (Create / Edit)
    public function openProjectForm(?string $id = null)
    {
        $this->formPosterFile = null;
        $curr = Student::find($this->currentStudentId);
        if ($id) {
            $proj = Project::with(['category', 'projectCriteria.criterion'])->find($id);
            if ($proj) {
                $catVal = is_string($proj->category)
                    ? $proj->category
                    : ($proj->category?->nama_kategori ?? '');
                $this->editingProjectId = (string) $proj->id;
                $this->formCompetitionId = !empty($proj->competition_id) ? (string) $proj->competition_id : null;
                $this->formTitle = (string) ($proj->title ?? '');
                $this->formDescription = (string) ($proj->description ?? '');
                $this->formCategory = trim((string) $catVal) !== '' ? (string) $catVal : 'IoT & Lingkungan';
                $this->formMemberSlots = (int) ($proj->member_slots ?: 4);
                $this->formDeadline = !empty($proj->deadline) ? (string) $proj->deadline : date('Y-m-d', strtotime('+30 days'));
                $this->formPosterUrl = (string) ($proj->poster_url ?? '');
                $existingSlots = $proj->skill_slots;
                if (empty($existingSlots) && !empty($proj->required_skills)) {
                    $existingSlots = array_fill_keys($proj->required_skills, 1);
                }
                $this->formSkillSlots = $existingSlots;
                $this->formRequiredSkillsInput = implode(', ', array_keys($existingSlots));
                $this->formTargetPrograms = !empty($proj->target_programs)
                    ? (array) $proj->target_programs
                    : ($curr?->prodi ? [strtoupper(trim((string) $curr->prodi))] : ['TRPL']);
                $this->formTargetPrograms = array_values(array_unique(array_filter(array_map(fn ($p) => strtoupper(trim((string) $p)), $this->formTargetPrograms))));
                $this->formTargetCohorts = !empty($proj->target_cohorts) ? (array) $proj->target_cohorts : ($curr?->cohort ? [$curr->cohort] : [2024]);

                // Load existing project criteria weights if any (5 criteria without C2 interest_match)
                $this->formSawPercentages = [
                    'skill_match' => 30,
                    'study_program_match' => 25,
                    'availability' => 15,
                    'experience' => 25,
                    'gpa' => 5,
                ];
                $pCriteria = $proj->projectCriteria;
                if ($pCriteria && $pCriteria->isNotEmpty()) {
                    $loaded = [];
                    foreach ($pCriteria as $pc) {
                        $key = SawCalculationService::criterionKey($pc->criterion?->nama_kriteria ?? '');
                        if (array_key_exists($key, $this->formSawPercentages)) {
                            $loaded[$key] = max(0, (int) round($pc->bobot * 100));
                        }
                    }
                    if (!empty($loaded)) {
                        foreach ($this->formSawPercentages as $k => $defaultVal) {
                            $this->formSawPercentages[$k] = $loaded[$k] ?? 0;
                        }
                        // Normalisasi ke total 100% kelipatan 5% jika proyek lama masih memiliki C2
                        $sum = array_sum($this->formSawPercentages);
                        if ($sum > 0 && $sum !== 100) {
                            $scaled = [];
                            $scaledSum = 0;
                            foreach ($this->formSawPercentages as $k => $v) {
                                $s = (int) (round((($v / $sum) * 100) / 5) * 5);
                                $scaled[$k] = $s;
                                $scaledSum += $s;
                            }
                            $diff = 100 - $scaledSum;
                            if ($diff !== 0) {
                                $maxKey = array_keys($scaled, max($scaled))[0];
                                $scaled[$maxKey] = max(0, min(100, $scaled[$maxKey] + $diff));
                            }
                            $this->formSawPercentages = $scaled;
                        }
                        $this->formSawPreset = 'Kustom';
                    }
                }
            }
        } else {
            $this->editingProjectId = null;
            $this->formCompetitionId = null;
            $this->formTitle = '';
            $this->formDescription = '';
            $this->formCategory = 'IoT & Lingkungan';
            $this->formMemberSlots = 4;
            $this->formDeadline = date('Y-m-d', strtotime('+30 days'));
            $this->formPosterUrl = 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800';
            $this->formSkillSlots = ['Backend' => 2, 'UIUX' => 2];
            $this->formRequiredSkillsInput = 'Backend, UIUX';
            $defaultProdi = $curr?->prodi ? strtoupper(trim((string) $curr->prodi)) : 'TRPL';
            $this->formTargetPrograms = [$defaultProdi !== '' ? $defaultProdi : 'TRPL'];
            $this->formTargetCohorts = [$curr->cohort];
            $this->formSawPreset = 'Standar Berimbang';
            $this->formSawPercentages = [
                'skill_match' => 30,
                'study_program_match' => 25,
                'availability' => 15,
                'experience' => 25,
                'gpa' => 5,
            ];
        }
        $this->isProjectFormOpen = true;
    }

    public function submitProjectForm(?array $sawWeights = null, ?string $sawPreset = null, ?array $skillSlots = null, ?array $targetPrograms = null)
    {
        if ($sawWeights) {
            $this->formSawPercentages = $sawWeights;
        }
        if ($sawPreset) {
            $this->formSawPreset = $sawPreset;
        }

        $curr = Student::find($this->currentStudentId);
        if (!$curr) {
            $this->showToast('Data mahasiswa belum tersedia di database.', 'warning');
            return;
        }

        if ($skillSlots !== null) {
            $normalizedSlots = [];
            foreach ($skillSlots as $skillName => $slotCount) {
                $trimmedSkill = trim((string) $skillName);
                if ($trimmedSkill === '') {
                    continue;
                }
                $count = (int) $slotCount;
                $normalizedSlots[$trimmedSkill] = $count > 0 ? $count : 1;
            }
            $this->formSkillSlots = $normalizedSlots;
            $this->formRequiredSkillsInput = implode(', ', array_keys($normalizedSlots));
        } else {
            $parsedSkills = array_filter(array_map('trim', explode(',', $this->formRequiredSkillsInput)));
            $this->formSkillSlots = !empty($parsedSkills) ? array_fill_keys($parsedSkills, 1) : [];
        }

        if (empty($this->formSkillSlots)) {
            $this->showToast('Minimal masukkan 1 keahlian yang dibutuhkan', 'warning');
            return;
        }

        if ($targetPrograms !== null) {
            $this->formTargetPrograms = array_values(array_unique(array_filter(array_map(fn ($p) => strtoupper(trim((string) $p)), $targetPrograms))));
        }

        $skillSlotsToSave = $this->formSkillSlots;
        $targetProgramsToSave = $this->formTargetPrograms;
        $category = Category::firstOrCreate(['nama_kategori' => $this->formCategory]);

        $normalizedWeights = [
            'skill_match' => ($this->formSawPercentages['skill_match'] ?? 30) / 100.0,
            'study_program_match' => ($this->formSawPercentages['study_program_match'] ?? 25) / 100.0,
            'availability' => ($this->formSawPercentages['availability'] ?? 15) / 100.0,
            'experience' => ($this->formSawPercentages['experience'] ?? 25) / 100.0,
            'gpa' => ($this->formSawPercentages['gpa'] ?? 5) / 100.0,
        ];
        $this->formCriteriaWeights = $normalizedWeights;
        $this->customSawWeights = $normalizedWeights;

        $criteriaDefs = [
            'skill_match' => 'Kecocokan Keahlian (Skill Match)',
            'study_program_match' => 'Kesesuaian Program Studi',
            'availability' => 'Ketersediaan Waktu / Komitmen',
            'experience' => 'Pengalaman & Portofolio',
            'gpa' => 'Indeks Prestasi Kumulatif (IPK)',
        ];

        $posterPath = $this->formPosterUrl;
        if ($this->formPosterFile) {
            $this->validate([
                'formPosterFile' => 'image|mimes:jpeg,png,jpg,webp|max:5120',
            ], [
                'formPosterFile.image' => 'Berkas pamflet harus berupa file gambar valid.',
                'formPosterFile.mimes' => 'Format pamflet yang diizinkan adalah JPG, JPEG, PNG, atau WEBP.',
                'formPosterFile.max' => 'Ukuran pamflet tidak boleh melebihi 5 MB.',
            ]);

            $ext = strtolower($this->formPosterFile->getClientOriginalExtension() ?: 'jpg');
            $filename = 'poster_' . time() . '_' . Str::random(6) . '.' . $ext;
            $destination = public_path('uploads/posters');
            $this->saveUploadedFile($this->formPosterFile, $destination, $filename);
            $posterPath = 'uploads/posters/' . $filename;
            $this->formPosterUrl = $posterPath;
        }

        if ($this->editingProjectId) {
            $proj = Project::find($this->editingProjectId);
            if ($proj) {
                DB::transaction(function () use ($proj, $category, $skillSlotsToSave, $targetProgramsToSave, $criteriaDefs, $normalizedWeights, $posterPath) {
                    $updateData = [
                        'nama_proyek' => $this->formTitle,
                        'deskripsi' => $this->formDescription,
                        'kategori_id' => $category->id,
                        'poster_url' => $posterPath,
                    ];
                    if (Schema::hasColumn('proyek', 'jurusan')) {
                        $updateData['jurusan'] = !empty($targetProgramsToSave) ? implode(', ', $targetProgramsToSave) : null;
                    }
                    if (Schema::hasColumn('proyek', 'deadline') && trim($this->formDeadline) !== '') {
                        $updateData['deadline'] = $this->formDeadline;
                    }
                    $proj->update($updateData);

                    if (Schema::hasTable('competition_teams')) {
                        \App\Models\CompetitionTeam::where('project_id', $proj->id)->update(['name' => $this->formTitle]);
                    }

                    MemberCriteria::where('proyek_id', $proj->id)->delete();
                    foreach ($skillSlotsToSave as $skill => $slotCount) {
                        MemberCriteria::create([
                            'proyek_id' => $proj->id,
                            'keahlian' => $skill,
                            'jumlah_anggota' => $slotCount,
                        ]);
                    }

                    $legacyInterestCritIds = SawWeight::where('nama_kriteria', 'Kecocokan Minat / Topik')->pluck('id');
                    if ($legacyInterestCritIds->isNotEmpty()) {
                        ProjectCriteria::where('proyek_id', $proj->id)
                            ->whereIn('kriteria_id', $legacyInterestCritIds)
                            ->delete();
                    }

                    foreach ($criteriaDefs as $key => $label) {
                        $wVal = $normalizedWeights[$key];
                        $crit = SawWeight::firstOrCreate(
                            ['nama_kriteria' => $label],
                            ['bobot' => $wVal, 'jenis' => 'benefit']
                        );
                        ProjectCriteria::updateOrCreate(
                            ['proyek_id' => $proj->id, 'kriteria_id' => $crit->id],
                            ['bobot' => $wVal]
                        );
                    }
                });
                $this->showToast("Proyek '{$this->formTitle}' berhasil diperbarui!");
            }
        } else {
            $newProj = DB::transaction(function () use ($curr, $category, $skillSlotsToSave, $targetProgramsToSave, $criteriaDefs, $normalizedWeights, $posterPath) {
                $createData = [
                    'pembuat_id' => $curr->id,
                    'kategori_id' => $category->id,
                    'nama_proyek' => $this->formTitle,
                    'deskripsi' => $this->formDescription,
                    'status' => 'aktif',
                    'poster_url' => $posterPath,
                ];
                if (Schema::hasColumn('proyek', 'jurusan') && !empty($targetProgramsToSave)) {
                    $createData['jurusan'] = implode(', ', $targetProgramsToSave);
                }
                if (Schema::hasColumn('proyek', 'deadline') && trim($this->formDeadline) !== '') {
                    $createData['deadline'] = $this->formDeadline;
                }
                if (Schema::hasColumn('proyek', 'competition_id') && !empty($this->formCompetitionId)) {
                    $createData['competition_id'] = (int) $this->formCompetitionId;
                }
                $project = Project::create($createData);

                foreach ($skillSlotsToSave as $skill => $slotCount) {
                    MemberCriteria::create([
                        'proyek_id' => $project->id,
                        'keahlian' => $skill,
                        'jumlah_anggota' => $slotCount,
                    ]);
                }

                ProjectMember::create([
                    'proyek_id' => $project->id,
                    'nama_tim' => $this->formTitle,
                    'deskripsi' => 'Tim proyek',
                    'jumlah_anggota' => 1,
                    'status' => 'aktif',
                ]);

                foreach ($criteriaDefs as $key => $label) {
                    $wVal = $normalizedWeights[$key];
                    $crit = SawWeight::firstOrCreate(
                        ['nama_kriteria' => $label],
                        ['bobot' => $wVal, 'jenis' => 'benefit']
                    );
                    ProjectCriteria::updateOrCreate(
                        ['proyek_id' => $project->id, 'kriteria_id' => $crit->id],
                        ['bobot' => $wVal]
                    );
                }

                if (!empty($this->formCompetitionId) && Schema::hasTable('competitions')) {
                    $comp = \App\Models\Competition::find((int) $this->formCompetitionId);
                    if ($comp) {
                        if (Schema::hasTable('competition_teams')) {
                            \App\Models\CompetitionTeam::create([
                                'competition_id' => $comp->id,
                                'project_id' => $project->id,
                                'name' => $this->formTitle,
                                'leader' => $curr->full_name ?: ($curr->user?->name ?? 'Mahasiswa'),
                                'prodi' => $curr->prodi ?: '-',
                            ]);
                            $comp->registered_teams = \App\Models\CompetitionTeam::where('competition_id', $comp->id)->count();
                        } else {
                            $comp->registered_teams = ((int) $comp->registered_teams) + 1;
                        }
                        $comp->save();
                    }
                }

                return $project;
            });

            if ($newProj) {
                $this->sawProjectId = (string) $newProj->id;
            }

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
            DB::transaction(function () use ($proj) {
                JoinRequest::where('proyek_id', $proj->id)->delete();
                ProjectRecommendation::where('proyek_id', $proj->id)->delete();
                MatchingResult::where('proyek_id', $proj->id)->delete();
                ProjectCriteria::where('proyek_id', $proj->id)->delete();
                MemberCriteria::where('proyek_id', $proj->id)->delete();
                ProjectMember::where('proyek_id', $proj->id)->delete();
                if (Schema::hasTable('competition_teams')) {
                    $compIds = \App\Models\CompetitionTeam::where('project_id', $proj->id)->pluck('competition_id')->unique();
                    if ($compIds->isNotEmpty()) {
                        \App\Models\CompetitionTeam::where('project_id', $proj->id)->delete();
                        foreach ($compIds as $cid) {
                            \App\Models\Competition::where('id', $cid)->update([
                                'registered_teams' => \App\Models\CompetitionTeam::where('competition_id', $cid)->count(),
                            ]);
                        }
                    }
                }
                $proj->delete();
            });
            $this->showToast("Proyek '{$title}' berhasil dihapus.");
        }
        $this->closeAllModals();
    }

    // Profile Edit
    public function openEditProfileModal()
    {
        $curr = Student::with(['user', 'profile'])->find($this->currentStudentId);
        $this->editBio = $curr->bio ?? '';
        $this->editProdi = $curr->prodi ?? 'TRI';

        $avail = $curr->availability ?? 'Tersedia';
        if (str_contains(strtolower($avail), 'sibuk')) {
            $this->editAvailability = 'Sibuk';
        } elseif (str_contains(strtolower($avail), 'diskusi') || str_contains(strtolower($avail), 'terbatas')) {
            $this->editAvailability = 'Terbatas';
        } else {
            $this->editAvailability = 'Tersedia';
        }

        $this->editGpa = number_format($curr->gpa ?? 3.50, 2, '.', '');
        $this->editSelectedSkills = $curr->skills ?? [];
        $this->editExternalLinks = !empty($curr->portfolio_links) ? implode(', ', $curr->portfolio_links) : '';
        $this->editAvatarFile = null;
        $this->newPortfolioFile = null;
        $this->newPortfolioTitle = '';
        $this->newPortfolioUrl = '';
        $this->newPortfolioDesc = '';
        $this->isEditProfileModalOpen = true;
    }

    public function toggleEditSkill(string $skill): void
    {
        if (in_array($skill, $this->editSelectedSkills, true)) {
            $this->editSelectedSkills = array_values(array_diff($this->editSelectedSkills, [$skill]));
        } else {
            $this->editSelectedSkills[] = $skill;
        }
    }

    public function removeEditSkill(string $skill): void
    {
        $this->editSelectedSkills = array_values(array_diff($this->editSelectedSkills, [$skill]));
    }

    protected function saveUploadedFile($file, string $destinationDir, string $targetFilename): string
    {
        File::ensureDirectoryExists($destinationDir, 0755, true);
        $targetFullPath = rtrim($destinationDir, '/\\') . DIRECTORY_SEPARATOR . $targetFilename;

        $sourcePath = null;
        if (method_exists($file, 'getRealPath') && !empty($file->getRealPath())) {
            $sourcePath = $file->getRealPath();
        } elseif (method_exists($file, 'getPathname') && !empty($file->getPathname())) {
            $sourcePath = $file->getPathname();
        }

        if ($sourcePath && file_exists($sourcePath)) {
            if (!@copy($sourcePath, $targetFullPath)) {
                $streamIn = fopen($sourcePath, 'rb');
                $streamOut = fopen($targetFullPath, 'wb');
                if ($streamIn && $streamOut) {
                    stream_copy_to_stream($streamIn, $streamOut);
                    fclose($streamIn);
                    fclose($streamOut);
                } else {
                    $file->move($destinationDir, $targetFilename);
                }
            }
        } else {
            $file->move($destinationDir, $targetFilename);
        }

        @chmod($targetFullPath, 0644);
        return $targetFullPath;
    }

    public function submitEditProfile()
    {
        $this->validate([
            'editAvatarFile' => 'nullable|image|mimes:jpeg,png,jpg,webp|max:5120',
            'newPortfolioFile' => 'nullable|file|mimes:pdf,docx,zip,jpeg,png,jpg,webp|max:10240',
            'editGpa' => 'nullable|numeric|min:0|max:4.00',
        ], [
            'editAvatarFile.image' => 'Berkas foto profil harus berupa file gambar valid.',
            'editAvatarFile.mimes' => 'Format foto profil yang diizinkan adalah JPG, JPEG, PNG, atau WEBP.',
            'editAvatarFile.max' => 'Ukuran foto profil tidak boleh melebihi 5 MB.',
            'newPortfolioFile.max' => 'Ukuran berkas portofolio tidak boleh melebihi 10 MB.',
            'editGpa.numeric' => 'IPK harus berupa angka numerik valid.',
            'editGpa.min' => 'IPK minimal adalah 0.00.',
            'editGpa.max' => 'IPK maksimal adalah 4.00.',
        ]);

        $curr = Student::find($this->currentStudentId);
        if ($curr) {
            $userId = (int) $curr->id;
            $user = DB::table('users')->where('id', $userId)->first();
            $oldAvatar = $user ? $user->foto_profil : null;

            if ($this->editAvatarFile) {
                $ext = strtolower($this->editAvatarFile->getClientOriginalExtension() ?: 'jpg');
                $filename = 'avatar_' . $userId . '_' . time() . '_' . Str::random(6) . '.' . $ext;
                $destination = public_path('uploads/avatars');

                $newAvatarFullPath = $this->saveUploadedFile($this->editAvatarFile, $destination, $filename);
                $newAvatarRelativePath = 'uploads/avatars/' . $filename;

                DB::table('users')->where('id', $userId)->update(['foto_profil' => $newAvatarRelativePath]);

                // Hapus avatar lama jika file lokal di uploads/avatars/
                if (!empty($oldAvatar) && !str_starts_with($oldAvatar, 'http') && str_contains($oldAvatar, 'uploads/avatars/')) {
                    $oldFile = public_path($oldAvatar);
                    if (file_exists($oldFile) && $oldFile !== $newAvatarFullPath) {
                        @unlink($oldFile);
                    }
                }
            }

            // Update prodi pada tabel mahasiswa
            DB::table('mahasiswa')->where('id', $userId)->update([
                'jurusan' => $this->editProdi,
            ]);

            // Map availability
            $rawAvail = 'tersedia';
            if (str_contains(strtolower($this->editAvailability), 'sibuk')) {
                $rawAvail = 'sibuk';
            } elseif (str_contains(strtolower($this->editAvailability), 'diskusi') || str_contains(strtolower($this->editAvailability), 'terbatas')) {
                $rawAvail = 'terbatas';
            }

            // Update profil & extra
            $profile = Profile::firstOrNew(['user_id' => $userId]);
            $extra = [];
            if (!empty($profile->pengalaman)) {
                $decoded = json_decode($profile->pengalaman, true);
                if (is_array($decoded)) {
                    $extra = $decoded;
                } else {
                    $extra['deskripsi'] = $profile->pengalaman;
                }
            }

            $gpaFloat = (float) ($this->editGpa ?: 3.50);
            $extra['ketersediaan'] = $rawAvail;
            $extra['ipk'] = $gpaFloat;
            $extra['tautan'] = $this->editExternalLinks;

            $profile->bio = $this->editBio;
            $profile->keahlian = implode(', ', $this->editSelectedSkills);
            $profile->pengalaman = json_encode($extra);

            if (Schema::hasColumn('profil', 'ipk')) {
                $profile->ipk = $gpaFloat;
            }
            if (Schema::hasColumn('profil', 'ketersediaan')) {
                $profile->ketersediaan = $rawAvail;
            }
            if (Schema::hasColumn('profil', 'tautan')) {
                $profile->tautan = $this->editExternalLinks;
            }

            // Simpan Berkas Portofolio Baru (Opsional)
            if ($this->newPortfolioFile || !empty(trim($this->newPortfolioTitle)) || !empty(trim($this->newPortfolioUrl))) {
                $uploadedPortoPath = null;
                $uploadedPortoUrl = null;

                if ($this->newPortfolioFile) {
                    $ext = strtolower($this->newPortfolioFile->getClientOriginalExtension() ?: 'pdf');
                    $filename = 'porto_' . $userId . '_' . time() . '_' . Str::random(6) . '.' . $ext;
                    $dest = public_path('uploads/portfolios');
                    $this->saveUploadedFile($this->newPortfolioFile, $dest, $filename);
                    $uploadedPortoPath = 'uploads/portfolios/' . $filename;
                    $uploadedPortoUrl = asset($uploadedPortoPath);
                }

                $portoLink = !empty(trim($this->newPortfolioUrl)) ? trim($this->newPortfolioUrl) : ($uploadedPortoUrl ?: '');
                $title = !empty(trim($this->newPortfolioTitle)) ? trim($this->newPortfolioTitle) : 'Portofolio / Proyek Baru';
                $desc = !empty(trim($this->newPortfolioDesc)) ? trim($this->newPortfolioDesc) : 'Luaran portofolio mahasiswa';

                $rawExistingPorto = $profile->portofolio;
                $items = [];
                if (!empty($rawExistingPorto)) {
                    $decodedItems = json_decode($rawExistingPorto, true);
                    if (is_array($decodedItems)) {
                        $items = $decodedItems;
                    }
                }

                $isImg = false;
                if ($uploadedPortoPath) {
                    $ext = pathinfo($uploadedPortoPath, PATHINFO_EXTENSION);
                    $isImg = in_array(strtolower($ext), ['jpg', 'jpeg', 'png', 'webp']);
                }

                $newPorto = [
                    'id' => 'porto_' . time() . '_' . Str::random(5),
                    'title' => $title,
                    'description' => $desc,
                    'link' => $portoLink,
                    'file_url' => $uploadedPortoUrl ?: $portoLink,
                    'imageUrl' => $isImg ? $uploadedPortoUrl : null,
                    'date' => now()->format('Y-m-d'),
                    'verification_status' => 'menunggu',
                    'status' => 'menunggu',
                ];

                $items[] = $newPorto;
                $profile->portofolio = json_encode($items);

                if (Schema::hasTable('portofolio')) {
                    DB::table('portofolio')->insert([
                        'user_id' => $userId,
                        'judul' => $title,
                        'deskripsi' => $desc,
                        'file_path' => $uploadedPortoPath,
                        'link' => $portoLink,
                        'status' => 'menunggu',
                        'created_at' => now(),
                    ]);
                }
            }

            $profile->save();

            // Update students table if exists
            if (Schema::hasTable('students')) {
                DB::table('students')->where('id', (string) $userId)->orWhere('id', 'student-' . $userId)->update([
                    'prodi' => $this->editProdi,
                    'availability' => match ($rawAvail) {
                        'sibuk' => 'Sibuk',
                        'terbatas' => 'Terbatas',
                        default => 'Tersedia',
                    },
                    'gpa' => $gpaFloat,
                    'skills' => json_encode($this->editSelectedSkills),
                ]);
            }

            $this->editAvatarFile = null;
            $this->newPortfolioFile = null;
            $this->newPortfolioTitle = '';
            $this->newPortfolioUrl = '';
            $this->newPortfolioDesc = '';
            $this->showToast('Profil berhasil diperbarui!');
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
        $project = Project::find($projectId);
        if (!$project) {
            $this->showToast('Lowongan proyek tidak ditemukan.', 'warning');
            return;
        }

        $this->shareProjectId = (string) $project->id;
    }

    public function closeShareModal(): void
    {
        $this->shareProjectId = null;
    }

    public function notifyShareCopied(string $message = 'Tautan lowongan proyek berhasil disalin!'): void
    {
        $this->showToast($message);
    }

    public function openRevisionPortfolioModal(string $portfolioId)
    {
        $this->revisionPortfolioId = $portfolioId;
        $this->revisionPortfolioFile = null;
        $this->revisionPortfolioTitle = '';
        $this->revisionPortfolioUrl = '';
        $this->revisionAdminNotes = '';
        $this->revisionStudentNote = '';

        $studentId = (int) ($this->currentStudentId ?: auth()->id());
        $curr = Student::find($studentId);
        foreach ($curr?->portfolio_items ?? [] as $item) {
            if ((string) ($item['id'] ?? '') === (string) $portfolioId) {
                $this->revisionPortfolioTitle = (string) ($item['title'] ?? '');
                $this->revisionPortfolioUrl = (string) ($item['link'] ?? '');
                $this->revisionAdminNotes = trim((string) ($item['reviewer_notes'] ?? $item['revisionNotes'] ?? $item['revision_notes'] ?? ''));
                break;
            }
        }
        $this->resetValidation();
    }

    public function clearRevisionFile()
    {
        $this->revisionPortfolioFile = null;
    }

    public function closeRevisionPortfolioModal()
    {
        $this->revisionPortfolioId = null;
        $this->revisionPortfolioFile = null;
        $this->revisionPortfolioTitle = '';
        $this->revisionPortfolioUrl = '';
        $this->revisionAdminNotes = '';
        $this->revisionStudentNote = '';
        $this->resetValidation();
    }

    public function submitPortfolioRevision()
    {
        if (!$this->revisionPortfolioId) {
            return;
        }

        $this->validate([
            'revisionPortfolioTitle' => 'required|string|max:150',
            'revisionPortfolioFile' => 'nullable|file|mimes:pdf,jpg,jpeg,png|max:5120',
            'revisionPortfolioUrl' => 'nullable|url|max:500',
        ], [
            'revisionPortfolioTitle.required' => 'Judul berkas / sertifikat wajib diisi.',
            'revisionPortfolioFile.max' => 'Ukuran berkas revisi maksimal 5 MB.',
            'revisionPortfolioFile.mimes' => 'Format berkas harus PDF, JPG, atau PNG.',
            'revisionPortfolioUrl.url' => 'Format tautan bukti online tidak valid.',
        ]);

        if (!$this->revisionPortfolioFile && empty(trim($this->revisionPortfolioUrl))) {
            $this->showToast('Unggah berkas pengganti atau masukkan tautan bukti online terlebih dahulu.', 'warning');
            return;
        }

        $studentId = (int) ($this->currentStudentId ?: auth()->id());
        $profil = Profile::where('user_id', $studentId)->first();
        if (!$profil) {
            $this->showToast('Profil mahasiswa tidak ditemukan.', 'error');
            return;
        }

        $items = [];
        if (!empty($profil->portofolio)) {
            $decoded = json_decode($profil->portofolio, true);
            if (is_array($decoded)) {
                $items = $decoded;
            }
        }

        $newUrl = trim($this->revisionPortfolioUrl);
        $uploadedIsImage = false;
        if ($this->revisionPortfolioFile) {
            $ext = strtolower($this->revisionPortfolioFile->getClientOriginalExtension() ?: 'pdf');
            $uploadedIsImage = in_array($ext, ['jpg', 'jpeg', 'png', 'webp'], true);
            $filename = 'porto_rev_' . $studentId . '_' . time() . '.' . $ext;
            $dest = public_path('uploads/portfolios');
            $this->saveUploadedFile($this->revisionPortfolioFile, $dest, $filename);
            $newUrl = 'uploads/portfolios/' . $filename;
        }

        $updated = false;
        foreach ($items as &$item) {
            if ((string) ($item['id'] ?? '') === (string) $this->revisionPortfolioId) {
                $item['title'] = trim($this->revisionPortfolioTitle);
                if ($newUrl !== '') {
                    $item['link'] = $newUrl;
                    $item['file_url'] = $newUrl;
                    if ($uploadedIsImage) {
                        $item['imageUrl'] = asset($newUrl);
                    }
                }
                if (trim($this->revisionStudentNote) !== '') {
                    $item['student_revision_note'] = trim($this->revisionStudentNote);
                }
                $item['verification_status'] = 'menunggu';
                $item['status'] = 'menunggu';
                $item['reviewer_notes'] = null;
                $item['verified_at'] = null;
                $item['verified_by'] = null;
                $updated = true;
                break;
            }
        }
        unset($item);

        if ($updated) {
            $profil->portofolio = json_encode(array_values($items), JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
            $profil->save();
            $this->showToast('Revisi berkas berhasil dikirim dan menunggu verifikasi Admin!');
        } else {
            $this->showToast('Item portofolio tidak ditemukan di database.', 'error');
        }

        $this->closeRevisionPortfolioModal();
    }

    // Notifications Logic
    public function markNotificationAsRead(int $notificationId)
    {
        $userId = (int) ($this->currentStudentId ?: auth()->id());
        Notification::where('id', $notificationId)
            ->where('user_id', $userId)
            ->update(['status' => 'dibaca']);
    }

    public function markAllNotificationsAsRead()
    {
        $userId = (int) ($this->currentStudentId ?: auth()->id());
        if (!$userId) {
            return;
        }
        Notification::where('user_id', $userId)
            ->where('status', 'belum_dibaca')
            ->update(['status' => 'dibaca']);
        $this->showToast('Semua notifikasi ditandai sudah dibaca.');
    }

    public function openNotification(int $notificationId)
    {
        $userId = (int) ($this->currentStudentId ?: auth()->id());
        $notif = Notification::where('id', $notificationId)
            ->where('user_id', $userId)
            ->first();

        if (!$notif) {
            return;
        }

        if ($notif->status === 'belum_dibaca') {
            $notif->status = 'dibaca';
            $notif->save();
        }

        $data = is_array($notif->data) ? $notif->data : [];
        $targetTab = $data['target_tab'] ?? null;

        if (!$targetTab) {
            $kategori = strtolower((string) ($notif->kategori ?? ''));
            $targetTab = match ($kategori) {
                'join_request' => 'join-requests',
                'invitation', 'undangan' => 'invitations',
                'portfolio', 'portofolio' => 'profile',
                'chat', 'pesan' => 'chat',
                'competition', 'lomba' => 'competitions',
                default => 'home',
            };
        }

        if ($targetTab === 'profile') {
            $this->profileSubTab = 'portfolio';
        }
        $this->activeTab = $targetTab;
    }

    public function toggleProjectBookmark(string $projectId)
    {
        $userId = (int) ($this->currentStudentId ?: auth()->id());
        if (!$userId) {
            $this->showToast('Silakan login terlebih dahulu untuk menyimpan proyek.', 'warning');
            return;
        }

        $existing = StudentBookmark::where('user_id', $userId)
            ->where('proyek_id', (int) $projectId)
            ->first();

        if ($existing) {
            $existing->delete();
            $this->showToast('Proyek berhasil dihapus dari daftar simpanan.');
        } else {
            StudentBookmark::create([
                'user_id' => $userId,
                'proyek_id' => (int) $projectId,
            ]);
            $this->showToast('Proyek berhasil disimpan ke daftar simpanan!');
        }
    }

    public function openProjectFormForCompetition(string $compId): void
    {
        $this->openProjectForm(null);
        $this->selectedCompetitionId = null;
        if (Schema::hasTable('competitions')) {
            $comp = \App\Models\Competition::find($compId);
            if ($comp) {
                $this->formCompetitionId = (string) $comp->id;
                $this->formTitle = 'Tim Lomba: ' . $comp->title;
                $this->formDescription = "Pencarian rekan tim kompetisi \"{$comp->title}\" yang diselenggarakan oleh {$comp->organizer}.";
                if (!empty($comp->deadline)) {
                    $this->formDeadline = $comp->deadline;
                }
            }
        }
    }

    public function toggleCompetitionBookmark(string $compId)
    {
        $userId = (int) ($this->currentStudentId ?: auth()->id());
        if (!$userId) {
            $this->showToast('Silakan login terlebih dahulu.', 'warning');
            return;
        }

        $cacheKey = "tm_comp_bookmarks_{$userId}";
        $ids = array_map('intval', (array) Cache::get($cacheKey, []));
        $cid = (int) $compId;

        if (in_array($cid, $ids, true)) {
            $ids = array_values(array_diff($ids, [$cid]));
            Cache::forever($cacheKey, $ids);
            $this->showToast('Lomba dihapus dari daftar tersimpan.');
        } else {
            $ids[] = $cid;
            Cache::forever($cacheKey, array_values(array_unique($ids)));
            $this->showToast('Lomba berhasil disimpan ke daftar favorit!');
        }
    }

    public function toggleCompetitionReminder(string $compId)
    {
        $userId = (int) ($this->currentStudentId ?: auth()->id());
        if (!$userId) {
            $this->showToast('Silakan login terlebih dahulu.', 'warning');
            return;
        }

        $cacheKey = "tm_comp_reminders_{$userId}";
        $ids = array_map('intval', (array) Cache::get($cacheKey, []));
        $cid = (int) $compId;

        if (in_array($cid, $ids, true)) {
            $ids = array_values(array_diff($ids, [$cid]));
            Cache::forever($cacheKey, $ids);
            $this->showToast('Pengingat deadline lomba dinonaktifkan.');
        } else {
            $ids[] = $cid;
            Cache::forever($cacheKey, array_values(array_unique($ids)));
            $this->showToast('Pengingat deadline lomba berhasil diaktifkan!');
        }
    }

    public function openCompetitionDetail(string $id)
    {
        if (!Schema::hasTable('competitions')) {
            $this->showToast('Database saat ini belum menyediakan tabel kompetisi.', 'warning');
            return;
        }
        $this->selectedCompetitionId = $id;
    }

    public function closeAllModals()
    {
        $this->selectedProjectId = null;
        $this->applyRole = '';
        $this->applyMessage = '';
        $this->shareProjectId = null;
        $this->selectedCandidateId = null;
        $this->selectedCompetitionId = null;
        $this->isProjectFormOpen = false;
        $this->formCompetitionId = null;
        $this->formPosterFile = null;
        $this->isEditProfileModalOpen = false;
        $this->selectedCertificateItem = null;
        $this->declineInvModalId = null;
        $this->rejectJoinReqModalId = null;
        $this->cancelJoinReqModalId = null;
        $this->cancelInvModalId = null;
        $this->inviteCandidateTargetId = null;
        $this->breakdownCandidateId = null;
        $this->breakdownProjectId = null;
        $this->isCompFilterModalOpen = false;
    }

    public function render()
    {
        $studentId = $this->currentStudentId !== '' ? $this->currentStudentId : null;
        $sidInt = $studentId ? (int) $studentId : null;
        $tab = $this->activeTab;

        $needsAllStudents = in_array($tab, ['recommendations', 'chat'], true) || (bool) $this->breakdownCandidateId;
        $needsRecommendations = $tab === 'recommendations' || (bool) $this->breakdownCandidateId;
        $needsHome = $tab === 'home';
        $needsDiscovery = $tab === 'discovery';
        $needsCompetitionsFull = $tab === 'competitions';
        $needsMyProjects = $tab === 'my-projects';
        $needsJoinRequestLists = $tab === 'join-requests';
        $needsOutgoingJoinRequests = $needsJoinRequestLists || (bool) $this->selectedProjectId;
        $needsInvitationLists = $tab === 'invitations';
        $needsSentInvitations = $needsInvitationLists
            || $tab === 'recommendations'
            || (bool) $this->inviteCandidateTargetId
            || (bool) $this->selectedCandidateId;
        $needsBookmarks = in_array($tab, ['home', 'discovery', 'my-projects', 'profile'], true)
            || (bool) $this->selectedProjectId;
        $needsNotifications = $tab === 'notifications';

        $filledSlotsCount = [
            'joinRequests as filled_slots_count' => fn ($q) => $q->whereIn('status', ['diterima', 'accepted']),
        ];

        // 1. Students: hanya muat seluruh mahasiswa jika tab benar-benar membutuhkannya (SAW / Chat)
        if ($needsAllStudents) {
            $allStudents = Student::with(['user', 'profile'])->get();
            $currentStudent = $sidInt ? $allStudents->firstWhere('id', $sidInt) : null;
        } else {
            $allStudents = collect();
            $currentStudent = $sidInt
                ? Student::with(['user', 'profile'])->find($sidInt)
                : null;
        }

        // 2. Projects: muat hanya proyek & relasi yang dibutuhkan tab aktif + eager withCount filled_slots_count
        $projects = collect();
        $discoveryProjects = collect();
        $myInitiated = collect();
        $myJoined = collect();
        $recommendedProjects = collect();
        $sawProject = null;
        $recommendations = [];
        $breakdownData = null;

        if ($needsRecommendations) {
            $projects = Project::with(['owner.student', 'category', 'memberCriteria', 'projectCriteria.criterion'])
                ->withCount($filledSlotsCount)
                ->get();
        } elseif ($needsHome) {
            $projects = Project::with(['owner.student', 'category', 'memberCriteria', 'projectCriteria.criterion'])
                ->withCount($filledSlotsCount)
                ->whereIn('status', ['aktif', 'open'])
                ->get();
        } elseif ($needsDiscovery) {
            $projects = Project::with(['owner.student', 'category', 'memberCriteria'])
                ->withCount($filledSlotsCount)
                ->whereIn('status', ['aktif', 'open'])
                ->get();
        } elseif ($this->selectedCandidateId && $this->sawProjectId !== '') {
            $sawProject = Project::with(['category', 'memberCriteria'])
                ->withCount($filledSlotsCount)
                ->find($this->sawProjectId);
        }

        if ($needsDiscovery) {
            $discoveryProjects = $projects->filter(function (Project $project) use ($sidInt) {
                if ($sidInt && (int) $project->pembuat_id === $sidInt) {
                    return false;
                }
                if ($project->status !== 'open') {
                    return false;
                }
                if ($this->selectedCategory !== 'Semua' && $project->category !== $this->selectedCategory) {
                    return false;
                }
                if ($this->filterProgram !== 'Semua' && $project->prodi !== $this->filterProgram) {
                    return false;
                }
                if ($this->filterCohort !== 'Semua' && (string) $project->owner?->student?->cohort !== $this->filterCohort) {
                    return false;
                }
                if ($this->filterStatus === 'Buka' && $project->status !== 'open') {
                    return false;
                }
                if ($this->filterStatus === 'Penuh' && $project->filled_slots < $project->member_slots) {
                    return false;
                }
                if ($this->searchQuery !== '') {
                    $query = mb_strtolower($this->searchQuery);
                    $haystack = mb_strtolower(implode(' ', [
                        $project->title,
                        $project->description,
                        $project->owner_name,
                        $project->category ?? '',
                    ]));
                    if (!str_contains($haystack, $query)) {
                        return false;
                    }
                }

                return true;
            })->values();
        }

        // 3. Competitions: cache pengecekan tabel & jangan tarik kolom base64 poster di tab selain competitions
        $userId = (int) ($studentId ?: auth()->id());
        $bookmarkedCompIds = $userId
            ? array_map('intval', (array) Cache::get("tm_comp_bookmarks_{$userId}", []))
            : [];
        $reminderCompIds = $userId
            ? array_map('intval', (array) Cache::get("tm_comp_reminders_{$userId}", []))
            : [];
        $competitions = collect();
        $urgentCompetitions = collect();
        $urgentCompCount = 0;
        if ($needsCompetitionsFull || $needsHome) {
            $hasCompetitionsTable = Cache::remember('tm_schema_has_competitions', 300, fn () => Schema::hasTable('competitions'));
            if ($hasCompetitionsTable) {
                if ($needsCompetitionsFull) {
                    $hasCompTeamsTable = Cache::remember('tm_schema_has_competition_teams', 300, fn () => Schema::hasTable('competition_teams'));
                    $allCompetitions = $hasCompTeamsTable
                        ? \App\Models\Competition::with('teams')->orderBy('deadline')->get()
                        : \App\Models\Competition::orderBy('deadline')->get();

                    $nowTs = strtotime(date('Y-m-d'));
                    $urgentCompetitions = $allCompetitions->filter(function ($c) use ($nowTs) {
                        if (empty($c->deadline)) return false;
                        $diff = (int) ceil((strtotime($c->deadline) - $nowTs) / 86400);
                        return $diff >= 0 && $diff <= 7;
                    })->values();
                    $urgentCompCount = $urgentCompetitions->count();

                    $competitions = $allCompetitions->filter(function ($c) use ($nowTs, $bookmarkedCompIds) {
                        if ($this->compSearchQuery !== '') {
                            $q = mb_strtolower(trim($this->compSearchQuery));
                            $hay = mb_strtolower(implode(' ', [
                                (string) $c->title,
                                (string) $c->organizer,
                                (string) $c->category,
                                (string) $c->description,
                            ]));
                            if (!str_contains($hay, $q)) {
                                return false;
                            }
                        }

                        if ($this->compCategoryFilter !== 'Semua') {
                            $cat = mb_strtolower(trim((string) $c->category));
                            $filterCat = mb_strtolower(trim($this->compCategoryFilter));
                            $matchesAlias = ($filterCat === 'software dev' && str_contains($cat, 'software'))
                                || ($filterCat === 'data science' && str_contains($cat, 'data science'))
                                || ($filterCat === 'iot & smart city' && str_contains($cat, 'iot'))
                                || ($filterCat === 'ui/ux design' && str_contains($cat, 'ui/ux'))
                                || ($filterCat === 'business' && (str_contains($cat, 'business') || str_contains($cat, 'bisnis')))
                                || ($filterCat === 'kti' && str_contains($cat, 'kti'));
                            if ($cat !== $filterCat && !$matchesAlias) {
                                return false;
                            }
                        }

                        if ($this->compLevelFilter !== 'Semua') {
                            $levelVal = trim((string) ($c->level ?? '')) ?: 'Nasional';
                            if (mb_strtolower($levelVal) !== mb_strtolower($this->compLevelFilter)) {
                                return false;
                            }
                        }

                        if ($this->compOnlyFree && (int) ($c->biaya_pendaftaran ?? 0) > 0) {
                            return false;
                        }

                        if ($this->compDeadlineFilter !== 'semua') {
                            $diff = !empty($c->deadline)
                                ? (int) ceil((strtotime($c->deadline) - $nowTs) / 86400)
                                : 999;
                            if ($this->compDeadlineFilter === 'urgent' && ($diff < 0 || $diff > 7)) {
                                return false;
                            }
                            if ($this->compDeadlineFilter === 'thisMonth' && ($diff < 0 || $diff > 30)) {
                                return false;
                            }
                            if ($this->compDeadlineFilter === 'saved' && !in_array((int) $c->id, $bookmarkedCompIds, true)) {
                                return false;
                            }
                        }

                        return true;
                    })->values();

                    if ($this->compSortBy === 'prizeDesc') {
                        $competitions = $competitions->sortByDesc(fn ($c) => (int) preg_replace('/\D/', '', (string) ($c->total_hadiah ?? '0')))->values();
                    } elseif ($this->compSortBy === 'newest') {
                        $competitions = $competitions->sortByDesc('id')->values();
                    }
                } else {
                    // Beranda menampilkan jumlah lomba tersedia dan daftar lomba mendesak (<= 7 hari)
                    $nowTs = strtotime(date('Y-m-d'));
                    $competitions = \App\Models\Competition::select(['id', 'title', 'organizer', 'category', 'deadline'])
                        ->orderBy('deadline')
                        ->get();
                    $urgentCompetitions = $competitions->filter(function ($c) use ($nowTs) {
                        if (empty($c->deadline)) return false;
                        $diff = (int) ceil((strtotime($c->deadline) - $nowTs) / 86400);
                        return $diff >= 0 && $diff <= 7;
                    })->values();
                    $urgentCompCount = $urgentCompetitions->count();
                }
            }
        }

        // 4. SAW Kandidat: hanya dihitung saat tab Rekomendasi atau modal breakdown kandidat terbuka
        if ($needsRecommendations) {
            $sawProject = $projects->firstWhere('id', $this->sawProjectId) ?? $projects->first();
            $candidates = $allStudents
                ->reject(fn (Student $student) => $student->id === (int) $studentId)
                ->values();

            $allRanked = $sawProject
                ? SawCalculationService::rankCandidates($candidates, $sawProject, $this->customSawWeights)
                : [];
            if ($this->breakdownCandidateId && $sawProject) {
                $breakdownData = collect($allRanked)->first(
                    fn (array $item) => (string) $item['student']->id === $this->breakdownCandidateId,
                );
            }
            // Batasi kandidat yang dirender agar performa DOM browser tetap ringan
            $recommendations = array_slice($allRanked, 0, 15);
        }

        // 5. Proyek Saya & Proyek yang Diikuti: hanya dimuat jika dibutuhkan
        $myInitiatedIds = null;
        if ($needsMyProjects && $sidInt) {
            $myInitiated = Project::with(['owner.student', 'category', 'members', 'memberCriteria'])
                ->withCount([
                    'joinRequests as filled_slots_count' => fn ($q) => $q->whereIn('status', ['diterima', 'accepted']),
                    'joinRequests as pending_join_requests_count' => fn ($q) => $q->where('jenis_pengajuan', 'lamaran')->whereIn('status', ['menunggu', 'pending']),
                ])
                ->where('pembuat_id', $sidInt)
                ->get();
            $myInitiatedIds = $myInitiated->pluck('id');

            $myJoinedIds = JoinRequest::where('user_id', $sidInt)
                ->where('jenis_pengajuan', 'lamaran')
                ->where('status', 'diterima')
                ->pluck('proyek_id')
                ->map(fn ($id) => (int) $id);

            $myJoined = $myJoinedIds->isNotEmpty()
                ? Project::with(['owner.student', 'category', 'memberCriteria'])
                    ->withCount($filledSlotsCount)
                    ->whereIn('id', $myJoinedIds)
                    ->where('pembuat_id', '!=', $sidInt)
                    ->get()
                : collect();
        }

        // 6. Rekomendasi Proyek Beranda (SAW): hanya dihitung pada tab Beranda
        if ($needsHome) {
            $myJoinedIds = $sidInt
                ? JoinRequest::where('user_id', $sidInt)
                    ->where('jenis_pengajuan', 'lamaran')
                    ->where('status', 'diterima')
                    ->pluck('proyek_id')
                    ->map(fn ($id) => (int) $id)
                : collect();

            // WAJIB tidak menyertakan proyek buatan mahasiswa sendiri dan proyek yang sudah ia ikuti
            $eligibleForRecommendation = $projects->filter(function (Project $p) use ($sidInt, $myJoinedIds) {
                if ($sidInt && (int) $p->pembuat_id === $sidInt) {
                    return false;
                }
                if ($myJoinedIds->contains((int) $p->id)) {
                    return false;
                }
                if ($p->status !== 'open') {
                    return false;
                }
                if ($p->member_slots > 0 && $p->filled_slots >= $p->member_slots) {
                    return false;
                }
                return true;
            })->values();

            $rankedProjectList = [];
            if ($currentStudent && $eligibleForRecommendation->isNotEmpty()) {
                $rankedProjectList = SawCalculationService::rankProjectsForStudent($currentStudent, $eligibleForRecommendation);
            }

            $recommendedProjects = !empty($rankedProjectList)
                ? collect($rankedProjectList)->pluck('project')->values()
                : $eligibleForRecommendation;
        }

        // Helper ambil daftar ID proyek inisiasi hanya saat benar-benar diperlukan list pengajuan/undangan
        $getMyInitiatedIds = function () use (&$myInitiatedIds, $sidInt, $needsRecommendations, $projects) {
            if ($myInitiatedIds !== null) {
                return $myInitiatedIds;
            }
            if (!$sidInt) {
                return $myInitiatedIds = collect();
            }
            if ($needsRecommendations) {
                return $myInitiatedIds = $projects->where('pembuat_id', $sidInt)->pluck('id');
            }
            return $myInitiatedIds = Project::where('pembuat_id', $sidInt)->pluck('id');
        };

        // 7. Pengajuan & Undangan: hanya muat daftar penuh di tab/modal terkait; tab lain cukup COUNT(*) ringan untuk badge
        $incomingJoinRequests = collect();
        if ($needsJoinRequestLists && $sidInt) {
            $ownedIds = $getMyInitiatedIds();
            if ($ownedIds->isNotEmpty()) {
                $incomingJoinRequests = JoinRequest::with(['project.category', 'project.owner.student', 'student.user', 'student.profile'])
                    ->whereIn('proyek_id', $ownedIds)
                    ->where('jenis_pengajuan', 'lamaran')
                    ->orderByDesc('tanggal')
                    ->get();
            }
        }

        $outgoingJoinRequests = collect();
        if ($needsOutgoingJoinRequests && $sidInt) {
            $outgoingJoinRequests = JoinRequest::with(['project.category', 'project.owner.student', 'student.user'])
                ->where('user_id', $sidInt)
                ->where('jenis_pengajuan', 'lamaran')
                ->orderByDesc('tanggal')
                ->get();
        }

        $incomingInvitations = collect();
        if ($needsInvitationLists && $sidInt) {
            $incomingInvitations = JoinRequest::with(['project.category', 'project.owner', 'student.user'])
                ->where('user_id', $sidInt)
                ->where('jenis_pengajuan', 'undangan')
                ->orderByDesc('tanggal')
                ->get();
        }

        $sentInvitations = collect();
        if ($needsSentInvitations && $sidInt) {
            $ownedIds = $getMyInitiatedIds();
            if ($ownedIds->isNotEmpty()) {
                $sentInvitations = JoinRequest::with(['project.category', 'project.owner', 'student.user'])
                    ->whereIn('proyek_id', $ownedIds)
                    ->where('jenis_pengajuan', 'undangan')
                    ->orderByDesc('tanggal')
                    ->get();
            }
        }

        // 8. Bookmarks: hanya dimuat pada tab yang menampilkan kartu proyek / profil
        $bookmarkedProjectIds = ($needsBookmarks && $userId)
            ? StudentBookmark::where('user_id', $userId)
                ->pluck('proyek_id')
                ->map(fn ($id) => (int) $id)
                ->toArray()
            : [];
        $bookmarkedProjects = collect();
        if (!empty($bookmarkedProjectIds) && ($tab === 'profile' || ($tab === 'my-projects' && $this->myProjectsSubTab === 'saved'))) {
            $bookmarkedProjects = Project::with(['owner.student', 'category', 'memberCriteria'])
                ->withCount($filledSlotsCount)
                ->whereIn('id', $bookmarkedProjectIds)
                ->get();
        }

        // 9. Chat: hanya dimuat saat tab chat aktif
        $chatPartners = collect();
        $activeChatPartner = null;
        $currentChatMessages = collect();

        if ($tab === 'chat') {
            $lastMessageByPartner = [];
            $unreadCountByPartner = [];
            if ($sidInt) {
                $allMyMessages = Message::where('pengirim_id', $sidInt)
                    ->orWhere('penerima_id', $sidInt)
                    ->orderByDesc('waktu')
                    ->get();

                foreach ($allMyMessages as $msg) {
                    $partnerId = ((int) $msg->pengirim_id === $sidInt)
                        ? (int) $msg->penerima_id
                        : (int) $msg->pengirim_id;

                    if (!isset($lastMessageByPartner[$partnerId])) {
                        $lastMessageByPartner[$partnerId] = $msg;
                    }

                    if ((int) $msg->penerima_id === $sidInt && !(bool) $msg->dibaca) {
                        $unreadCountByPartner[$partnerId] = ($unreadCountByPartner[$partnerId] ?? 0) + 1;
                    }
                }
            }

            $chatPartners = $allStudents
                ->reject(fn (Student $student) => $sidInt !== null && $student->id === $sidInt)
                ->map(function (Student $student) use ($lastMessageByPartner, $unreadCountByPartner) {
                    $pid = (int) $student->id;
                    return [
                        'student' => $student,
                        'lastMessage' => $lastMessageByPartner[$pid] ?? null,
                        'unreadCount' => $unreadCountByPartner[$pid] ?? 0,
                        'isPinned' => in_array((string) $student->id, array_map('strval', $this->pinnedChatUserIds), true),
                    ];
                });

            if ($this->chatSearchQuery !== '') {
                $query = mb_strtolower($this->chatSearchQuery);
                $chatPartners = $chatPartners->filter(fn (array $partner) =>
                    str_contains(mb_strtolower($partner['student']->name), $query)
                    || str_contains(mb_strtolower((string) $partner['student']->prodi), $query)
                );
            }

            if ($this->chatFilter === 'pinned') {
                $chatPartners = $chatPartners->where('isPinned', true);
            } elseif ($this->chatFilter === 'unread') {
                $chatPartners = $chatPartners->where('unreadCount', '>', 0);
            }

            $chatPartners = $chatPartners->sortByDesc(fn (array $partner) =>
                ($partner['isPinned'] ? 10000000000 : 0)
                + ($partner['lastMessage']?->waktu ? \Carbon\Carbon::parse($partner['lastMessage']->waktu)->timestamp : 0)
            )->values();

            $activeChatPartner = $this->activeChatPartnerId
                ? $allStudents->firstWhere('id', (int) $this->activeChatPartnerId)
                : null;

            if ($activeChatPartner && $sidInt) {
                if (($unreadCountByPartner[(int) $activeChatPartner->id] ?? 0) > 0) {
                    Message::where('pengirim_id', (int) $activeChatPartner->id)
                        ->where('penerima_id', $sidInt)
                        ->where('dibaca', false)
                        ->update(['dibaca' => true]);
                }

                $currentChatMessages = Message::where(function ($query) use ($activeChatPartner, $sidInt) {
                    $query->where('pengirim_id', $sidInt)->where('penerima_id', $activeChatPartner->id);
                })->orWhere(function ($query) use ($activeChatPartner, $sidInt) {
                    $query->where('pengirim_id', $activeChatPartner->id)->where('penerima_id', $sidInt);
                })->orderBy('waktu')->get();
            }
        }

        // 10. Sidebar & Header Badge Counts (query scalar ringan)
        $pendingInvitationCount = $needsInvitationLists
            ? $incomingInvitations->where('status', 'pending')->count()
            : ($sidInt
                ? JoinRequest::where('user_id', $sidInt)
                    ->where('jenis_pengajuan', 'undangan')
                    ->whereIn('status', ['menunggu', 'pending'])
                    ->count()
                : 0);

        $incomingJoinRequestCount = $needsJoinRequestLists
            ? $incomingJoinRequests->where('status', 'pending')->count()
            : ($sidInt
                ? JoinRequest::where('pengajuan.jenis_pengajuan', 'lamaran')
                    ->whereIn('pengajuan.status', ['menunggu', 'pending'])
                    ->whereExists(function ($q) use ($sidInt) {
                        $q->select(DB::raw(1))
                            ->from('proyek')
                            ->whereColumn('proyek.id', 'pengajuan.proyek_id')
                            ->where('proyek.pembuat_id', $sidInt);
                    })
                    ->count()
                : 0);

        $urgentCompCount = $urgentCompCount ?? 0;
        $unreadMessageCount = $sidInt
            ? Message::where('penerima_id', $sidInt)->where('dibaca', false)->count()
            : 0;
        $notifications = ($needsNotifications && $sidInt)
            ? Notification::where('user_id', $sidInt)->orderByDesc('waktu')->take(25)->get()
            : collect();
        $unreadNotificationCount = $sidInt
            ? Notification::where('user_id', $sidInt)->where('status', 'belum_dibaca')->count()
            : 0;

        // 5. Leaderboard Prestasi (Juara 1-3) & Keaktifan Mengikuti Lomba (khusus Beranda)
        $achievementLeaderboard = collect();
        $competitionLeaderboard = collect();
        if ($needsHome) {
            $lbStudents = Student::with(['user', 'profile'])->get();

            $compProjects = Project::select(['id', 'pembuat_id', 'competition_id', 'nama_proyek', 'deskripsi'])
                ->get()
                ->filter(function ($proj) {
                    if (!empty($proj->competition_id)) {
                        return true;
                    }
                    $haystack = mb_strtolower(($proj->nama_proyek ?? '') . ' ' . ($proj->deskripsi ?? ''));
                    return (bool) preg_match('/\b(lomba|kompetisi|hackathon|gemastik|pkm|competition|contest|olimpiade)\b/i', $haystack);
                });

            $compProjectIds = $compProjects->pluck('id')->all();
            $studentCompProjectMap = [];

            foreach ($compProjects as $cp) {
                $ownerUid = (int) $cp->pembuat_id;
                if ($ownerUid > 0) {
                    $studentCompProjectMap[$ownerUid][(int) $cp->id] = true;
                }
            }

            if (!empty($compProjectIds)) {
                $acceptedCompMembers = JoinRequest::whereIn('proyek_id', $compProjectIds)
                    ->whereIn('status', ['diterima', 'accepted'])
                    ->get(['proyek_id', 'user_id']);
                foreach ($acceptedCompMembers as $acm) {
                    $uid = (int) $acm->user_id;
                    if ($uid > 0) {
                        $studentCompProjectMap[$uid][(int) $acm->proyek_id] = true;
                    }
                }
            }

            $lbRows = $lbStudents->map(function (Student $st) use ($studentCompProjectMap) {
                $items = is_array($st->portfolio_items) ? $st->portfolio_items : [];
                $juara1 = 0;
                $juara2 = 0;
                $juara3 = 0;
                $otherPrestasi = 0;
                $portfolioCompCount = 0;

                foreach ($items as $item) {
                    $status = mb_strtolower((string) ($item['verification_status'] ?? $item['status'] ?? 'menunggu'));
                    if (in_array($status, ['rejected', 'ditolak', 'revisi', 'perlu_revisi'], true)) {
                        continue;
                    }

                    $text = mb_strtolower(
                        trim(
                            (string) ($item['title'] ?? '') . ' ' .
                            (string) ($item['description'] ?? '') . ' ' .
                            (string) ($item['category'] ?? '') . ' ' .
                            (string) ($item['achievement'] ?? '')
                        )
                    );

                    $matchedRank = false;
                    if (preg_match('/\b(juara\s*1|1st\s*place|peringkat\s*1|juara\s*pertama|gold\s*medal|medali\s*emas)\b/i', $text)) {
                        $juara1++;
                        $matchedRank = true;
                    } elseif (preg_match('/\b(juara\s*2|2nd\s*place|peringkat\s*2|juara\s*kedua|silver\s*medal|medali\s*perak)\b/i', $text)) {
                        $juara2++;
                        $matchedRank = true;
                    } elseif (preg_match('/\b(juara\s*3|3rd\s*place|peringkat\s*3|juara\s*ketiga|bronze\s*medal|medali\s*perunggu)\b/i', $text)) {
                        $juara3++;
                        $matchedRank = true;
                    } elseif (preg_match('/\b(juara|finalis|winner|medali|award|prestasi|harapan|terbaik|best)\b/i', $text)) {
                        $otherPrestasi++;
                    }

                    if (
                        $matchedRank
                        || preg_match('/\b(lomba|kompetisi|hackathon|gemastik|pkm|competition|contest|olimpiade|juara|finalis)\b/i', $text)
                    ) {
                        $portfolioCompCount++;
                    }
                }

                $projectCompCount = isset($studentCompProjectMap[(int) $st->id])
                    ? count($studentCompProjectMap[(int) $st->id])
                    : 0;
                $totalPrestasi = $juara1 + $juara2 + $juara3 + $otherPrestasi;
                $prestasiPoints = ($juara1 * 3) + ($juara2 * 2) + ($juara3 * 1) + ($otherPrestasi * 1);
                $totalLomba = $projectCompCount + $portfolioCompCount;

                $fullName = trim((string) ($st->full_name ?: $st->user?->nama ?? 'Mahasiswa'));

                return [
                    'id' => (int) $st->id,
                    'name' => $fullName,
                    'initial' => mb_strtoupper(mb_substr($fullName, 0, 1)),
                    'avatar_url' => $st->avatar_url,
                    'prodi' => (string) ($st->prodi ?: $st->jurusan ?? '-'),
                    'cohort' => (string) ($st->cohort ?: $st->angkatan ?? ''),
                    'juara1' => $juara1,
                    'juara2' => $juara2,
                    'juara3' => $juara3,
                    'other_prestasi' => $otherPrestasi,
                    'total_prestasi' => $totalPrestasi,
                    'prestasi_points' => $prestasiPoints,
                    'total_lomba' => $totalLomba,
                ];
            });

            $achievementLeaderboard = $lbRows
                ->sort(function ($a, $b) {
                    return [$b['prestasi_points'], $b['juara1'], $b['juara2'], $b['juara3'], $b['total_prestasi'], $b['total_lomba']]
                        <=> [$a['prestasi_points'], $a['juara1'], $a['juara2'], $a['juara3'], $a['total_prestasi'], $a['total_lomba']];
                })
                ->take(5)
                ->values();

            $competitionLeaderboard = $lbRows
                ->sort(function ($a, $b) {
                    return [$b['total_lomba'], $b['total_prestasi'], $b['prestasi_points']]
                        <=> [$a['total_lomba'], $a['total_prestasi'], $a['prestasi_points']];
                })
                ->take(5)
                ->values();
        }

        return view('livewire.student.student-portal', [
            'currentStudent' => $currentStudent,
            'allStudents' => $allStudents,
            'projects' => $projects,
            'recommendedProjects' => $recommendedProjects,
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
            'unreadNotificationCount' => $unreadNotificationCount,
            'achievementLeaderboard' => $achievementLeaderboard,
            'competitionLeaderboard' => $competitionLeaderboard,
        ]);
    }
}

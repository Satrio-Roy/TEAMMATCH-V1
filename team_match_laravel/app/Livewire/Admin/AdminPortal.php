<?php

namespace App\Livewire\Admin;

use App\Models\Project;
use App\Models\Student;
use App\Models\Competition;
use App\Models\CompetitionTeam;
use App\Models\ProjectMember;
use App\Models\SawWeight;
use App\Models\ActivityLog;
use App\Services\SawCalculationService;
use Livewire\Component;
use Livewire\Attributes\Url;
use Livewire\Attributes\Layout;

#[Layout('layouts.admin')]
class AdminPortal extends Component
{
    #[Url]
    public string $activeTab = 'dashboard';

    public string $globalSearch = '';
    public string $statusFilter = 'all';
    public string $prodiFilter = 'all';

    // Modals
    public ?string $selectedProjectId = null;
    public ?string $takedownProjectId = null;
    public string $takedownReason = '';
    public ?string $interventionProjectId = null;
    public string $interventionStudentId = '';
    public string $interventionRole = 'Anggota Tim';
    public ?string $selectedStudentId = null;
    public ?string $selectedCompetitionId = null;
    public bool $isAddCompetitionModalOpen = false;
    public ?string $editCompId = null;
    public ?string $deleteCompId = null;
    public ?string $posterModalUrl = null;
    public ?string $posterModalTitle = null;

    // Competition Form
    public string $compTitle = '';
    public string $compCategory = 'Software Development';
    public string $compOrganizer = '';
    public string $compDeadline = '';
    public string $compPosterUrl = '';
    public string $compGuideUrl = '';
    public string $compDescription = '';
    public int $compTargetTeams = 5;

    // SAW Weights
    public array $sawWeights = [];
    public string $selectedSawProjectId = 'proj-1';

    // Toasts
    public array $toasts = [];

    public function setSawPreset(string $preset)
    {
        switch ($preset) {
            case 'akademik':
                $this->sawWeights = [
                    'skill_match' => 0.20,
                    'interest_match' => 0.15,
                    'study_program_match' => 0.20,
                    'availability' => 0.10,
                    'experience' => 0.10,
                    'gpa' => 0.25,
                ];
                $this->showToast("Preset 'Fokus Akademik' diterapkan!");
                break;
            case 'pengalaman':
                $this->sawWeights = [
                    'skill_match' => 0.25,
                    'interest_match' => 0.15,
                    'study_program_match' => 0.10,
                    'availability' => 0.15,
                    'experience' => 0.30,
                    'gpa' => 0.05,
                ];
                $this->showToast("Preset 'Fokus Pengalaman' diterapkan!");
                break;
            case 'teknis':
                $this->sawWeights = [
                    'skill_match' => 0.40,
                    'interest_match' => 0.20,
                    'study_program_match' => 0.10,
                    'availability' => 0.15,
                    'experience' => 0.10,
                    'gpa' => 0.05,
                ];
                $this->showToast("Preset 'Fokus Keahlian Teknis' diterapkan!");
                break;
            case 'standar':
            default:
                $this->sawWeights = [
                    'skill_match' => 0.30,
                    'interest_match' => 0.20,
                    'study_program_match' => 0.15,
                    'availability' => 0.15,
                    'experience' => 0.10,
                    'gpa' => 0.10,
                ];
                $this->showToast("Preset 'Standar Berimbang' diterapkan!");
                break;
        }
    }

    public function removeProjectMember(int $memberId)
    {
        $member = ProjectMember::find($memberId);
        if ($member) {
            $projectId = $member->project_id;
            $studentId = $member->student_id;
            $name = $member->name;
            $member->delete();

            $project = Project::find($projectId);
            if ($project && $project->filled_slots > 1) {
                $project->decrement('filled_slots');
            }

            if ($studentId) {
                $student = Student::find($studentId);
                if ($student) {
                    $student->update([
                        'status_team' => 'Belum Ada Tim',
                        'active_project_id' => null,
                    ]);
                }
            }

            $this->showToast("Anggota '{$name}' berhasil dikeluarkan dari tim proyek.");
        }
    }

    public function resetDemoData()
    {
        \Illuminate\Support\Facades\Artisan::call('migrate:fresh --seed');
        $this->mount();
        $this->showToast("Seluruh data demonstrasi berhasil direset ke kondisi awal pabrik!");
    }

    public function mount()
    {
        $activeWeight = SawWeight::where('is_active', true)->first();
        if ($activeWeight) {
            $this->sawWeights = [
                'skill_match' => (float) $activeWeight->skill_match,
                'interest_match' => (float) $activeWeight->interest_match,
                'study_program_match' => (float) $activeWeight->study_program_match,
                'availability' => (float) $activeWeight->availability,
                'experience' => (float) $activeWeight->experience,
                'gpa' => (float) $activeWeight->gpa,
            ];
        } else {
            $this->sawWeights = [
                'skill_match' => 0.30,
                'interest_match' => 0.20,
                'study_program_match' => 0.15,
                'availability' => 0.15,
                'experience' => 0.10,
                'gpa' => 0.10,
            ];
        }
    }

    public function setTab(string $tab)
    {
        $this->activeTab = $tab;
    }

    public function showToast(string $message, string $type = 'success')
    {
        $id = uniqid('toast_');
        $this->toasts[] = [
            'id' => $id,
            'message' => $message,
            'type' => $type,
        ];
    }

    public function removeToast(string $id)
    {
        $this->toasts = array_values(array_filter($this->toasts, fn($t) => $t['id'] !== $id));
    }

    public function approveProject(string $id)
    {
        $project = Project::find($id);
        if ($project) {
            $project->update(['status' => 'approved']);
            ActivityLog::create([
                'id' => 'log-' . time(),
                'action' => 'Persetujuan Proposal',
                'detail' => "Koordinator menyetujui proposal proyek '{$project->title}'",
                'time' => 'Baru saja',
                'type' => 'success',
            ]);
            $this->showToast("Proposal '{$project->title}' berhasil disetujui (Approved)!");
        }
        $this->closeAllModals();
    }

    public function rejectProject(string $id)
    {
        $project = Project::find($id);
        if ($project) {
            $project->update(['status' => 'rejected']);
            ActivityLog::create([
                'id' => 'log-' . time(),
                'action' => 'Penolakan Proposal',
                'detail' => "Proposal proyek '{$project->title}' ditolak",
                'time' => 'Baru saja',
                'type' => 'warning',
            ]);
            $this->showToast("Proposal '{$project->title}' ditolak.", 'warning');
        }
        $this->closeAllModals();
    }

    public function openTakeDownModal(string $id)
    {
        $this->takedownProjectId = $id;
        $this->takedownReason = 'Pelanggaran Ketentuan Proyek & Judol';
    }

    public function submitTakeDown()
    {
        if ($this->takedownProjectId) {
            $project = Project::find($this->takedownProjectId);
            if ($project) {
                // Free members back to "Belum Ada Tim"
                $memberIds = $project->members()->pluck('student_id')->filter();
                Student::whereIn('id', $memberIds)->update([
                    'status_team' => 'Belum Ada Tim',
                    'active_project_id' => null,
                ]);

                $title = $project->title;
                $project->delete();

                ActivityLog::create([
                    'id' => 'log-' . time(),
                    'action' => 'Take Down Proyek',
                    'detail' => "Proyek '{$title}' diturunkan paksa: {$this->takedownReason}",
                    'time' => 'Baru saja',
                    'type' => 'warning',
                ]);

                $this->showToast("Proyek '{$title}' berhasil di-take down! Mahasiswa terkait telah dikembalikan ke status 'Belum Ada Tim'.", 'warning');
            }
        }
        $this->closeAllModals();
    }

    public function openInterventionModal(string $projectId)
    {
        $this->interventionProjectId = $projectId;
        $unassigned = Student::where('status_team', 'Belum Ada Tim')->first();
        $this->interventionStudentId = $unassigned ? $unassigned->id : '';
        $this->interventionRole = 'Anggota Tim';
    }

    public function submitIntervention()
    {
        if ($this->interventionProjectId && $this->interventionStudentId) {
            $project = Project::find($this->interventionProjectId);
            $student = Student::find($this->interventionStudentId);

            if ($project && $student) {
                ProjectMember::create([
                    'project_id' => $project->id,
                    'student_id' => $student->id,
                    'name' => $student->name,
                    'role' => $this->interventionRole,
                ]);

                $student->update([
                    'status_team' => 'Anggota Tim',
                    'active_project_id' => $project->id,
                ]);

                $project->increment('filled_slots');

                ActivityLog::create([
                    'id' => 'log-' . time(),
                    'action' => 'Intervensi Koordinator',
                    'detail' => "Memasangkan {$student->name} ke proyek {$project->title}",
                    'time' => 'Baru saja',
                    'type' => 'success',
                ]);

                $this->showToast("{$student->name} berhasil dipasangkan ke proyek '{$project->title}'!");
            }
        }
        $this->closeAllModals();
    }

    public function simulateSiakadSync()
    {
        ActivityLog::create([
            'id' => 'log-' . time(),
            'action' => 'Sinkronisasi SIAKAD',
            'detail' => 'Berhasil menyinkronkan data mahasiswa dari API Kampus',
            'time' => 'Baru saja',
            'type' => 'success',
        ]);
        $this->showToast('Sinkronisasi SIAKAD Berhasil! Data IPK dan status akademik terbarui.');
    }

    public function openAddCompetitionModal()
    {
        $this->compTitle = '';
        $this->compCategory = 'Software Development';
        $this->compOrganizer = '';
        $this->compDeadline = date('Y-m-d', strtotime('+30 days'));
        $this->compPosterUrl = '';
        $this->compGuideUrl = '';
        $this->compDescription = '';
        $this->compTargetTeams = 5;
        $this->isAddCompetitionModalOpen = true;
    }

    public function submitAddCompetition()
    {
        $newId = 'comp-' . (Competition::count() + 1);
        Competition::create([
            'id' => $newId,
            'title' => $this->compTitle,
            'category' => $this->compCategory,
            'organizer' => $this->compOrganizer,
            'deadline' => $this->compDeadline,
            'status' => 'Aktif',
            'target_teams' => $this->compTargetTeams,
            'registered_teams' => 0,
            'poster_url' => $this->compPosterUrl ?: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800',
            'guidebook_url' => $this->compGuideUrl,
            'description' => $this->compDescription,
        ]);

        ActivityLog::create([
            'id' => 'log-' . time(),
            'action' => 'Kompetisi Baru',
            'detail' => "Publikasi kompetisi baru '{$this->compTitle}'",
            'time' => 'Baru saja',
            'type' => 'success',
        ]);

        $this->showToast("Kompetisi '{$this->compTitle}' berhasil ditambahkan ke katalog!");
        $this->closeAllModals();
    }

    public function openEditCompetitionModal(string $id)
    {
        $comp = Competition::find($id);
        if ($comp) {
            $this->editCompId = $comp->id;
            $this->compTitle = $comp->title;
            $this->compCategory = $comp->category;
            $this->compOrganizer = $comp->organizer;
            $this->compDeadline = $comp->deadline;
            $this->compPosterUrl = $comp->poster_url ?? '';
            $this->compGuideUrl = $comp->guidebook_url ?? '';
            $this->compDescription = $comp->description ?? '';
            $this->compTargetTeams = $comp->target_teams;
        }
    }

    public function submitEditCompetition()
    {
        if ($this->editCompId) {
            $comp = Competition::find($this->editCompId);
            if ($comp) {
                $comp->update([
                    'title' => $this->compTitle,
                    'category' => $this->compCategory,
                    'organizer' => $this->compOrganizer,
                    'deadline' => $this->compDeadline,
                    'poster_url' => $this->compPosterUrl,
                    'guidebook_url' => $this->compGuideUrl,
                    'description' => $this->compDescription,
                    'target_teams' => $this->compTargetTeams,
                ]);
                $this->showToast("Kompetisi '{$comp->title}' berhasil diperbarui!");
            }
        }
        $this->closeAllModals();
    }

    public function openDeleteCompetitionModal(string $id)
    {
        $this->deleteCompId = $id;
    }

    public function confirmDeleteCompetition()
    {
        if ($this->deleteCompId) {
            $comp = Competition::find($this->deleteCompId);
            if ($comp) {
                $title = $comp->title;
                $comp->delete();
                $this->showToast("Kompetisi '{$title}' berhasil dihapus dari katalog.", 'warning');
            }
        }
        $this->closeAllModals();
    }

    public function openPosterModal(string $url, string $title)
    {
        $this->posterModalUrl = $url;
        $this->posterModalTitle = $title;
    }

    public function openProjectDetailModal(string $id)
    {
        $this->selectedProjectId = $id;
    }

    public function openStudentDetailModal(string $id)
    {
        $this->selectedStudentId = $id;
    }

    public function openCompetitionDetailModal(string $id)
    {
        $this->selectedCompetitionId = $id;
    }

    public function closeAllModals()
    {
        $this->selectedProjectId = null;
        $this->takedownProjectId = null;
        $this->interventionProjectId = null;
        $this->selectedStudentId = null;
        $this->selectedCompetitionId = null;
        $this->isAddCompetitionModalOpen = false;
        $this->editCompId = null;
        $this->deleteCompId = null;
        $this->posterModalUrl = null;
    }

    public function saveSawWeights()
    {
        $total = array_sum($this->sawWeights);
        if (round($total, 2) != 1.00) {
            $this->showToast("Total bobot harus tepat 100% (saat ini " . round($total * 100) . "%). Harap sesuaikan!", 'warning');
            return;
        }

        SawWeight::where('is_active', true)->update($this->sawWeights);
        $this->showToast("Konfigurasi bobot SPK SAW berhasil disimpan & diterapkan!");
    }

    public function exportCsvReport()
    {
        $projects = Project::with('members')->get();
        $csv = "ID Proyek,Judul Proyek,Kategori,Inisiator,Prodi,Status,Kuota,Keterisian\n";
        foreach ($projects as $p) {
            $csv .= "\"{$p->id}\",\"{$p->title}\",\"{$p->category}\",\"{$p->owner_name}\",\"{$p->prodi}\",\"{$p->status}\",{$p->member_slots},{$p->filled_slots}\n";
        }

        return response()->streamDownload(function () use ($csv) {
            echo $csv;
        }, 'laporan_evaluasi_pjbl_' . date('Ymd_His') . '.csv', [
            'Content-Type' => 'text/csv',
        ]);
    }

    public function render()
    {
        // Projects filter
        $projectsQuery = Project::with('members');
        if ($this->statusFilter === 'pending') {
            $projectsQuery->where('status', 'pending');
        } elseif ($this->statusFilter === 'open') {
            $projectsQuery->whereIn('status', ['open', 'approved']);
        } elseif ($this->statusFilter === 'completed') {
            $projectsQuery->where('status', 'completed');
        }

        if (!empty($this->globalSearch)) {
            $q = '%' . $this->globalSearch . '%';
            $projectsQuery->where(function ($sub) use ($q) {
                $sub->where('title', 'like', $q)
                    ->orWhere('owner_name', 'like', $q)
                    ->orWhere('category', 'like', $q)
                    ->orWhere('prodi', 'like', $q);
            });
        }
        $projects = $projectsQuery->get();

        // Students filter
        $studentsQuery = Student::query();
        if ($this->prodiFilter !== 'all') {
            $studentsQuery->where('prodi', $this->prodiFilter);
        }
        if (!empty($this->globalSearch)) {
            $q = '%' . $this->globalSearch . '%';
            $studentsQuery->where(function ($sub) use ($q) {
                $sub->where('name', 'like', $q)
                    ->orWhere('nim', 'like', $q)
                    ->orWhere('prodi', 'like', $q);
            });
        }
        $students = $studentsQuery->get();

        // Competitions
        $competitions = Competition::with('teams')->get();

        // Activity logs
        $activityLogs = ActivityLog::latest()->take(6)->get();

        // SAW calculation for config preview
        $sawRankResults = [];
        $sawProject = Project::find($this->selectedSawProjectId) ?: Project::first();
        if ($sawProject) {
            $sawRankResults = SawCalculationService::rankCandidates(Student::all(), $sawProject, $this->sawWeights);
        }

        return view('livewire.admin.admin-portal', [
            'projects' => $projects,
            'students' => $students,
            'competitions' => $competitions,
            'activityLogs' => $activityLogs,
            'sawRankResults' => $sawRankResults,
            'allProjects' => Project::all(),
            'allStudents' => Student::all(),
        ]);
    }
}

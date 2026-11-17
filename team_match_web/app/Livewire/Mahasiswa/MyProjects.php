<?php

namespace App\Livewire\Mahasiswa;

use App\Models\Project;
use App\Models\JoinRequest;
use App\Models\Invitation;
use Livewire\Component;

class MyProjects extends Component
{
    public $showCreateModal = false;
    public $title = '';
    public $description = '';
    public $required_skills = '';
    public $total_slots = 3;
    public $deadline = '';

    protected $rules = [
        'title' => 'required|min:5|max:150',
        'description' => 'required|min:15',
        'required_skills' => 'required',
        'total_slots' => 'required|integer|min:2|max:10',
        'deadline' => 'required|date',
    ];

    public function createProject()
    {
        $this->validate();

        $user = auth()->user();
        $skillsArray = array_map('trim', explode(',', $this->required_skills));

        $project = Project::create([
            'owner_id' => $user->id,
            'owner_name' => $user->name,
            'title' => $this->title,
            'description' => $this->description,
            'category' => 'Inovasi Teknologi',
            'required_skills' => $skillsArray,
            'status' => 'recruiting',
            'filled_slots' => 1,
            'total_slots' => (int) $this->total_slots,
            'deadline' => $this->deadline,
        ]);

        // Add creator as leader
        $project->members()->create([
            'user_id' => $user->id,
            'student_name' => $user->name,
            'role_name' => 'Team Leader',
        ]);

        $this->reset(['title', 'description', 'required_skills', 'total_slots', 'deadline', 'showCreateModal']);
        session()->flash('success', 'Proyek berhasil dibuat dan siap merekrut anggota tim!');
    }

    public function acceptJoinRequest(int $requestId)
    {
        $req = JoinRequest::find($requestId);
        if ($req && $req->status === 'pending') {
            $req->update(['status' => 'accepted']);
            $proj = $req->project;
            $proj->increment('filled_slots');
            $proj->members()->create([
                'user_id' => $req->user_id,
                'student_name' => $req->user->name,
                'role_name' => $req->role_applied ?: 'Anggota Tim',
            ]);
            session()->flash('success', 'Permintaan bergabung dari ' . $req->user->name . ' telah disetujui.');
        }
    }

    public function rejectJoinRequest(int $requestId)
    {
        $req = JoinRequest::find($requestId);
        if ($req) {
            $req->update(['status' => 'rejected']);
            session()->flash('info', 'Permintaan bergabung ditolak.');
        }
    }

    public function acceptInvitation(int $invitationId)
    {
        $inv = Invitation::find($invitationId);
        if ($inv && $inv->status === 'pending') {
            $inv->update(['status' => 'accepted']);
            $proj = $inv->project;
            $proj->increment('filled_slots');
            $proj->members()->create([
                'user_id' => auth()->id(),
                'student_name' => auth()->user()->name,
                'role_name' => $inv->role_offered ?: 'Anggota Tim',
            ]);
            session()->flash('success', 'Anda telah bergabung ke tim ' . $proj->title);
        }
    }

    public function rejectInvitation(int $invitationId)
    {
        $inv = Invitation::find($invitationId);
        if ($inv) {
            $inv->update(['status' => 'declined']);
            session()->flash('info', 'Undangan bergabung ditolak.');
        }
    }

    public function render()
    {
        $user = auth()->user();
        $ownedProjects = Project::where('owner_id', $user->id)->with('members')->latest()->get();
        $incomingRequests = JoinRequest::whereIn('project_id', $ownedProjects->pluck('id'))
            ->where('status', 'pending')
            ->with(['user.studentProfile', 'project'])
            ->latest()
            ->get();
        $myInvitations = Invitation::where('invited_user_id', $user->id)
            ->where('status', 'pending')
            ->with('project')
            ->latest()
            ->get();

        return view('livewire.mahasiswa.my-projects', [
            'ownedProjects' => $ownedProjects,
            'incomingRequests' => $incomingRequests,
            'myInvitations' => $myInvitations,
        ])->layout('layouts.app', ['headerTitle' => 'Proyek Saya & Kolaborasi Tim']);
    }
}

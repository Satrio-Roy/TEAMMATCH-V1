<?php

namespace App\Livewire\Mahasiswa;

use App\Models\Competition;
use Livewire\Component;

class Competitions extends Component
{
    public $search = '';
    public $category = 'all';

    public function render()
    {
        $query = Competition::query();

        if (!empty($this->search)) {
            $query->where(function ($q) {
                $q->where('title', 'like', '%' . $this->search . '%')
                  ->orWhere('organizer', 'like', '%' . $this->search . '%')
                  ->orWhere('description', 'like', '%' . $this->search . '%');
            });
        }

        if ($this->category !== 'all') {
            $query->where('category', $this->category);
        }

        $competitions = $query->orderBy('deadline', 'asc')->get();
        $categories = Competition::select('category')->distinct()->pluck('category');

        return view('livewire.mahasiswa.competitions', [
            'competitions' => $competitions,
            'categories' => $categories,
        ])->layout('layouts.app', ['headerTitle' => 'Katalog Kompetisi & Lomba Mahasiswa']);
    }
}

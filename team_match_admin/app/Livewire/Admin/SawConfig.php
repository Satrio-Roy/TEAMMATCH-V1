<?php

namespace App\Livewire\Admin;

use App\Models\SawCriteriaWeight;
use Livewire\Component;

class SawConfig extends Component
{
    public $weights = [];

    public function mount()
    {
        $criteria = SawCriteriaWeight::all();
        foreach ($criteria as $c) {
            $this->weights[$c->code] = [
                'id' => $c->id,
                'name' => $c->name,
                'type' => $c->type,
                'weight' => (float) $c->weight,
                'description' => $c->description,
            ];
        }
    }

    public function saveWeights()
    {
        $totalWeight = 0;
        foreach ($this->weights as $code => $data) {
            $totalWeight += (float) $data['weight'];
        }

        // Allow roundoff tolerance 0.99 to 1.01
        if (abs($totalWeight - 1.0) > 0.01) {
            session()->flash('error', 'Total seluruh bobot kriteria harus bernilai 1.0 (100%). Total saat ini: ' . number_format($totalWeight, 2));
            return;
        }

        foreach ($this->weights as $code => $data) {
            SawCriteriaWeight::where('code', $code)->update([
                'weight' => (float) $data['weight'],
            ]);
        }

        session()->flash('success', 'Konfigurasi bobot SAW berhasil diperbarui! Perhitungan kecocokan mahasiswa & tim otomatis menggunakan bobot baru.');
    }

    public function resetDefault()
    {
        $defaults = [
            'C1' => 0.30,
            'C2' => 0.20,
            'C3' => 0.15,
            'C4' => 0.15,
            'C5' => 0.10,
            'C6' => 0.10,
        ];

        foreach ($defaults as $code => $val) {
            if (isset($this->weights[$code])) {
                $this->weights[$code]['weight'] = $val;
            }
        }

        $this->saveWeights();
    }

    public function render()
    {
        return view('livewire.admin.saw-config', [
            'criteriaList' => $this->weights,
        ])->layout('layouts.admin', ['headerTitle' => 'Konfigurasi Parameter & Bobot Algoritma SAW']);
    }
}

<?php

namespace Tests\Feature;

use Tests\TestCase;

class StudentHomeQuickActionsTest extends TestCase
{
    public function test_quick_action_pills_use_single_row_horizontal_scroll_container(): void
    {
        $html = view('livewire.student.tabs.home', [
            'urgentCompetitions' => collect(),
            'competitions' => collect(),
            'pendingInvitationCount' => 2,
            'incomingJoinRequestCount' => 1,
            'recommendedProjects' => collect(),
        ])->render();

        $this->assertStringContainsString('quick-actions-scroll', $html);
        $this->assertStringContainsString('quick-action-pill', $html);
        $this->assertStringNotContainsString('flex-wrap: wrap', $html);
        $this->assertStringContainsString('<button', $html);
        $this->assertStringContainsString('Buat Proyek', $html);
        $this->assertStringContainsString('Proyek Saya', $html);
        $this->assertStringContainsString('Undangan Bergabung', $html);
        $this->assertStringContainsString('Permintaan Bergabung', $html);

        $css = file_get_contents(resource_path('css/app.css'));
        $this->assertIsString($css);
        $this->assertStringContainsString('.quick-actions-scroll', $css);
        $this->assertStringContainsString('flex-wrap: nowrap;', $css);
        $this->assertStringContainsString('overflow-x: auto;', $css);
    }
}

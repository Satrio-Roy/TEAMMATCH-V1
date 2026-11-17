<?php

namespace Tests\Unit;

use Tests\TestCase;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Database\Seeders\DatabaseSeeder;
use App\Models\Project;
use App\Models\Student;
use App\Services\SawCalculationService;

class SawCalculationTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(DatabaseSeeder::class);
    }

    public function test_saw_calculation_ranks_candidates_deterministically(): void
    {
        $project = Project::first();
        $this->assertNotNull($project);

        $students = Student::all();
        $this->assertGreaterThan(0, $students->count());

        $ranks = SawCalculationService::rankCandidates($students, $project);

        $this->assertNotEmpty($ranks);
        $this->assertArrayHasKey('score', $ranks[0]);
        $this->assertArrayHasKey('matchPercentage', $ranks[0]);
        $this->assertGreaterThanOrEqual($ranks[1]['score'], $ranks[0]['score']);
    }
}

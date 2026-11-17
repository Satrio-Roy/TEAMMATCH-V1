<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations for TeamMatch entities.
     */
    public function up(): void
    {
        // 1. Student Profiles
        Schema::create('student_profiles', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->onDelete('cascade');
            $table->string('nim')->unique();
            $table->string('full_name');
            $table->string('study_program');
            $table->integer('cohort')->default(2022);
            $table->decimal('gpa', 3, 2)->default(3.50);
            $table->json('skills')->nullable();
            $table->json('interests')->nullable();
            $table->string('availability')->default('Tersedia'); // Tersedia, Terbatas, Sibuk
            $table->integer('project_count')->default(0);
            $table->string('team_status')->default('Belum Ada Tim'); // Belum Ada Tim, Ketua Tim, Anggota Tim
            $table->unsignedBigInteger('active_project_id')->nullable();
            $table->string('avatar_url')->nullable();
            $table->timestamps();
        });

        // 2. Projects
        Schema::create('projects', function (Blueprint $table) {
            $table->id();
            $table->foreignId('owner_id')->constrained('users')->onDelete('cascade');
            $table->string('owner_name');
            $table->string('title');
            $table->text('description');
            $table->string('category');
            $table->string('prodi');
            $table->string('poster_url')->nullable();
            $table->integer('member_slots')->default(4);
            $table->integer('filled_slots')->default(1);
            $table->date('deadline');
            $table->string('status')->default('open'); // open, approved, pending, rejected
            $table->string('urgency')->default('none'); // none, low, medium, high
            $table->json('required_skills')->nullable();
            $table->json('target_programs')->nullable();
            $table->timestamps();
        });

        // 3. Project Members
        Schema::create('project_members', function (Blueprint $table) {
            $table->id();
            $table->foreignId('project_id')->constrained('projects')->onDelete('cascade');
            $table->foreignId('user_id')->constrained('users')->onDelete('cascade');
            $table->string('student_name');
            $table->string('role_name');
            $table->timestamps();
        });

        // 4. Portfolio Verifications
        Schema::create('portfolio_verifications', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->onDelete('cascade');
            $table->string('status')->default('unsubmitted'); // unsubmitted, pending, verified, revision
            $table->string('title')->nullable();
            $table->string('link')->nullable();
            $table->text('description')->nullable();
            $table->string('file_url')->nullable();
            $table->text('reviewer_notes')->nullable();
            $table->timestamp('submitted_at')->nullable();
            $table->timestamp('verified_at')->nullable();
            $table->timestamps();
        });

        // 5. Competitions
        Schema::create('competitions', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('category');
            $table->string('organizer');
            $table->string('level')->default('Nasional');
            $table->date('deadline');
            $table->string('status')->default('Buka'); // Buka, Mendatang, Selesai
            $table->integer('target_teams')->default(2);
            $table->integer('registered_teams')->default(0);
            $table->string('poster_url')->nullable();
            $table->string('guidebook_url')->nullable();
            $table->text('description')->nullable();
            $table->timestamps();
        });

        // 6. Join Requests
        Schema::create('join_requests', function (Blueprint $table) {
            $table->id();
            $table->foreignId('project_id')->constrained('projects')->onDelete('cascade');
            $table->foreignId('user_id')->constrained('users')->onDelete('cascade');
            $table->string('role_applied');
            $table->text('message')->nullable();
            $table->string('status')->default('pending'); // pending, accepted, rejected
            $table->timestamps();
        });

        // 7. Invitations
        Schema::create('invitations', function (Blueprint $table) {
            $table->id();
            $table->foreignId('project_id')->constrained('projects')->onDelete('cascade');
            $table->foreignId('inviter_id')->constrained('users')->onDelete('cascade');
            $table->foreignId('invited_user_id')->constrained('users')->onDelete('cascade');
            $table->string('role_offered');
            $table->text('message')->nullable();
            $table->string('status')->default('pending'); // pending, accepted, rejected
            $table->timestamps();
        });

        // 8. SAW Criteria Weights
        Schema::create('saw_criteria_weights', function (Blueprint $table) {
            $table->id();
            $table->string('preset_name')->default('Standar Berimbang');
            $table->decimal('skill_match', 4, 2)->default(0.30);
            $table->decimal('interest_match', 4, 2)->default(0.20);
            $table->decimal('study_program_match', 4, 2)->default(0.15);
            $table->decimal('availability', 4, 2)->default(0.15);
            $table->decimal('experience', 4, 2)->default(0.10);
            $table->decimal('gpa', 4, 2)->default(0.10);
            $table->timestamps();
        });

        // 9. Broadcasts
        Schema::create('broadcasts', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->text('message');
            $table->string('target')->default('Semua Mahasiswa');
            $table->string('priority')->default('normal'); // normal, high
            $table->string('sender_name')->default('Dr. Hendra, M.T.');
            $table->integer('read_count')->default(0);
            $table->timestamps();
        });

        // 10. Activity Logs
        Schema::create('activity_logs', function (Blueprint $table) {
            $table->id();
            $table->string('action');
            $table->text('detail');
            $table->string('type')->default('info'); // info, success, warning
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('activity_logs');
        Schema::dropIfExists('broadcasts');
        Schema::dropIfExists('saw_criteria_weights');
        Schema::dropIfExists('invitations');
        Schema::dropIfExists('join_requests');
        Schema::dropIfExists('competitions');
        Schema::dropIfExists('portfolio_verifications');
        Schema::dropIfExists('project_members');
        Schema::dropIfExists('projects');
        Schema::dropIfExists('student_profiles');
    }
};

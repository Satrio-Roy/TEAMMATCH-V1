<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('projects', function (Blueprint $table) {
            $table->string('id')->primary(); // e.g. proj-1
            $table->string('title');
            $table->text('description');
            $table->string('category');
            $table->string('owner_id');
            $table->string('owner_name');
            $table->string('prodi');
            $table->text('poster_url')->nullable();
            $table->integer('member_slots')->default(4);
            $table->integer('filled_slots')->default(1);
            $table->string('deadline')->nullable();
            $table->enum('status', ['open', 'pending', 'approved', 'rejected', 'completed'])->default('open');
            $table->enum('urgency', ['high', 'medium', 'low', 'none'])->default('none');
            $table->json('target_programs')->nullable();
            $table->json('target_cohorts')->nullable();
            $table->json('criteria_weights')->nullable();
            $table->json('required_skills')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('projects');
    }
};

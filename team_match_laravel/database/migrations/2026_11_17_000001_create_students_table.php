<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('students', function (Blueprint $table) {
            $table->string('id')->primary(); // e.g. student-1
            $table->string('nim')->unique();
            $table->string('name');
            $table->string('prodi');
            $table->integer('cohort');
            $table->decimal('gpa', 4, 2);
            $table->json('skills');
            $table->json('interests');
            $table->enum('availability', ['Tersedia', 'Sibuk', 'Terbatas'])->default('Tersedia');
            $table->integer('project_count')->default(0);
            $table->enum('status_team', ['Ketua Tim', 'Anggota Tim', 'Belum Ada Tim'])->default('Belum Ada Tim');
            $table->string('active_project_id')->nullable();
            $table->string('avatar')->nullable();
            $table->string('email')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('students');
    }
};

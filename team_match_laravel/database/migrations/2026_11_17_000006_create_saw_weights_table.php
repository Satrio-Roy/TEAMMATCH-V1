<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('saw_weights', function (Blueprint $table) {
            $table->id();
            $table->boolean('is_active')->default(true);
            $table->decimal('skill_match', 5, 2)->default(0.30);
            $table->decimal('interest_match', 5, 2)->default(0.20);
            $table->decimal('study_program_match', 5, 2)->default(0.15);
            $table->decimal('availability', 5, 2)->default(0.15);
            $table->decimal('experience', 5, 2)->default(0.10);
            $table->decimal('gpa', 5, 2)->default(0.10);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('saw_weights');
    }
};

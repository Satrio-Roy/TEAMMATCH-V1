<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('competitions', function (Blueprint $table) {
            $table->string('id')->primary(); // e.g. comp-1
            $table->string('title');
            $table->string('category');
            $table->string('organizer');
            $table->string('deadline');
            $table->enum('status', ['Aktif', 'Mendesak', 'Mendatang'])->default('Aktif');
            $table->integer('target_teams')->default(5);
            $table->integer('registered_teams')->default(0);
            $table->text('poster_url')->nullable();
            $table->string('guidebook_url')->nullable();
            $table->text('description')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('competitions');
    }
};

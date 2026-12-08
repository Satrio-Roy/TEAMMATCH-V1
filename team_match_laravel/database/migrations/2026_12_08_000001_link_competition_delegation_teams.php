<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (!Schema::hasTable('competition_teams')) {
            Schema::create('competition_teams', function (Blueprint $table) {
                $table->id();
                $table->unsignedBigInteger('competition_id')->index();
                $table->unsignedBigInteger('project_id')->nullable()->index();
                $table->string('name');
                $table->string('leader');
                $table->string('prodi')->default('-');
                $table->timestamps();

                $table->foreign('competition_id')
                    ->references('id')
                    ->on('competitions')
                    ->onDelete('cascade');
            });
        } elseif (!Schema::hasColumn('competition_teams', 'project_id')) {
            Schema::table('competition_teams', function (Blueprint $table) {
                $table->unsignedBigInteger('project_id')->nullable()->index();
            });
        }

        if (Schema::hasTable('proyek') && !Schema::hasColumn('proyek', 'competition_id')) {
            Schema::table('proyek', function (Blueprint $table) {
                $table->unsignedBigInteger('competition_id')->nullable()->index();
            });
        }
    }

    public function down(): void
    {
        if (Schema::hasTable('proyek') && Schema::hasColumn('proyek', 'competition_id')) {
            Schema::table('proyek', function (Blueprint $table) {
                $table->dropColumn('competition_id');
            });
        }

        if (Schema::hasTable('competition_teams')) {
            Schema::dropIfExists('competition_teams');
        }
    }
};

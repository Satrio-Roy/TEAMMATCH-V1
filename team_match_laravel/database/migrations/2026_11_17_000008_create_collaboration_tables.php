<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('students', function (Blueprint $table) {
            $table->text('bio')->nullable();
            $table->integer('hours_available')->default(15);
            $table->json('portfolio_links')->nullable();
            $table->json('portfolio_items')->nullable();
        });

        Schema::table('projects', function (Blueprint $table) {
            $table->json('skill_slots')->nullable();
        });

        Schema::create('join_requests', function (Blueprint $table) {
            $table->string('id')->primary(); // e.g. req-1
            $table->string('project_id');
            $table->string('student_id');
            $table->string('role_applied');
            $table->text('message')->nullable();
            $table->enum('status', ['pending', 'accepted', 'rejected'])->default('pending');
            $table->text('response_note')->nullable();
            $table->timestamps();
        });

        Schema::create('project_invitations', function (Blueprint $table) {
            $table->string('id')->primary(); // e.g. inv-1
            $table->string('project_id');
            $table->string('project_title')->nullable();
            $table->string('invited_student_id');
            $table->string('inviter_student_id');
            $table->string('inviter_name')->nullable();
            $table->string('role_offered');
            $table->text('message')->nullable();
            $table->enum('status', ['pending', 'accepted', 'rejected'])->default('pending');
            $table->text('decline_reason')->nullable();
            $table->timestamps();
        });

        Schema::create('messages', function (Blueprint $table) {
            $table->string('id')->primary(); // e.g. msg-1
            $table->string('conversation_id')->nullable();
            $table->string('sender_id');
            $table->string('receiver_id');
            $table->text('body');
            $table->boolean('is_read')->default(false);
            $table->timestamp('sent_at')->nullable();
            $table->timestamps();
        });

        Schema::create('student_bookmarks', function (Blueprint $table) {
            $table->id();
            $table->string('student_id');
            $table->enum('type', ['project', 'competition']);
            $table->string('item_id');
            $table->boolean('has_reminder')->default(false);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('student_bookmarks');
        Schema::dropIfExists('messages');
        Schema::dropIfExists('project_invitations');
        Schema::dropIfExists('join_requests');

        Schema::table('projects', function (Blueprint $table) {
            $table->dropColumn('skill_slots');
        });

        Schema::table('students', function (Blueprint $table) {
            $table->dropColumn(['bio', 'hours_available', 'portfolio_links', 'portfolio_items']);
        });
    }
};

@php
    $hasOpenModal = !empty($selectedProjectId)
        || !empty($takedownProjectId)
        || !empty($interventionProjectId)
        || !empty($selectedStudentId)
        || !empty($selectedCompetitionId)
        || ($isAddCompetitionModalOpen ?? false)
        || !empty($editCompId)
        || !empty($deleteCompId)
        || !empty($posterModalUrl);
@endphp
<div class="app-layout" @if(!$hasOpenModal) wire:poll.15s.visible @endif>
    <!-- Sidebar Navigation -->
    @include('livewire.admin.partials.sidebar')

    <!-- Main Content Area -->
    <div class="app-main-area">
        <!-- Top Header -->
        @include('livewire.admin.partials.top-header')

        <!-- Dynamic Tab Content -->
        <main class="main-view-container">
            @if($activeTab === 'dashboard')
                @include('livewire.admin.tabs.dashboard')
            @elseif($activeTab === 'projects')
                @include('livewire.admin.tabs.projects')
            @elseif($activeTab === 'students')
                @include('livewire.admin.tabs.students')
            @elseif($activeTab === 'competitions')
                @include('livewire.admin.tabs.competitions')
            @elseif($activeTab === 'saw')
                @include('livewire.admin.tabs.saw')
            @elseif($activeTab === 'reports')
                @include('livewire.admin.tabs.reports')
            @else
                @include('livewire.admin.tabs.dashboard')
            @endif
        </main>
    </div>

    <!-- Modals & Toasts -->
    @include('livewire.admin.modals.all-modals')
    @include('livewire.admin.partials.toasts')
</div>

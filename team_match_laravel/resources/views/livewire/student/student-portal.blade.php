<div class="app-layout">
    <!-- Student Sidebar Navigation -->
    @include('livewire.student.partials.sidebar')

    <!-- Main Content Area -->
    <div class="app-main-area">
        <!-- Top Header -->
        @include('livewire.student.partials.top-header')

        <!-- Dynamic Tab Content -->
        <main class="main-view-container">
            @if($activeTab === 'home')
                @include('livewire.student.tabs.home')
            @elseif($activeTab === 'discovery')
                @include('livewire.student.tabs.discovery')
            @elseif($activeTab === 'recommendations')
                @include('livewire.student.tabs.recommendations')
            @elseif($activeTab === 'competitions')
                @include('livewire.student.tabs.competitions')
            @elseif($activeTab === 'my-projects')
                @include('livewire.student.tabs.my-projects')
            @elseif($activeTab === 'join-requests')
                @include('livewire.student.tabs.join-requests')
            @elseif($activeTab === 'invitations')
                @include('livewire.student.tabs.invitations')
            @elseif($activeTab === 'chat')
                @include('livewire.student.tabs.chat')
            @elseif($activeTab === 'profile')
                @include('livewire.student.tabs.profile')
            @elseif($activeTab === 'settings')
                @include('livewire.student.tabs.settings')
            @elseif($activeTab === 'notifications')
                @include('livewire.student.tabs.notifications')
            @else
                @include('livewire.student.tabs.home')
            @endif
        </main>
    </div>

    <!-- Modals & Toasts -->
    @include('livewire.student.modals.all-modals')
    @include('livewire.admin.partials.toasts')
</div>

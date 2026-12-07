import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Sidebar } from './components/Sidebar';
import { TopHeader } from './components/TopHeader';
import { MobileDock } from './components/MobileDock';
import { ToastContainer } from './components/ToastContainer';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { ShareProjectModal } from './components/ShareProjectModal';
import { ProjectFormModal } from './components/ProjectFormModal';
import { CandidateProfileModal } from './components/CandidateProfileModal';
import { InviteCandidateModal } from './components/InviteCandidateModal';
import { CompetitionDetailModal } from './components/CompetitionDetailModal';

// Views
import { HomeView } from './views/HomeView';
import { DiscoveryView } from './views/DiscoveryView';
import { RecommendationsView } from './views/RecommendationsView';
import { CompetitionsView } from './views/CompetitionsView';
import { MyProjectsView } from './views/MyProjectsView';
import { ChatView } from './views/ChatView';
import { NotificationsView } from './views/NotificationsView';
import { InvitationsView } from './views/InvitationsView';
import { JoinRequestsView } from './views/JoinRequestsView';
import { ProfileView } from './views/ProfileView';
import { SettingsView } from './views/SettingsView';
import { LoginView } from './views/LoginView';

const MainContent: React.FC = () => {
  const { activeTab } = useApp();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const renderActiveView = () => {
    switch (activeTab) {
      case 'home':
        return <HomeView />;
      case 'discovery':
        return <DiscoveryView />;
      case 'recommendations':
        return <RecommendationsView />;
      case 'competitions':
        return <CompetitionsView />;
      case 'my-projects':
        return <MyProjectsView />;
      case 'chat':
        return <ChatView />;
      case 'notifications':
        return <NotificationsView />;
      case 'invitations':
        return <InvitationsView />;
      case 'join-requests':
        return <JoinRequestsView />;
      case 'profile':
        return <ProfileView />;
      case 'settings':
        return <SettingsView />;
      default:
        return <HomeView />;
    }
  };

  return (
    <div className="app-layout">
      {/* Left Sidebar (Desktop fixed, Mobile drawer) */}
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      {/* Main Content Area */}
      <div className="app-main-area">
        {/* Top Header Bar */}
        <TopHeader
          onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
        />

        {/* Dynamic Page View */}
        <main className={`main-view-container ${activeTab === 'chat' ? 'chat-mode' : ''}`}>
          {renderActiveView()}
        </main>

        {/* Global Modals & Notifications */}
        <ProjectDetailModal />
        <ShareProjectModal />
        <ProjectFormModal />
        <CandidateProfileModal />
        <InviteCandidateModal />
        <CompetitionDetailModal />
        <ToastContainer />
        <MobileDock />

        {/* Footer (disembunyikan khusus pada tab chat agar ruang obrolan pas 100% viewport) */}
        {activeTab !== 'chat' && (
          <footer
            style={{
              borderTop: '1px solid var(--color-border)',
              backgroundColor: 'rgba(255, 255, 255, 0.7)',
              backdropFilter: 'blur(8px)',
              padding: '20px 24px',
              marginTop: 'auto',
              fontSize: '12.5px',
              color: 'var(--color-text-secondary)',
              textAlign: 'center',
            }}
          >
            <div>
              <strong>TeamMatch Mahasiswa</strong> • Platform Kolaborasi Proyek & Kompetisi Berbasis SPK SAW
            </div>
            <div style={{ marginTop: '4px', fontSize: '11.5px', color: 'var(--color-text-muted)' }}>
              Sinkron 1:1 dengan Aplikasi Flutter Mobile • Desain Stitch Aetheric Fluidity (Sidebar Layout)
            </div>
          </footer>
        )}
      </div>
    </div>
  );
};

const AppContent: React.FC = () => {
  const { isAuthenticated } = useApp();

  if (!isAuthenticated) {
    return <LoginView />;
  }

  return <MainContent />;
};

export function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;

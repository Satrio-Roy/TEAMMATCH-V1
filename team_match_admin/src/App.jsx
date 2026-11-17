import React from 'react';
import { useAdmin } from './context/AdminContext';
import Sidebar from './components/Sidebar';
import TopHeader from './components/TopHeader';
import ToastContainer from './components/Toast';
import ModalRoot from './components/modals/ModalRoot';

import DashboardView from './views/DashboardView';
import ProjectsView from './views/ProjectsView';
import StudentsView from './views/StudentsView';
import CompetitionsView from './views/CompetitionsView';
import SawConfigView from './views/SawConfigView';
import ReportsView from './views/ReportsView';
import NotificationsView from './views/NotificationsView';
import LoginView from './views/LoginView';

export default function App() {
  const { activeView, isAuthenticated } = useAdmin();

  if (!isAuthenticated) {
    return (
      <div className="h-full w-full overflow-y-auto">
        <LoginView />
        <ToastContainer />
      </div>
    );
  }

  const renderActiveView = () => {
    switch (activeView) {
      case 'dashboard':
        return <DashboardView />;
      case 'projects':
        return <ProjectsView />;
      case 'students':
        return <StudentsView />;
      case 'competitions':
        return <CompetitionsView />;
      case 'saw':
        return <SawConfigView />;
      case 'reports':
        return <ReportsView />;
      case 'notifications':
        return <NotificationsView />;
      default:
        return <DashboardView />;
    }
  };

  return (
    <div className="h-full w-full flex overflow-hidden bg-slate-50">
      {/* Sidebar Navigation */}
      <Sidebar />

      {/* Main Wrapper */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header */}
        <TopHeader />

        {/* Content Views Container */}
        <main className="flex-1 overflow-y-auto p-6">
          {renderActiveView()}
        </main>
      </div>

      {/* Modal Root */}
      <ModalRoot />

      {/* Toast Notifications */}
      <ToastContainer />
    </div>
  );
}

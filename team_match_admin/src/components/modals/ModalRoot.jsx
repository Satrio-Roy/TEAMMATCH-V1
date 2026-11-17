import React, { useEffect } from 'react';
import { useAdmin } from '../../context/AdminContext';
import ProjectDetailModal from './ProjectDetailModal';
import PosterModal from './PosterModal';
import InterventionModal from './InterventionModal';
import StudentDetailModal from './StudentDetailModal';
import CompetitionModal from './CompetitionModal';
import CompetitionDetailModal from './CompetitionDetailModal';
import DeleteProjectModal from './DeleteProjectModal';
import DeleteCompetitionModal from './DeleteCompetitionModal';
import PortfolioReviewModal from './PortfolioReviewModal';

export default function ModalRoot() {
  const { activeModal, closeModal } = useAdmin();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && activeModal.name) {
        closeModal();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeModal.name, closeModal]);

  if (!activeModal.name) return null;

  const renderModalContent = () => {
    switch (activeModal.name) {
      case 'projectDetail':
        return <ProjectDetailModal payload={activeModal.payload} />;
      case 'poster':
        return <PosterModal payload={activeModal.payload} />;
      case 'intervention':
        return <InterventionModal payload={activeModal.payload} />;
      case 'studentDetail':
        return <StudentDetailModal payload={activeModal.payload} />;
      case 'competition':
        if (activeModal.payload && activeModal.payload.mode === 'detail') {
          return <CompetitionDetailModal payload={activeModal.payload} />;
        }
        return <CompetitionModal payload={activeModal.payload} />;
      case 'deleteProject':
        return <DeleteProjectModal payload={activeModal.payload} />;
      case 'deleteCompetition':
        return <DeleteCompetitionModal payload={activeModal.payload} />;
      case 'portfolioReview':
        return <PortfolioReviewModal payload={activeModal.payload} />;
      default:
        return null;
    }
  };

  return (
    <div
      id="modalBackdrop"
      className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 overflow-y-auto"
      onClick={(e) => {
        if (e.target.id === 'modalBackdrop') {
          closeModal();
        }
      }}
    >
      <div className="w-full max-w-3xl my-auto flex items-center justify-center">
        {renderModalContent()}
      </div>
    </div>
  );
}

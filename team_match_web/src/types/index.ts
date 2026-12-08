export interface UserAccount {
  id: string;
  email: string;
  studentProfileId: string;
  role: 'student' | 'admin' | 'lecturer';
}

export interface PortfolioItem {
  id: string;
  title: string;
  imageUrl: string;
  description: string;
  link?: string;
  date?: string;
  verificationStatus?: 'unsubmitted' | 'pending' | 'verified' | 'revision';
  reviewerNotes?: string;
  verifiedAt?: string;
}

export interface StudentProfile {
  id: string;
  fullName: string;
  studentNumberMock: string;
  studyProgram: 'Teknik Informatika' | 'Sistem Informasi' | 'Teknik Komputer' | 'Desain Komunikasi Visual';
  cohortYear: number;
  bio: string;
  skills: string[];
  interests: string[];
  portfolioLinks: string[];
  availability: 'Tersedia' | 'Sibuk' | 'Terbatas';
  projectCount: number;
  gpa: number;
  avatarUrl?: string;
  hoursAvailable?: number;
  teamStatus?: 'Mencari Tim' | 'Sudah Punya Tim';
  portfolioItems?: PortfolioItem[];
  portfolioVerificationStatus?: 'unsubmitted' | 'pending' | 'verified' | 'revision';
}

export interface ProjectMember {
  studentId: string;
  studentName: string;
  role: string;
  joinedAt: string;
}

export type ProjectCategory =
  | 'IoT & Lingkungan'
  | 'EdTech'
  | 'Healthcare'
  | 'Artificial Intelligence'
  | 'Mobile App'
  | 'Sistem Informasi'
  | 'FinTech'
  | 'UI/UX Design'
  | 'Software Dev'
  | 'Data Science'
  | 'Business'
  | 'KTI';

export interface Project {
  id: string;
  ownerId: string;
  competitionId?: string;
  title: string;
  description: string;
  category: ProjectCategory;
  posterUrl?: string;
  requiredSkills: string[];
  targetPrograms: string[];
  targetCohorts: number[];
  memberSlots: number;
  filledSlots: number;
  deadline: string;
  status: 'open' | 'closed' | 'completed';
  criteriaWeights: Record<string, number>;
  skillSlots?: Record<string, number>;
  members?: ProjectMember[];
  createdAt: string;
  isBookmarked?: boolean;
  deletedByAdmin?: boolean;
  violationReason?: string;
}

export interface JoinRequest {
  id: string;
  projectId: string;
  studentId: string;
  roleApplied: string;
  message: string;
  status: 'pending' | 'accepted' | 'rejected' | 'cancelled';
  responseNote?: string;
  createdAt: string;
}

export interface ProjectInvitation {
  id: string;
  projectId: string;
  projectTitle: string;
  invitedStudentId: string;
  invitedStudentName?: string;
  inviterStudentId: string;
  inviterName: string;
  roleOffered: string;
  message: string;
  status: 'pending' | 'accepted' | 'rejected';
  declineReason?: string;
  createdAt: string;
}

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  body: string;
  sentAt: string;
  isRead: boolean;
}

export interface Conversation {
  id: string;
  participantIds: string[];
  lastMessage?: Message;
  updatedAt: string;
  isPinned?: boolean;
}

export interface Competition {
  id: string;
  title: string;
  organizer: string;
  category: 'UI/UX Design' | 'Software Dev' | 'Data Science' | 'Business' | 'KTI';
  level: string;
  description: string;
  registrationDeadline: string;
  eventDate: string;
  registrationFee: string;
  prizePool: string;
  requiredSkills: string[];
  participantCount: number;
  guidebookUrl?: string;
  registrationUrl?: string;
  isBookmarked?: boolean;
  hasReminder?: boolean;
  posterUrl?: string;
  targetTeams?: number;
  registeredTeams?: number;
}

export interface CriterionConfig {
  key: string;
  label: string;
  weight: number;
  type: 'benefit' | 'cost';
}

export interface RecommendationResult {
  student: StudentProfile;
  score: number;
  matchPercentage: number;
  criterionContributions: Record<string, number>;
  rawValues: Record<string, number>;
  normalizedValues: Record<string, number>;
  matchedSkills: string[];
}

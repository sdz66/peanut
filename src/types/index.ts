export type UserRole = 'candidate' | 'recruiter' | 'founder' | 'investor';

export type Membership = 'free' | 'elite' | 'recruiting_service' | 'funding_service';

// 教育经历类型
export interface Education {
  id: string;
  institution: string;
  degree: string;
  major: string;
  startYear: number;
  endYear: number;
  gpa?: string;
  description?: string;
}

// 工作经历类型
export interface Experience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description?: string;
  location?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  isAuthenticated: boolean;
  isVerified: boolean;
  membership: Membership;
  remainingMessages?: number;
  avatar?: string;
  university?: string;
  degree?: string;
  major?: string;
  graduationYear?: number;
  education?: Education[];
  experience?: Experience[];
  skills?: string[];
  resume?: {
    url: string;
    filename: string;
    uploadDate: Date;
  };
}

export type MatchType = 'job' | 'candidate' | 'project' | 'investor';

export interface Match {
  id: string;
  type: MatchType;
  name: string;
  title?: string;
  company?: string;
  location?: string;
  salary?: string;
  fundingStage?: string;
  matchScore: number;
  tags: string[];
  description: string;
  avatar?: string;
  verified?: boolean;
  university?: string;
  skills?: string[];
  experience?: string;
  gpa?: string;
  mentorReview?: string;
  isHidden?: boolean;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  timestamp: Date;
  isRead: boolean;
  attachment?: string;
}

export interface Conversation {
  id: string;
  participants: User[];
  lastMessage: Message;
  unreadCount: number;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  role: UserRole;
}

export interface VerificationData {
  university: string;
  degree: string;
  major: string;
  startYear: number;
  endYear: number;
  documents: File[];
}

export type VerificationStatus = 'unverified' | 'pending' | 'verified' | 'rejected';

export interface Verification {
  id: string;
  userId: string;
  status: VerificationStatus;
  submittedAt: Date;
  reviewedAt?: Date;
  rejectionReason?: string;
}

// 职位内推类型
export interface Referral {
  id: string;
  jobTitle: string;
  company: string;
  location: string;
  salary: string;
  description: string;
  referralLink: string;
  reward: string;
  createdBy: string;
  createdAt: Date;
  isActive: boolean;
  tags?: string[];
}

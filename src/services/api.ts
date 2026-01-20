import axios from 'axios';
import { AuthResponse, LoginCredentials, RegisterData, Match, Conversation, Message, User } from '../types';
import { mockUsers, mockMatches, mockConversations, mockMessages } from '../mocks';

const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
});

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const authAPI = {
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    await delay(500);
    // 支持root账号登录
    if (credentials.email === 'root@example.com' && credentials.password === '123456') {
      const rootUser: User = {
        id: 'root',
        name: '单栋芝',
        email: 'root@example.com',    
        role: 'candidate',
        isAuthenticated: true,
        isVerified: true,
        membership: 'elite',
        remainingMessages: Infinity,
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=root',
        university: '河海大学',
        degree: '4.9',
        major: '智能科学与技术',
        graduationYear: 2027,
      };
      return {
        user: rootUser,
        token: 'mock-token-root-' + Date.now(),
      };
    }
    
    const user = mockUsers.find((u: User) => u.email === credentials.email);
    if (user) {
      return {
        user,
        token: 'mock-token-' + Date.now(),
      };
    }
    throw new Error('用户名或密码错误');
  },

  register: async (data: RegisterData): Promise<AuthResponse> => {
    await delay(500);
    const newUser: User = {
      id: Date.now().toString(),
      name: data.name,
      email: data.email,
      role: data.role,
      isAuthenticated: true,
      isVerified: false,
      membership: 'free',
      remainingMessages: 5,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${data.name}`,
    };
    return {
      user: newUser,
      token: 'mock-token-' + Date.now(),
    };
  },

  logout: async (): Promise<void> => {
    await delay(300);
  },

  getCurrentUser: async (): Promise<User> => {
    await delay(300);
    return mockUsers[0];
  },
};

export const matchAPI = {
  getMatches: async (type?: string): Promise<Match[]> => {
    await delay(500);
    if (type) {
      return mockMatches.filter((m: Match) => m.type === type);
    }
    return mockMatches;
  },

  getMatchById: async (id: string): Promise<Match> => {
    await delay(300);
    const match = mockMatches.find((m: Match) => m.id === id);
    if (!match) {
      throw new Error('匹配结果不存在');
    }
    return match;
  },

  getTopMatches: async (limit: number = 10): Promise<Match[]> => {
    await delay(500);
    return mockMatches.slice(0, limit);
  },
};

export const messageAPI = {
  getConversations: async (): Promise<Conversation[]> => {
    await delay(500);
    return mockConversations;
  },

  getMessages: async (conversationId: string): Promise<Message[]> => {
    await delay(300);
    return mockMessages.filter((m: Message) => m.senderId === conversationId || m.receiverId === conversationId);
  },

  sendMessage: async (data: { conversationId: string; content: string; attachment?: string }): Promise<Message> => {
    await delay(300);
    const newMessage: Message = {
      id: Date.now().toString(),
      senderId: '1',
      receiverId: '2',
      content: data.content,
      timestamp: new Date(),
      isRead: false,
      attachment: data.attachment,
    };
    return newMessage;
  },

  markAsRead: async (_messageId: string): Promise<void> => {
    await delay(200);
  },
};

export const userAPI = {
  updateProfile: async (updates: Partial<User>): Promise<User> => {
    await delay(500);
    return { ...mockUsers[0], ...updates };
  },

  submitVerification: async (_data: {
    university: string;
    degree: string;
    major: string;
    startYear: number;
    endYear: number;
    documents: File[];
  }): Promise<void> => {
    await delay(1000);
  },

  getVerificationStatus: async (): Promise<{ status: string; submittedAt: Date }> => {
    await delay(300);
    return {
      status: 'pending',
      submittedAt: new Date(),
    };
  },
};

export default api;

import { Message, Conversation } from '@/types';

export const mockMessages: Message[] = [
  {
    id: '1',
    senderId: '2',
    receiverId: '1',
    content: '您好，我对您的简历很感兴趣，想了解更多关于您在字节跳动的工作经历。',
    timestamp: new Date('2026-01-19T10:30:00'),
    isRead: true,
  },
  {
    id: '2',
    senderId: '1',
    receiverId: '2',
    content: '您好！我在字节跳动主要负责抖音核心业务的前端开发，参与了多个大型项目的架构设计。',
    timestamp: new Date('2026-01-19T11:00:00'),
    isRead: true,
  },
  {
    id: '3',
    senderId: '2',
    receiverId: '1',
    content: '太好了！我们公司正在招聘高级前端工程师，您方便发一份完整的简历吗？',
    timestamp: new Date('2026-01-19T11:30:00'),
    isRead: false,
  },
  {
    id: '4',
    senderId: '4',
    receiverId: '5',
    content: '陈总，您好！我对您的AI医疗诊断项目非常感兴趣，想了解一下目前的融资情况。',
    timestamp: new Date('2026-01-18T14:00:00'),
    isRead: true,
  },
  {
    id: '5',
    senderId: '5',
    receiverId: '4',
    content: '刘总您好！我们项目目前正在进行A轮融资，已经与几家投资机构在接触。',
    timestamp: new Date('2026-01-18T15:30:00'),
    isRead: true,
  },
];

export const mockConversations: Conversation[] = [
  {
    id: '1',
    participants: [
      {
        id: '1',
        name: '张明',
        email: 'zhangming@example.com',
        role: 'candidate',
        isAuthenticated: true,
        isVerified: false,
        membership: 'free',
        remainingMessages: 5,
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ZhangMing',
      },
      {
        id: '2',
        name: '李华',
        email: 'lihua@example.com',
        role: 'recruiter',
        isAuthenticated: true,
        isVerified: true,
        membership: 'recruiting_service',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=LiHua',
      },
    ],
    lastMessage: mockMessages[2],
    unreadCount: 1,
  },
  {
    id: '2',
    participants: [
      {
        id: '4',
        name: '刘强',
        email: 'liuqiang@example.com',
        role: 'investor',
        isAuthenticated: true,
        isVerified: true,
        membership: 'funding_service',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=LiuQiang',
      },
      {
        id: '5',
        name: '陈静',
        email: 'chenjing@example.com',
        role: 'founder',
        isAuthenticated: true,
        isVerified: true,
        membership: 'elite',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ChenJing',
      },
    ],
    lastMessage: mockMessages[4],
    unreadCount: 0,
  },
];

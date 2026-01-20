import React, { useState, useRef, useEffect } from 'react';
import { Send, Paperclip } from 'lucide-react';

interface Message {
  id: string;
  sender: {
    id: string;
    name: string;
    avatar: string;
  };
  content: string;
  timestamp: Date;
  read: boolean;
  isSentByMe?: boolean;
}

interface Conversation {
  id: string;
  sender: {
    id: string;
    name: string;
    avatar: string;
  };
  lastMessage: string;
  timestamp: Date;
  read: boolean;
  messages: Message[];
}

const Messages: React.FC = () => {
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null);
  const [messageInput, setMessageInput] = useState('');
  const [conversations, setConversations] = useState<Conversation[]>([
    {
      id: '1',
      sender: {
        id: '2',
        name: '张三',
        avatar: 'https://randomuser.me/api/portraits/men/32.jpg'
      },
      lastMessage: '您好，我对您发布的前端开发职位很感兴趣...',
      timestamp: new Date('2024-01-20T14:30:00'),
      read: false,
      messages: [
        {
          id: '1-1',
          sender: {
            id: '2',
            name: '张三',
            avatar: 'https://randomuser.me/api/portraits/men/32.jpg'
          },
          content: '您好，我对您发布的前端开发职位很感兴趣，请问这个职位还在招聘吗？',
          timestamp: new Date('2024-01-20T14:30:00'),
          read: false,
          isSentByMe: false
        }
      ]
    },
    {
      id: '2',
      sender: {
        id: '3',
        name: '李四',
        avatar: 'https://randomuser.me/api/portraits/women/44.jpg'
      },
      lastMessage: '感谢您的投递，我们已经收到了您的简历...',
      timestamp: new Date('2024-01-20T13:15:00'),
      read: true,
      messages: [
        {
          id: '2-1',
          sender: {
            id: '3',
            name: '李四',
            avatar: 'https://randomuser.me/api/portraits/women/44.jpg'
          },
          content: '感谢您的投递，我们已经收到了您的简历，请问您什么时候方便进行面试？',
          timestamp: new Date('2024-01-20T13:15:00'),
          read: true,
          isSentByMe: false
        }
      ]
    },
    {
      id: '3',
      sender: {
        id: '4',
        name: '王五',
        avatar: 'https://randomuser.me/api/portraits/men/67.jpg'
      },
      lastMessage: '关于您的项目融资需求，我想了解更多细节...',
      timestamp: new Date('2024-01-20T10:45:00'),
      read: false,
      messages: [
        {
          id: '3-1',
          sender: {
            id: '4',
            name: '王五',
            avatar: 'https://randomuser.me/api/portraits/men/67.jpg'
          },
          content: '关于您的项目融资需求，我想了解更多细节，方便安排个时间详谈吗？',
          timestamp: new Date('2024-01-20T10:45:00'),
          read: false,
          isSentByMe: false
        }
      ]
    }
  ]);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  // 滚动到底部
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };
  
  useEffect(() => {
    scrollToBottom();
  }, [selectedConversation, conversations]);
  
  // 发送消息
  const handleSendMessage = () => {
    if (!messageInput.trim() || !selectedConversation) return;
    
    const newMessage: Message = {
      id: `${selectedConversation}-${Date.now()}`,
      sender: {
        id: 'me',
        name: '我',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=me'
      },
      content: messageInput.trim(),
      timestamp: new Date(),
      read: true,
      isSentByMe: true
    };
    
    setConversations(prev => prev.map(conv => {
      if (conv.id === selectedConversation) {
        return {
          ...conv,
          lastMessage: messageInput.trim(),
          timestamp: new Date(),
          messages: [...conv.messages, newMessage]
        };
      }
      return conv;
    }));
    
    setMessageInput('');
  };
  
  // 处理键盘回车发送
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };
  
  const currentConversation = conversations.find(conv => conv.id === selectedConversation);

  return (
    <div className="flex flex-col h-[calc(100vh-12rem)]">
      <div className="flex-1 overflow-hidden flex">
        {/* 左侧会话列表 */}
        <div className={`${selectedConversation ? 'hidden' : 'flex'} md:flex w-full md:w-80 border-r border-gray-200 overflow-y-auto flex-col`}>
          <div className="p-4 border-b border-gray-200">
            <h2 className="text-xl font-bold">消息</h2>
          </div>
          
          <div className="flex-1 space-y-1 overflow-y-auto">
            {conversations.map((conversation) => (
              <div
                key={conversation.id}
                onClick={() => setSelectedConversation(conversation.id)}
                className={`p-4 cursor-pointer hover:bg-gray-50 transition-colors ${selectedConversation === conversation.id ? 'bg-primary-50' : ''}`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <img
                      src={conversation.sender.avatar}
                      alt={conversation.sender.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2">
                        <h3 className="font-medium text-gray-900 truncate">{conversation.sender.name}</h3>
                        {!conversation.read && (
                          <span className="w-2 h-2 bg-primary-500 rounded-full"></span>
                        )}
                      </div>
                      <p className="text-sm text-gray-500 truncate">{conversation.lastMessage}</p>
                    </div>
                  </div>
                  <span className="text-xs text-gray-400 whitespace-nowrap ml-2">
                    {conversation.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* 右侧消息详情 */}
        <div className="flex-1 flex flex-col">
          {/* 返回按钮 - 仅在移动端显示 */}
          {selectedConversation && (
            <div className="md:hidden p-4 border-b border-gray-200">
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => setSelectedConversation(null)}
                  className="text-gray-700 hover:text-primary-600"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <img
                  src={currentConversation?.sender.avatar || ''}
                  alt={currentConversation?.sender.name || ''}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <h3 className="font-medium text-gray-900">
                  {currentConversation?.sender.name || ''}
                </h3>
              </div>
            </div>
          )}
          
          {selectedConversation ? (
            <>
              {/* 聊天头部 - 桌面端 */}
              <div className="hidden md:flex p-4 border-b border-gray-200">
                <div className="flex items-center space-x-3">
                  <img
                    src={currentConversation?.sender.avatar || ''}
                    alt={currentConversation?.sender.name || ''}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <h3 className="font-medium text-gray-900">
                    {currentConversation?.sender.name || ''}
                  </h3>
                </div>
              </div>
              
              {/* 聊天内容 */}
              <div className="flex-1 p-4 overflow-y-auto space-y-4">
                {currentConversation?.messages.map(message => (
                  <div key={message.id} className={`flex ${message.isSentByMe ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[75%] ${message.isSentByMe ? 'bg-primary-600 text-white' : 'bg-white border border-gray-200'} rounded-lg p-3 shadow-sm`}>
                      <p>{message.content}</p>
                      <p className={`text-xs mt-1 text-right ${message.isSentByMe ? 'text-primary-200' : 'text-gray-400'}`}>
                        {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>
              
              {/* 聊天输入框 */}
              <div className="p-3 sm:p-4 border-t border-gray-200">
                <div className="flex items-center space-x-2">
                  <button className="p-2 text-gray-500 hover:text-primary-600 rounded-full hover:bg-gray-100">
                    <Paperclip className="w-5 h-5" />
                  </button>
                  <input
                    type="text"
                    placeholder="输入消息..."
                    value={messageInput}
                    onChange={(e) => setMessageInput(e.target.value)}
                    onKeyPress={handleKeyPress}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                  <button 
                    onClick={handleSendMessage}
                    disabled={!messageInput.trim()}
                    className={`p-2 rounded-full transition-colors ${messageInput.trim() ? 'bg-primary-600 text-white hover:bg-primary-700' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
                  >
                    <Send className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="hidden md:flex flex-1 items-center justify-center text-gray-500">
              <p className="text-lg">选择一条消息开始聊天</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Messages;
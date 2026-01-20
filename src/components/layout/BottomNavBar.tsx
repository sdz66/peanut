import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MessageCircle, Target, User } from 'lucide-react';
import { useAuthStore } from '../../stores/authStore';

const BottomNavBar: React.FC = () => {
  const location = useLocation();
  const { user } = useAuthStore();

  // 获取当前路径
  const currentPath = location.pathname;

  // 获取匹配按钮的文本
  const getMatchButtonText = (): string => {
    switch (user?.role) {
      case 'candidate':
        return '职位匹配';
      case 'recruiter':
        return '人才匹配';
      case 'founder':
        return '智能匹配';
      case 'investor':
        return '项目匹配';
      default:
        return '智能匹配';
    }
  };

  const navItems = [
    {
      path: '/messages',
      icon: <MessageCircle className="w-6 h-6" />,
      label: '消息',
    },
    {
      path: '/',
      icon: <Target className="w-6 h-6" />,
      label: getMatchButtonText(),
      isPrimary: true,
    },
    {
      path: '/profile',
      icon: <User className="w-6 h-6" />,
      label: '我的',
    },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-around items-center h-16">
          {navItems.map((item) => {
            const isActive = currentPath === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex flex-col items-center justify-center flex-1 h-full transition-colors ${isActive ? 'text-primary-600' : 'text-gray-500 hover:text-primary-500'}`}
              >
                <div
                  className={`flex items-center justify-center w-12 h-12 rounded-full transition-all ${item.isPrimary ? 'bg-primary-100' : isActive ? 'bg-primary-50' : 'hover:bg-gray-50'}`}
                >
                  {item.icon}
                </div>
                <span className="text-xs font-medium mt-1">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default BottomNavBar;

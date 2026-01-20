import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, Bell, User, LogOut } from 'lucide-react';
import { useAuthStore } from '../../stores/authStore';
import BottomNavBar from './BottomNavBar';

interface AppLayoutProps {
  children: React.ReactNode;
}

const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  const { user, isAuthenticated, logout } = useAuthStore();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-16">
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <div className="flex items-center">
              <Link to="/" className="flex items-center text-decoration-none">
                <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-xl">花</span>
                </div>
                <span className="text-2xl font-bold text-gray-900 ml-2">花生</span>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-6">
              {!isAuthenticated ? (
                <>
                  <Link
                    to="/login"
                    className="text-gray-700 hover:text-primary-600 font-medium"
                  >
                    登录
                  </Link>
                  <Link
                    to="/register"
                    className="px-4 py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors"
                  >
                    注册
                  </Link>
                </>
              ) : (
                <>
                  {!user?.isVerified && (
                    <Link
                      to="/auth/guide"
                      className="px-4 py-2 bg-yellow-500 text-white rounded-lg font-medium hover:bg-yellow-600 transition-colors"
                    >
                      去认证
                    </Link>
                  )}

                  {user?.isVerified && (
                    <>
                      <Link
                        to="/"
                        className="text-gray-700 hover:text-primary-600 font-medium"
                      >
                        匹配人才/项目
                      </Link>
                      <button className="relative text-gray-700 hover:text-primary-600 font-medium p-2 bg-transparent border-none cursor-pointer">
                        <Bell className="w-6 h-6" />
                        <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                      </button>
                      <Link
                        to="/dashboard"
                        className="text-gray-700 hover:text-primary-600 font-medium"
                      >
                        数据看板
                      </Link>
                    </>
                  )}

                  {/* User Profile Dropdown */}
                  <div className="relative">
                    <button
                      onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                      className="flex items-center space-x-2 text-gray-700 hover:text-primary-600 font-medium p-2 bg-transparent border-none cursor-pointer"
                    >
                      <img
                        src={user?.avatar}
                        alt={user?.name}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <span className="font-medium hidden sm:inline-block">{user?.name}</span>
                    </button>

                    {isDropdownOpen && (
                      <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-100 py-2 z-50">
                        <Link
                          to="/profile"
                          className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-50 font-medium transition-colors"
                          onClick={() => setIsDropdownOpen(false)}
                        >
                          <User className="w-4 h-4 mr-2" />
                          个人中心
                        </Link>
                        <hr className="border-gray-100 my-1" />
                        <button
                          onClick={() => {
                            handleLogout();
                            setIsDropdownOpen(false);
                          }}
                          className="flex items-center w-full px-4 py-2 text-gray-700 hover:bg-gray-50 font-medium transition-colors text-left border-none bg-transparent cursor-pointer"
                        >
                          <LogOut className="w-4 h-4 mr-2" />
                          退出登录
                        </button>
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-700 p-2 bg-transparent border-none cursor-pointer"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-200 bg-white">
            <div className="px-4 py-3 space-y-2">
              {!isAuthenticated ? (
                <>
                  <Link
                    to="/login"
                    className="block px-3 py-2 rounded-lg text-gray-700 hover:bg-gray-50 font-medium"
                  >
                    登录
                  </Link>
                  <Link
                    to="/register"
                    className="block px-3 py-2 rounded-lg bg-primary-600 text-white font-medium hover:bg-primary-700 transition-colors"
                  >
                    注册
                  </Link>
                </>
              ) : (
                <>
                  {!user?.isVerified && (
                    <Link
                      to="/auth/guide"
                      className="block px-3 py-2 rounded-lg bg-yellow-500 text-white font-medium hover:bg-yellow-600 transition-colors"
                    >
                      去认证
                    </Link>
                  )}
                  {user?.isVerified && (
                    <>
                      <Link
                        to="/"
                        className="block px-3 py-2 rounded-lg text-gray-700 hover:bg-gray-50 font-medium"
                      >
                        匹配人才/项目
                      </Link>
                      <Link
                        to="/dashboard"
                        className="block px-3 py-2 rounded-lg text-gray-700 hover:bg-gray-50 font-medium"
                      >
                        数据看板
                      </Link>
                    </>
                  )}
                  <Link
                    to="/profile"
                    className="block px-3 py-2 rounded-lg text-gray-700 hover:bg-gray-50 font-medium"
                  >
                    个人中心
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="block w-full px-3 py-2 rounded-lg text-red-600 hover:bg-red-50 font-medium text-left border-none bg-transparent cursor-pointer"
                  >
                    退出登录
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        {children}
      </main>
      
      {/* 底部导航栏 - 只在登录后显示 */}
      {isAuthenticated && <BottomNavBar />}
    </div>
  );
};

export default AppLayout;

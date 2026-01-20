import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import AppLayout from './components/layout/AppLayout';
import ProtectedRoute from './components/layout/ProtectedRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import AuthGuide from './pages/AuthGuide';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import PostContent from './pages/PostContent';
import Messages from './pages/Messages';

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        <Route path="/" element={<AppLayout><Outlet /></AppLayout>}>
          <Route index element={<Home />} />
          
          <Route
            path="auth/guide"
            element={
              <ProtectedRoute>
                <AuthGuide />
              </ProtectedRoute>
            }
          />
          
          <Route
            path="dashboard"
            element={
              <ProtectedRoute requireVerified>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          
          <Route
            path="profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
          
          <Route
            path="post"
            element={
              <ProtectedRoute requireVerified>
                <PostContent />
              </ProtectedRoute>
            }
          />
          
          <Route
            path="messages"
            element={
              <ProtectedRoute>
                <Messages />
              </ProtectedRoute>
            }
          />
        </Route>
        
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
};

export default App;

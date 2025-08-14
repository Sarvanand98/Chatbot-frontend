import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthenticationStatus } from '@nhost/react';
import SignUp from './components/SignUp';
import SignIn from './components/Signin';
import ChatDashboard from './components/ChatDashboard';

function App() {
  const { isAuthenticated, isLoading } = useAuthenticationStatus();

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <Router>
      <Routes>
        <Route path="/signup" element={!isAuthenticated ? <SignUp /> : <Navigate to="/chats" />} />
        <Route path="/signin" element={!isAuthenticated ? <SignIn /> : <Navigate to="/chats" />} />
        <Route path="/chats/*" element={isAuthenticated ? <ChatDashboard /> : <Navigate to="/signin" />} />
        <Route path="/" element={<Navigate to={isAuthenticated ? "/chats" : "/signin"} />} />
      </Routes>
    </Router>
  );
}

export default App;
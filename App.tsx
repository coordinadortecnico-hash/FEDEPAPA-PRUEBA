import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Welcome from './pages/Welcome';
import Register from './pages/Register';
import Login from './pages/Login';
import ForgotPassword from './pages/ForgotPassword';
import Dashboard from './pages/Dashboard';
import Benefits from './pages/Benefits';
import BenefitDetail from './pages/BenefitDetail';
import Profile from './pages/Profile';
import VirtualAssistant from './pages/VirtualAssistant';
import ClimateDashboard from './pages/ClimateDashboard';
import BPACourse from './pages/BPACourse';
import News from './pages/News';
import { Education, Systems, Technical, Requests, Contact } from './pages/ContentPages';

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/dashboard" element={<Dashboard />} />
        
        {/* Feature Pages */}
        <Route path="/benefits" element={<Benefits />} />
        <Route path="/benefit-detail" element={<BenefitDetail />} />
        <Route path="/education" element={<Education />} />
        <Route path="/news" element={<News />} />
        <Route path="/bpa-course" element={<BPACourse />} />
        <Route path="/systems" element={<Systems />} />
        <Route path="/technical" element={<Technical />} />
        <Route path="/virtual-assistant" element={<VirtualAssistant />} />
        <Route path="/climate-dashboard" element={<ClimateDashboard />} />
        <Route path="/requests" element={<Requests />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/profile" element={<Profile />} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
};

export default App;
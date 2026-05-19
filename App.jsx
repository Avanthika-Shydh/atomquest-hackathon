import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import GoalCreation from './pages/GoalCreation';
import MyGoals from './pages/MyGoals';
import TeamGoals from './pages/TeamGoals';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="admin" element={<AdminDashboard />} />
        <Route path="goals/create" element={<GoalCreation />} />
        <Route path="goals/my" element={<MyGoals />} />
        <Route path="goals/team" element={<TeamGoals />} />
      </Route>
    </Routes>
  );
}

export default App;

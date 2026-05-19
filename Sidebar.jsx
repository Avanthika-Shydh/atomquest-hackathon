import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Target, ListTodo, Users, Settings, Activity } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const Sidebar = () => {
  const { currentUser, getCurrentWindow } = useAppContext();
  const currentWindow = getCurrentWindow();

  return (
    <div className="sidebar">
      <div className="flex items-center gap-4 px-8 mb-8">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-500 to-purple-600 flex items-center justify-center">
          <Activity color="white" size={24} />
        </div>
        <h2 style={{ marginBottom: 0, fontSize: '1.25rem', letterSpacing: '1px' }}>
          ATOM<span className="text-muted">QUEST</span>
        </h2>
      </div>

      <nav className="flex-col gap-2 mt-4">
        <NavLink to="/dashboard" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </NavLink>
        
        {currentUser.role === 'Employee' && (
          <>
            <NavLink to="/goals/create" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              <Target size={20} />
              <span>Goal Creation</span>
            </NavLink>
            <NavLink to="/goals/my" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              <ListTodo size={20} />
              <span>My Goals</span>
            </NavLink>
          </>
        )}

        {(currentUser.role === 'Manager' || currentUser.role === 'Admin') && (
          <NavLink to="/goals/team" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <Users size={20} />
            <span>Team Goals</span>
          </NavLink>
        )}
        
        {currentUser.role === 'Admin' && (
          <NavLink to="/admin" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <Settings size={20} />
            <span>Admin Tools</span>
          </NavLink>
        )}
      </nav>

      <div className="mt-auto px-8">
        <div className="card glass-panel" style={{ padding: '1rem' }}>
          <p className="text-muted" style={{ fontSize: '0.875rem' }}>Active Phase</p>
          <div className="flex items-center gap-2 mt-2">
            <span className="w-2 h-2 rounded-full bg-success"></span>
            <span style={{ fontWeight: 500 }}>{currentWindow} Window</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;

import React from 'react';
import { Bell, UserCircle } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const TopBar = () => {
  const { currentUser, users, switchUser } = useAppContext();

  return (
    <div className="topbar">
      <div>
        <h3 style={{ margin: 0 }}>Good Morning, {currentUser.name.split(' ')[0]}</h3>
        <p className="text-muted" style={{ fontSize: '0.875rem' }}>Here's what's happening with your goals today.</p>
      </div>

      <div className="flex items-center gap-6">
        <button className="glass-button secondary" style={{ padding: '0.5rem', borderRadius: '50%' }}>
          <Bell size={20} />
        </button>

        <div className="flex items-center gap-4">
          <div className="text-right">
            <p style={{ margin: 0, fontWeight: 500 }}>{currentUser.name}</p>
            <p className="text-muted" style={{ margin: 0, fontSize: '0.75rem' }}>{currentUser.role}</p>
          </div>
          <UserCircle size={40} className="text-muted" />
        </div>

        <select 
          className="glass-input" 
          style={{ width: 'auto', padding: '0.5rem 2rem 0.5rem 1rem' }}
          value={currentUser.id}
          onChange={(e) => switchUser(e.target.value)}
        >
          {users.map(u => (
            <option key={u.id} value={u.id}>{u.name} ({u.role})</option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default TopBar;

import React, { useState } from 'react';
import { useAppContext, THRUST_AREAS, UOM_TYPES } from '../context/AppContext';
import { ShieldAlert, Send } from 'lucide-react';

const AdminDashboard = () => {
  const { currentUser, pushSharedGoal, users } = useAppContext();
  
  const [thrustArea, setThrustArea] = useState(THRUST_AREAS[0]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [uom, setUom] = useState(UOM_TYPES[0]);
  const [target, setTarget] = useState('');
  const [selectedUsers, setSelectedUsers] = useState([]);

  if (currentUser.role !== 'Admin') {
    return (
      <div className="card glass-panel text-center py-12">
        <ShieldAlert size={48} className="text-warning mx-auto mb-4" />
        <h3>Access Denied</h3>
        <p className="text-muted">You do not have permission to view this page.</p>
      </div>
    );
  }

  const employees = users.filter(u => u.role === 'Employee');

  const handlePushGoal = () => {
    if (!title || !target || selectedUsers.length === 0) return alert('Fill required fields and select at least one employee.');
    pushSharedGoal(thrustArea, title, description, uom, target, selectedUsers);
    setTitle('');
    setDescription('');
    setTarget('');
    setSelectedUsers([]);
    alert('Shared KPI pushed successfully!');
  };

  const toggleUser = (userId) => {
    setSelectedUsers(prev => prev.includes(userId) ? prev.filter(id => id !== userId) : [...prev, userId]);
  };

  return (
    <div className="animate-fade-in">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1>Admin Tools</h1>
          <p className="text-muted">Manage system configuration and shared KPIs.</p>
        </div>
      </div>

      <div className="grid-cards">
        <div className="card glass-panel" style={{ gridColumn: 'span 2' }}>
          <h3>Push Departmental KPI (Shared Goal)</h3>
          <p className="text-muted text-sm mb-4">Push a standard goal to multiple employees. They can only adjust weightage.</p>
          
          <div className="grid-cards" style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
            <div style={{ gridColumn: 'span 2' }}>
              <label className="text-muted text-sm block mb-2">KPI Title</label>
              <input type="text" className="glass-input" value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. Mandatory Security Training" />
            </div>
            
            <div>
              <label className="text-muted text-sm block mb-2">Thrust Area</label>
              <select className="glass-input" value={thrustArea} onChange={e => setThrustArea(e.target.value)}>
                {THRUST_AREAS.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            
            <div>
              <label className="text-muted text-sm block mb-2">UoM</label>
              <select className="glass-input" value={uom} onChange={e => setUom(e.target.value)}>
                {UOM_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            
            <div style={{ gridColumn: 'span 2' }}>
              <label className="text-muted text-sm block mb-2">Target</label>
              <input type={uom === 'Timeline' ? 'date' : 'text'} className="glass-input" value={target} onChange={e => setTarget(e.target.value)} />
            </div>

            <div style={{ gridColumn: 'span 2' }}>
              <label className="text-muted text-sm block mb-2">Select Employees to Assign</label>
              <div className="flex flex-wrap gap-2">
                {employees.map(emp => (
                  <button 
                    key={emp.id} 
                    className={`badge ${selectedUsers.includes(emp.id) ? 'success' : ''}`}
                    onClick={() => toggleUser(emp.id)}
                  >
                    {emp.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
          
          <button className="glass-button success mt-6" onClick={handlePushGoal}>
            <Send size={16} /> Push KPI
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

import React, { useState } from 'react';
import { Plus, Trash2, Send } from 'lucide-react';
import { useAppContext, UOM_TYPES, THRUST_AREAS } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';

const GoalCreation = () => {
  const { currentUser, getMyGoals, addGoal, submitGoals, deleteGoal, updateGoal } = useAppContext();
  const navigate = useNavigate();
  
  const myDrafts = getMyGoals().filter(g => g.status === 'Draft' || g.status === 'Returned');
  const [error, setError] = useState('');

  const handleAddBlankGoal = () => {
    if (myDrafts.length >= 8) {
      setError('Maximum 8 goals allowed.');
      return;
    }
    addGoal({
      userId: currentUser.id,
      thrustArea: THRUST_AREAS[0],
      title: '',
      description: '',
      uom: UOM_TYPES[0],
      target: '',
      weightage: 10
    });
  };

  const calculateTotalWeight = () => {
    return myDrafts.reduce((sum, g) => sum + Number(g.weightage), 0);
  };

  const handleSubmit = () => {
    const total = calculateTotalWeight();
    if (total !== 100) {
      setError(`Total weightage must be 100%. Currently it is ${total}%.`);
      return;
    }
    const invalidWeight = myDrafts.find(g => g.weightage < 10);
    if (invalidWeight) {
      setError('Minimum weightage for each goal is 10%.');
      return;
    }
    const invalidFields = myDrafts.find(g => !g.title || !g.target);
    if (invalidFields) {
      setError('Please fill out all required fields (Title, Target).');
      return;
    }

    submitGoals(currentUser.id);
    navigate('/goals/my');
  };

  const totalWeight = calculateTotalWeight();

  return (
    <div className="animate-fade-in">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1>Goal Creation</h1>
          <p className="text-muted">Define your objectives for the upcoming cycle.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className={`badge ${totalWeight === 100 ? 'success' : 'warning'}`}>
            Total Weight: {totalWeight}%
          </div>
          <button className="glass-button success" onClick={handleSubmit}>
            <Send size={18} /> Submit Goals
          </button>
        </div>
      </div>

      {error && (
        <div className="mb-6 p-4 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400">
          {error}
        </div>
      )}

      <div className="flex-col gap-6">
        {myDrafts.map((goal, index) => (
          <div key={goal.id} className="card glass-panel" style={{ position: 'relative' }}>
            <div className="flex justify-between items-center mb-4">
              <h3 style={{ margin: 0 }}>Goal #{index + 1}</h3>
              <button 
                className="glass-button secondary" 
                style={{ padding: '0.5rem', color: '#ef4444' }}
                onClick={() => deleteGoal(goal.id)}
              >
                <Trash2 size={18} />
              </button>
            </div>

            <div className="grid-cards" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
              <div>
                <label className="text-muted text-sm block mb-2">Thrust Area</label>
                <select 
                  className="glass-input"
                  value={goal.thrustArea}
                  onChange={(e) => updateGoal(goal.id, { thrustArea: e.target.value })}
                  disabled={goal.isShared}
                >
                  {THRUST_AREAS.map(ta => <option key={ta} value={ta}>{ta}</option>)}
                </select>
              </div>
              
              <div style={{ gridColumn: 'span 2' }}>
                <label className="text-muted text-sm block mb-2">Goal Title {goal.isShared && <span className="text-xs text-info">(Shared KPI)</span>}</label>
                <input 
                  type="text" 
                  className="glass-input" 
                  placeholder="e.g. Increase product adoption"
                  value={goal.title}
                  onChange={(e) => updateGoal(goal.id, { title: e.target.value })}
                  disabled={goal.isShared}
                />
              </div>

              <div style={{ gridColumn: 'span 3' }}>
                <label className="text-muted text-sm block mb-2">Description</label>
                <textarea 
                  className="glass-input" 
                  rows="2"
                  placeholder="Provide brief context..."
                  value={goal.description}
                  onChange={(e) => updateGoal(goal.id, { description: e.target.value })}
                  disabled={goal.isShared}
                ></textarea>
              </div>

              <div>
                <label className="text-muted text-sm block mb-2">Unit of Measurement (UoM)</label>
                <select 
                  className="glass-input"
                  value={goal.uom}
                  onChange={(e) => updateGoal(goal.id, { uom: e.target.value })}
                  disabled={goal.isShared}
                >
                  {UOM_TYPES.map(u => <option key={u} value={u}>{u}</option>)}
                </select>
              </div>

              <div>
                <label className="text-muted text-sm block mb-2">Target</label>
                <input 
                  type={goal.uom === 'Timeline' ? 'date' : 'text'} 
                  className="glass-input" 
                  placeholder="Target value"
                  value={goal.target}
                  onChange={(e) => updateGoal(goal.id, { target: e.target.value })}
                  disabled={goal.isShared}
                />
              </div>

              <div>
                <label className="text-muted text-sm block mb-2">Weightage (%)</label>
                <input 
                  type="number" 
                  className="glass-input" 
                  min="10" max="100"
                  value={goal.weightage}
                  onChange={(e) => updateGoal(goal.id, { weightage: Number(e.target.value) })}
                />
              </div>
            </div>
          </div>
        ))}

        <button 
          className="glass-button secondary w-full" 
          style={{ justifyContent: 'center', borderStyle: 'dashed' }}
          onClick={handleAddBlankGoal}
        >
          <Plus size={20} /> Add New Goal
        </button>
      </div>
    </div>
  );
};

export default GoalCreation;

import React, { useState } from 'react';
import { CheckCircle2, CircleDashed, Clock } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const MyGoals = () => {
  const { getMyGoals, updateGoal, calculateScore, getCurrentWindow } = useAppContext();
  const goals = getMyGoals().filter(g => g.status !== 'Draft');
  
  const currentWindow = getCurrentWindow();
  const defaultQuarter = currentWindow === 'Phase 1' ? 'Q1' : currentWindow;
  const [activeQuarter, setActiveQuarter] = useState(defaultQuarter);

  const isEditable = activeQuarter === currentWindow;

  const handleProgressUpdate = (goalId, field, value) => {
    if (!isEditable) return;
    const goal = goals.find(g => g.id === goalId);
    const currentProgress = goal.progress[activeQuarter] || { achievement: '', status: 'Not Started' };
    
    updateGoal(goalId, {
      progress: {
        ...goal.progress,
        [activeQuarter]: { ...currentProgress, [field]: value }
      }
    });
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Completed': return <CheckCircle2 className="text-success" size={20} />;
      case 'On Track': return <Clock className="text-warning" size={20} />;
      default: return <CircleDashed className="text-muted" size={20} />;
    }
  };

  return (
    <div className="animate-fade-in">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1>My Goals</h1>
          <p className="text-muted">Track your progress and update achievements.</p>
        </div>
        
        <div className="flex bg-slate-800/50 p-1 rounded-lg border border-white/5">
          {['Q1', 'Q2', 'Q3', 'Q4'].map(q => (
            <button
              key={q}
              onClick={() => setActiveQuarter(q)}
              className={`px-4 py-2 rounded-md transition-all ${activeQuarter === q ? 'bg-primary text-white shadow-lg shadow-blue-500/20' : 'text-muted hover:text-white'}`}
              style={{ border: 'none', cursor: 'pointer' }}
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {goals.length === 0 ? (
        <div className="card glass-panel text-center py-12">
          <h3 className="text-muted">No submitted goals found</h3>
          <p className="text-muted text-sm mt-2">Go to Goal Creation to submit your goals for approval.</p>
        </div>
      ) : (
        <div className="flex-col gap-6">
          {goals.map(goal => {
            const currentQProgress = goal.progress[activeQuarter] || { achievement: '', status: 'Not Started' };
            const score = calculateScore(goal, activeQuarter);
            
            return (
              <div key={goal.id} className="card glass-panel">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className={`badge ${goal.status === 'Approved' ? 'success' : 'warning'}`}>
                        {goal.status}
                      </span>
                      <span className="badge info">{goal.thrustArea}</span>
                      <span className="text-muted text-sm font-medium">Weightage: {goal.weightage}%</span>
                    </div>
                    <h2 style={{ margin: '0.5rem 0' }}>{goal.title}</h2>
                    <p className="text-muted text-sm">{goal.description}</p>
                  </div>
                  
                  <div className="text-right">
                    <p className="text-muted text-sm mb-1">Target ({goal.uom})</p>
                    <h3 style={{ margin: 0, color: '#f8fafc' }}>{goal.target}</h3>
                  </div>
                </div>

                {goal.status === 'Approved' && (
                  <div className="mt-6 pt-6 border-t border-white/10">
                    <div className="flex justify-between items-center mb-4">
                      <h4 className="m-0">Update Progress ({activeQuarter})</h4>
                      {!isEditable && (
                        <span className="badge warning">Read Only (Not Current Window)</span>
                      )}
                    </div>
                    <div className="grid-cards" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
                      <div>
                        <label className="text-muted text-sm block mb-2">Actual Achievement</label>
                        <input 
                          type="text" 
                          className="glass-input" 
                          placeholder={`Enter ${goal.uom} value`}
                          value={currentQProgress.achievement}
                          onChange={(e) => handleProgressUpdate(goal.id, 'achievement', e.target.value)}
                          disabled={!isEditable}
                        />
                      </div>
                      
                      <div>
                        <label className="text-muted text-sm block mb-2">Status</label>
                        <select 
                          className="glass-input"
                          value={currentQProgress.status}
                          onChange={(e) => handleProgressUpdate(goal.id, 'status', e.target.value)}
                          disabled={!isEditable}
                        >
                          <option value="Not Started">Not Started</option>
                          <option value="On Track">On Track</option>
                          <option value="Completed">Completed</option>
                        </select>
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="flex-1">
                          <div className="flex justify-between text-sm mb-2">
                            <span className="text-muted">Score</span>
                            <span className="font-semibold">{Math.round(score)}%</span>
                          </div>
                          <div className="progress-bg">
                            <div className="progress-fill" style={{ width: `${Math.min(100, score)}%` }}></div>
                          </div>
                        </div>
                        {getStatusIcon(currentQProgress.status)}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MyGoals;

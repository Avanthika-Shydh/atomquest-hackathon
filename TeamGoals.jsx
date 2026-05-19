import React, { useState } from 'react';
import { Check, X, MessageSquare } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const TeamGoals = () => {
  const { getTeamGoals, users, updateGoal, getCurrentWindow } = useAppContext();
  const goals = getTeamGoals();
  
  const currentWindow = getCurrentWindow();
  const defaultQuarter = currentWindow === 'Phase 1' ? 'Q1' : currentWindow;
  const [activeQuarter, setActiveQuarter] = useState(defaultQuarter);
  const [editingComment, setEditingComment] = useState(null);
  
  const isEditable = activeQuarter === currentWindow;

  // Group goals by user
  const goalsByUser = goals.reduce((acc, goal) => {
    if (!acc[goal.userId]) acc[goal.userId] = [];
    acc[goal.userId].push(goal);
    return acc;
  }, {});

  const handleApprove = (goalId) => {
    updateGoal(goalId, { status: 'Approved' });
  };

  const handleReturn = (goalId) => {
    updateGoal(goalId, { status: 'Returned' });
  };

  const handleCommentUpdate = (goalId, comment) => {
    const goal = goals.find(g => g.id === goalId);
    const currentProgress = goal.progress[activeQuarter] || {};
    updateGoal(goalId, {
      progress: {
        ...goal.progress,
        [activeQuarter]: { ...currentProgress, comment }
      }
    });
    setEditingComment(null);
  };

  return (
    <div className="animate-fade-in">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1>Team Goals</h1>
          <p className="text-muted">Review, approve, and check-in on your team's objectives.</p>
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

      {Object.keys(goalsByUser).length === 0 ? (
        <div className="card glass-panel text-center py-12">
          <h3 className="text-muted">No team goals to display</h3>
        </div>
      ) : (
        <div className="flex-col gap-8">
          {Object.entries(goalsByUser).map(([userId, userGoals]) => {
            const user = users.find(u => u.id === userId);
            const isPendingApproval = userGoals.some(g => g.status === 'Submitted');

            return (
              <div key={userId} className="card glass-panel border border-white/10">
                <div className="flex justify-between items-center mb-6 pb-4 border-b border-white/5">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center text-xl font-bold text-primary">
                      {user?.name.charAt(0)}
                    </div>
                    <div>
                      <h3 style={{ margin: 0 }}>{user?.name}</h3>
                      <p className="text-muted text-sm m-0">{user?.role}</p>
                    </div>
                  </div>
                  {isPendingApproval && (
                    <span className="badge warning">Needs Approval</span>
                  )}
                </div>

                <div className="table-container">
                  <table>
                    <thead>
                      <tr>
                        <th>Goal Title</th>
                        <th>Target (UoM)</th>
                        <th>Weight</th>
                        <th>Status</th>
                        <th>{activeQuarter} Achievement</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {userGoals.map(goal => {
                        const progress = goal.progress[activeQuarter] || {};
                        const isEditingComment = editingComment === goal.id;

                        return (
                          <tr key={goal.id}>
                            <td style={{ maxWidth: '250px' }}>
                              <p className="font-medium mb-1" style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{goal.title}</p>
                              <span className="text-xs text-muted">{goal.thrustArea}</span>
                            </td>
                            <td>
                              {goal.status === 'Submitted' && !goal.isShared ? (
                                <input 
                                  type={goal.uom === 'Timeline' ? 'date' : 'text'}
                                  className="glass-input text-sm py-1"
                                  value={goal.target}
                                  onChange={(e) => updateGoal(goal.id, { target: e.target.value })}
                                  style={{ width: '100px' }}
                                />
                              ) : (
                                <span>{goal.target} {goal.uom !== 'Timeline' && goal.uom !== 'Zero' ? goal.uom : ''}</span>
                              )}
                            </td>
                            <td>
                              {goal.status === 'Submitted' ? (
                                <input 
                                  type="number"
                                  className="glass-input text-sm py-1"
                                  value={goal.weightage}
                                  onChange={(e) => updateGoal(goal.id, { weightage: Number(e.target.value) })}
                                  style={{ width: '70px' }}
                                />
                              ) : (
                                <span>{goal.weightage}%</span>
                              )}
                            </td>
                            <td>
                              <span className={`badge ${goal.status === 'Approved' ? 'success' : goal.status === 'Submitted' ? 'warning' : 'info'}`}>
                                {goal.status}
                              </span>
                            </td>
                            <td>
                              {goal.status === 'Approved' ? (
                                <div className="text-sm">
                                  <span className="block mb-1">{progress.achievement || '-'}</span>
                                  <span className={`badge ${progress.status === 'Completed' ? 'success' : progress.status === 'On Track' ? 'warning' : 'info'}`}>
                                    {progress.status || 'Not Started'}
                                  </span>
                                </div>
                              ) : (
                                <span className="text-muted text-sm">-</span>
                              )}
                            </td>
                            <td>
                              {goal.status === 'Submitted' ? (
                                <div className="flex gap-2">
                                  <button className="glass-button success" style={{ padding: '0.4rem' }} onClick={() => handleApprove(goal.id)}>
                                    <Check size={16} />
                                  </button>
                                  <button className="glass-button danger" style={{ padding: '0.4rem' }} onClick={() => handleReturn(goal.id)}>
                                    <X size={16} />
                                  </button>
                                </div>
                              ) : goal.status === 'Approved' ? (
                                <div>
                                  {isEditingComment ? (
                                    <div className="flex gap-2">
                                      <input 
                                        type="text" 
                                        className="glass-input text-sm py-1" 
                                        defaultValue={progress.comment || ''}
                                        onBlur={(e) => handleCommentUpdate(goal.id, e.target.value)}
                                        onKeyDown={(e) => e.key === 'Enter' && handleCommentUpdate(goal.id, e.target.value)}
                                        autoFocus
                                      />
                                    </div>
                                  ) : (
                                    isEditable && (
                                      <button 
                                        className="glass-button secondary text-sm" 
                                        style={{ padding: '0.4rem 0.8rem' }}
                                        onClick={() => setEditingComment(goal.id)}
                                      >
                                        <MessageSquare size={14} /> 
                                        {progress.comment ? 'Edit Comment' : 'Add Check-in'}
                                      </button>
                                    )
                                  )}
                                  {!isEditable && !isEditingComment && (
                                    <span className="text-xs text-muted">{progress.comment ? progress.comment : 'No comment'}</span>
                                  )}
                                </div>
                              ) : null}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default TeamGoals;

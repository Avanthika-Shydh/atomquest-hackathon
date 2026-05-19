import React, { createContext, useState, useContext, useEffect } from 'react';

const AppContext = createContext();

const MOCK_USERS = [
  { id: 'emp1', name: 'Alex Worker', role: 'Employee', managerId: 'mgr1' },
  { id: 'emp2', name: 'Sam Intern', role: 'Employee', managerId: 'mgr1' },
  { id: 'mgr1', name: 'Sarah Lead', role: 'Manager', managerId: 'admin1' },
  { id: 'admin1', name: 'Admin User', role: 'Admin', managerId: null },
];

export const UOM_TYPES = ['Min (Numeric/%)', 'Max (Numeric/%)', 'Timeline', 'Zero'];
export const THRUST_AREAS = ['Sales', 'Customer Success', 'Engineering', 'Marketing', 'Operations', 'Finance', 'HR'];

const INITIAL_GOALS = [
  {
    id: 'g1',
    userId: 'emp1',
    thrustArea: 'Sales',
    title: 'Increase Q1 Revenue',
    description: 'Boost overall revenue in the region.',
    uom: 'Min (Numeric/%)',
    target: 100000,
    weightage: 40,
    status: 'Approved',
    progress: { Q1: { achievement: 25000, status: 'On Track', comment: 'Good start' } }
  },
  {
    id: 'g2',
    userId: 'emp1',
    thrustArea: 'Customer Success',
    title: 'Reduce Churn Rate',
    description: 'Keep churn below 5%',
    uom: 'Max (Numeric/%)',
    target: 5,
    weightage: 60,
    status: 'Approved',
    progress: {}
  }
];

export const AppProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(MOCK_USERS[0]);
  const [goals, setGoals] = useState(() => {
    const saved = localStorage.getItem('atomquest_goals');
    return saved ? JSON.parse(saved) : INITIAL_GOALS;
  });
  const [auditLogs, setAuditLogs] = useState(() => {
    const saved = localStorage.getItem('atomquest_audit');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('atomquest_goals', JSON.stringify(goals));
  }, [goals]);

  useEffect(() => {
    localStorage.setItem('atomquest_audit', JSON.stringify(auditLogs));
  }, [auditLogs]);

  const addAuditLog = (action, details) => {
    setAuditLogs(prev => [{ id: Date.now(), timestamp: new Date().toISOString(), user: currentUser.name, action, details }, ...prev]);
  };

  const switchUser = (userId) => {
    const user = MOCK_USERS.find(u => u.id === userId);
    if (user) setCurrentUser(user);
  };

  const addGoal = (goal) => {
    setGoals([...goals, { ...goal, id: Date.now().toString(), status: 'Draft', progress: {}, isShared: false }]);
  };

  const updateGoal = (id, updates) => {
    setGoals(prev => prev.map(g => {
      if (g.id === id) {
        if (g.status === 'Approved') {
          addAuditLog('Goal Updated', `Goal ID ${id} was updated. Details: ${JSON.stringify(updates)}`);
        }
        return { ...g, ...updates };
      }
      return g;
    }));
  };

  const deleteGoal = (id) => {
    setGoals(goals.filter(g => g.id !== id));
  };

  const submitGoals = (userId) => {
    setGoals(goals.map(g => g.userId === userId && g.status === 'Draft' ? { ...g, status: 'Submitted' } : g));
  };

  const getMyGoals = () => goals.filter(g => g.userId === currentUser.id);

  const getTeamGoals = () => {
    const teamMembers = MOCK_USERS.filter(u => u.managerId === currentUser.id).map(u => u.id);
    return goals.filter(g => teamMembers.includes(g.userId));
  };

  const pushSharedGoal = (thrustArea, title, description, uom, target, userIds) => {
    const newGoals = userIds.map(userId => ({
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      userId,
      thrustArea,
      title,
      description,
      uom,
      target,
      weightage: 10,
      status: 'Draft',
      progress: {},
      isShared: true
    }));
    setGoals([...goals, ...newGoals]);
    addAuditLog('Shared Goal Pushed', `Pushed KPI "${title}" to ${userIds.length} users.`);
  };

  const calculateScore = (goal, quarter) => {
    if (!goal.progress[quarter] || goal.progress[quarter].achievement === undefined || goal.progress[quarter].achievement === '') return 0;
    
    const achievement = goal.progress[quarter].achievement;

    if (goal.uom === 'Min (Numeric/%)') {
      const t = parseFloat(goal.target);
      const a = parseFloat(achievement);
      if(isNaN(t) || isNaN(a) || t === 0) return 0;
      return Math.min(100, (a / t) * 100);
    } else if (goal.uom === 'Max (Numeric/%)') {
      const t = parseFloat(goal.target);
      const a = parseFloat(achievement);
      if(isNaN(t) || isNaN(a) || a === 0) return 0;
      return Math.min(100, (t / a) * 100);
    } else if (goal.uom === 'Zero') {
      return parseFloat(achievement) === 0 ? 100 : 0;
    } else if (goal.uom === 'Timeline') {
      const targetDate = new Date(goal.target);
      const achieveDate = new Date(achievement);
      return achieveDate <= targetDate ? 100 : 0;
    }
    return 0;
  };

  const getCurrentWindow = () => {
    const month = new Date().getMonth(); // 0 = Jan, 11 = Dec
    if (month >= 4 && month <= 5) return 'Phase 1'; // May, June
    if (month === 6 || month === 7 || month === 8) return 'Q1'; // July, Aug, Sep
    if (month === 9 || month === 10 || month === 11) return 'Q2'; // Oct, Nov, Dec
    if (month === 0 || month === 1) return 'Q3'; // Jan, Feb
    if (month === 2 || month === 3) return 'Q4'; // March, April
    return 'Phase 1';
  };

  return (
    <AppContext.Provider value={{
      currentUser,
      users: MOCK_USERS,
      switchUser,
      goals,
      auditLogs,
      addGoal,
      updateGoal,
      deleteGoal,
      submitGoals,
      getMyGoals,
      getTeamGoals,
      calculateScore,
      pushSharedGoal,
      getCurrentWindow
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);

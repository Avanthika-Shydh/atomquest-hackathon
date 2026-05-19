import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Target, TrendingUp, CheckCircle } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const data = [
  { name: 'Jan', achievement: 4000, target: 2400 },
  { name: 'Feb', achievement: 3000, target: 1398 },
  { name: 'Mar', achievement: 2000, target: 9800 },
  { name: 'Apr', achievement: 2780, target: 3908 },
  { name: 'May', achievement: 1890, target: 4800 },
  { name: 'Jun', achievement: 2390, target: 3800 },
];

const Dashboard = () => {
  const { currentUser, getMyGoals, getTeamGoals, calculateScore, getCurrentWindow, auditLogs } = useAppContext();
  
  const relevantGoals = currentUser.role === 'Employee' ? getMyGoals() : getTeamGoals();
  const approvedGoals = relevantGoals.filter(g => g.status === 'Approved');
  const currentWindow = getCurrentWindow();
  
  let totalScore = 0;
  approvedGoals.forEach(g => {
    totalScore += calculateScore(g, currentWindow === 'Phase 1' ? 'Q1' : currentWindow);
  });
  const avgCompletion = approvedGoals.length > 0 ? Math.round(totalScore / approvedGoals.length) : 0;

  const handleExport = () => {
    let csv = "Employee,Thrust Area,Goal Title,Status,UoM,Target,Achievement,Score\n";
    relevantGoals.forEach(g => {
      const q = currentWindow === 'Phase 1' ? 'Q1' : currentWindow;
      const progress = g.progress[q] || {};
      const score = calculateScore(g, q);
      csv += `${g.userId},${g.thrustArea},"${g.title}",${g.status},${g.uom},${g.target},${progress.achievement || ''},${score}\n`;
    });
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.setAttribute('hidden', '');
    a.setAttribute('href', url);
    a.setAttribute('download', 'goal_report.csv');
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };
  
  return (
    <div className="animate-fade-in">
      <div className="flex justify-between items-center mb-6">
        <h1>Overview Dashboard</h1>
        <button className="glass-button" onClick={handleExport}>Export Report</button>
      </div>

      <div className="grid-cards mb-8">
        <div className="card glass-panel">
          <div className="flex items-center justify-between">
            <h3 className="text-muted m-0">Total Goals</h3>
            <div className="p-2 rounded-lg bg-blue-500/20 text-blue-400">
              <Target size={24} />
            </div>
          </div>
          <h2 style={{ fontSize: '2rem', margin: '0.5rem 0' }}>{relevantGoals.length}</h2>
          <p className="text-muted text-sm"><span className="text-success">Current Cycle</span></p>
        </div>

        <div className="card glass-panel">
          <div className="flex items-center justify-between">
            <h3 className="text-muted m-0">Approved</h3>
            <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400">
              <CheckCircle size={24} />
            </div>
          </div>
          <h2 style={{ fontSize: '2rem', margin: '0.5rem 0' }}>{approvedGoals.length}</h2>
          <p className="text-muted text-sm">Goals ready for tracking</p>
        </div>

        <div className="card glass-panel">
          <div className="flex items-center justify-between">
            <h3 className="text-muted m-0">Avg Completion</h3>
            <div className="p-2 rounded-lg bg-purple-500/20 text-purple-400">
              <TrendingUp size={24} />
            </div>
          </div>
          <h2 style={{ fontSize: '2rem', margin: '0.5rem 0' }}>{avgCompletion}%</h2>
          <p className="text-muted text-sm"><span className="text-success">Current Window: {currentWindow}</span></p>
        </div>
      </div>

      <div className="grid-cards">
        <div className="card glass-panel" style={{ gridColumn: 'span 2' }}>
          <h3>Performance Trend</h3>
          <div style={{ height: '300px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorAchieve" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorTarget" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px' }}
                  itemStyle={{ color: '#f8fafc' }}
                />
                <Area type="monotone" dataKey="target" stroke="#8b5cf6" fillOpacity={1} fill="url(#colorTarget)" />
                <Area type="monotone" dataKey="achievement" stroke="#3b82f6" fillOpacity={1} fill="url(#colorAchieve)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card glass-panel">
          <h3>Recent Activity (Audit Trail)</h3>
          <div className="flex-col gap-4 mt-4" style={{ maxHeight: '300px', overflowY: 'auto' }}>
            {auditLogs.slice(0, 10).map((act, i) => (
              <div key={i} className="flex gap-4 items-start pb-4" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <div className="w-2 h-2 rounded-full bg-primary mt-2"></div>
                <div>
                  <p style={{ margin: 0 }}>{act.action} - <span className="text-xs text-muted">{act.details}</span></p>
                  <span className="text-muted text-sm">{act.user} • {new Date(act.timestamp).toLocaleString()}</span>
                </div>
              </div>
            ))}
            {auditLogs.length === 0 && <p className="text-muted text-sm">No recent activity.</p>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

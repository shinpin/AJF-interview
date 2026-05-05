import React, { useEffect, useState } from 'react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function Dashboard() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:3001/api/interviews')
      .then(res => res.json())
      .then(data => {
        setData(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <div style={{ textAlign: 'center', padding: '3rem' }}>載入中...</div>;

  const COLORS = ['#10b981', '#f59e0b', '#ef4444']; // 已啟用, 部分啟用, 未啟用

  // Process data for charts
  const getStatusCounts = (field: string) => {
    const counts = { '已啟用': 0, '部分啟用': 0, '未啟用': 0 };
    data.forEach(item => {
      if (counts[item[field]] !== undefined) {
        counts[item[field]]++;
      }
    });
    return [
      { name: '已啟用', value: counts['已啟用'] },
      { name: '部分啟用', value: counts['部分啟用'] },
      { name: '未啟用', value: counts['未啟用'] }
    ];
  };

  const getRoleStatusData = () => {
    const roles: Record<string, any> = {};
    data.forEach(item => {
      if (!roles[item.role]) {
        roles[item.role] = { name: item.role, '已啟用': 0, '部分啟用': 0, '未啟用': 0 };
      }
      roles[item.role][item.ajf_a_status]++;
    });
    return Object.values(roles);
  };

  const aStatusData = getStatusCounts('ajf_a_status');
  const jStatusData = getStatusCounts('ajf_j_status');
  const fStatusData = getStatusCounts('ajf_f_status');
  const roleData = getRoleStatusData();

  return (
    <div>
      <h1 className="section-title">數據分析儀表板</h1>
      
      <div className="dashboard-grid" style={{ marginBottom: '2rem' }}>
        <div className="glass-panel stat-card">
          <div className="stat-value">{data.length}</div>
          <div className="stat-label">總訪談人數</div>
        </div>
        <div className="glass-panel stat-card">
          <div className="stat-value">
            {data.length ? (data.reduce((acc, curr) => acc + curr.experienceYears, 0) / data.length).toFixed(1) : 0}
          </div>
          <div className="stat-label">平均年資 (年)</div>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="glass-panel">
          <h2 style={{ marginBottom: '1rem' }}>Awareness (感知覺醒) 狀態分佈</h2>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={aStatusData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                  {aStatusData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-panel">
          <h2 style={{ marginBottom: '1rem' }}>Judgment (判斷結構化) 狀態分佈</h2>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={jStatusData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                  {jStatusData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-panel">
          <h2 style={{ marginBottom: '1rem' }}>Functional (職能重定位) 狀態分佈</h2>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={fStatusData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                  {fStatusData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-panel" style={{ gridColumn: '1 / -1' }}>
          <h2 style={{ marginBottom: '1rem' }}>職能別 Awareness 狀態交叉分析</h2>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={roleData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none' }} />
                <Legend />
                <Bar dataKey="已啟用" stackId="a" fill="#10b981" />
                <Bar dataKey="部分啟用" stackId="a" fill="#f59e0b" />
                <Bar dataKey="未啟用" stackId="a" fill="#ef4444" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

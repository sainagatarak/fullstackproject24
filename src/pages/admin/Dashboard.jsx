import StatCard from '../../components/StatCard';
import { engagementStats, scheduledSessions } from '../../data';
import './Dashboard.css';

export default function Dashboard() {
    const stats = engagementStats;
    const recentSessions = scheduledSessions.slice(0, 5);

    const maxActivity = Math.max(...stats.monthlyActivity.map((m) => m.users));

    return (
        <div className="page">
            <div className="container">
                <div className="page-header animate-fade-in-up">
                    <h1 className="section-title">
                        Admin <span className="text-gradient">Dashboard</span>
                    </h1>
                    <p className="section-subtitle">
                        Overview of platform engagement, user activity, and session statistics.
                    </p>
                </div>

                {/* Stat Cards */}
                <div className="grid-4 dashboard-stats animate-fade-in-up stagger-1">
                    <StatCard icon="👥" value={stats.totalUsers.toLocaleString()} label="Total Users" trend={stats.userGrowth} color="blue" />
                    <StatCard icon="📅" value={stats.totalSessions.toLocaleString()} label="Sessions" trend={stats.sessionGrowth} color="purple" />
                    <StatCard icon="📚" value={stats.totalResources} label="Resources" trend={stats.resourceGrowth} color="emerald" />
                    <StatCard icon="⭐" value={stats.satisfactionRate} label="Satisfaction" color="amber" />
                </div>

                <div className="dashboard-grid">
                    {/* Activity Chart */}
                    <div className="glass-card animate-fade-in-up stagger-2">
                        <h3 className="dashboard-card-title">📊 Monthly Activity</h3>
                        <div className="chart">
                            {stats.monthlyActivity.map((m) => (
                                <div key={m.month} className="chart-bar-group">
                                    <div className="chart-bars">
                                        <div
                                            className="chart-bar chart-bar-users"
                                            style={{ height: `${(m.users / maxActivity) * 100}%` }}
                                        >
                                            <span className="chart-bar-tooltip">{m.users}</span>
                                        </div>
                                        <div
                                            className="chart-bar chart-bar-sessions"
                                            style={{ height: `${(m.sessions / maxActivity) * 100}%` }}
                                        >
                                            <span className="chart-bar-tooltip">{m.sessions}</span>
                                        </div>
                                    </div>
                                    <span className="chart-label">{m.month}</span>
                                </div>
                            ))}
                        </div>
                        <div className="chart-legend">
                            <span className="legend-item"><span className="legend-dot legend-users"></span> Users</span>
                            <span className="legend-item"><span className="legend-dot legend-sessions"></span> Sessions</span>
                        </div>
                    </div>

                    {/* Top Categories */}
                    <div className="glass-card animate-fade-in-up stagger-3">
                        <h3 className="dashboard-card-title">🏆 Top Categories</h3>
                        <div className="category-list">
                            {stats.topCategories.map((cat) => (
                                <div key={cat.name} className="category-item">
                                    <div className="category-info">
                                        <span className="category-name">{cat.name}</span>
                                        <span className="category-percent">{cat.percentage}%</span>
                                    </div>
                                    <div className="category-bar-bg">
                                        <div
                                            className="category-bar-fill"
                                            style={{ width: `${cat.percentage}%` }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Recent Sessions */}
                <div className="section animate-fade-in-up stagger-4">
                    <h3 className="dashboard-card-title">📅 Recent Sessions</h3>
                    <div className="table-wrapper">
                        <table className="table">
                            <thead>
                                <tr>
                                    <th>Student</th>
                                    <th>Counselor</th>
                                    <th>Date</th>
                                    <th>Time</th>
                                    <th>Topic</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {recentSessions.map((session) => (
                                    <tr key={session.id}>
                                        <td>{session.studentName}</td>
                                        <td>{session.counselorName}</td>
                                        <td>{session.date}</td>
                                        <td>{session.time}</td>
                                        <td>{session.topic}</td>
                                        <td>
                                            <span className={`badge ${session.status === 'completed' ? 'badge-emerald' : 'badge-amber'}`}>
                                                {session.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}

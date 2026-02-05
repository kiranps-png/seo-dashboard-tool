import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { ArrowUp, ArrowDown, Activity, Globe, Users, DollarSign } from 'lucide-react';
import Card from '../components/Card';
import { useDomain } from '../context/DomainContext';
import { getMockData } from '../services/mockData';
import './Dashboard.css';

const Dashboard = () => {
    const { domain } = useDomain();
    const data = getMockData(domain);
    const { overview, trafficHistory, keywordDist, siteAudit } = data;

    return (
        <div className="dashboard-container">
            <div className="dashboard-header">
                <h1>Dashboard Overview: {domain}</h1>
                <div className="date-range-picker">Last 30 Days</div>
            </div>

            <div className="metrics-grid">
                <Card className="metric-card">
                    <div className="metric-icon" style={{ background: 'rgba(255, 100, 45, 0.1)', color: 'var(--color-primary)' }}>
                        <Activity size={24} />
                    </div>
                    <div className="metric-info">
                        <h3>Authority Score</h3>
                        <div className="metric-value">{overview.authorityScore}</div>
                        <div className={`metric-change ${overview.authorityChange >= 0 ? 'positive' : 'negative'}`}>
                            {overview.authorityChange >= 0 ? <ArrowUp size={16} /> : <ArrowDown size={16} />}
                            {Math.abs(overview.authorityChange)}%
                        </div>
                    </div>
                </Card>

                <Card className="metric-card">
                    <div className="metric-icon" style={{ background: 'rgba(0, 153, 255, 0.1)', color: 'var(--status-info)' }}>
                        <Globe size={24} />
                    </div>
                    <div className="metric-info">
                        <h3>Organic Traffic</h3>
                        <div className="metric-value">{overview.organicTraffic}</div>
                        <div className={`metric-change ${overview.organicChange >= 0 ? 'positive' : 'negative'}`}>
                            {overview.organicChange >= 0 ? <ArrowUp size={16} /> : <ArrowDown size={16} />}
                            {Math.abs(overview.organicChange)}%
                        </div>
                    </div>
                </Card>

                <Card className="metric-card">
                    <div className="metric-icon" style={{ background: 'rgba(0, 196, 140, 0.1)', color: 'var(--status-success)' }}>
                        <DollarSign size={24} />
                    </div>
                    <div className="metric-info">
                        <h3>Paid Traffic</h3>
                        <div className="metric-value">{overview.paidTraffic}</div>
                        <div className={`metric-change ${overview.paidChange >= 0 ? 'positive' : 'negative'}`}>
                            {overview.paidChange >= 0 ? <ArrowUp size={16} /> : <ArrowDown size={16} />}
                            {Math.abs(overview.paidChange)}%
                        </div>
                    </div>
                </Card>

                <Card className="metric-card">
                    <div className="metric-icon" style={{ background: 'rgba(255, 162, 52, 0.1)', color: 'var(--status-warning)' }}>
                        <Users size={24} />
                    </div>
                    <div className="metric-info">
                        <h3>Backlinks</h3>
                        <div className="metric-value">{overview.backlinks}</div>
                        <div className={`metric-change ${overview.backlinksChange >= 0 ? 'positive' : 'negative'}`}>
                            {overview.backlinksChange >= 0 ? <ArrowUp size={16} /> : <ArrowDown size={16} />} {Math.abs(overview.backlinksChange)}%
                        </div>
                    </div>
                </Card>
            </div>

            <div className="charts-grid">
                <Card title="Traffic Overview" className="chart-card large">
                    <div style={{ width: '100%', height: 300 }}>
                        <ResponsiveContainer>
                            <AreaChart data={trafficHistory}>
                                <defs>
                                    <linearGradient id="colorOrganic" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="colorPaid" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="var(--color-secondary)" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="var(--color-secondary)" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" vertical={false} />
                                <XAxis dataKey="name" stroke="var(--text-muted)" />
                                <YAxis stroke="var(--text-muted)" />
                                <Tooltip
                                    contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                                />
                                <Area type="monotone" dataKey="organic" stroke="var(--color-primary)" fillOpacity={1} fill="url(#colorOrganic)" name="Organic" />
                                <Area type="monotone" dataKey="paid" stroke="var(--color-secondary)" fillOpacity={1} fill="url(#colorPaid)" name="Paid" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </Card>

                <Card title="Keyword Distribution" className="chart-card">
                    <div style={{ width: '100%', height: 300 }}>
                        <ResponsiveContainer>
                            <BarChart data={keywordDist} layout="vertical">
                                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" horizontal={true} vertical={false} />
                                <XAxis type="number" stroke="var(--text-muted)" />
                                <YAxis dataKey="name" type="category" stroke="var(--text-muted)" width={80} />
                                <Tooltip
                                    cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                                    contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                                />
                                <Bar dataKey="count" fill="var(--color-primary)" radius={[0, 4, 4, 0]} barSize={20} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </Card>
            </div>

            <div className="site-health-section">
                <Card title="Site Health" className="health-card">
                    <div className="health-score-container">
                        <div className="health-circle">
                            <span className="score">{siteAudit.healthScore}%</span>
                            <span className="label">Health</span>
                        </div>
                        <div className="health-stats">
                            <div className="stat-item error">
                                <span className="count">{siteAudit.errors}</span>
                                <span className="label">Errors</span>
                            </div>
                            <div className="stat-item warning">
                                <span className="count">{siteAudit.warnings}</span>
                                <span className="label">Warnings</span>
                            </div>
                            <div className="stat-item notice">
                                <span className="count">{siteAudit.notices}</span>
                                <span className="label">Notices</span>
                            </div>
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default Dashboard;

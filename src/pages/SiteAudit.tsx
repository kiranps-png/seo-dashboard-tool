import { AlertCircle, AlertTriangle, Info } from 'lucide-react';
import Card from '../components/Card';
import { useDomain } from '../context/DomainContext';
import { getMockData } from '../services/mockData';
import './SiteAudit.css';

const SiteAudit = () => {
    const { domain } = useDomain();
    const data = getMockData(domain);
    const { siteAudit } = data;

    return (
        <div className="audit-container">
            <div className="audit-header">
                <h1>Site Audit: {domain}</h1>
                <button className="primary-btn">Rerun Audit</button>
            </div>

            <div className="audit-overview">
                <Card className="health-gauge-card">
                    <div className="gauge-wrapper">
                        <div className="gauge-score">
                            <span className="score-value">{siteAudit.healthScore}%</span>
                            <span className="score-label">
                                {siteAudit.healthScore > 90 ? 'Excellent' : siteAudit.healthScore > 70 ? 'Good' : 'Poor'}
                            </span>
                        </div>
                        {/* Simple SVG Gauge for visual appeal */}
                        <svg viewBox="0 0 36 36" className="circular-chart">
                            <path className="circle-bg"
                                d="M18 2.0845
                   a 15.9155 15.9155 0 0 1 0 31.831
                   a 15.9155 15.9155 0 0 1 0 -31.831"
                            />
                            <path className="circle"
                                strokeDasharray={`${siteAudit.healthScore}, 100`}
                                d="M18 2.0845
                   a 15.9155 15.9155 0 0 1 0 31.831
                   a 15.9155 15.9155 0 0 1 0 -31.831"
                            />
                        </svg>
                    </div>
                    <div className="crawl-info">
                        <p>Crawled {siteAudit.crawledPages} pages</p>
                        <p className="last-update">Last update: Just now</p>
                    </div>
                </Card>

                <Card className="issues-summary-card">
                    <div className="issue-stat">
                        <span className="stat-count error">{siteAudit.errors}</span>
                        <span className="stat-label">Errors</span>
                        <div className="progress-bar">
                            <div className="fill error" style={{ width: `${Math.min((siteAudit.errors / 200) * 100, 100)}%` }}></div>
                        </div>
                    </div>
                    <div className="issue-stat">
                        <span className="stat-count warning">{siteAudit.warnings}</span>
                        <span className="stat-label">Warnings</span>
                        <div className="progress-bar">
                            <div className="fill warning" style={{ width: `${Math.min((siteAudit.warnings / 500) * 100, 100)}%` }}></div>
                        </div>
                    </div>
                    <div className="issue-stat">
                        <span className="stat-count notice">{siteAudit.notices}</span>
                        <span className="stat-label">Notices</span>
                        <div className="progress-bar">
                            <div className="fill notice" style={{ width: `${Math.min((siteAudit.notices / 1000) * 100, 100)}%` }}></div>
                        </div>
                    </div>
                </Card>
            </div>

            <Card title="Top Issues" className="issues-list-card">
                <div className="issues-list">
                    {siteAudit.topIssues.map((issue, index) => (
                        <div key={index} className="issue-item">
                            <div className={`issue-icon ${issue.type}`}>
                                {issue.type === 'error' && <AlertCircle size={20} />}
                                {issue.type === 'warning' && <AlertTriangle size={20} />}
                                {issue.type === 'notice' && <Info size={20} />}
                            </div>
                            <div className="issue-details">
                                <div className="issue-main">
                                    <h4>{issue.label}</h4>
                                    <span className="issue-count">{issue.count} pages</span>
                                </div>
                                <p className="issue-desc">{issue.description}</p>
                            </div>
                            <button className="fix-btn">Why and how to fix</button>
                        </div>
                    ))}
                </div>
            </Card>
        </div>
    );
};

export default SiteAudit;

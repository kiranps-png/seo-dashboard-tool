import { ArrowUp, ArrowDown, Copy } from 'lucide-react';
import Card from '../components/Card';
import { useDomain } from '../context/DomainContext';
import { getMockData } from '../services/mockData';
import './Ads.css';

const Ads = () => {
    const { domain } = useDomain();
    const data = getMockData(domain);
    const { ads } = data;

    return (
        <div className="ads-container">
            <div className="page-header">
                <h1>Advertising Research: {domain}</h1>
                <div className="header-controls">
                    <button className="primary-btn">Create Ad Campaign</button>
                </div>
            </div>

            <div className="stats-summary">
                <Card className="summary-card">
                    <span className="label">Paid Keywords</span>
                    <span className="value">{ads.keywordsCount}</span>
                    <span className="trend positive"><ArrowUp size={14} /> 12</span>
                </Card>
                <Card className="summary-card">
                    <span className="label">Est. Traffic</span>
                    <span className="value">{ads.trafficEst}</span>
                    <span className="trend negative"><ArrowDown size={14} /> 5.1%</span>
                </Card>
                <Card className="summary-card">
                    <span className="label">Traffic Cost</span>
                    <span className="value">{ads.costEst}</span>
                    <span className="trend positive"><ArrowUp size={14} /> 3.2%</span>
                </Card>
            </div>

            <div className="ads-grid">
                <Card title="Top Ad Copies" className="ad-copies-card">
                    <div className="ad-copies-list">
                        {ads.copies.map((ad, index) => (
                            <div key={index} className="ad-item">
                                <div className="ad-preview">
                                    <h4 className="ad-title">{ad.title}</h4>
                                    <div className="ad-url-row">
                                        <span className="ad-badge">Ad</span>
                                        <span className="ad-url">{ad.url}</span>
                                    </div>
                                    <p className="ad-desc">Compare the best tools for your business. Start your free trial today. Audit your site, track keywords, and analyze competitors.</p>
                                </div>
                                <div className="ad-metrics">
                                    <div className="metric">
                                        <span className="m-label">Keywords</span>
                                        <span className="m-value">{ad.keywords}</span>
                                    </div>
                                    <div className="metric">
                                        <span className="m-label">Avg. CPC</span>
                                        <span className="m-value">{ad.cpc}</span>
                                    </div>
                                    <button className="icon-btn-sm"><Copy size={16} /></button>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>

                <Card title="Top Paid Keywords" className="ppc-table-card">
                    <div className="table-responsive">
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th>Keyword</th>
                                    <th>Volume</th>
                                    <th>CPC</th>
                                    <th>Comp.</th>
                                </tr>
                            </thead>
                            <tbody>
                                {ads.ppcKeywords.map((kw, index) => (
                                    <tr key={index}>
                                        <td>{kw.keyword}</td>
                                        <td>{kw.volume}</td>
                                        <td>{kw.cpc}</td>
                                        <td>
                                            <div className="comp-bar-container">
                                                <div className="comp-bar" style={{ width: `${kw.competition * 100}%`, backgroundColor: kw.competition > 0.9 ? 'var(--status-error)' : 'var(--status-warning)' }}></div>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <div className="card-footer-link">
                        <a href="#">View all {ads.keywordsCount} keywords</a>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default Ads;

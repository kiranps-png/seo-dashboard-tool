import { ArrowUp, ArrowDown, Search, Filter, Download } from 'lucide-react';
import Card from '../components/Card';
import { useDomain } from '../context/DomainContext';
import { getMockData } from '../services/mockData';
import './OrganicResearch.css';

const OrganicResearch = () => {
    const { domain } = useDomain();
    const data = getMockData(domain);
    const { overview, organicKeywords } = data;

    return (
        <div className="organic-container">
            <div className="page-header">
                <h1>Organic Research: {domain}</h1>
                <div className="header-controls">
                    <button className="secondary-btn"><Download size={16} /> Export</button>
                </div>
            </div>

            <div className="stats-summary">
                <Card className="summary-card">
                    <span className="label">Keywords</span>
                    <span className="value">{organicKeywords.length * 12}</span>
                    <span className="trend positive"><ArrowUp size={14} /> 125</span>
                </Card>
                <Card className="summary-card">
                    <span className="label">Traffic</span>
                    <span className="value">{overview.organicTraffic}</span>
                    <span className="trend positive"><ArrowUp size={14} /> 12%</span>
                </Card>
                <Card className="summary-card">
                    <span className="label">Traffic Cost</span>
                    <span className="value">$452K</span>
                    <span className="trend negative"><ArrowDown size={14} /> 2.1%</span>
                </Card>
                <Card className="summary-card">
                    <span className="label">Branded Traffic</span>
                    <span className="value">12%</span>
                </Card>
            </div>

            <Card className="keywords-table-card" title="Top Organic Keywords">
                <div className="table-actions">
                    <div className="search-filter">
                        <Search size={16} className="table-search-icon" />
                        <input type="text" placeholder="Filter by keyword..." />
                    </div>
                    <button className="filter-btn"><Filter size={16} /> Advanced Filters</button>
                </div>

                <div className="table-responsive">
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Keyword</th>
                                <th>Position</th>
                                <th>Volume</th>
                                <th>KD %</th>
                                <th>CPC</th>
                                <th>Traffic</th>
                            </tr>
                        </thead>
                        <tbody>
                            {organicKeywords.map((kw, index) => (
                                <tr key={index}>
                                    <td className="keyword-cell">{kw.keyword}</td>
                                    <td>
                                        <div className="position-cell">
                                            <span className="pos-value">{kw.position}</span>
                                            {kw.change > 0 && <span className="pos-change positive"><ArrowUp size={12} /> {kw.change}</span>}
                                            {kw.change < 0 && <span className="pos-change negative"><ArrowDown size={12} /> {Math.abs(kw.change)}</span>}
                                        </div>
                                    </td>
                                    <td>{kw.volume}</td>
                                    <td>
                                        <div className="difficulty-badge" style={{
                                            backgroundColor: kw.difficulty > 70 ? 'rgba(255, 61, 87, 0.1)' :
                                                kw.difficulty > 50 ? 'rgba(255, 162, 52, 0.1)' :
                                                    'rgba(0, 196, 140, 0.1)',
                                            color: kw.difficulty > 70 ? 'var(--status-error)' :
                                                kw.difficulty > 50 ? 'var(--status-warning)' :
                                                    'var(--status-success)'
                                        }}>
                                            {kw.difficulty}
                                        </div>
                                    </td>
                                    <td>{kw.cpc}</td>
                                    <td>{kw.traffic}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
};

export default OrganicResearch;

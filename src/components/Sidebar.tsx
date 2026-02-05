import { NavLink } from 'react-router-dom';
import { LayoutDashboard, BarChart2, Globe, Megaphone, Settings, Target } from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {
    const navItems = [
        { icon: <LayoutDashboard size={20} />, label: 'Dashboard', path: '/' },
        { icon: <Target size={20} />, label: 'Site Audit', path: '/audit' },
        { icon: <Globe size={20} />, label: 'Organic Research', path: '/organic' },
        { icon: <BarChart2 size={20} />, label: 'Keywords', path: '/keywords' },
        { icon: <Megaphone size={20} />, label: 'Ads / Paid', path: '/ads' },
    ];

    return (
        <aside className="sidebar">
            <div className="sidebar-brand">
                <div className="brand-logo">SE</div>
                <span className="brand-name">SEO Tool</span>
            </div>

            <nav className="sidebar-nav">
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                    >
                        {item.icon}
                        <span>{item.label}</span>
                    </NavLink>
                ))}
            </nav>

            <div className="sidebar-footer">
                <NavLink to="/settings" className="nav-link">
                    <Settings size={20} />
                    <span>Settings</span>
                </NavLink>
            </div>
        </aside>
    );
};

export default Sidebar;

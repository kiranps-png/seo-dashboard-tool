import { useState } from 'react';
import { Search, Bell, User, HelpCircle } from 'lucide-react';
import { useDomain } from '../context/DomainContext';
import './Header.css';

const Header = () => {
    const { domain, setDomain, isLoading } = useDomain();
    const [inputValue, setInputValue] = useState(domain);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (inputValue.trim()) {
            setDomain(inputValue.trim());
        }
    };

    return (
        <header className="header">
            <form className="search-bar" onSubmit={handleSearch}>
                <Search size={18} className="search-icon" />
                <input
                    type="text"
                    placeholder="Enter domain, keyword, or URL..."
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                />
                {isLoading && <div className="spinner"></div>}
            </form>

            <div className="header-actions">
                <button className="icon-btn" aria-label="Help">
                    <HelpCircle size={20} />
                </button>
                <button className="icon-btn" aria-label="Notifications">
                    <Bell size={20} />
                    <span className="badge">3</span>
                </button>
                <div className="user-profile">
                    <div className="avatar">
                        <User size={18} />
                    </div>
                    <span className="username">Demo User</span>
                </div>
            </div>
        </header>
    );
};

export default Header;

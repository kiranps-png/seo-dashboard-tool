import React, { createContext, useContext, useState, type ReactNode } from 'react';

interface DomainContextType {
    domain: string;
    setDomain: (domain: string) => void;
    isLoading: boolean;
    refreshData: () => void;
}

const DomainContext = createContext<DomainContextType | undefined>(undefined);

export const DomainProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [domain, setDomainState] = useState('example.com');
    const [isLoading, setIsLoading] = useState(false);

    const setDomain = (newDomain: string) => {
        setIsLoading(true);
        setDomainState(newDomain);
        // Simulate API delay
        setTimeout(() => {
            setIsLoading(false);
        }, 800);
    };

    const refreshData = () => {
        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
        }, 1200);
    };

    return (
        <DomainContext.Provider value={{ domain, setDomain, isLoading, refreshData }}>
            {children}
        </DomainContext.Provider>
    );
};

export const useDomain = () => {
    const context = useContext(DomainContext);
    if (context === undefined) {
        throw new Error('useDomain must be used within a DomainProvider');
    }
    return context;
};

import React from 'react';
import './Card.css';
import { clsx } from 'clsx';

interface CardProps {
    title?: string;
    children: React.ReactNode;
    className?: string;
    action?: React.ReactNode;
}

const Card: React.FC<CardProps> = ({ title, children, className, action }) => {
    return (
        <div className={clsx('card', className)}>
            {(title || action) && (
                <div className="card-header">
                    {title && <h3 className="card-title">{title}</h3>}
                    {action && <div className="card-action">{action}</div>}
                </div>
            )}
            <div className="card-content">
                {children}
            </div>
        </div>
    );
};

export default Card;

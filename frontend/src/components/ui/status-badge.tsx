'use client';

import React from 'react';

interface StatusBadgeProps {
  status: string;
  className?: string;
}

const StatusBadge: React.FC<StatusBadgeProps> = ({ status, className = '' }) => {
  const getStatusConfig = () => {
    const normalizedStatus = status.toLowerCase().replace('_', '-'); // Normalize 'in_progress' to 'in-progress'

    switch (normalizedStatus) {
      case 'completed':
        return {
          text: 'Completed',
          bgColor: 'bg-green-100',
          textColor: 'text-green-800',
          icon: (
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
            </svg>
          ),
        };
      case 'in-progress':
        return {
          text: 'In Progress',
          bgColor: 'bg-blue-100',
          textColor: 'text-blue-800',
          icon: (
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          ),
        };
      case 'pending':
        return {
          text: 'Pending',
          bgColor: 'bg-yellow-100',
          textColor: 'text-yellow-800',
          icon: (
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          ),
        };
      case 'cancelled':
        return {
          text: 'Cancelled',
          bgColor: 'bg-gray-100',
          textColor: 'text-gray-800',
          icon: (
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ),
        };
      default:
        return {
          text: status.charAt(0).toUpperCase() + status.slice(1),
          bgColor: 'bg-gray-100',
          textColor: 'text-gray-800',
          icon: null,
        };
    }
  };

  const { text, bgColor, textColor, icon } = getStatusConfig();

  return (
    <span className={`${bgColor} ${textColor} inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${className}`}>
      {icon && <span className="mr-1.5">{icon}</span>}
      {text}
    </span>
  );
};

interface PriorityBadgeProps {
  priority: string;
  className?: string;
}

const PriorityBadge: React.FC<PriorityBadgeProps> = ({ priority, className = '' }) => {
  const getPriorityConfig = () => {
    switch (priority.toLowerCase()) {
      case 'high':
        return {
          text: 'High',
          bgColor: 'bg-red-100',
          textColor: 'text-red-800',
          borderColor: 'border-red-200',
          icon: (
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          ),
        };
      case 'medium':
        return {
          text: 'Medium',
          bgColor: 'bg-yellow-100',
          textColor: 'text-yellow-800',
          borderColor: 'border-yellow-200',
          icon: (
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          ),
        };
      case 'low':
        return {
          text: 'Low',
          bgColor: 'bg-green-100',
          textColor: 'text-green-800',
          borderColor: 'border-green-200',
          icon: (
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          ),
        };
      default:
        return {
          text: priority.charAt(0).toUpperCase() + priority.slice(1),
          bgColor: 'bg-gray-100',
          textColor: 'text-gray-800',
          borderColor: 'border-gray-200',
          icon: null,
        };
    }
  };

  const { text, bgColor, textColor, borderColor, icon } = getPriorityConfig();

  return (
    <span className={`${bgColor} ${textColor} ${borderColor} inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${className}`}>
      {icon && <span className="mr-1.5">{icon}</span>}
      {text}
    </span>
  );
};

interface DueDateDisplayProps {
  dueDate: string;
  className?: string;
}

const DueDateDisplay: React.FC<DueDateDisplayProps> = ({ dueDate, className = '' }) => {
  const date = new Date(dueDate);
  const today = new Date();
  const timeDiff = date.getTime() - today.getTime();
  const daysLeft = Math.ceil(timeDiff / (1000 * 3600 * 24));

  let badgeClass = 'bg-blue-100 text-blue-800';
  if (daysLeft < 0) {
    badgeClass = 'bg-red-100 text-red-800';
  } else if (daysLeft === 0) {
    badgeClass = 'bg-yellow-100 text-yellow-800';
  } else if (daysLeft <= 3) {
    badgeClass = 'bg-orange-100 text-orange-800';
  }

  return (
    <span className={`${badgeClass} inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${className}`}>
      <svg className="w-3 h-3 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
      {date.toLocaleDateString()}
      {daysLeft >= 0 && daysLeft <= 7 && daysLeft !== 0 && (
        <span className="ml-1">({daysLeft} day{daysLeft !== 1 ? 's' : ''})</span>
      )}
    </span>
  );
};

export { StatusBadge, PriorityBadge, DueDateDisplay };
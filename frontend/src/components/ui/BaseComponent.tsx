import React from 'react';

// Base component for common UI patterns
interface BaseComponentProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

const BaseComponent: React.FC<BaseComponentProps> = ({
  children,
  className = '',
  style
}) => {
  return (
    <div className={`base-component ${className}`} style={style}>
      {children}
    </div>
  );
};

export default BaseComponent;
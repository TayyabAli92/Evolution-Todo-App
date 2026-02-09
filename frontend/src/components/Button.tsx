import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost' | 'link';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  type?: 'button' | 'submit' | 'reset';
  onClick?: () => void;
  className?: string;
  fullWidth?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  type = 'button',
  onClick,
  className = '',
  fullWidth = false,
}) => {
  // Base classes
  const baseClasses = [
    'inline-flex',
    'items-center',
    'justify-center',
    'font-medium',
    'border',
    'rounded-lg',
    'focus:outline-none',
    'focus:ring-2',
    'focus:ring-offset-2',
    'transition',
    'duration-200',
    'disabled:opacity-75',
    'disabled:cursor-not-allowed',
  ];

  // Variant classes
  const variantClasses = {
    primary: [
      'bg-indigo-600',
      'border-transparent',
      'text-white',
      'hover:bg-indigo-700',
      'focus:ring-indigo-500',
    ],
    secondary: [
      'bg-white',
      'border-gray-300',
      'text-gray-700',
      'hover:bg-gray-50',
      'focus:ring-gray-500',
    ],
    danger: [
      'bg-red-600',
      'border-transparent',
      'text-white',
      'hover:bg-red-700',
      'focus:ring-red-500',
    ],
    ghost: [
      'bg-transparent',
      'border-transparent',
      'text-indigo-600',
      'hover:bg-indigo-50',
      'focus:ring-indigo-500',
    ],
    link: [
      'bg-transparent',
      'border-transparent',
      'text-indigo-600',
      'underline',
      'hover:text-indigo-800',
      'focus:ring-indigo-500',
    ],
  };

  // Size classes
  const sizeClasses = {
    sm: ['text-sm', 'py-2', 'px-4'],
    md: ['text-base', 'py-2.5', 'px-4'],
    lg: ['text-lg', 'py-3', 'px-6'],
  };

  // Width classes
  const widthClass = fullWidth ? ['w-full'] : [];

  // Combine all classes
  const classes = [
    ...baseClasses,
    ...variantClasses[variant],
    ...sizeClasses[size],
    ...widthClass,
    className,
  ].join(' ');

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled || loading}
      onClick={onClick}
    >
      {loading && (
        <svg
          className="animate-spin -ml-1 mr-3 h-4 w-4 text-current"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          ></circle>
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          ></path>
        </svg>
      )}
      {children}
    </button>
  );
};

export default Button;
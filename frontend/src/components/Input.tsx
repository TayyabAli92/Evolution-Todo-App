import React, { InputHTMLAttributes } from 'react';

interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  error?: string;
  helperText?: string;
  variant?: 'default' | 'filled' | 'outlined';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  required?: boolean;
  startAdornment?: React.ReactNode;
  endAdornment?: React.ReactNode;
}

const Input: React.FC<InputProps> = ({
  label,
  error,
  helperText,
  variant = 'default',
  size = 'md',
  fullWidth = false,
  required,
  startAdornment,
  endAdornment,
  className = '',
  ...props
}) => {
  // Base classes
  const baseClasses = [
    'block',
    'w-full',
    'rounded-lg',
    'border',
    'focus:outline-none',
    'focus:ring-2',
    'transition',
    'duration-200',
  ];

  // Variant classes
  const variantClasses = {
    default: [
      'border-gray-300',
      'placeholder-gray-400',
      'text-gray-900',
      'focus:border-indigo-500',
      'focus:ring-indigo-500',
      'bg-white',
    ],
    filled: [
      'border-transparent',
      'placeholder-gray-400',
      'text-gray-900',
      'focus:border-indigo-500',
      'focus:ring-indigo-500',
      'bg-gray-50',
    ],
    outlined: [
      'border-gray-300',
      'placeholder-gray-400',
      'text-gray-900',
      'focus:border-indigo-500',
      'focus:ring-indigo-500',
      'bg-transparent',
    ],
  };

  // Size classes
  const sizeClasses = {
    sm: ['text-sm', 'py-2', 'px-3'],
    md: ['text-base', 'py-2.5', 'px-4'],
    lg: ['text-lg', 'py-3', 'px-5'],
  };

  // Error state classes
  const errorClasses = error
    ? ['border-red-300', 'focus:border-red-500', 'focus:ring-red-500']
    : [];

  // Full width class
  const widthClass = fullWidth ? ['w-full'] : [];

  // Combine all classes
  const inputClasses = [
    ...baseClasses,
    ...variantClasses[variant],
    ...sizeClasses[size],
    ...errorClasses,
    ...widthClass,
    className,
  ].join(' ');

  return (
    <div className={fullWidth ? 'w-full' : ''}>
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
          {required && <span className="text-red-500"> *</span>}
        </label>
      )}
      <div className="relative">
        {startAdornment && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            {startAdornment}
          </div>
        )}
        <input
          {...props}
          className={`${inputClasses} ${startAdornment ? 'pl-10' : ''} ${endAdornment ? 'pr-10' : ''}`}
        />
        {endAdornment && (
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
            {endAdornment}
          </div>
        )}
      </div>
      {helperText && !error && (
        <p className="mt-1 text-sm text-gray-500">{helperText}</p>
      )}
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
};

export default Input;
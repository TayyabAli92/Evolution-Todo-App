import React, { useState } from 'react';
import { UserRegistration } from '../../types';
import { authUtils } from '../../lib/auth';
import { useRouter } from 'next/navigation';

interface RegisterFormProps {
  onSuccess?: () => void;
  onError?: (error: string) => void;
}

const RegisterForm: React.FC<RegisterFormProps> = ({ onSuccess, onError }) => {
  const [formData, setFormData] = useState<UserRegistration>({
    email: '',
    password: '',
    confirmPassword: '',
    first_name: '',
    last_name: ''
  });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  // Password validation states
  const [passwordValid, setPasswordValid] = useState({
    length: false,
    uppercase: false,
    lowercase: false,
    number: false,
    specialChar: false
  });
  const [passwordMatch, setPasswordMatch] = useState<boolean>(true);
  const router = useRouter();

  const validatePassword = (password: string) => {
    const validations = {
      length: password.length >= 8,
      uppercase: /[A-Z]/.test(password),
      lowercase: /[a-z]/.test(password),
      number: /\d/.test(password),
      specialChar: /[!@#$%^&*(),.?":{}|<>]/.test(password)
    };
    setPasswordValid(validations);
    return Object.values(validations).every(v => v);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData(prev => {
      const updatedData = {
        ...prev,
        [name]: value
      };

      // Check if passwords match after updating the form data
      if (name === 'password') {
        validatePassword(value);
        setPasswordMatch(value === updatedData.confirmPassword);
      } else if (name === 'confirmPassword') {
        setPasswordMatch(updatedData.password === value);
      }

      return updatedData;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Check if password meets requirements before submitting
    const isPasswordValid = Object.values(passwordValid).every(v => v);
    if (!isPasswordValid) {
      setError('Please ensure your password meets all the requirements.');
      return;
    }

    // Check if passwords match
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      setPasswordMatch(false);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      await authUtils.register(formData);
      if (onSuccess) {
        onSuccess();
      } else {
        // Default behavior: redirect to dashboard
        router.push('/dashboard');
      }
    } catch (err: any) {
      const errorMessage = err.message || 'Registration failed';
      setError(errorMessage);
      if (onError) {
        onError(errorMessage);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="rounded-md bg-red-50 p-4">
          <div className="text-sm text-red-700">{error}</div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
        <div className="sm:col-span-3">
          <label htmlFor="first_name" className="block text-sm font-medium text-gray-700">
            First name
          </label>
          <input
            type="text"
            id="first_name"
            name="first_name"
            required
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            value={formData.first_name}
            onChange={handleChange}
          />
        </div>

        <div className="sm:col-span-3">
          <label htmlFor="last_name" className="block text-sm font-medium text-gray-700">
            Last name
          </label>
          <input
            type="text"
            id="last_name"
            name="last_name"
            required
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            value={formData.last_name}
            onChange={handleChange}
          />
        </div>

        <div className="sm:col-span-6">
          <label htmlFor="email" className="block text-sm font-medium text-gray-700">
            Email address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            value={formData.email}
            onChange={handleChange}
          />
        </div>

        <div className="sm:col-span-6">
          <label htmlFor="password" className="block text-sm font-medium text-gray-700">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="new-password"
            required
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            value={formData.password}
            onChange={handleChange}
          />
          <p className="mt-1 text-xs text-gray-500">
            Password must contain: at least 8 characters, one uppercase letter, one lowercase letter, one number, and one special character.
          </p>

          {/* Password strength indicator */}
          {formData.password && (
            <div className="mt-2 space-y-1">
              <div className="flex items-center text-xs">
                <span className={`mr-2 ${passwordValid.length ? 'text-green-600' : 'text-red-600'}`}>
                  {passwordValid.length ? '✓' : '✗'}
                </span>
                <span className={passwordValid.length ? 'text-gray-600' : 'text-red-600'}>At least 8 characters</span>
              </div>
              <div className="flex items-center text-xs">
                <span className={`mr-2 ${passwordValid.uppercase ? 'text-green-600' : 'text-red-600'}`}>
                  {passwordValid.uppercase ? '✓' : '✗'}
                </span>
                <span className={passwordValid.uppercase ? 'text-gray-600' : 'text-red-600'}>One uppercase letter</span>
              </div>
              <div className="flex items-center text-xs">
                <span className={`mr-2 ${passwordValid.lowercase ? 'text-green-600' : 'text-red-600'}`}>
                  {passwordValid.lowercase ? '✓' : '✗'}
                </span>
                <span className={passwordValid.lowercase ? 'text-gray-600' : 'text-red-600'}>One lowercase letter</span>
              </div>
              <div className="flex items-center text-xs">
                <span className={`mr-2 ${passwordValid.number ? 'text-green-600' : 'text-red-600'}`}>
                  {passwordValid.number ? '✓' : '✗'}
                </span>
                <span className={passwordValid.number ? 'text-gray-600' : 'text-red-600'}>One number</span>
              </div>
              <div className="flex items-center text-xs">
                <span className={`mr-2 ${passwordValid.specialChar ? 'text-green-600' : 'text-red-600'}`}>
                  {passwordValid.specialChar ? '✓' : '✗'}
                </span>
                <span className={passwordValid.specialChar ? 'text-gray-600' : 'text-red-600'}>One special character</span>
              </div>
            </div>
          )}
        </div>

        <div className="sm:col-span-6">
          <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700">
            Confirm Password
          </label>
          <input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            autoComplete="new-password"
            required
            className={`mt-1 block w-full border ${
              !passwordMatch ? 'border-red-300' : 'border-gray-300'
            } rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm`}
            value={formData.confirmPassword}
            onChange={handleChange}
          />
          {!passwordMatch && (
            <p className="mt-1 text-xs text-red-600">Passwords do not match</p>
          )}
        </div>
      </div>

      <div>
        <button
          type="submit"
          disabled={loading}
          className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
        >
          {loading ? 'Creating account...' : 'Register'}
        </button>
      </div>
    </form>
  );
};

export default RegisterForm;
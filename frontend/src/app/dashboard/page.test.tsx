import React from 'react';
import { render, screen } from '@testing-library/react';
import DashboardPage from './page';

// Mock the context and API client
jest.mock('@/context/AuthContext', () => ({
  useAuth: () => ({
    user: { id: '1', email: 'test@example.com', first_name: 'Test' },
    loading: false,
    isAuthenticated: true,
  }),
}));

jest.mock('@/lib/api', () => ({
  apiClient: {
    getTasks: jest.fn().mockResolvedValue([]),
    getCategories: jest.fn().mockResolvedValue([]),
  },
}));

describe('DashboardPage', () => {
  beforeEach(() => {
    // Reset mocks before each test
    jest.clearAllMocks();
  });

  it('renders dashboard header with welcome message', async () => {
    // Wrap the render in act to handle async operations
    render(<DashboardPage />);

    // Check if the dashboard header is present
    expect(screen.getByText(/Dashboard/i)).toBeInTheDocument();

    // Check for the welcome message
    expect(screen.getByText(/Welcome back, Test!/i)).toBeInTheDocument();
  });

  it('renders stats overview section', () => {
    render(<DashboardPage />);

    // Check if stats cards are present
    expect(screen.getByText(/Total Tasks/i)).toBeInTheDocument();
    expect(screen.getByText(/Completed/i)).toBeInTheDocument();
    expect(screen.getByText(/Pending/i)).toBeInTheDocument();
    expect(screen.getByText(/High Priority/i)).toBeInTheDocument();
  });

  it('renders filters and actions section', () => {
    render(<DashboardPage />);

    // Check if filter elements are present
    expect(screen.getByRole('combobox', { name: /All Categories/i })).toBeInTheDocument();
    expect(screen.getByRole('combobox', { name: /All Priorities/i })).toBeInTheDocument();
    expect(screen.getByRole('combobox', { name: /All Statuses/i })).toBeInTheDocument();
  });

  it('renders task creation form toggle button', () => {
    render(<DashboardPage />);

    // Check if the "New Task" button is present
    expect(screen.getByRole('button', { name: /\+ New Task/i })).toBeInTheDocument();
  });
});
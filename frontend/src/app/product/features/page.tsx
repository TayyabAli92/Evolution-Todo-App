'use client';

import React from 'react';
import Link from 'next/link';

const ProductFeaturesPage = () => {
  const detailedFeatures = [
    {
      id: 1,
      title: 'Intelligent Task Creation',
      description: 'Create tasks quickly with smart suggestions and auto-complete features that learn from your habits.',
      detailedInfo: 'Our task creation system remembers your frequently used categories, tags, and priority patterns to suggest relevant options as you type. This reduces friction and helps you capture tasks faster.',
      benefits: [
        'Auto-suggest categories and tags',
        'Keyboard shortcuts for rapid entry',
        'Voice input for hands-free creation',
        'Batch creation for multiple tasks'
      ],
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
        </svg>
      )
    },
    {
      id: 2,
      title: 'Advanced Task Management',
      description: 'Manage your tasks with sophisticated tools including dependencies, subtasks, and progress tracking.',
      detailedInfo: 'Organize complex projects with parent-child relationships between tasks. Track dependencies and visualize how tasks relate to each other in your workflow.',
      benefits: [
        'Parent-child task relationships',
        'Dependency tracking and visualization',
        'Subtask creation and management',
        'Progress indicators for complex tasks'
      ],
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h.01M9 16h.01" />
        </svg>
      )
    },
    {
      id: 3,
      title: 'Smart Filtering & Search',
      description: 'Find exactly what you need with powerful filters and intelligent search capabilities.',
      detailedInfo: 'Our search engine understands natural language queries and can filter tasks based on complex criteria including date ranges, priority levels, categories, and status.',
      benefits: [
        'Natural language search',
        'Complex filter combinations',
        'Saved filter presets',
        'Quick access to frequent searches'
      ],
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      )
    },
    {
      id: 4,
      title: 'Collaboration Tools',
      description: 'Work together on shared projects with real-time updates and role-based permissions.',
      detailedInfo: 'Invite team members to collaborate on projects, assign tasks, and track progress together. Receive notifications when teammates update shared tasks.',
      benefits: [
        'Team project sharing',
        'Role-based permissions',
        'Real-time task updates',
        'Activity feed for transparency'
      ],
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      )
    },
    {
      id: 5,
      title: 'Analytics & Insights',
      description: 'Gain insights into your productivity patterns and identify areas for improvement.',
      detailedInfo: 'Our analytics dashboard shows your completion rates, peak productivity hours, and task completion trends. Use these insights to optimize your workflow.',
      benefits: [
        'Completion rate tracking',
        'Productivity trend analysis',
        'Peak hour identification',
        'Goal achievement metrics'
      ],
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      )
    },
    {
      id: 6,
      title: 'Cross-Platform Sync',
      description: 'Access your tasks from any device with seamless synchronization across platforms.',
      detailedInfo: 'Your tasks are instantly synchronized across all your devices. Start a task on your phone, update it on your tablet, and finish reviewing on your computer.',
      benefits: [
        'Real-time synchronization',
        'Offline access capabilities',
        'Cross-platform compatibility',
        'Automatic backup and recovery'
      ],
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-pink-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
        </svg>
      )
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Detailed <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Product</span> Features
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore the sophisticated tools and capabilities that make our todo platform exceptional
          </p>
        </div>

        <div className="space-y-20">
          {detailedFeatures.map((feature, index) => (
            <div
              key={feature.id}
              className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 items-center`}
            >
              <div className="lg:w-1/2">
                <div className="w-24 h-24 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-2xl flex items-center justify-center mb-8">
                  {feature.icon}
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">{feature.title}</h2>
                <p className="text-lg text-gray-700 mb-6">{feature.description}</p>
                <p className="text-gray-600 mb-8 leading-relaxed">{feature.detailedInfo}</p>
                <div className="space-y-3">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Key Benefits:</h3>
                  {feature.benefits.map((benefit, idx) => (
                    <div key={idx} className="flex items-start">
                      <div className="w-6 h-6 bg-indigo-100 rounded-full flex items-center justify-center mr-3 mt-1 flex-shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-gray-700">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="lg:w-1/2">
                <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
                  <div className="space-y-6">
                    <div className="flex items-center justify-between p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl">
                      <span className="font-medium text-gray-700">Feature Availability</span>
                      <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                        Available
                      </span>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-xl">
                      <h4 className="font-semibold text-gray-900 mb-2">Technical Specifications:</h4>
                      <ul className="text-sm text-gray-600 space-y-1">
                        <li>• Built with React and TypeScript</li>
                        <li>• Real-time updates using WebSockets</li>
                        <li>• Optimized for performance</li>
                        <li>• Mobile-first responsive design</li>
                      </ul>
                    </div>
                    <div className="p-4 bg-indigo-50 rounded-xl">
                      <h4 className="font-semibold text-indigo-900 mb-2">Integration Ready:</h4>
                      <ul className="text-sm text-indigo-800 space-y-1">
                        <li>• Calendar sync</li>
                        <li>• Email notifications</li>
                        <li>• Third-party app connections</li>
                        <li>• API access for developers</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-12 text-white text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Experience These Features?</h2>
          <p className="text-xl text-indigo-100 mb-8 max-w-2xl mx-auto">
            Join thousands of users who have transformed their productivity with our advanced todo platform
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/auth/register"
              className="px-8 py-4 bg-white text-indigo-600 font-bold rounded-xl hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              Start Free Trial
            </Link>
            <Link
              href="/dashboard"
              className="px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-xl hover:bg-white/10 transition-all duration-300"
            >
              View Live Demo
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductFeaturesPage;
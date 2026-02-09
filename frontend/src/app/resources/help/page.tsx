'use client';

import React from 'react';
import Link from 'next/link';

const HelpPage = () => {
  const helpTopics = [
    {
      id: 1,
      title: 'Creating Tasks',
      description: 'Learn how to create new tasks with titles, descriptions, due dates, and priority levels.',
      steps: [
        'Click the "New Task" button on your dashboard',
        'Fill in the task title and description',
        'Set priority level (High, Medium, Low)',
        'Add due date if needed',
        'Assign to a category or tag',
        'Click "Create Task" to save'
      ]
    },
    {
      id: 2,
      title: 'Editing & Deleting Tasks',
      description: 'Modify existing tasks or remove them from your todo list.',
      steps: [
        'Navigate to your dashboard or task list',
        'Find the task you want to edit',
        'Click on the task or the edit icon',
        'Make your changes to the task details',
        'Save changes to update the task',
        'To delete: click the trash icon and confirm'
      ]
    },
    {
      id: 3,
      title: 'Using Filters & Tags',
      description: 'Organize and find your tasks efficiently using filters and tags.',
      steps: [
        'Use the filter dropdowns to sort by status, priority, or category',
        'Apply multiple filters simultaneously',
        'Create new tags by clicking "Add Tag"',
        'Assign tags to tasks during creation or editing',
        'Use the search bar to find specific tasks',
        'Clear filters to see all tasks again'
      ]
    },
    {
      id: 4,
      title: 'Managing Categories',
      description: 'Organize your tasks into meaningful categories.',
      steps: [
        'Go to the Categories section in your dashboard',
        'Click "New Category" to create a category',
        'Give your category a name and color',
        'Assign tasks to categories during creation',
        'Edit or delete categories as needed',
        'Categories help organize tasks by project or type'
      ]
    },
    {
      id: 5,
      title: 'Tracking Progress',
      description: 'Monitor your task completion and productivity trends.',
      steps: [
        'View your dashboard for overall progress stats',
        'Check completion rates in the dashboard overview',
        'Use the calendar view to see upcoming tasks',
        'Review completed tasks in the "Completed" filter',
        'Check weekly/monthly progress reports',
        'Celebrate your productivity wins!'
      ]
    },
    {
      id: 6,
      title: 'Mobile Usage',
      description: 'Access and manage your tasks on the go.',
      steps: [
        'Visit our website on your mobile browser',
        'Log in with your credentials',
        'Use the mobile-friendly dashboard',
        'Swipe to mark tasks as complete',
        'Quick-add tasks using the floating button',
        'Receive push notifications for due tasks'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Help <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Center</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Find answers to common questions and learn how to make the most of our todo platform
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-16">
          {helpTopics.map((topic) => (
            <div
              key={topic.id}
              className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100 hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex items-start mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-lg flex items-center justify-center flex-shrink-0 mr-4">
                  <span className="text-indigo-600 font-bold">{topic.id}</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{topic.title}</h3>
                  <p className="text-gray-600 mb-4">{topic.description}</p>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold text-gray-800">Steps:</h4>
                {topic.steps.map((step, index) => (
                  <div key={index} className="flex items-start">
                    <div className="w-6 h-6 bg-indigo-100 rounded-full flex items-center justify-center text-xs font-semibold text-indigo-600 mr-3 mt-0.5 flex-shrink-0">
                      {index + 1}
                    </div>
                    <p className="text-gray-700">{step}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-10 mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Frequently Asked Questions</h2>
          <div className="space-y-6">
            <div className="border-b border-gray-200 pb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">How do I sync my tasks across devices?</h3>
              <p className="text-gray-600">
                Your tasks are automatically synced across all devices when you're logged into the same account.
                Simply log in on any device and your tasks will be available immediately.
              </p>
            </div>
            <div className="border-b border-gray-200 pb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Can I share tasks or collaborate with others?</h3>
              <p className="text-gray-600">
                Currently, our platform is designed for individual use. However, we're working on collaboration features
                that will allow you to share tasks and work on projects with others.
              </p>
            </div>
            <div className="border-b border-gray-200 pb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Is my data secure?</h3>
              <p className="text-gray-600">
                Yes, we take security seriously. All your data is encrypted and stored securely. We follow industry
                best practices for data protection and privacy.
              </p>
            </div>
            <div className="pb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">How often is my data backed up?</h3>
              <p className="text-gray-600">
                Your data is backed up automatically multiple times per day. We maintain several backup copies
                to ensure your tasks are never lost.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-12 text-white text-center">
          <h2 className="text-3xl font-bold mb-4">Still Need Help?</h2>
          <p className="text-xl text-indigo-100 mb-8 max-w-2xl mx-auto">
            Our support team is here to assist you with any questions not covered in our help center
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/company"
              className="px-8 py-4 bg-white text-indigo-600 font-bold rounded-xl hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              Contact Us
            </Link>
            <Link
              href="/dashboard"
              className="px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-xl hover:bg-white/10 transition-all duration-300"
            >
              Back to Dashboard
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HelpPage;
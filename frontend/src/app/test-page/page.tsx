'use client';

import React from 'react';

export default function TestPage() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h1 className="text-2xl font-bold mb-4">Tailwind CSS Test Page</h1>

        {/* Test the px-4 class */}
        <div className="px-4 py-2 bg-blue-500 text-white rounded mb-4">
          This div has px-4 class applied - padding on x-axis should be 1rem
        </div>

        {/* Another test with different padding */}
        <div className="px-2 py-3 bg-green-500 text-white rounded">
          This div has px-2 class applied - padding on x-axis should be 0.5rem
        </div>

        <p className="mt-4 text-gray-600">
          If you see properly styled divs with horizontal padding, Tailwind CSS is working correctly.
        </p>
      </div>
    </div>
  );
}
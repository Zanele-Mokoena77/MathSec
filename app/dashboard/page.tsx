'use client';

import { useState } from 'react';
import { ParentDashboard } from '../components/dashboard/ParentDashboard';
import { ChildDashboard } from '../components/dashboard/ChildDashboard';

export default function DashboardPage() {
  const [userType, setUserType] = useState<'parent' | 'child'>('parent');
  
  // For demo purposes, we'll use mock user IDs
  const mockChildId = 'user:child1';
  
  return (
    <div className="container mx-auto py-8 px-4">
      <h1 className="text-3xl font-bold mb-6">MathSec Dashboard</h1>
      
      <div className="mb-6 flex justify-center">
        <div className="inline-flex rounded-md shadow-sm" role="group">
          <button
            type="button"
            className={`px-4 py-2 text-sm font-medium rounded-l-lg ${userType === 'parent' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'}`}
            onClick={() => setUserType('parent')}
          >
            Parent View
          </button>
          <button
            type="button"
            className={`px-4 py-2 text-sm font-medium rounded-r-lg ${userType === 'child' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'}`}
            onClick={() => setUserType('child')}
          >
            Child View
          </button>
        </div>
      </div>
      
      {userType === 'parent' ? (
        <ParentDashboard />
      ) : (
        <ChildDashboard userId={mockChildId} />
      )}
    </div>
  );
}
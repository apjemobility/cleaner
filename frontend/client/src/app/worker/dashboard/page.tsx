import React from 'react';

const WorkerDashboard = () => {
  // Mock data for demonstration
  const assignedTasks = [
    { id: 2, title: 'Pothole on Main St', status: 'ASSIGNED' },
    { id: 3, title: 'Overflowing Trash Can', status: 'IN_PROGRESS' },
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Your Assigned Tasks</h1>
      <div className="space-y-4">
        {assignedTasks.map((task) => (
          <div key={task.id} className="bg-white p-6 rounded-lg shadow-md flex justify-between items-center">
            <div>
              <h2 className="text-xl font-semibold text-gray-800">{task.title}</h2>
              <p className="text-sm text-gray-500">
                Status:
                <span className={`ml-2 px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                  task.status === 'ASSIGNED' ? 'bg-blue-100 text-blue-800' : 'bg-indigo-100 text-indigo-800'
                }`}>
                  {task.status}
                </span>
              </p>
            </div>
            <div>
              <button className="px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500">
                Update Status
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WorkerDashboard;

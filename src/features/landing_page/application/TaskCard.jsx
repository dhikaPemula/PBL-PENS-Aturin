import { useState } from 'react';
import { Clock, Calendar } from 'lucide-react';

export function TaskCard() {
  const [hoveredTask, setHoveredTask] = useState(null);

  const tasks = [
    {
      id: 1,
      title: 'Tugas ASD',
      category: 'Akademik',
      date: '18/11/2025, 20:00',
      completed: true,
    },
    {
      id: 2,
      title: 'Tugas ASD',
      category: 'Akademik',
      date: '18/11/2025, 20:00',
      completed: false,
    },
  ];

  return (
    <div className="absolute bottom-8 left-8 w-80 z-20">
      {/* Header Card */}
      <div className="bg-gradient-to-br from-blue-100 to-blue-50 rounded-t-3xl pt-6 px-6 pb-4 border-2 border-blue-200 border-b-0">
        <h3 className="text-2xl font-bold text-blue-900">Tugas Hari ini</h3>
      </div>

      {/* Tasks Container */}
      <div className="relative bg-gradient-to-br from-blue-50 to-white rounded-b-3xl border-2 border-blue-200 border-t-0 p-4 space-y-3">
        {tasks.map((task, index) => (
          <div
            key={task.id}
            className={`relative transition-all duration-300 ease-out ${
              hoveredTask === task.id
                ? 'scale-105 z-10'
                : hoveredTask !== null
                ? 'scale-95 opacity-80'
                : 'scale-100'
            }`}
            onMouseEnter={() => setHoveredTask(task.id)}
            onMouseLeave={() => setHoveredTask(null)}
            style={{
              transform: hoveredTask === task.id ? 'translateY(-4px)' : 'translateY(0)',
            }}
          >
            {/* Blue side indicator */}
            <div className="absolute left-0 top-0 bottom-0 w-2 bg-blue-600 rounded-l-xl" />
            
            {/* Task Card */}
            <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 p-4 pl-6 border border-gray-100">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  {/* Checkbox */}
                  <div className={`w-6 h-6 rounded border-2 flex items-center justify-center transition-colors ${
                    task.completed 
                      ? 'bg-blue-600 border-blue-600' 
                      : 'border-gray-300 bg-white'
                  }`}>
                    {task.completed && (
                      <svg className="w-4 h-4 text-white" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" viewBox="0 0 24 24" stroke="currentColor">
                        <path d="M5 13l4 4L19 7"></path>
                      </svg>
                    )}
                  </div>
                  
                  {/* Task Title */}
                  <h4 className="text-lg font-semibold text-gray-900">{task.title}</h4>
                </div>

                {/* More options */}
                <button className="text-gray-400 hover:text-gray-600">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z"></path>
                  </svg>
                </button>
              </div>

              {/* Category and Time */}
              <div className="flex items-center gap-4 ml-9">
                {/* Category Badge */}
                <div className="flex items-center gap-1.5 bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z"></path>
                  </svg>
                  {task.category}
                </div>

                {/* Time Badge */}
                <div className="flex items-center gap-1.5 text-blue-600">
                  <Clock className="w-4 h-4" />
                </div>
              </div>

              {/* Date */}
              <div className="flex items-center gap-2 text-gray-500 text-sm mt-2 ml-9">
                <Calendar className="w-4 h-4" />
                <span>{task.date}</span>
              </div>

              {/* "Hari ini" badge for the right side */}
              <div className="absolute top-4 right-4">
                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                  Hari ini
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TaskCard;
import React from 'react';
import TaskCard from './TaskCard';

const TaskColumn = ({ title, tasks, status, onEdit, onDelete, onDrop }) => {
  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const taskId = parseInt(e.dataTransfer.getData('taskId'));
    onDrop(taskId, status);
  };

  const getColumnColor = () => {
    switch(status) {
      case 'TODO':
        return 'border-gray-300 bg-gray-50';
      case 'IN_PROGRESS':
        return 'border-blue-300 bg-blue-50';
      case 'DONE':
        return 'border-green-300 bg-green-50';
      default:
        return 'border-gray-300 bg-gray-50';
    }
  };

  return (
    <div 
      className={`flex-1 min-w-0 ${getColumnColor()} rounded-lg p-4 border-2 border-dashed`}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      <div className="flex justify-between items-center mb-4">
        <h2 className="font-semibold text-gray-700">{title}</h2>
        <span className="bg-white px-2 py-1 rounded-full text-xs font-medium text-gray-600">
          {tasks.length}
        </span>
      </div>
      
      <div className="space-y-3 max-h-[calc(100vh-250px)] overflow-y-auto">
        {tasks.length === 0 ? (
          <p className="text-gray-400 text-center py-8 text-sm">
            No tasks yet
          </p>
        ) : (
          tasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default TaskColumn;
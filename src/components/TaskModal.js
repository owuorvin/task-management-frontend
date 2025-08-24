import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { XMarkIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline';
import { userAPI } from '../services/api';
import toast from 'react-hot-toast';

const TaskModal = ({ isOpen, onClose, onSubmit, task = null }) => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState(null);
  
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors }
  } = useForm({
    defaultValues: task || {
      title: '',
      description: '',
      priority: 'MEDIUM',
      assigneeId: null
      //status: 'TODO'
    }
  });

  // Watch the form fields for character count
  const titleValue = watch('title', '');
  const descriptionValue = watch('description', '');

  useEffect(() => {
    if (isOpen) {
      fetchUsers();
      setServerError(null); // Clear server errors when modal opens
      
      if (task) {
        reset({
          ...task,
          assigneeId: task.assignee?.id || null
        });
      } else {
        reset({
          title: '',
          description: '',
          priority: 'MEDIUM',
          assigneeId: null
         // status: 'TODO'
        });
      }
    }
  }, [isOpen, task, reset]);

  const fetchUsers = async () => {
    try {
      const response = await userAPI.getUsers();
      setUsers(response.data);
    } catch (error) {
      toast.error('Failed to fetch users');
    }
  };

  const handleFormSubmit = async (data) => {
    setLoading(true);
    setServerError(null);
    
    try {
      // Convert assigneeId to number or null
      const formData = {
        ...data,
        assigneeId: data.assigneeId ? parseInt(data.assigneeId) : null
      };
      
      await onSubmit(formData);
      reset();
      onClose();
    } catch (error) {
      console.error('Error submitting form:', error);
      
      // Handle server validation errors
      if (error.response?.status === 400) {
        const errorMessage = error.response.data?.message || 'Validation error occurred';
        const errors = error.response.data?.errors;
        
        if (errors) {
          // Display specific field errors
          const errorMessages = Object.entries(errors)
            .map(([field, messages]) => `${field}: ${messages.join(', ')}`)
            .join('; ');
          setServerError(errorMessages);
        } else {
          setServerError(errorMessage);
        }
        
        toast.error('Please check the form for errors');
      } else {
        setServerError('An unexpected error occurred. Please try again.');
        toast.error('Failed to save task');
      }
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen px-4">
        {/* Overlay */}
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
          onClick={onClose}
        ></div>

        {/* Modal */}
        <div className="relative bg-white rounded-lg max-w-md w-full p-6 animate-slide-up">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-gray-900">
              {task ? 'Edit Task' : 'Create New Task'}
            </h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600"
              type="button"
            >
              <XMarkIcon className="h-6 w-6" />
            </button>
          </div>

          {/* Server Error Alert */}
          {serverError && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-start">
              <ExclamationTriangleIcon className="h-5 w-5 text-red-600 mt-0.5 mr-2 flex-shrink-0" />
              <div className="text-sm text-red-800">{serverError}</div>
            </div>
          )}

          <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
            <div>
              <div className="flex justify-between items-baseline mb-1">
                <label className="block text-sm font-medium text-gray-700">
                  Title *
                </label>
                <span className={`text-xs ${titleValue.length > 200 ? 'text-red-500' : 'text-gray-400'}`}>
                  {titleValue.length}/200
                </span>
              </div>
              <input
                type="text"
                {...register('title', { 
                  required: 'Title is required',
                  minLength: {
                    value: 3,
                    message: 'Title must be at least 3 characters long'
                  },
                  maxLength: {
                    value: 200,
                    message: 'Title cannot exceed 200 characters'
                  },
                  pattern: {
                    value: /^[^<>]*$/,
                    message: 'Title contains invalid characters'
                  }
                })}
                className={`input-field ${errors.title ? 'border-red-500 focus:ring-red-500' : ''}`}
                placeholder="Enter task title (3-200 characters)"
                aria-invalid={errors.title ? 'true' : 'false'}
              />
              {errors.title && (
                <p className="text-red-500 text-xs mt-1 flex items-center">
                  <ExclamationTriangleIcon className="h-3 w-3 mr-1" />
                  {errors.title.message}
                </p>
              )}
            </div>

            <div>
              <div className="flex justify-between items-baseline mb-1">
                <label className="block text-sm font-medium text-gray-700">
                  Description
                </label>
                <span className={`text-xs ${descriptionValue.length > 1000 ? 'text-red-500' : 'text-gray-400'}`}>
                  {descriptionValue.length}/1000
                </span>
              </div>
              <textarea
                {...register('description', {
                  maxLength: {
                    value: 1000,
                    message: 'Description cannot exceed 1000 characters'
                  },
                  pattern: {
                    value: /^[^<>]*$/,
                    message: 'Description contains invalid characters'
                  }
                })}
                className={`input-field ${errors.description ? 'border-red-500 focus:ring-red-500' : ''}`}
                rows="3"
                placeholder="Enter task description (optional, max 1000 characters)"
                aria-invalid={errors.description ? 'true' : 'false'}
              />
              {errors.description && (
                <p className="text-red-500 text-xs mt-1 flex items-center">
                  <ExclamationTriangleIcon className="h-3 w-3 mr-1" />
                  {errors.description.message}
                </p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Priority
                </label>
                <select 
                  {...register('priority', {
                    required: 'Priority is required'
                  })} 
                  className={`input-field ${errors.priority ? 'border-red-500 focus:ring-red-500' : ''}`}
                >
                  <option value="LOW">Low</option>
                  <option value="MEDIUM">Medium</option>
                  <option value="HIGH">High</option>
                  <option value="URGENT">Urgent</option>
                </select>
                {errors.priority && (
                  <p className="text-red-500 text-xs mt-1">{errors.priority.message}</p>
                )}
              </div>

              {task && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Status
                  </label>
                  <select 
                    {...register('status', {
                      required: 'Status is required'
                    })} 
                    className={`input-field ${errors.status ? 'border-red-500 focus:ring-red-500' : ''}`}
                  >
                    <option value="TODO">To Do</option>
                    <option value="IN_PROGRESS">In Progress</option>
                    <option value="DONE">Done</option>
                  </select>
                  {errors.status && (
                    <p className="text-red-500 text-xs mt-1">{errors.status.message}</p>
                  )}
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Assignee
              </label>
              <select 
                {...register('assigneeId')} 
                className="input-field"
              >
                <option value="">Unassigned</option>
                {users.map(user => (
                  <option key={user.id} value={user.id}>
                    {user.username} ({user.email})
                  </option>
                ))}
              </select>
            </div>

            <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
              <button
                type="button"
                onClick={onClose}
                className="btn-secondary"
                disabled={loading}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={loading || Object.keys(errors).length > 0}
              >
                {loading ? (
                  <span className="flex items-center">
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Saving...
                  </span>
                ) : (
                  task ? 'Update Task' : 'Create Task'
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default TaskModal;
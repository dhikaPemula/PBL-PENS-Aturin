import { useEffect, useState, useCallback } from 'react';
import { useDataRefresh } from '../context/DataRefreshContext';
import { getAllTasks, createTask, updateTask, deleteTask } from '../services/api/task_api_service';

export default function useTaskList() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { taskRefreshTrigger, triggerTaskRefresh } = useDataRefresh();

  // Clear error
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  // Fetch all tasks
  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getAllTasks();
      setTasks(data);
    } catch (err) {
      setError('Gagal mengambil data tugas');
      console.error('Error fetching tasks:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Create new task
  const handleCreateTask = useCallback(async (taskData) => {
    try {
      setLoading(true);
      setError(null);
      const result = await createTask(taskData);
      
      // Add new task to the list
      setTasks(prev => [result.data, ...prev]);
      
      // Trigger global refresh
      triggerTaskRefresh();
      
      return { success: true, data: result };
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Gagal membuat tugas baru';
      setError(errorMessage);
      console.error('Error creating task:', err);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  }, [triggerTaskRefresh]);

  // Update task - MODIFIED: Support skipRefresh and silent update
  const handleUpdateTask = useCallback(async (slug, updateData, options = {}) => {
    const { skipRefresh = false, silent = false } = options;
    
    try {
      if (!silent) {
        setLoading(true);
        setError(null);
      }
      
      const result = await updateTask(slug, updateData);
      
      // Update task in the list (optimistic update)
      setTasks(prev => prev.map(task => {
        if (task.slug === slug) {
          // Merge the update data with existing task
          const updatedTask = { ...task };
          
          // Handle different field mappings
          if (updateData.status) updatedTask.task_status = updateData.status;
          if (updateData.title) updatedTask.task_title = updateData.title;
          if (updateData.description) updatedTask.task_description = updateData.description;
          if (updateData.deadline) updatedTask.task_deadline = updateData.deadline;
          if (updateData.category) updatedTask.task_category = updateData.category;
          if (updateData.estimatedDuration) updatedTask.estimated_task_duration = updateData.estimatedDuration;
          if (updateData.task_completed_at !== undefined) updatedTask.task_completed_at = updateData.task_completed_at;
          
          // Also merge any direct response data if available
          if (result?.data) {
            Object.assign(updatedTask, result.data);
          }
          
          return updatedTask;
        }
        return task;
      }));
      
      // Trigger global refresh if not silent
      if (!silent) {
        triggerTaskRefresh();
      }
      
      return { success: true, data: result };
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message || 'Gagal mengupdate tugas';
      if (!silent) {
        setError(errorMessage);
      }
      console.error('Error updating task:', err);
      console.error('Error response:', err.response?.data);
      return { success: false, error: errorMessage };
    } finally {
      if (!silent) {
        setLoading(false);
      }
    }
  }, [triggerTaskRefresh]);

  // Delete task
  const handleDeleteTask = useCallback(async (slug) => {
    try {
      setLoading(true);
      setError(null);
      await deleteTask(slug);
      
      // Remove task from the list
      setTasks(prev => prev.filter(task => task.slug !== slug));
      
      // Trigger global refresh
      triggerTaskRefresh();
      
      return { success: true, message: 'Tugas berhasil dihapus' };
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Gagal menghapus tugas';
      setError(errorMessage);
      console.error('Error deleting task:', err);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  }, [triggerTaskRefresh]);

  // Toggle task status
  const toggleTaskStatus = useCallback(async (slug) => {
    const task = tasks.find(t => t.slug === slug);
    if (!task) return { success: false, error: 'Tugas tidak ditemukan' };

    const newStatus = task.task_status === 'selesai' ? 'belum_selesai' : 'selesai';
    return handleUpdateTask(slug, { status: newStatus });
  }, [tasks, handleUpdateTask]);

  // Auto fetch tasks on mount - hanya sekali
  useEffect(() => {
    fetchTasks();
  }, []); // Hanya dijalankan sekali saat mount

  // Listen to global task refresh trigger
  useEffect(() => {
    fetchTasks();
  }, [taskRefreshTrigger, fetchTasks]);

  return {
    // State
    tasks,
    loading,
    error,
    
    // Actions
    clearError,
    fetchTasks,
    refreshTasks: fetchTasks, // Alias untuk global refresh
    createTask: handleCreateTask,
    updateTask: handleUpdateTask,
    deleteTask: handleDeleteTask,
    toggleTaskStatus,
    triggerTaskRefresh, // Export trigger function
  };
}
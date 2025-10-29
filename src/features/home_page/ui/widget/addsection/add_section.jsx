import styles from './add_section.module.css';
import Tugas from '/assets/home/addtask.svg';
import Aktivitas from '/assets/home/addactivity.svg';
import AddEditForm from '../../../../crudtask/screen/addeditform.jsx';
import Toast from '../../../../../core/widgets/toast/toast.jsx';
import { createTask } from '../../../../../core/services/api/task_api_service.js';
import { createActivity } from '../../../../../core/services/api/activity_api_service.js';
import { useDataRefresh } from '../../../../../core/context/DataRefreshContext';
import React from 'react';
import { createPortal } from 'react-dom';
import ActivityCrudPage from '../../../../crudactivity/screen/activity-crud-page.jsx';

function AddSection({ onTaskAdded }) {
  const [isFormOpen, setIsFormOpen] = React.useState(false);
  const [showToast, setShowToast] = React.useState(false);
  const [toastConfig, setToastConfig] = React.useState({ title: '', message: '' });
  const [isActivityModalOpen, setIsActivityModalOpen] = React.useState(false);
  const [fabMenuOpen, setFabMenuOpen] = React.useState(false);
  
  // Get refresh triggers from context
  const { triggerTaskRefresh, triggerActivityRefresh } = useDataRefresh();
  
  // Cek jika layar <= 640px (max-sm)
  // Initialize to false and set actual value on mount to avoid SSR/render mismatch
  const [maxSm, setMaxSm] = React.useState(false);

  React.useEffect(() => {
    const handleResize = () => setMaxSm(window.innerWidth <= 640);
    // set initial value on mount
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Handle FAB main button click (toggle menu)
  const handleFabToggle = () => {
    setFabMenuOpen(!fabMenuOpen);
  };

  // Handle add task button click
  const handleAddTaskClick = () => {
    setIsFormOpen(true);
    setFabMenuOpen(false); // Close menu when form opens
  };

  // Handle form close
  const handleFormClose = () => {
    setIsFormOpen(false);
  };

  // Handle task save
  const handleTaskSave = async (taskData) => {
    try {
      
      // Prepare data for API (matching the format expected by createTask)
      const apiData = {
        title: taskData.task_title,
        description: taskData.task_description,
        deadline: taskData.task_deadline,
        estimatedDuration: taskData.estimated_task_duration,
        category: taskData.task_category,
        status: taskData.task_status || 'belum_selesai'
      };

      
      // Call API to create task
      const response = await createTask(apiData);
      
      // Trigger global task refresh
      triggerTaskRefresh();
      
      // Call the callback to refresh the task list if provided
      if (onTaskAdded) {
        onTaskAdded();
      }
      
      // Form will handle success toast via onSuccess callback
      // Close the form
      setIsFormOpen(false);
    } catch (error) {
      console.error('Error saving task from home page:', error);
      console.error('Error details:', error.response?.data);
      
      // Re-throw error so form can handle it via onError callback
      throw error;
    }
  };

  // Handle toast close - use useCallback to prevent re-renders
  const handleToastClose = React.useCallback(() => {
    setShowToast(false);
  }, []);

  // Handle add activity button click
  const handleAddActivity = () => {
    setIsActivityModalOpen(true);
    setFabMenuOpen(false); // Close menu when form opens
  };

  // Simpan aktivitas ke backend dan tampilkan toast
  const handleActivitySave = async (activityData) => {
    try {
      await createActivity(activityData);
      
      // Trigger global activity refresh
      triggerActivityRefresh();
      
      setIsActivityModalOpen(false);
      setToastConfig({ title: 'Berhasil', message: 'Aktivitas berhasil ditambahkan' });
      setShowToast(true);
      if (onTaskAdded) onTaskAdded();
    } catch (error) {
      setToastConfig({ title: 'Gagal', message: error.message || 'Gagal menambahkan aktivitas' });
      setShowToast(true);
    }
  };

  return (
    <>
      {/* Render FAB on small screens, keep inline buttons on larger screens */}
      {maxSm ? (
        // Render FAB into document.body to avoid parent stacking context/overflow issues
        // Hide FAB when any form is open
        (typeof document !== 'undefined' && !isFormOpen && !isActivityModalOpen)
          ? createPortal(
              <div className={styles.fabContainer}>
                {/* FAB Menu Items (appear when fabMenuOpen is true) */}
                {fabMenuOpen && (
                  <div className={styles.fabMenu}>
                    <button
                      className={styles.fabMenuItem}
                      onClick={handleAddTaskClick}
                      aria-label="Tambah Tugas"
                    >
                      <img src={Tugas} alt="Tugas" className={styles.fabMenuIcon} />
                      <span className={styles.fabMenuText}>Tambah Tugas</span>
                    </button>
                    <button
                      className={styles.fabMenuItem}
                      onClick={handleAddActivity}
                      aria-label="Tambah Aktivitas"
                    >
                      <img src={Aktivitas} alt="Aktivitas" className={styles.fabMenuIcon} />
                      <span className={styles.fabMenuText}>Tambah Aktivitas</span>
                    </button>
                  </div>
                )}
                
                {/* Main FAB Button with Plus Icon */}
                <button
                  className={styles.fabButton}
                  onClick={handleFabToggle}
                  aria-label="Tambah"
                  title="Tambah"
                >
                  <span className={styles.plusIcon}>+</span>
                </button>
              </div>,
              document.body
            )
          : null
      ) : (
        <div className={styles.addSection}>
          <button 
            className={styles.addTask + ' ' + styles.purpleButton}
            onClick={handleAddTaskClick}
          >
            <img src={Tugas} alt="Tugas" className={styles.whiteIcon} />
            {'Tambah Tugas'}
          </button>
          <button 
            className={styles.addActivity + ' ' + styles.purpleButton}
            onClick={handleAddActivity}
          >
            <img src={Aktivitas} alt="Aktivitas" className={styles.whiteIcon} />
            {'Tambah Aktivitas'}
          </button>
        </div>
      )}
      {/* Modal Tambah Aktivitas */}
      <ActivityCrudPage
        isOpen={isActivityModalOpen}
        onClose={() => setIsActivityModalOpen(false)}
        onSave={handleActivitySave}
        activity={null}
      />

      {/* Add/Edit Form Popup */}
      <AddEditForm
        isOpen={isFormOpen}
        onClose={handleFormClose}
        onSave={handleTaskSave}
        onSuccess={({ title, message }) => {
          setToastConfig({ title, message });
          setShowToast(true);
        }}
        onError={({ title, message }) => {
          setToastConfig({ title, message });
          setShowToast(true);
        }}
        onDataChanged={() => {
          // Trigger real-time data refresh
          if (onTaskAdded) {
            onTaskAdded();
          }
        }}
        task={null} // null for add mode
      />

      {/* Toast Notification */}
      <Toast
        isOpen={showToast}
        title={toastConfig.title}
        message={toastConfig.message}
        onClose={handleToastClose}
        duration={3000}
      />
    </>
  );
}
export default AddSection;

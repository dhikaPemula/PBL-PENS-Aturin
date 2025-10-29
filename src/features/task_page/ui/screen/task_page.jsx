import React, { useState, useEffect } from "react";
import { DragDropContext } from "@hello-pangea/dnd";
import styles from "./task_page.module.css";
import useTaskList from "../../../../core/hooks/useTaskList.js";
import AddSection from "../widget/addbutton/addbutton.jsx";
import Search from "../widget/search/search.jsx";
import StatusFilter from "../widget/statusfilter/statusfilter.jsx";
import CategoryFilter from "../widget/categoryfilter/categoryfilter.jsx";
import AddEditForm from "../../../crudtask/screen/addeditform.jsx";
import Toast from "../../../../core/widgets/toast/toast.jsx";
import List from "../widget/list/list.jsx";
import UpperSection from "../widget/uppersection/uppersection.jsx";
import Detail from "../../../detail_task_and_activity/detail";
import FAB from "../../../../core/widgets/fab/fab.jsx";

function TaskPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [isAddEditFormOpen, setIsAddEditFormOpen] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState(null);
  const [showToastNotification, setShowToastNotification] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [selectedTaskForDetail, setSelectedTaskForDetail] = useState(null);
  const [toastConfig, setToastConfig] = useState({
    type: "success",
    title: "",
    message: "",
  });
  const [taskList, setTaskList] = useState([]);

  const {
    tasks,
    loading,
    error,
    createTask,
    updateTask,
    deleteTask,
    clearError,
    refreshTasks,
  } = useTaskList();

  // Hanya update ketika tasks dari server berubah
  useEffect(() => {
    if (tasks) {
      setTaskList(tasks);
    }
  }, [tasks]);

  // Filtering logic
  const filteredTasks = taskList.filter((task) => {
    let match = true;
    if (searchQuery && searchQuery.trim() !== "") {
      const q = searchQuery.toLowerCase();
      match =
        match &&
        ((task.task_title || "").toLowerCase().includes(q) ||
          (task.task_description || "").toLowerCase().includes(q) ||
          (task.task_category || "").toLowerCase().includes(q));
    }
    if (categoryFilter && categoryFilter !== "") {
      match =
        match &&
        (task.task_category || "").toLowerCase() ===
          categoryFilter.toLowerCase();
    }
    if (statusFilter && statusFilter !== "") {
      match = match && task.task_status === statusFilter;
    }
    return match;
  });

  // Group filteredTasks by status for List
  const tasksByStatus = {
    terlambat: [],
    belum_selesai: [],
    selesai: [],
  };
  filteredTasks.forEach((task) => {
    if (tasksByStatus[task.task_status])
      tasksByStatus[task.task_status].push(task);
  });

  // Function untuk update server di background tanpa refresh
  const updateTaskInBackground = async (taskSlug, newStatus) => {
    try {
      // Siapkan data untuk update
      const updateData = {
        status: newStatus,
      };

      // Atur task_completed_at berdasarkan status baru
      if (newStatus === 'selesai') {
        // Jika status diubah ke 'selesai', set task_completed_at ke hari ini dengan waktu sekarang
        const now = new Date();
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const day = String(now.getDate()).padStart(2, '0');
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const seconds = String(now.getSeconds()).padStart(2, '0');
        updateData.task_completed_at = `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
      } else if (newStatus === 'belum_selesai') {
        // Jika status diubah ke 'belum_selesai', set task_completed_at ke null
        updateData.task_completed_at = null;
      }
      
      // Gunakan silent: true untuk update tanpa loading state dan tanpa mempengaruhi UI
      const result = await updateTask(taskSlug, updateData, { silent: true }); // <- Silent update untuk drag & drop
      
      if (result && result.success !== false) {
        displayToast({
          title: "Berhasil",
          message: "Status tugas berhasil diperbarui",
        });
      } else {
        throw new Error(result?.error || "Gagal memperbarui status tugas");
      }
    } catch (error) {
      // Jika server update gagal, revert UI ke state sebelumnya
      setTaskList(tasks); // Kembali ke data server terakhir
      displayToast({
        type: "error",
        title: "Gagal",
        message: error.message || "Gagal memperbarui status tugas",
      });
    }
  };

  const handleOnDragEnd = async (result) => {
    const { source, destination } = result;
    
    if (!destination) return;
    if (
      source.droppableId === destination.droppableId &&
      source.index === destination.index
    ) return;

    // Cari task yang di-drag
    const sourceArray = tasksByStatus[source.droppableId];
    const draggedTask = sourceArray[source.index];
    
    if (!draggedTask) return;

    // Jika hanya reorder dalam kolom yang sama, tidak perlu update server
    if (source.droppableId === destination.droppableId) {
      // Hanya update urutan lokal
      const newTaskList = [...taskList];
      const sourceIndex = newTaskList.findIndex(t => t.id === draggedTask.id);
      const [movedTask] = newTaskList.splice(sourceIndex, 1);
      
      // Hitung posisi baru
      const sameStatusTasks = newTaskList.filter(t => t.task_status === source.droppableId);
      const insertIndex = newTaskList.findIndex(t => t.id === sameStatusTasks[destination.index]?.id);
      
      if (insertIndex >= 0) {
        newTaskList.splice(insertIndex, 0, movedTask);
      } else {
        newTaskList.push(movedTask);
      }
      
      setTaskList(newTaskList);
      return;
    }

    // Update status secara optimistic (langsung update UI)
    const updatedTask = { ...draggedTask, task_status: destination.droppableId };
    
    // Update task_completed_at berdasarkan status baru untuk optimistic update
    if (destination.droppableId === 'selesai') {
      const now = new Date();
      const year = now.getFullYear();
      const month = String(now.getMonth() + 1).padStart(2, '0');
      const day = String(now.getDate()).padStart(2, '0');
      const hours = String(now.getHours()).padStart(2, '0');
      const minutes = String(now.getMinutes()).padStart(2, '0');
      const seconds = String(now.getSeconds()).padStart(2, '0');
      updatedTask.task_completed_at = `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
    } else if (destination.droppableId === 'belum_selesai') {
      updatedTask.task_completed_at = null;
    }
    
    const newTaskList = taskList.map(task => 
      task.id === draggedTask.id ? updatedTask : task
    );
    
    // Update UI langsung
    setTaskList(newTaskList);

    // Update ke server tanpa memicu refresh
    updateTaskInBackground(draggedTask.slug, destination.droppableId);
  };

  const handleSearchChange = (query) => setSearchQuery(query);
  const handleStatusChange = (status) => setStatusFilter(status);
  const handleCategoryChange = (category) => setCategoryFilter(category);
  const handleAddNewTask = () => {
    setTaskToEdit(null);
    setIsAddEditFormOpen(true);
  };
  const handleEditTask = (task) => {
    setTaskToEdit(task);
    setIsAddEditFormOpen(true);
  };
  const handleDeleteTask = async (task) => {
    try {
      const result = await deleteTask(task.slug);
      if (result.success) return result;
      else throw new Error(result.error || "Gagal menghapus tugas");
    } catch (error) {
      throw error;
    }
  };
  const handleShowDetail = (task) => {
    setSelectedTaskForDetail(task);
    setShowDetailModal(true);
  };
  const handleCloseDetailModal = () => {
    setShowDetailModal(false);
    setSelectedTaskForDetail(null);
  };
  const handleEditFromDetail = (task) => {
    setShowDetailModal(false);
    setSelectedTaskForDetail(null);
    setTaskToEdit(task);
    setIsAddEditFormOpen(true);
  };
  const handleCloseAddEditForm = () => {
    setIsAddEditFormOpen(false);
    setTaskToEdit(null);
  };
  const handleSaveTask = async (taskData) => {
    try {
      let result;
      if (taskToEdit) {
        const updateData = {
          title: taskData.task_title,
          description: taskData.task_description,
          deadline: taskData.task_deadline,
          category: taskData.task_category,
          status: taskData.task_status,
        };
        if (
          taskData.estimated_task_duration &&
          taskData.estimated_task_duration.trim() !== ""
        ) {
          updateData.estimatedDuration = taskData.estimated_task_duration;
        }
        result = await updateTask(taskToEdit.slug, updateData);
      } else {
        const createData = {
          title: taskData.task_title,
          description: taskData.task_description,
          deadline: taskData.task_deadline,
          category: taskData.task_category,
          status: taskData.task_status || "belum_selesai",
        };
        if (
          taskData.estimated_task_duration &&
          taskData.estimated_task_duration.trim() !== ""
        ) {
          createData.estimatedDuration = taskData.estimated_task_duration;
        }
        result = await createTask(createData);
      }
      if (result.success) handleCloseAddEditForm();
      else
        console.error("Failed to save task:", result.error || "Unknown error");
    } catch (error) {
      console.error("Error saving task:", error);
    }
  };
  const displayToast = (config) => {
    setToastConfig(config);
    setShowToastNotification(true);
  };

  return (
    <div className={styles.container}>
      <div>
        <div className={styles.upperSection}>
          <div className={styles.tugas}>
            <UpperSection />
          </div>
          <div className={styles.addSection}>
            <AddSection onAddTask={handleAddNewTask} />
          </div>
        </div>
        <div className={styles.filteringSection}>
          <div className={styles.searchSection}>
            <Search
              onSearchChange={handleSearchChange}
              placeholder="Cari tugas..."
            />
          </div>
          <div className={styles.filterSection}>
            <StatusFilter
              onStatusChange={handleStatusChange}
              placeholder="Semua status"
            />
          </div>
          <div className={styles.categorySection}>
            <CategoryFilter
              onCategoryChange={handleCategoryChange}
              placeholder="Semua kategori"
            />
          </div>
        </div>
        <DragDropContext onDragEnd={handleOnDragEnd}>
          <div
            className={styles.listSection}
            style={{
              display: "flex",
              gap: 32,
              minHeight: 500,
              alignItems: "flex-start",
              paddingBottom: 16,
              width: "100%",
              maxWidth: "100vw",
            }}
          >
            <List
              tasks={filteredTasks}
              loading={loading}
              error={error}
              searchQuery={searchQuery}
              currentStatus={statusFilter}
              currentCategory={categoryFilter}
              onEditTask={handleEditTask}
              onDeleteTask={handleDeleteTask}
              onDeleteSuccess={displayToast}
              onShowDetail={handleShowDetail}
            />
          </div>
        </DragDropContext>
      </div>
      <AddEditForm
        isOpen={isAddEditFormOpen}
        onClose={handleCloseAddEditForm}
        task={taskToEdit}
        onSave={handleSaveTask}
        onSuccess={displayToast}
        onError={displayToast}
      />
      <Toast
        isOpen={showToastNotification}
        title={toastConfig.title}
        message={toastConfig.message}
        onClose={() => setShowToastNotification(false)}
        duration={3000}
      />
      <Detail
        isOpen={showDetailModal}
        onClose={handleCloseDetailModal}
        data={selectedTaskForDetail}
        type="task"
        onEdit={handleEditFromDetail}
      />
      
      {/* FAB for mobile - hide when form is open */}
      <FAB
        onClick={handleAddNewTask}
        icon="+"
        ariaLabel="Tambah Tugas"
        title="Tambah Tugas"
        hide={isAddEditFormOpen || showDetailModal}
      />
    </div>
  );
}

export default TaskPage;
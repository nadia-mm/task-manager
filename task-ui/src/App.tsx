import { useEffect, useState, useCallback } from "react";
import { Container, Box, Typography, Alert, IconButton, CircularProgress, Fab } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import AddIcon from "@mui/icons-material/Add";
import { taskApi } from "./api/task";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import ConfirmDialog from "./components/ConfirmDialog";
import type { Task, TaskStatus } from "./types";

const getUserFriendlyError = (err: unknown): string => {
  if (err instanceof Error) {
    const message = err.message.toLowerCase();
    
    if (message.includes('failed to fetch') || message.includes('network')) {
      return "Unable to connect to the server. Please check your internet connection and try again.";
    }
    
    if (message.includes('api error')) {
      if (message.includes('400')) {
        return "Invalid data provided. Please check your input and try again.";
      }
      if (message.includes('404')) {
        return "The requested task was not found. It may have been deleted.";
      }
      if (message.includes('500')) {
        return "Server error occurred. Please try again later.";
      }
      if (message.includes('401') || message.includes('403')) {
        return "You don't have permission to perform this action.";
      }
    }
    
    return err.message;
  }
  
  return "An unexpected error occurred. Please try again.";
};

const formatError = (err: unknown, prefix: string): string => 
  `${prefix}. ${getUserFriendlyError(err)}`;

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [editingTask, setEditingTask] = useState<Task | undefined>(undefined);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<{ isOpen: boolean; taskId?: number; taskTitle?: string }>({
    isOpen: false
  });
  const [formOpen, setFormOpen] = useState(false);

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await taskApi.getAllTasks();
      setTasks(data);
    } catch (err) {
      setError(formatError(err, "Failed to load tasks"));
    } finally {
      setLoading(false);
    }
  }, []);

  const handleCreateTask = useCallback(async (task: Task) => {
    setError(null);
    try {
      const newTask = await taskApi.createTask(task);
      setTasks(prev => [...prev, newTask]);
      setFormOpen(false);
    } catch (err) {
      setError(formatError(err, "Failed to create task"));
    }
  }, []);

  const handleUpdateTask = useCallback(async (task: Task) => {
    if (!task.id) return;
    setError(null);
    try {
      const updatedTask = await taskApi.updateTask(task.id, task);
      setTasks(prev => prev.map((t) => (t.id === task.id ? updatedTask : t)));
      setEditingTask(undefined);
      setFormOpen(false);
    } catch (err) {
      setError(formatError(err, "Failed to update task"));
    }
  }, []);

  const handleDeleteTask = useCallback(async (id: number) => {
    const task = tasks.find(t => t.id === id);
    setDeleteConfirm({
      isOpen: true,
      taskId: id,
      taskTitle: task?.title || "this task"
    });
  }, [tasks]);

  const confirmDelete = useCallback(async () => {
    const { taskId } = deleteConfirm;
    if (!taskId) return;

    setDeleteConfirm({ isOpen: false });
    setError(null);
    try {
      await taskApi.deleteTask(taskId);
      setTasks(prev => prev.filter((t) => t.id !== taskId));
    } catch (err) {
      setError(formatError(err, "Failed to delete task"));
    }
  }, [deleteConfirm]);

  const cancelDelete = useCallback(() => {
    setDeleteConfirm({ isOpen: false });
  }, []);

  const handleStatusChange = useCallback(async (id: number, status: TaskStatus) => {
    setTasks(prev => {
      const task = prev.find((t) => t.id === id);
      if (!task) return prev;
      
      setError(null);
      taskApi.updateTask(id, { ...task, status })
        .then(updatedTask => {
          setTasks(current => current.map((t) => (t.id === id ? updatedTask : t)));
        })
        .catch(err => {
          setError(formatError(err, "Failed to update status"));
        });
      
      return prev;
    });
  }, []);

  const handleEdit = useCallback((task: Task) => {
    setEditingTask(task);
    setFormOpen(true);
    setError(null);
  }, []);

  const handleCancelEdit = useCallback(() => {
    setEditingTask(undefined);
    setFormOpen(false);
    setError(null);
  }, []);

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <Box
        sx={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          py: 3,
          mb: 4,
          boxShadow: 3,
        }}
      >
        <Container maxWidth="lg">
          <Typography variant="h3" component="h1" sx={{ color: 'white', fontWeight: 700 }}>
            📝 Task manager
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg">
        {error && (
          <Alert
            severity="error"
            sx={{ mb: 3 }}
            action={
              <IconButton
                aria-label="close"
                color="inherit"
                size="small"
                onClick={() => setError(null)}
              >
                <CloseIcon fontSize="inherit" />
              </IconButton>
            }
          >
            {error}
          </Alert>
        )}

        {loading ? (
          <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', py: 8, gap: 2 }}>
            <CircularProgress size={60} />
            <Typography variant="h6" color="text.secondary">
              Loading tasks...
            </Typography>
          </Box>
        ) : (
          <TaskList
            tasks={tasks}
            onEdit={handleEdit}
            onDelete={handleDeleteTask}
            onStatusChange={handleStatusChange}
          />
        )}
      </Container>

      <Fab
        color="primary"
        aria-label="add task"
        sx={{ position: 'fixed', bottom: 32, right: 32 }}
        onClick={() => {
          setEditingTask(undefined);
          setFormOpen(true);
        }}
      >
        <AddIcon />
      </Fab>

      <TaskForm
        open={formOpen}
        onSubmit={editingTask ? handleUpdateTask : handleCreateTask}
        initial={editingTask}
        onClose={handleCancelEdit}
      />

      <ConfirmDialog
        isOpen={deleteConfirm.isOpen}
        title="Delete Task"
        message={`Are you sure you want to delete "${deleteConfirm.taskTitle}"? This action cannot be undone.`}
        onConfirm={confirmDelete}
        onCancel={cancelDelete}
        variant="danger"
      />
    </Box>
  );
}

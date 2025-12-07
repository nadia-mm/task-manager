import { useState, useEffect, useCallback } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  MenuItem,
  Button,
  Box,
  Stack,
  IconButton,
} from "@mui/material";
import SaveIcon from "@mui/icons-material/Save";
import CancelIcon from "@mui/icons-material/Cancel";
import CloseIcon from "@mui/icons-material/Close";
import { Task, TaskStatus, STATUS_LABELS } from "../types";

interface Props {
  open: boolean;
  onSubmit: (task: Task) => Promise<void> | void;
  initial?: Task;
  onClose: () => void;
}

const EMPTY_TASK: Omit<Task, 'id'> = {
  title: "",
  description: "",
  status: TaskStatus.TODO,
  dueDate: "",
  category: ""
};

type ValidationRules = {
  required?: boolean; 
  maxLength?: number 
}

const VALIDATION_RULES: Record<keyof Omit<Task, 'id' | 'status' | 'dueDate'>, ValidationRules> = {
  title: { required: true, maxLength: 100 },
  category: { required: true, maxLength: 15 },
  description: { maxLength: 500 }
} as const;

    const validateField = (field: keyof typeof VALIDATION_RULES, value: string | undefined) => {
      const rules = VALIDATION_RULES[field];
      if (rules.required && !value?.trim()) {
        return `${field.charAt(0).toUpperCase() + field.slice(1)} is required`;
      }
      if (value && rules.maxLength && value.length > rules.maxLength) {
        return `${field.charAt(0).toUpperCase() + field.slice(1)} must not exceed ${rules.maxLength} characters`;
      }
      return null;
    };

export default function TaskForm({ open, onSubmit, initial, onClose }: Props) {
  const [task, setTask] = useState<Task>(initial || EMPTY_TASK);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (open) {
      if (initial) {
        setTask(initial);
      } else {
        setTask(EMPTY_TASK);
      }
      setErrors({});
    }
  }, [open, initial]);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setTask(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: "" }));
  }, [errors]);

  const validate = useCallback((): boolean => {
    const newErrors: Record<string, string> = {};

    (['title', 'description', 'category'] as const).forEach(field => {
      const error = validateField(field, task[field]);
      if (error) newErrors[field] = error;
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [task]);

  const submit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validate() || isSubmitting) return;

    setIsSubmitting(true);
    try {
      await onSubmit({
        ...task,
        description: task.description?.trim() || undefined,
        dueDate: task.dueDate || undefined,
        category: task.category?.trim()
      });
      
      if (!initial) {
        setTask(EMPTY_TASK);
        setErrors({});
      }
    } finally {
      setIsSubmitting(false);
    }
  }, [task, validate, onSubmit, isSubmitting, initial]);

  const handleReset = useCallback(() => {
    setTask(EMPTY_TASK);
    setErrors({});
  }, []);

  const handleClose = () => {
    setErrors({});
    onClose();
  };

  const getHelperText = (field: keyof typeof VALIDATION_RULES, value: string) => 
    errors[field] || `${value.length}/${VALIDATION_RULES[field].maxLength}`;

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        {initial ? "✏️ Edit Task" : "➕ Add New Task"}
        <IconButton
          aria-label="close"
          onClick={handleClose}
          sx={{ color: 'grey.500' }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent>
        <Box component="form" onSubmit={submit} noValidate sx={{ mt: 1 }}>
        <Stack spacing={2}>
          <TextField
            fullWidth
            label="Task title"
            name="title"
            required
            value={task.title || ""}
            onChange={handleChange}
            error={!!errors.title}
            helperText={getHelperText('title', task.title || "")}
            disabled={isSubmitting}
            placeholder="Enter task title"
            slotProps={{ inputLabel: { shrink: true } }}
          />

          <TextField
            fullWidth
            multiline
            rows={4}
            label="Description"
            name="description"
            value={task.description || ""}
            onChange={handleChange}
            error={!!errors.description}
            helperText={getHelperText('description', task.description || "")}
            disabled={isSubmitting}
            placeholder="Enter task description (optional)"
            slotProps={{ inputLabel: { shrink: true } }}
          />

          <Box sx={{ display: "flex", gap: 2 }}>
            <TextField
              fullWidth
              select
              label="Status"
              name="status"
              value={task.status}
              onChange={handleChange}
              disabled={isSubmitting}
              slotProps={{ inputLabel: { shrink: true } }}
            >
              <MenuItem value={TaskStatus.TODO}>{STATUS_LABELS[TaskStatus.TODO]}</MenuItem>
              <MenuItem value={TaskStatus.IN_PROGRESS}>{STATUS_LABELS[TaskStatus.IN_PROGRESS]}</MenuItem>
              <MenuItem value={TaskStatus.DONE}>{STATUS_LABELS[TaskStatus.DONE]}</MenuItem>
            </TextField>

            <TextField
              fullWidth
              type="date"
              label="Due date"
              name="dueDate"
              value={task.dueDate}
              onChange={handleChange}
              disabled={isSubmitting}
              slotProps={{ inputLabel: { shrink: true } }}
            />
          </Box>

          <TextField
            fullWidth
            label="Category"
            name="category"
            required
            value={task.category || ""}
            onChange={handleChange}
            error={!!errors.category}
            helperText={getHelperText('category', task.category || "")}
            disabled={isSubmitting}
            placeholder="Enter task category"
            slotProps={{ inputLabel: { shrink: true } }}
          />

          <Box sx={{ display: "flex", gap: 2, justifyContent: "flex-end", pt: 2 }}>
            <Button
              variant="outlined"
              onClick={handleClose}
              disabled={isSubmitting}
              startIcon={<CancelIcon />}
            >
              Cancel
            </Button>
            {!initial && (
              <Button
                variant="outlined"
                onClick={handleReset}
                disabled={isSubmitting}
              >
                Reset
              </Button>
            )}
            <Button
              type="submit"
              variant="contained"
              disabled={isSubmitting}
              startIcon={<SaveIcon />}
            >
              {isSubmitting ? "Submitting..." : initial ? "Update" : "Create"}
            </Button>
          </Box>
        </Stack>
      </Box>
      </DialogContent>
    </Dialog>
  );
}

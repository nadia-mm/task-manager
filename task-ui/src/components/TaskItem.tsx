import {
  Card,
  CardContent,
  Typography,
  MenuItem,
  TextField,
  Button,
  Box,
  Chip,
  Stack,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import LabelIcon from "@mui/icons-material/Label";
import { TaskStatus, STATUS_LABELS } from "../types";
import type { Task } from "../types";

interface Props {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: number) => void;
  onStatusChange: (id: number, status: TaskStatus) => void;
}

const STATUS_COLORS = {
  [TaskStatus.TODO]: "warning",
  [TaskStatus.IN_PROGRESS]: "info",
  [TaskStatus.DONE]: "success"
} as const;

export default function TaskItem({ task, onEdit, onDelete, onStatusChange }: Props) {

  const formatDate = (dateString?: string) => {
    if (!dateString) return null;
    const date = new Date(dateString);
    return date.toLocaleDateString("de-DE");
  };

  const isOverdue = (dateString?: string) => {
    if (!dateString) return false;
    const dueDate = new Date(dateString);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return dueDate < today && task.status !== TaskStatus.DONE;
  };

  return (
    <Card variant="outlined" sx={{ '&:hover': { boxShadow: 3 }, transition: 'box-shadow 0.3s' }}>
      <CardContent>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 2 }}>
          <Typography variant="h6" component="h3" sx={{ flex: 1, mr: 2 }}>
            {task.title}
          </Typography>
          <TextField
            select
            size="small"
            value={task.status}
            onChange={(e) => onStatusChange(task.id!, e.target.value as TaskStatus)}
            sx={{ minWidth: 140 }}
          >
            <MenuItem value={TaskStatus.TODO}>{STATUS_LABELS[TaskStatus.TODO]}</MenuItem>
            <MenuItem value={TaskStatus.IN_PROGRESS}>{STATUS_LABELS[TaskStatus.IN_PROGRESS]}</MenuItem>
            <MenuItem value={TaskStatus.DONE}>{STATUS_LABELS[TaskStatus.DONE]}</MenuItem>
          </TextField>
        </Box>

        {task.description && (
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            {task.description}
          </Typography>
        )}

        <Stack direction="row" spacing={1} sx={{ mb: 2 }} flexWrap="wrap">
          <Chip
            icon={<LabelIcon />}
            label={STATUS_LABELS[task.status]}
            color={STATUS_COLORS[task.status]}
            size="small"
          />
          {task.category && (
            <Chip
              label={task.category}
              size="small"
              variant="outlined"
            />
          )}
          {task.dueDate && (
            <Chip
              icon={<CalendarTodayIcon />}
              label={`Due: ${formatDate(task.dueDate)}`}
              size="small"
              color={isOverdue(task.dueDate) ? "error" : "default"}
              variant={isOverdue(task.dueDate) ? "filled" : "outlined"}
            />
          )}
        </Stack>

        <Box sx={{ display: "flex", gap: 1, justifyContent: "flex-end" }}>
          <Button
            size="small"
            variant="outlined"
            startIcon={<EditIcon />}
            onClick={() => onEdit(task)}
          >
            Edit
          </Button>
          <Button
            size="small"
            variant="outlined"
            color="error"
            startIcon={<DeleteIcon />}
            onClick={() => onDelete(task.id!)}
          >
            Delete
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}

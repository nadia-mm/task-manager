import { useState, useMemo } from "react";
import {
  Paper,
  Box,
  Typography,
  MenuItem,
  TextField,
  Button,
  Pagination,
  Stack,
} from "@mui/material";
import TaskItem from "./TaskItem";
import SearchFilter from "./SearchFilter";
import { Task, TaskStatus, TaskStatusFilter } from "../types";

interface Props {
  tasks: Task[];
  onEdit: (task: Task) => void;
  onDelete: (id: number) => void;
  onStatusChange: (id: number, status: TaskStatus) => void;
}

type SortOption = "status" | "dueDate" | "none";

const ITEMS_PER_PAGE = 5;
export const NO_TASKS_MESSAGE = "No tasks available. Please add a new task.";
export const NO_FILTERED_TASKS_MESSAGE = "No tasks found matching your filters.";

export default function TaskList({ tasks, onEdit, onDelete, onStatusChange }: Props) {
  const [sortBy, setSortBy] = useState<SortOption>("none");
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<TaskStatusFilter>("ALL");
  const [filterCategory, setFilterCategory] = useState("ALL");

  const categories = useMemo(() => {
    const uniqueCategories = new Set(tasks.map(t => t.category).filter(Boolean));
    return Array.from(uniqueCategories).sort() as string[];
  }, [tasks]);

  const filteredTasks = useMemo(() => {
    return tasks.filter(task => {
      const matchesSearch = searchQuery.trim() === "" || 
        task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (task.description || "").toLowerCase().includes(searchQuery.toLowerCase());

      const matchesStatus = filterStatus === "ALL" || task.status === filterStatus;


      const matchesCategory = filterCategory === "ALL" || task.category === filterCategory;

      return matchesSearch && matchesStatus && matchesCategory;
    });
  }, [tasks, searchQuery, filterStatus, filterCategory]);

  const sortedTasks = useMemo(() => {
    const tasksCopy = [...filteredTasks];
    switch (sortBy) {
      case "status": {
        const statusOrder = Object.values(TaskStatus).sort();
        return tasksCopy.sort((a, b) => statusOrder.indexOf(a.status) - statusOrder.indexOf(b.status));
      }
      case "dueDate": {
        return tasksCopy.sort((a, b) => {
          if (!a.dueDate) return 1;
          if (!b.dueDate) return -1;
          return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
        });
      }
      default:
        return tasksCopy;
    }
  }, [filteredTasks, sortBy]);

  const totalPages = Math.ceil(sortedTasks.length / ITEMS_PER_PAGE);
  
  const paginatedTasks = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;
    return sortedTasks.slice(startIndex, endIndex);
  }, [sortedTasks, currentPage]);

  useMemo(() => {
    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(1);
    }
  }, [totalPages, currentPage, searchQuery, filterStatus, filterCategory]);

  const goToPage = (page: number) => {
    setCurrentPage(Math.max(1, Math.min(page, totalPages)));
  };

  if (tasks.length === 0) {
    return (
      <Paper sx={{ p: 4, textAlign: "center" }}>
        <Typography variant="h6" color="text.secondary">
          {NO_TASKS_MESSAGE}
        </Typography>
      </Paper>
    );
  }

  const hasActiveFilters = searchQuery !== "" || filterStatus !== "ALL" || filterCategory !== "ALL";
  const showNoResults = filteredTasks.length === 0 && hasActiveFilters;

  return (
    <Paper elevation={3} sx={{ p: 3 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
        <Typography variant="h5" component="h2" sx={{ fontWeight: 600 }}>
          Your tasks ({filteredTasks.length}{filteredTasks.length !== tasks.length ? ` of ${tasks.length}` : ""})
        </Typography>
        <TextField
          select
          size="small"
          label="Sort by"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as SortOption)}
          sx={{ minWidth: 150 }}
        >
          <MenuItem value="none">-</MenuItem>
          <MenuItem value="status">Status</MenuItem>
          <MenuItem value="dueDate">Due date</MenuItem>
        </TextField>
      </Box>

      <SearchFilter
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        filterStatus={filterStatus}
        onFilterChange={setFilterStatus}
        filterCategory={filterCategory}
        onCategoryChange={setFilterCategory}
        categories={categories}
      />

      {showNoResults ? (
        <Box sx={{ textAlign: "center", py: 4 }}>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
            {NO_FILTERED_TASKS_MESSAGE}
          </Typography>
          <Button
            variant="outlined"
            onClick={() => {
              setSearchQuery("");
              setFilterStatus("ALL");
              setFilterCategory("ALL");
            }}
          >
            Clear Filters
          </Button>
        </Box>
      ) : (
        <>
          <Stack spacing={2}>
            {paginatedTasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onEdit={onEdit}
                onDelete={onDelete}
                onStatusChange={onStatusChange}
              />
            ))}
          </Stack>

          {totalPages > 1 && (
            <Box sx={{ display: "flex", justifyContent: "center", mt: 3 }}>
              <Pagination
                count={totalPages}
                page={currentPage}
                onChange={(_, page) => goToPage(page)}
                color="primary"
                size="large"
                showFirstButton
                showLastButton
              />
            </Box>
          )}
        </>
      )}
    </Paper>
  );
}

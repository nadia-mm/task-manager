import { Box, TextField, MenuItem, InputAdornment, IconButton } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import ClearIcon from "@mui/icons-material/Clear";
import { TaskStatusFilter, TaskStatus, STATUS_LABELS } from "../types";


interface SearchFilterProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  filterStatus: TaskStatusFilter;
  onFilterChange: (status: TaskStatusFilter) => void;
  filterCategory: string;
  onCategoryChange: (category: string) => void;
  categories: string[];
}

export default function SearchFilter({
  searchQuery,
  onSearchChange,
  filterStatus,
  onFilterChange,
  filterCategory,
  onCategoryChange,
  categories
}: SearchFilterProps) {
  return (
    <Box sx={{ mb: 3 }}>
      <TextField
        fullWidth
        placeholder="Search tasks by title or description..."
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        sx={{ mb: 2 }}
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
            endAdornment: searchQuery && (
              <InputAdornment position="end">
                <IconButton
                  aria-label="clear search"
                  onClick={() => onSearchChange("")}
                  edge="end"
                  size="small"
                >
                  <ClearIcon />
                </IconButton>
              </InputAdornment>
            ),
          }
        }}
      />

      <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
        <TextField
          select
          label="Filter by status"
          value={filterStatus}
          onChange={(e) => onFilterChange(e.target.value as TaskStatusFilter)}
          sx={{ flex: 1, minWidth: 200 }}
        >
          <MenuItem value="ALL">All status</MenuItem>
          <MenuItem value={TaskStatus.TODO}>{STATUS_LABELS[TaskStatus.TODO]}</MenuItem>
          <MenuItem value={TaskStatus.IN_PROGRESS}>{STATUS_LABELS[TaskStatus.IN_PROGRESS]}</MenuItem>
          <MenuItem value={TaskStatus.DONE}>{STATUS_LABELS[TaskStatus.DONE]}</MenuItem>
        </TextField>

        {categories.length > 0 && (
          <TextField
            select
            label="Filter by category"
            value={filterCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
            sx={{ flex: 1, minWidth: 200 }}
          >
            <MenuItem value="ALL">All categories</MenuItem>
            {categories.map((category) => (
              <MenuItem key={category} value={category}>
                {category}
              </MenuItem>
            ))}
          </TextField>
        )}
      </Box>
    </Box>
  );
}

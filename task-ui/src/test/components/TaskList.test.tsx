import { describe, it, expect, vi } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ThemeProvider, createTheme } from '@mui/material'
import TaskList, { NO_FILTERED_TASKS_MESSAGE, NO_TASKS_MESSAGE } from '../../components/TaskList'
import { TaskStatus, Task } from '../../types';

const theme = createTheme();

const renderWithTheme = (component: React.ReactElement) => {
  return render(<ThemeProvider theme={theme}>{component}</ThemeProvider>)
}

const mockTasks: Task[] = [
  {
    id: 1,
    title: 'Task 1',
    description: 'Description 1',
    status: TaskStatus.TODO,
    dueDate: '2025-12-31',
    category: 'Work'
  },
  {
    id: 2,
    title: 'Task 2',
    description: 'Description 2',
    status: TaskStatus.IN_PROGRESS,
    dueDate: '2025-11-30',
    category: 'Personal'
  },
  {
    id: 3,
    title: 'Task 3',
    description: 'Description 3',
    status: TaskStatus.DONE,
    dueDate: '2025-10-15',
    category: 'Work'
  }
]

describe('TaskList', () => {
  it('renders all tasks', () => {
    const mockEdit = vi.fn()
    const mockDelete = vi.fn()
    const mockStatusChange = vi.fn()

    renderWithTheme(
      <TaskList
        tasks={mockTasks}
        onEdit={mockEdit}
        onDelete={mockDelete}
        onStatusChange={mockStatusChange}
      />
    )

    expect(screen.getByText('Task 1')).toBeInTheDocument()
    expect(screen.getByText('Task 2')).toBeInTheDocument()
    expect(screen.getByText('Task 3')).toBeInTheDocument()
  })

  it('shows empty state when no tasks', () => {
    const mockEdit = vi.fn()
    const mockDelete = vi.fn()
    const mockStatusChange = vi.fn()

    renderWithTheme(
      <TaskList
        tasks={[]}
        onEdit={mockEdit}
        onDelete={mockDelete}
        onStatusChange={mockStatusChange}
      />
    )

    expect(screen.getByText(NO_TASKS_MESSAGE)).toBeInTheDocument()
  })

  it('displays task count correctly', () => {
    const mockEdit = vi.fn()
    const mockDelete = vi.fn()
    const mockStatusChange = vi.fn()

    renderWithTheme(
      <TaskList
        tasks={mockTasks}
        onEdit={mockEdit}
        onDelete={mockDelete}
        onStatusChange={mockStatusChange}
      />
    )

    expect(screen.getByText(/Your Tasks \(3\)/i)).toBeInTheDocument()
  })

  it('filters tasks by search query', async () => {
    const mockEdit = vi.fn()
    const mockDelete = vi.fn()
    const mockStatusChange = vi.fn()
    const user = userEvent.setup()

    renderWithTheme(
      <TaskList
        tasks={mockTasks}
        onEdit={mockEdit}
        onDelete={mockDelete}
        onStatusChange={mockStatusChange}
      />
    )

    const searchInput = screen.getByPlaceholderText(/search tasks/i)
    await user.type(searchInput, 'Task 1')

    await waitFor(() => {
      expect(screen.getByText('Task 1')).toBeInTheDocument()
      expect(screen.queryByText('Task 2')).not.toBeInTheDocument()
      expect(screen.queryByText('Task 3')).not.toBeInTheDocument()
    })
  })

  it('filters tasks by status', async () => {
    const mockEdit = vi.fn()
    const mockDelete = vi.fn()
    const mockStatusChange = vi.fn()
    const user = userEvent.setup()

    renderWithTheme(
      <TaskList
        tasks={mockTasks}
        onEdit={mockEdit}
        onDelete={mockDelete}
        onStatusChange={mockStatusChange}
      />
    )

    const statusFilter = screen.getByLabelText(/filter by status/i)
    await user.click(statusFilter)
    
    const todoOption = screen.getByRole('option', { name: /to do/i })
    await user.click(todoOption)

    await waitFor(() => {
      expect(screen.getByText('Task 1')).toBeInTheDocument()
      expect(screen.queryByText('Task 2')).not.toBeInTheDocument()
    })
  })

  it('filters tasks by category', async () => {
    const mockEdit = vi.fn()
    const mockDelete = vi.fn()
    const mockStatusChange = vi.fn()
    const user = userEvent.setup()

    renderWithTheme(
      <TaskList
        tasks={mockTasks}
        onEdit={mockEdit}
        onDelete={mockDelete}
        onStatusChange={mockStatusChange}
      />
    )

    const categoryFilter = screen.getByLabelText(/filter by category/i)
    await user.click(categoryFilter)
    
    const workOption = screen.getByRole('option', { name: 'Work' })
    await user.click(workOption)

    await waitFor(() => {
      expect(screen.getByText('Task 1')).toBeInTheDocument()
      expect(screen.getByText('Task 3')).toBeInTheDocument()
      expect(screen.queryByText('Task 2')).not.toBeInTheDocument()
    })
  })

  it('sorts tasks by status', async () => {
    const mockEdit = vi.fn()
    const mockDelete = vi.fn()
    const mockStatusChange = vi.fn()
    const user = userEvent.setup()

    renderWithTheme(
      <TaskList
        tasks={mockTasks}
        onEdit={mockEdit}
        onDelete={mockDelete}
        onStatusChange={mockStatusChange}
      />
    )

    const sortSelect = screen.getByLabelText(/sort by/i)
    await user.click(sortSelect)
    
    const statusOption = screen.getByRole('option', { name: /status/i })
    await user.click(statusOption)

    await waitFor(() => {
      expect(screen.getByText('Task 1')).toBeInTheDocument()
    })
  })

  it('shows no results message when filters return empty', async () => {
    const mockEdit = vi.fn()
    const mockDelete = vi.fn()
    const mockStatusChange = vi.fn()
    const user = userEvent.setup()

    renderWithTheme(
      <TaskList
        tasks={mockTasks}
        onEdit={mockEdit}
        onDelete={mockDelete}
        onStatusChange={mockStatusChange}
      />
    )

    const searchInput = screen.getByPlaceholderText(/search tasks/i)
    await user.type(searchInput, 'Nonexistent Task')

    await waitFor(() => {
      expect(screen.getByText(NO_FILTERED_TASKS_MESSAGE)).toBeInTheDocument()
    })
  })

  it('clears all filters when clear button is clicked', async () => {
    const mockEdit = vi.fn()
    const mockDelete = vi.fn()
    const mockStatusChange = vi.fn()
    const user = userEvent.setup()

    renderWithTheme(
      <TaskList
        tasks={mockTasks}
        onEdit={mockEdit}
        onDelete={mockDelete}
        onStatusChange={mockStatusChange}
      />
    )

    const searchInput = screen.getByPlaceholderText(/search tasks/i)
    await user.type(searchInput, 'Nonexistent')

    await waitFor(() => {
      expect(screen.getByText(NO_FILTERED_TASKS_MESSAGE)).toBeInTheDocument()
    })

    const clearButton = screen.getByRole('button', { name: /clear filters/i })
    await user.click(clearButton)

    await waitFor(() => {
      expect(screen.getByText('Task 1')).toBeInTheDocument()
      expect(screen.getByText('Task 2')).toBeInTheDocument()
      expect(screen.getByText('Task 3')).toBeInTheDocument()
    })
  })
})

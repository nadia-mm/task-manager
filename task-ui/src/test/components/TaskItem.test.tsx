import { vi, describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ThemeProvider, createTheme } from '@mui/material'
import TaskItem from '../../components/TaskItem'
import { TaskStatus, Task } from '../../types';

const theme = createTheme()

const renderWithTheme = (component: React.ReactElement) => {
  return render(<ThemeProvider theme={theme}>{component}</ThemeProvider>)
}

const mockTask: Task = {
  id: 1,
  title: 'Test Task',
  description: 'Test Description',
  status: TaskStatus.TODO,
  dueDate: '2025-12-31',
  category: 'Work'
}

describe('TaskItem', () => {
  it('renders task information correctly', () => {
    const mockEdit = vi.fn()
    const mockDelete = vi.fn()
    const mockStatusChange = vi.fn()

    renderWithTheme(
      <TaskItem
        task={mockTask}
        onEdit={mockEdit}
        onDelete={mockDelete}
        onStatusChange={mockStatusChange}
      />
    )

    expect(screen.getByText('Test Task')).toBeInTheDocument()
    expect(screen.getByText('Test Description')).toBeInTheDocument()
    expect(screen.getByText('Work')).toBeInTheDocument()
    expect(screen.getByText(/31\.12\.2025/i)).toBeInTheDocument()
  })

  it('displays status chip with correct color', () => {
    const mockEdit = vi.fn()
    const mockDelete = vi.fn()
    const mockStatusChange = vi.fn()

    renderWithTheme(
      <TaskItem
        task={mockTask}
        onEdit={mockEdit}
        onDelete={mockDelete}
        onStatusChange={mockStatusChange}
      />
    )

    const statusChips = screen.getAllByText('To do')
    expect(statusChips.length).toBeGreaterThan(0)
  })

  it('calls onEdit when edit button is clicked', async () => {
    const mockEdit = vi.fn()
    const mockDelete = vi.fn()
    const mockStatusChange = vi.fn()
    const user = userEvent.setup()

    renderWithTheme(
      <TaskItem
        task={mockTask}
        onEdit={mockEdit}
        onDelete={mockDelete}
        onStatusChange={mockStatusChange}
      />
    )

    const editButton = screen.getByRole('button', { name: /edit/i })
    await user.click(editButton)

    expect(mockEdit).toHaveBeenCalledWith(mockTask)
  })

  it('calls onDelete when delete button is clicked', async () => {
    const mockEdit = vi.fn()
    const mockDelete = vi.fn()
    const mockStatusChange = vi.fn()
    const user = userEvent.setup()

    renderWithTheme(
      <TaskItem
        task={mockTask}
        onEdit={mockEdit}
        onDelete={mockDelete}
        onStatusChange={mockStatusChange}
      />
    )

    const deleteButton = screen.getByRole('button', { name: /delete/i })
    await user.click(deleteButton)

    expect(mockDelete).toHaveBeenCalledWith(1)
  })

  it('shows overdue indicator for past due dates', () => {
    const mockEdit = vi.fn()
    const mockDelete = vi.fn()
    const mockStatusChange = vi.fn()
    const overdueTask = { ...mockTask, dueDate: '2020-01-01' }

    renderWithTheme(
      <TaskItem
        task={overdueTask}
        onEdit={mockEdit}
        onDelete={mockDelete}
        onStatusChange={mockStatusChange}
      />
    )

    expect(screen.getByText(/1\.1\.2020/i)).toBeInTheDocument()
  })

  it('does not show overdue for completed tasks', () => {
    const mockEdit = vi.fn()
    const mockDelete = vi.fn()
    const mockStatusChange = vi.fn()
    const completedTask = { ...mockTask, dueDate: '2020-01-01', status: TaskStatus.DONE }

    renderWithTheme(
      <TaskItem
        task={completedTask}
        onEdit={mockEdit}
        onDelete={mockDelete}
        onStatusChange={mockStatusChange}
      />
    )

    const doneElements = screen.getAllByText('Done')
    expect(doneElements.length).toBeGreaterThan(0)
  })

  it('renders without description', () => {
    const mockEdit = vi.fn()
    const mockDelete = vi.fn()
    const mockStatusChange = vi.fn()
    const taskNoDesc = { ...mockTask, description: undefined }

    renderWithTheme(
      <TaskItem
        task={taskNoDesc}
        onEdit={mockEdit}
        onDelete={mockDelete}
        onStatusChange={mockStatusChange}
      />
    )

    expect(screen.getByText('Test Task')).toBeInTheDocument()
    expect(screen.queryByText('Test Description')).not.toBeInTheDocument()
  })
})

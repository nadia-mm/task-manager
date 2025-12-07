import { describe, it, expect, vi } from 'vitest'
import { render, waitFor, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event'
import { ThemeProvider, createTheme } from '@mui/material'
import TaskForm from '../../components/TaskForm'
import { TaskStatus } from '../../types';

const theme = createTheme()

const renderWithTheme = (component: React.ReactElement) => {
  return render(<ThemeProvider theme={theme}>{component}</ThemeProvider>)
}

describe('TaskForm', () => {
  it('renders empty form when creating new task', () => {
    const mockSubmit = vi.fn()
    const mockClose = vi.fn()

    renderWithTheme(
      <TaskForm open={true} onSubmit={mockSubmit} onClose={mockClose} />
    )

    expect(screen.getByText('➕ Add New Task')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Enter task title')).toHaveValue('')
    expect(screen.getByPlaceholderText('Enter task category')).toHaveValue('')
  })

  it('renders pre-filled form when editing task', () => {
    const mockSubmit = vi.fn()
    const mockClose = vi.fn()
    const task = {
      id: 1,
      title: 'Test Task',
      description: 'Test Description',
      status: TaskStatus.TODO,
      dueDate: '2025-12-31',
      category: 'Work'
    }

    renderWithTheme(
      <TaskForm open={true} onSubmit={mockSubmit} initial={task} onClose={mockClose} />
    )

    expect(screen.getByText('✏️ Edit Task')).toBeInTheDocument()
    expect(screen.getByDisplayValue('Test Task')).toBeInTheDocument()
    expect(screen.getByDisplayValue('Test Description')).toBeInTheDocument()
    expect(screen.getByDisplayValue('Work')).toBeInTheDocument()
  })

  it('validates required fields', async () => {
    const mockSubmit = vi.fn()
    const mockClose = vi.fn()
    const user = userEvent.setup()

    renderWithTheme(
      <TaskForm open={true} onSubmit={mockSubmit} onClose={mockClose} />
    )

    const submitButton = screen.getByText('Create')
    await user.click(submitButton)

    await waitFor(() => {
      expect(screen.getByText('Title is required')).toBeInTheDocument()
      expect(screen.getByText('Category is required')).toBeInTheDocument()
    })

    expect(mockSubmit).not.toHaveBeenCalled()
  })

  it('submits form with valid data', async () => {
    const mockSubmit = vi.fn().mockResolvedValue(undefined)
    const mockClose = vi.fn()
    const user = userEvent.setup()

    renderWithTheme(
      <TaskForm open={true} onSubmit={mockSubmit} onClose={mockClose} />
    )

    await user.type(screen.getByPlaceholderText('Enter task title'), 'New Task')
    await user.type(screen.getByPlaceholderText('Enter task category'), 'Personal')

    const submitButton = screen.getByText('Create')
    await user.click(submitButton)

    await waitFor(() => {
      expect(mockSubmit).toHaveBeenCalledWith(
        expect.objectContaining({
          title: 'New Task',
          category: 'Personal',
          status: TaskStatus.TODO
        })
      )
    })
  })

  it('closes dialog when cancel button is clicked', async () => {
    const mockSubmit = vi.fn()
    const mockClose = vi.fn()
    const user = userEvent.setup()

    renderWithTheme(
      <TaskForm open={true} onSubmit={mockSubmit} onClose={mockClose} />
    )

    const cancelButton = screen.getByRole('button', { name: /cancel/i })
    await user.click(cancelButton)

    expect(mockClose).toHaveBeenCalled()
  })

  it('resets form when reset button is clicked', async () => {
    const mockSubmit = vi.fn()
    const mockClose = vi.fn()
    const user = userEvent.setup()

    renderWithTheme(
      <TaskForm open={true} onSubmit={mockSubmit} onClose={mockClose} />
    )

    const titleInput = screen.getByPlaceholderText('Enter task title')
    await user.type(titleInput, 'Test')

    const resetButton = screen.getByRole('button', { name: /reset/i })
    await user.click(resetButton)

    expect(titleInput).toHaveValue('')
  })

  it('validates max length for title', async () => {
    const mockSubmit = vi.fn()
    const mockClose = vi.fn()
    const user = userEvent.setup()

    renderWithTheme(
      <TaskForm open={true} onSubmit={mockSubmit} onClose={mockClose} />
    )

    const titleInput = screen.getByPlaceholderText('Enter task title') as HTMLInputElement
    const longTitle = 'a'.repeat(101)
    
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(titleInput, longTitle)
    titleInput.dispatchEvent(new Event('input', { bubbles: true }))

    const submitButton = screen.getByText('Create')
    await user.click(submitButton)

    await waitFor(() => {
      expect(screen.getByText(/must not exceed 100 characters/i)).toBeInTheDocument()
    })
  })
})

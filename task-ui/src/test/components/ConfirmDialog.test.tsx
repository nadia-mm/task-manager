import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ThemeProvider, createTheme } from '@mui/material'
import ConfirmDialog from '../../components/ConfirmDialog'

const theme = createTheme()

const renderWithTheme = (component: React.ReactElement) => {
  return render(<ThemeProvider theme={theme}>{component}</ThemeProvider>)
}

describe('ConfirmDialog', () => {
  it('renders dialog when open', () => {
    const mockConfirm = vi.fn()
    const mockCancel = vi.fn()

    renderWithTheme(
      <ConfirmDialog
        isOpen={true}
        title="Delete Task"
        message="Are you sure you want to delete this task?"
        onConfirm={mockConfirm}
        onCancel={mockCancel}
      />
    )

    expect(screen.getByText('Delete Task')).toBeInTheDocument()
    expect(screen.getByText('Are you sure you want to delete this task?')).toBeInTheDocument()
    expect(screen.getByText('Cancel')).toBeInTheDocument()
    expect(screen.getByText('Confirm')).toBeInTheDocument()
  })

  it('does not render when closed', () => {
    const mockConfirm = vi.fn()
    const mockCancel = vi.fn()

    renderWithTheme(
      <ConfirmDialog
        isOpen={false}
        title="Delete Task"
        message="Are you sure?"
        onConfirm={mockConfirm}
        onCancel={mockCancel}
      />
    )

    expect(screen.queryByText('Delete Task')).not.toBeInTheDocument()
  })

  it('calls onConfirm when confirm button is clicked', async () => {
    const mockConfirm = vi.fn()
    const mockCancel = vi.fn()
    const user = userEvent.setup()

    renderWithTheme(
      <ConfirmDialog
        isOpen={true}
        title="Delete Task"
        message="Are you sure?"
        onConfirm={mockConfirm}
        onCancel={mockCancel}
      />
    )

    const confirmButton = screen.getByText('Confirm')
    await user.click(confirmButton)

    expect(mockConfirm).toHaveBeenCalledTimes(1)
    expect(mockCancel).not.toHaveBeenCalled()
  })

  it('calls onCancel when cancel button is clicked', async () => {
    const mockConfirm = vi.fn()
    const mockCancel = vi.fn()
    const user = userEvent.setup()

    renderWithTheme(
      <ConfirmDialog
        isOpen={true}
        title="Delete Task"
        message="Are you sure?"
        onConfirm={mockConfirm}
        onCancel={mockCancel}
      />
    )

    const cancelButton = screen.getByText('Cancel')
    await user.click(cancelButton)

    expect(mockCancel).toHaveBeenCalledTimes(1)
    expect(mockConfirm).not.toHaveBeenCalled()
  })

  it('renders with danger variant', () => {
    const mockConfirm = vi.fn()
    const mockCancel = vi.fn()

    renderWithTheme(
      <ConfirmDialog
        isOpen={true}
        title="Delete Forever"
        message="This action cannot be undone"
        onConfirm={mockConfirm}
        onCancel={mockCancel}
        variant="danger"
      />
    )

    expect(screen.getByText('Delete Forever')).toBeInTheDocument()
    expect(screen.getByText('This action cannot be undone')).toBeInTheDocument()
  })

  it('renders with warning variant by default', () => {
    const mockConfirm = vi.fn()
    const mockCancel = vi.fn()

    renderWithTheme(
      <ConfirmDialog
        isOpen={true}
        title="Warning"
        message="Please confirm"
        onConfirm={mockConfirm}
        onCancel={mockCancel}
      />
    )

    expect(screen.getByText('Warning')).toBeInTheDocument()
  })
})

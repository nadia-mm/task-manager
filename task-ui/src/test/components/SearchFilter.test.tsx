import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ThemeProvider, createTheme } from '@mui/material'
import SearchFilter from '../../components/SearchFilter'
import { TaskStatus } from '../../types'

const theme = createTheme()

const renderWithTheme = (component: React.ReactElement) => {
  return render(<ThemeProvider theme={theme}>{component}</ThemeProvider>)
}

describe('SearchFilter', () => {
  const defaultProps = {
    searchQuery: '',
    onSearchChange: vi.fn(),
    filterStatus: 'ALL' as const,
    onFilterChange: vi.fn(),
    filterCategory: 'ALL',
    onCategoryChange: vi.fn(),
    categories: ['Work', 'Personal', 'Shopping']
  }

  it('renders search input', () => {
    renderWithTheme(<SearchFilter {...defaultProps} />)

    expect(screen.getByPlaceholderText('Search tasks by title or description...')).toBeInTheDocument()
  })

  it('renders status filter dropdown', () => {
    renderWithTheme(<SearchFilter {...defaultProps} />)

    expect(screen.getByLabelText('Filter by status')).toBeInTheDocument()
  })

  it('renders category filter when categories exist', () => {
    renderWithTheme(<SearchFilter {...defaultProps} />)

    expect(screen.getByLabelText('Filter by category')).toBeInTheDocument()
  })

  it('does not render category filter when no categories', () => {
    renderWithTheme(<SearchFilter {...defaultProps} categories={[]} />)

    expect(screen.queryByLabelText('Filter by category')).not.toBeInTheDocument()
  })

  it('calls onSearchChange when typing in search input', async () => {
    const mockSearchChange = vi.fn()
    const user = userEvent.setup()

    renderWithTheme(
      <SearchFilter {...defaultProps} onSearchChange={mockSearchChange} />
    )

    const searchInput = screen.getByPlaceholderText('Search tasks by title or description...')
    await user.type(searchInput, 'test')

    expect(mockSearchChange).toHaveBeenCalled()
  })

  it('shows clear button when search query exists', () => {
    renderWithTheme(
      <SearchFilter {...defaultProps} searchQuery="test query" />
    )

    expect(screen.getByLabelText('clear search')).toBeInTheDocument()
  })

  it('does not show clear button when search query is empty', () => {
    renderWithTheme(
      <SearchFilter {...defaultProps} searchQuery="" />
    )

    expect(screen.queryByLabelText('clear search')).not.toBeInTheDocument()
  })

  it('clears search when clear button is clicked', async () => {
    const mockSearchChange = vi.fn()
    const user = userEvent.setup()

    renderWithTheme(
      <SearchFilter {...defaultProps} searchQuery="test" onSearchChange={mockSearchChange} />
    )

    const clearButton = screen.getByLabelText('clear search')
    await user.click(clearButton)

    expect(mockSearchChange).toHaveBeenCalledWith('')
  })

  it('calls onFilterChange when status filter is changed', async () => {
    const mockFilterChange = vi.fn()
    const user = userEvent.setup()

    renderWithTheme(
      <SearchFilter {...defaultProps} onFilterChange={mockFilterChange} />
    )

    const statusSelect = screen.getByLabelText('Filter by status')
    await user.click(statusSelect)
    
    const todoOption = screen.getByRole('option', { name: 'To do' })
    await user.click(todoOption)

    expect(mockFilterChange).toHaveBeenCalled()
  })

  it('calls onCategoryChange when category filter is changed', async () => {
    const mockCategoryChange = vi.fn()
    const user = userEvent.setup()

    renderWithTheme(
      <SearchFilter {...defaultProps} onCategoryChange={mockCategoryChange} />
    )

    const categorySelect = screen.getByLabelText('Filter by category')
    await user.click(categorySelect)
    
    const workOption = screen.getByRole('option', { name: 'Work' })
    await user.click(workOption)

    expect(mockCategoryChange).toHaveBeenCalled()
  })

  it('displays all category options', async () => {
    const user = userEvent.setup()

    renderWithTheme(<SearchFilter {...defaultProps} />)

    const categorySelect = screen.getByLabelText('Filter by category')
    await user.click(categorySelect)

    expect(screen.getByRole('option', { name: 'All categories' })).toBeInTheDocument()
    expect(screen.getByRole('option', { name: 'Work' })).toBeInTheDocument()
    expect(screen.getByRole('option', { name: 'Personal' })).toBeInTheDocument()
    expect(screen.getByRole('option', { name: 'Shopping' })).toBeInTheDocument()
  })

  it('displays correct status filter value', async () => {
    const user = userEvent.setup()
    
    renderWithTheme(
      <SearchFilter {...defaultProps} filterStatus={TaskStatus.TODO} />
    )

    const statusSelect = screen.getByLabelText('Filter by status')
    await user.click(statusSelect)
    
    expect(screen.getByRole('option', { name: 'To do', selected: true })).toBeInTheDocument()
  })

  it('displays correct category filter value', async () => {
    const user = userEvent.setup()
    
    renderWithTheme(
      <SearchFilter {...defaultProps} filterCategory="Work" />
    )

    const categorySelect = screen.getByLabelText('Filter by category')
    await user.click(categorySelect)
    
    expect(screen.getByRole('option', { name: 'Work', selected: true })).toBeInTheDocument()
  })
})

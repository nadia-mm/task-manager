import { describe, it, expect, vi, beforeEach } from 'vitest'
import { taskApi } from '../../api/task'
import { Task, TaskStatus } from '../../types'

globalThis.fetch = vi.fn() as any

describe('Task API', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('getAllTasks', () => {
    it('fetches all tasks successfully', async () => {
      const mockTasks: Task[] = [
        {
          id: 1,
          title: 'Task 1',
          description: 'Description 1',
          status: TaskStatus.TODO,
          dueDate: '2025-12-31',
          category: 'Work'
        }
      ]

      ;(globalThis.fetch as any).mockResolvedValueOnce({
        ok: true,
        text: async () => JSON.stringify(mockTasks)
      })

      const result = await taskApi.getAllTasks()

      expect(result).toEqual(mockTasks)
      expect(globalThis.fetch).toHaveBeenCalledWith('http://localhost:8080/api/tasks')
    })

    it('throws error when fetch fails', async () => {
      ;(globalThis.fetch as any).mockResolvedValueOnce({
        ok: false,
        status: 500,
        statusText: 'Internal Server Error',
        text: async () => 'Internal Server Error'
      })

      await expect(taskApi.getAllTasks()).rejects.toThrow(/API Error \(500\)/)
    })
  })

  describe('getTaskById', () => {
    it('fetches task by id successfully', async () => {
      const mockTask: Task = {
        id: 1,
        title: 'Task 1',
        description: 'Description 1',
        status: TaskStatus.TODO,
        dueDate: '2025-12-31',
        category: 'Work'
      }

      ;(globalThis.fetch as any).mockResolvedValueOnce({
        ok: true,
        text: async () => JSON.stringify(mockTask)
      })

      const result = await taskApi.getTaskById(1)

      expect(result).toEqual(mockTask)
      expect(globalThis.fetch).toHaveBeenCalledWith('http://localhost:8080/api/tasks/1')
    })
  })

  describe('createTask', () => {
    it('creates a new task successfully', async () => {
      const newTask: Omit<Task, 'id'> = {
        title: 'New Task',
        description: 'New Description',
        status: TaskStatus.TODO,
        dueDate: '2025-12-31',
        category: 'Work'
      }

      const createdTask: Task = { ...newTask, id: 1 };

    (globalThis.fetch as any).mockResolvedValueOnce({
        ok: true,
        text: async () => JSON.stringify(createdTask)
      })

      const result = await taskApi.createTask(newTask as Task)

      expect(result).toEqual(createdTask)
      expect(globalThis.fetch).toHaveBeenCalledWith(
        'http://localhost:8080/api/tasks',
        expect.objectContaining({
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newTask)
        })
      )
    })
  })

  describe('updateTask', () => {
    it('updates a task successfully', async () => {
      const updatedTask: Task = {
        id: 1,
        title: 'Updated Task',
        description: 'Updated Description',
        status: TaskStatus.IN_PROGRESS,
        dueDate: '2025-12-31',
        category: 'Work'
      };

      (globalThis.fetch as any).mockResolvedValueOnce({
        ok: true,
        text: async () => JSON.stringify(updatedTask)
      })

      const result = await taskApi.updateTask(1, updatedTask)

      expect(result).toEqual(updatedTask)
      expect(globalThis.fetch).toHaveBeenCalledWith(
        'http://localhost:8080/api/tasks/1',
        expect.objectContaining({
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            title: updatedTask.title,
            description: updatedTask.description || null,
            status: updatedTask.status,
            dueDate: updatedTask.dueDate || null,
            category: updatedTask.category
          })
        })
      )
    })
  })

  describe('deleteTask', () => {
    it('deletes a task successfully', async () => {
      (globalThis.fetch as any).mockResolvedValueOnce({
        ok: true,
        text: async () => ''
      })

      await taskApi.deleteTask(1)

      expect(globalThis.fetch).toHaveBeenCalledWith(
        'http://localhost:8080/api/tasks/1',
        expect.objectContaining({
          method: 'DELETE'
        })
      )
    })
  })

  describe('searchTasks', () => {
    it('searches tasks by query', async () => {
      const mockTasks: Task[] = [
        {
          id: 1,
          title: 'Search Result',
          description: 'Description',
          status: TaskStatus.TODO,
          dueDate: '2025-12-31',
          category: 'Work'
        }
      ];

      (globalThis.fetch as any).mockResolvedValueOnce({
        ok: true,
        text: async () => JSON.stringify(mockTasks)
      })

      const result = await taskApi.searchTasks('Search')

      expect(result).toEqual(mockTasks)
      expect(globalThis.fetch).toHaveBeenCalledWith(
        'http://localhost:8080/api/tasks/search?keyword=Search'
      )
    })
  })

  describe('filterTasks', () => {
    it('filters tasks by status', async () => {
      const mockTasks: Task[] = [
        {
          id: 1,
          title: 'Task 1',
          description: 'Description',
          status: TaskStatus.TODO,
          dueDate: '2025-12-31',
          category: 'Work'
        }
      ];

      (globalThis.fetch as any).mockResolvedValueOnce({
        ok: true,
        text: async () => JSON.stringify(mockTasks)
      })

      const result = await taskApi.filterTasks({ status: TaskStatus.TODO })

      expect(result).toEqual(mockTasks)
      expect(globalThis.fetch).toHaveBeenCalledWith(
        'http://localhost:8080/api/tasks/filter?status=TODO'
      )
    })
  })
})

import type { Task, TaskFilterParams } from "../types";

const API = "http://localhost:8080/api/tasks";

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const errorText = await response.text().catch(() => "Unknown error");
    throw new Error(`API Error (${response.status}): ${errorText}`);
  }
  
  const text = await response.text();
  return text ? JSON.parse(text) : ({} as T);
}

export const taskApi = {
  getAllTasks: async (): Promise<Task[]> => {
    const response = await fetch(API);
    return handleResponse<Task[]>(response);
  },

  getTaskById: async (id: number): Promise<Task> => {
    const response = await fetch(`${API}/${id}`);
    return handleResponse<Task>(response);
  },

  createTask: async (task: Task): Promise<Task> => {
    const cleanTask = {
      title: task.title,
      description: task.description || null,
      status: task.status,
      dueDate: task.dueDate || null,
      category: task.category
    };
    
    const response = await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(cleanTask)
    });
    return handleResponse<Task>(response);
  },

  updateTask: async (id: number, task: Task): Promise<Task> => {
    const cleanTask = {
      title: task.title,
      description: task.description || null,
      status: task.status,
      dueDate: task.dueDate || null,
      category: task.category
    };
    
    const response = await fetch(`${API}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(cleanTask)
    });
    return handleResponse<Task>(response);
  },

  deleteTask: async (id: number): Promise<void> => {
    const response = await fetch(`${API}/${id}`, { method: "DELETE" });
    await handleResponse<void>(response);
  },

  searchTasks: async (keyword: string): Promise<Task[]> => {
    const response = await fetch(`${API}/search?keyword=${encodeURIComponent(keyword)}`);
    return handleResponse<Task[]>(response);
  },

  filterTasks: async (params: TaskFilterParams): Promise<Task[]> => {
    const queryParams = new URLSearchParams();
    
    (Object.keys(params) as Array<keyof TaskFilterParams>).forEach(key => {
      const value = params[key];
      if (value) queryParams.append(key, value);
    });
    
    const response = await fetch(`${API}/filter?${queryParams.toString()}`);
    return handleResponse<Task[]>(response);
  },
};

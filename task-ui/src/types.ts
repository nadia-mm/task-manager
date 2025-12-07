export enum TaskStatus {
  TODO = "TODO",
  IN_PROGRESS = "IN_PROGRESS",
  DONE = "DONE"
}

export type Task = {
  id?: number;
  title: string;
  description?: string;
  status: TaskStatus;
  dueDate?: string;
  category?: string;
}

export type TaskFilterParams = Partial<Omit<Task, 'id'>>;

export type TaskStatusFilter = TaskStatus | "ALL";

export const STATUS_LABELS = {
  [TaskStatus.TODO]: "To do",
  [TaskStatus.IN_PROGRESS]: "In progress",
  [TaskStatus.DONE]: "Done"
} as const;
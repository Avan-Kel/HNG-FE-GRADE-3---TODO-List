export type Todo = {
  _id: string; // Convex id field name may vary, adjust if needed
  title: string;
  description?: string;
  dueDate?: number;
  completed: boolean;
  order: number;
  createdAt: number;
  updatedAt?: number;
};
export interface TaskBase {
  title: string;
  description?: string;
  is_complete: boolean;
  priority?: 'High' | 'Medium' | 'Low'; // Capitalized to match backend
  category_id?: string;
  due_at?: string; // ISO date string
  recurrence_rule?: string;
}

export interface TaskCreate extends TaskBase {
  title: string; // Required
}

export interface TaskRead extends TaskBase {
  id: string;
  user_id: string;
  created_at: string; // ISO date string
  updated_at: string; // ISO date string
}

export interface TaskUpdate {
  title?: string;
  description?: string;
  is_complete?: boolean;
  priority?: 'High' | 'Medium' | 'Low'; // Capitalized to match backend
  category_id?: string;
  due_at?: string;
  recurrence_rule?: string;
}
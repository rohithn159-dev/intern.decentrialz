/**export type Todo = {
  id: number;
  text: string;
  completed: boolean;
};

export interface ApiTodo {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}*/



// FRONTEND TODO INTERFACE


export interface Todo {

  // Unique task ID
  id: number;

  // Task name used in React
  text: string;

  // Task completion status
  completed: boolean;
}



// BACKEND TODO INTERFACE


export interface ApiTodo {

  // Unique task ID
  id: number;

  // Task title from FastAPI
  title: string;

  // Task description
  description: string | null;

  // Task completion status
  completed: boolean;

  // Task creation date
  created_at: string;
}

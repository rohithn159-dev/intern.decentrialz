

/*// IMPORTS


import type { ApiTodo, Todo } from "../types/todo";


// BACKEND API URL


const API_URL = "http://127.0.0.1:8000/todos/";


// GET ALL TODOS


export const getTodos = async (): Promise<Todo[]> => {

  // Send GET request to backend
  const response = await fetch(API_URL);

  // Check whether the request was successful
  if (!response.ok) {
    throw new Error("Failed to fetch todos");
  }

  // Convert response into JSON
  const data: ApiTodo[] = await response.json();

  // Convert backend format into frontend format
  return data.map((todo) => ({

    id: todo.id,

    text: todo.title,

    completed: todo.completed

  }));

};



// CREATE NEW TODO (POST)

export const createTodo = async (title: string): Promise<Todo> => {

  // Send POST request to backend
  const response = await fetch(API_URL, {
    method: "POST",

    // Tell backend that we are sending JSON data
    headers: {
      "Content-Type": "application/json"
    },

    // Convert task title into JSON format
    body: JSON.stringify({
      title: title
    })
  });

  // Check whether the request was successful
  if (!response.ok) {
    throw new Error("Failed to create todo");
  }

  // Convert backend response into JSON
  const data: ApiTodo = await response.json();

  // Convert backend format into frontend format
  return {
    id: data.id,
    text: data.title,
    completed: data.completed
  };

};



// DELETE TODO

export const deleteTodoApi = async (id: number): Promise<void> => {

  // Send DELETE request to backend
  const response = await fetch(`${API_URL}${id}`, {
    method: "DELETE"
  });

  // Check whether the request was successful
  if (!response.ok) {
    throw new Error("Failed to delete todo");
  }

};


// UPDATE TODO

export const updateTodoApi = async (
  id: number,
  title: string,
  completed: boolean
): Promise<Todo> => {

  // Send PUT request to backend
  const response = await fetch(`${API_URL}${id}`, {
    method: "PUT",

    // Tell backend that we are sending JSON data
    headers: {
      "Content-Type": "application/json"
    },

    // Send updated task information
    body: JSON.stringify({
      title: title,
      completed: completed
    })
  });

  // Check whether the request was successful
  if (!response.ok) {
    throw new Error("Failed to update todo");
  }

  // Convert backend response into JSON
  const data: ApiTodo = await response.json();

  // Convert backend format into frontend format
  return {
    id: data.id,
    text: data.title,
    completed: data.completed
  };

};*/



// IMPORTS
import type { ApiTodo, Todo } from "../types/todo";

// BACKEND API URL
const API_URL = "http://127.0.0.1:8000/todos/";


// HANDLE NETWORK ERRORS
const fetchApi = async (
  url: string,
  options?: RequestInit
): Promise<Response> => {

  try {
    // Send request to backend
    return await fetch(url, options);

  } catch (error) {
    console.error("Network error:", error);

    // Display when backend is unavailable or connection fails
    throw new Error(
      "Unable to connect to the backend. Please check your internet connection and backend server."
    );
  }
};


// HANDLE API ERROR RESPONSES
const handleApiError = async (
  response: Response,
  fallbackMessage: string
): Promise<void> => {

  // Read backend error response
  const errorData: unknown = await response.json().catch(() => null);

  // Check whether backend returned a detail message
  if (
    typeof errorData === "object" &&
    errorData !== null &&
    "detail" in errorData
  ) {

    const detail = errorData.detail;

    // Handle normal string error
    if (typeof detail === "string") {
      throw new Error(detail);
    }

    // Handle FastAPI validation errors
    if (Array.isArray(detail)) {
      const messages = detail
        .map((item) => {
          if (
            typeof item === "object" &&
            item !== null &&
            "msg" in item &&
            typeof item.msg === "string"
          ) {
            return item.msg;
          }

          return null;
        })
        .filter((message): message is string => message !== null);

      if (messages.length > 0) {
        throw new Error(messages.join(", "));
      }
    }
  }

  // Fallback error message
  throw new Error(
    `${fallbackMessage} (HTTP ${response.status})`
  );
};


// CONVERT BACKEND TODO INTO FRONTEND TODO
const mapTodo = (data: ApiTodo): Todo => {
  return {
    id: data.id,
    text: data.title,
    completed: data.completed
  };
};


// GET ALL TODOS
export const getTodos = async (): Promise<Todo[]> => {

  // Send GET request
  const response = await fetchApi(API_URL);

  // Check response
  if (!response.ok) {
    await handleApiError(response, "Failed to fetch tasks");
  }

  // Convert response into JSON
  const data: ApiTodo[] = await response.json();

  // Convert backend data into frontend format
  return data.map(mapTodo);
};


// CREATE NEW TODO (POST)
export const createTodo = async (
  title: string
): Promise<Todo> => {

  // Send POST request
  const response = await fetchApi(API_URL, {
    method: "POST",

    headers: {
      "Content-Type": "application/json"
    },

    body: JSON.stringify({
      title: title
    })
  });

  // Check response
  if (!response.ok) {
    await handleApiError(response, "Failed to create task");
  }

  // Convert backend response into JSON
  const data: ApiTodo = await response.json();

  return mapTodo(data);
};


// DELETE TODO
export const deleteTodoApi = async (
  id: number
): Promise<void> => {

  // Send DELETE request
  const response = await fetchApi(`${API_URL}${id}`, {
    method: "DELETE"
  });

  // Check response
  if (!response.ok) {
    await handleApiError(response, "Failed to delete task");
  }

};


// UPDATE TODO
export const updateTodoApi = async (
  id: number,
  title: string,
  completed: boolean
): Promise<Todo> => {

  // Send PUT request
  const response = await fetchApi(`${API_URL}${id}`, {
    method: "PUT",

    headers: {
      "Content-Type": "application/json"
    },

    body: JSON.stringify({
      title: title,
      completed: completed
    })
  });

  // Check response
  if (!response.ok) {
    await handleApiError(response, "Failed to update task");
  }

  // Convert backend response into JSON
  const data: ApiTodo = await response.json();

  return mapTodo(data);
};


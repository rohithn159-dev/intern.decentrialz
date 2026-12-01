
import { useEffect, useState } from "react";
import { getTodos, createTodo, deleteTodoApi,updateTodoApi } from "./Services/todoApi";

import TodoForm from "./Components/TodoForm";
import TodoList from "./Components/TodoList";

import type { Todo } from "./types/todo";

import "./App.css";

type FilterType = "all" | "active" | "completed";

/*function App() {

  /*const loadTodos = async () => {
  const data = await getTodos();

  console.log(data);
};
useEffect(() => {
  loadTodos();
}, []);//calling the function*/

  
  // STATE
  

  /*const [todos, setTodos] = useState<Todo[]>(() => { //This stores our Todo array.

    const savedTodos = localStorage.getItem("todos");

    if (savedTodos) {
      return JSON.parse(savedTodos) as Todo[];
    }

    return [];
  });

  useEffect(() => {
    const loadTodos = async () => {
      const savedTodos = localStorage.getItem("todos");

      if (savedTodos) {
        return;
      }

      const apiTodos = await getTodos();

      const mappedTodos: Todo[] = apiTodos.map((todo) => ({
        id: todo.id,
        text: todo.text,
        completed: todo.completed
      }));

      setTodos(mappedTodos);
    };

    loadTodos();
  }, []);*/

  /*useEffect(() => {
  const loadTodos = async () => {
    const savedTodos = localStorage.getItem("todos");

    if (savedTodos) {
      return;
    }

    const apiTodos = await getTodos();

    const mappedTodos: Todo[] = apiTodos.map((todo) => ({
      id: todo.id,
      text: todo.text,
      completed: todo.completed
    }));

    setTodos(mappedTodos);
  };

  loadTodos();
}, []);

  const [task, setTask] = useState<string>("");//This stores whatever the user types.

  const [filter, setFilter] =
    useState<FilterType>("all");


  
  // SAVE TODOS
  
     //Whenever todos changes, React runs this code.It saves the tasks into the browser.
  useEffect(() => {

    localStorage.setItem(
      "todos",
      JSON.stringify(todos)
    );

  }, [todos]);


  
  // ADD TODO
  

  const addTodo = () => {

    if (task.trim() === "") {//This prevents empty tasks.
      return;
    }
     //We create a Todo object.
    const newTodo: Todo = {
      id: Date.now(),
      text: task.trim(),
      completed: false
    };
     //...previousTodos keeps the existing tasks.Then newTodo is added.
    setTodos((previousTodos) => [
      ...previousTodos,
      newTodo
    ]);

    setTask("");
  };


  
  // DELETE TODO
  

  const deleteTodo = (id: number) => {

    setTodos((previousTodos) =>
      previousTodos.filter(
        (todo) => todo.id !== id
      )
    );
  };


  
  // TOGGLE TODO
  

  const toggleTodo = (id: number) => {

    setTodos((previousTodos) =>
      previousTodos.map((todo) =>
        todo.id === id//If it is the selected Todo:
          ? {
              ...todo,
              completed: !todo.completed//The ! changes: false-->True,True-->false
            }
          : todo
      )
    );
  };


  
  // EDIT TODO
  

  const editTodo = (id: number) => {
    //We first find the Todo:
    const todoToEdit = todos.find(
      (todo) => todo.id === id
    );

    if (!todoToEdit) {
      return;
    }
     //The user can enter new text.Then map() updates only that Todo.
    const newText = window.prompt(
      "Edit your task:",
      todoToEdit.text
    );

    if (!newText || newText.trim() === "") {
      return;
    }

    setTodos((previousTodos) =>
      previousTodos.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              text: newText.trim()
            }
          : todo
      )
    );
  };


  
  // FILTER TODOS
  

  const filteredTodos = todos.filter((todo) => {

    if (filter === "active") {
      return !todo.completed;
    }

    if (filter === "completed") {
      return todo.completed;
    }

    return true;
  });


  
  // TASK COUNTS
  

  const activeCount = todos.filter(
    (todo) => !todo.completed
  ).length;

  const completedCount = todos.filter(
    (todo) => todo.completed
  ).length;


  
  // CLEAR COMPLETED
  

  const clearCompleted = () => {

    setTodos((previousTodos) =>
      previousTodos.filter(
        (todo) => !todo.completed
      )
    );
  };


  
  // UI
  

  return (
    <div className="app">

      <div className="todo-container">

        <header className="todo-header">

          <h1>My To-Do List</h1>

          <p>
            Organize your tasks and stay productive.
          </p>

        </header>


        <TodoForm
          task={task}
          setTask={setTask}
          onAdd={addTodo}
        />


        <div className="todo-stats">

          <span>
            {activeCount} active
          </span>

          <span>
            {completedCount} completed
          </span>

        </div>


        <div className="filter-buttons">

          <button
            className={
              filter === "all" ? "active-filter" : ""
            }
            onClick={() => setFilter("all")}
          >
            All
          </button>


          <button
            className={
              filter === "active"
                ? "active-filter"
                : ""
            }
            onClick={() => setFilter("active")}
          >
            Active
          </button>


          <button
            className={
              filter === "completed"
                ? "active-filter"
                : ""
            }
            onClick={() => setFilter("completed")}
          >
            Completed
          </button>

        </div>


        <TodoList
          todos={filteredTodos}
          onDelete={deleteTodo}
          onToggle={toggleTodo}
          onEdit={editTodo}
        />


        {completedCount > 0 && (

          <button
            className="clear-button"
            onClick={clearCompleted}
          >
            Clear Completed
          </button>

        )}

      </div>

    </div>
  );
}

export default App;*/




/*function App() {
  // STATE

  const [todos, setTodos] = useState<Todo[]>([]); // Stores our Todo array.
  const [task, setTask] = useState<string>(""); // Stores whatever the user types.
  const [filter, setFilter] = useState<FilterType>("all");

  // LOAD TODOS FROM BACKEND

  const loadTodos = async () => {
    try {
      const data = await getTodos();
      setTodos(data);
    } catch (error) {
      console.error("Error loading todos:", error);
    }
  };

  // Call loadTodos when the component first loads.
  useEffect(() => {
    loadTodos();
  }, []);

  // ADD TODO

  /*const addTodo = () => {
    if (task.trim() === "") {
      return;
    }

    const newTodo: Todo = {
      id: Date.now(),
      text: task.trim(),
      completed: false
    };

    setTodos((previousTodos) => [...previousTodos, newTodo]);
    setTask("");
  };*/


  // ADD TODO

/*const addTodo = async () => {
  if (task.trim() === "") {
    return;
  }

  try {
    // Save the new task in PostgreSQL through FastAPI
    const newTodo = await createTodo(task.trim());

    // Update frontend with the saved task
    setTodos((previousTodos) => [...previousTodos, newTodo]);

    // Clear input
    setTask("");

  } catch (error) {
    console.error("Error adding todo:", error);
    alert("Failed to add todo. Please try again.");
  }
};

  // DELETE TODO

  /*const deleteTodo = (id: number) => {
    setTodos((previousTodos) =>
      previousTodos.filter((todo) => todo.id !== id)
    );
  };
*/



// DELETE TODO

/*const deleteTodo = async (id: number) => {
  try {
    // Delete task from PostgreSQL through FastAPI
    await deleteTodoApi(id);

    // Update frontend after successful deletion
    setTodos((previousTodos) =>
      previousTodos.filter((todo) => todo.id !== id)
    );

  } catch (error) {
    console.error("Error deleting todo:", error);
    alert("Failed to delete todo. Please try again.");
  }
};

  // TOGGLE TODO

  /*const toggleTodo = (id: number) => {
    setTodos((previousTodos) =>
      previousTodos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };*/



// TOGGLE TODO

/*const toggleTodo = async (id: number) => {

  // Find the selected task
  const todoToToggle = todos.find((todo) => todo.id === id);

  if (!todoToToggle) return;

  try {
    // Update completed status in PostgreSQL through FastAPI
    const updatedTodo = await updateTodoApi(
      id,
      todoToToggle.text,
      !todoToToggle.completed
    );

    // Update frontend after successful API response
    setTodos((previousTodos) =>
      previousTodos.map((todo) =>
        todo.id === id ? updatedTodo : todo
      )
    );

  } catch (error) {
    console.error("Error updating todo status:", error);
    alert("Failed to update todo status. Please try again.");
  }
};


  // EDIT TODO

  /*const editTodo = (id: number) => {
    const todoToEdit = todos.find((todo) => todo.id === id);

    if (!todoToEdit) return;

    const newText = window.prompt("Edit your task:", todoToEdit.text);

    if (!newText || newText.trim() === "") return;

    setTodos((previousTodos) =>
      previousTodos.map((todo) =>
        todo.id === id
          ? { ...todo, text: newText.trim() }
          : todo
      )
    );
  };*/



// EDIT TODO

/*const editTodo = async (id: number) => {

  const todoToEdit = todos.find((todo) => todo.id === id);

  if (!todoToEdit) return;

  // Ask the user for the updated task
  const newText = window.prompt("Edit your task:", todoToEdit.text);

  if (!newText || newText.trim() === "") return;
*/
  /*try {
    // Update task in PostgreSQL through FastAPI
    const updatedTodo = await updateTodoApi(
      id,
      newText.trim(),
      todoToEdit.completed
    );

    // Update frontend after successful API response
    setTodos((previousTodos) =>
      previousTodos.map((todo) =>
        todo.id === id ? updatedTodo : todo
      )
    );

  } catch (error) {
    console.error("Error updating todo:", error);
    alert("Failed to update todo. Please try again.");
  }
};


  // FILTER TODOS

  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;

    return true;
  });

  // TASK COUNTS

  const activeCount = todos.filter((todo) => !todo.completed).length;
  const completedCount = todos.filter((todo) => todo.completed).length;

  // CLEAR COMPLETED

  /*const clearCompleted = () => {
    setTodos((previousTodos) =>
      previousTodos.filter((todo) => !todo.completed)
    );
  };



// CLEAR COMPLETED

const clearCompleted = async () => {

  // Get all completed tasks
  const completedTodos = todos.filter((todo) => todo.completed);

  try {
    // Delete completed tasks from PostgreSQL
    await Promise.all(
      completedTodos.map((todo) => deleteTodoApi(todo.id))
    );

    // Update frontend after successful deletion
    setTodos((previousTodos) =>
      previousTodos.filter((todo) => !todo.completed)
    );

  } catch (error) {
    console.error("Error clearing completed todos:", error);
    alert("Failed to clear completed tasks. Please try again.");
  }
};

  // UI

  return (
    <div className="app">
      <div className="todo-container">

        <header className="todo-header">
          <h1>My To-Do List</h1>
          <p>Organize your tasks and stay productive.</p>
        </header>

        <TodoForm
          task={task}
          setTask={setTask}
          onAdd={addTodo}
        />

        <div className="todo-stats">
          <span>{activeCount} active</span>
          <span>{completedCount} completed</span>
        </div>

        <div className="filter-buttons">
          <button
            className={filter === "all" ? "active-filter" : ""}
            onClick={() => setFilter("all")}
          >
            All
          </button>

          <button
            className={filter === "active" ? "active-filter" : ""}
            onClick={() => setFilter("active")}
          >
            Active
          </button>

          <button
            className={filter === "completed" ? "active-filter" : ""}
            onClick={() => setFilter("completed")}
          >
            Completed
          </button>
        </div>

        <TodoList
          todos={filteredTodos}
          onDelete={deleteTodo}
          onToggle={toggleTodo}
          onEdit={editTodo}
        />

        {completedCount > 0 && (
          <button
            className="clear-button"
            onClick={clearCompleted}
          >
            Clear Completed
          </button>
        )}

      </div>
    </div>
  );
}

export default App;*/





function App() {

  // STATE

  const [todos, setTodos] = useState<Todo[]>([]);
  const [task, setTask] = useState<string>("");
  const [filter, setFilter] = useState<FilterType>("all");

  // LOADING AND ERROR STATES

  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [loadingTodoId, setLoadingTodoId] = useState<number | null>(null);

const [loadingAction, setLoadingAction] = useState<
  "toggle" | "edit" | "delete" | null
>(null);

  

// CLEAR COMPLETED LOADING STATE
const [isClearing, setIsClearing] = useState<boolean>(false);

  // SUCCESS MESSAGE

const [message, setMessage] = useState<string>("");


// API REQUEST LOADING STATE

const [isAdding, setIsAdding] = useState<boolean>(false);

  // LOAD TODOS FROM BACKEND

  const loadTodos = async () => {
    try {
      // Start loading
      setIsLoading(true);
      setError(null);

      // Fetch todos from backend
      const data = await getTodos();

      // Store todos in React state
      setTodos(data);

    } catch (error) {
      console.error("Error loading todos:", error);

      // Display error message
      setError("Unable to load tasks. Please check your backend.");

    } finally {
      // Stop loading
      setIsLoading(false);
    }
  };

  // Call loadTodos when the component first loads

  useEffect(() => {
    loadTodos();
  }, []);

  
      



// ADD TODO

const addTodo = async () => {

  // Prevent empty tasks and duplicate submissions
  if (task.trim() === "" || isAdding) {
    return;
  }

  try {
    // Start API request
    setIsAdding(true);
    setMessage("");

    // Save new task in PostgreSQL through FastAPI
    const newTodo = await createTodo(task.trim());

    // Update frontend after successful API response
    setTodos((previousTodos) => [...previousTodos, newTodo]);

    // Clear input
    setTask("");

    // Display success message
    setMessage("Task added successfully!");

  } catch (error) {
    console.error("Error adding todo:", error);

    setMessage("Failed to add task. Please try again.");

  } finally {
    // Stop loading after request finishes
    setIsAdding(false);
  }
};


  

 

  // DELETE TODO

/*const deleteTodo = async (id: number) => {
  try {
    setMessage("");

    // Delete task from PostgreSQL
    await deleteTodoApi(id);

    // Update frontend
    setTodos((previousTodos) =>
      previousTodos.filter((todo) => todo.id !== id)
    );

    setMessage("Task deleted successfully!");

  } catch (error) {
    console.error("Error deleting todo:", error);
    setMessage("Failed to delete task.");
  }
};*/


// DELETE TODO
/*const deleteTodo = async (id: number) => {

  // Prevent duplicate requests
  if (loadingTodoId !== null || isClearing) return;

  try {
    setLoadingTodoId(id);
    setLoadingAction("delete");
    setMessage("");

    // Delete task from PostgreSQL
    await deleteTodoApi(id);

    // Update frontend
    setTodos((previousTodos) =>
      previousTodos.filter((todo) => todo.id !== id)
    );

    setMessage("Task deleted successfully!");

  } catch (error) {
    console.error("Error deleting todo:", error);
    setMessage("Failed to delete task.");

  } finally {
    setLoadingTodoId(null);
    setLoadingAction(null);
  }
};*/



// DELETE TODO
const deleteTodo = async (id: number) => {

  // Find the selected task
  const todoToDelete = todos.find((todo) => todo.id === id);

  if (!todoToDelete) return;

  // Ask confirmation before deleting
  const confirmDelete = window.confirm(
    `Are you sure you want to delete "${todoToDelete.text}"?`
  );

  // Stop if user clicks Cancel
  if (!confirmDelete) return;

  if (loadingTodoId !== null || isClearing) return;

  try {
    setLoadingTodoId(id);
    setLoadingAction("delete");
    setMessage("");

    // Delete task from PostgreSQL
    await deleteTodoApi(id);

    // Update frontend
    setTodos((previousTodos) =>
      previousTodos.filter((todo) => todo.id !== id)
    );

    setMessage("Task deleted successfully!");

  } catch (error) {
    console.error("Error deleting todo:", error);
    setMessage(
      error instanceof Error
        ? error.message
        : "Failed to delete task."
    );

  } finally {
    setLoadingTodoId(null);
    setLoadingAction(null);
  }
};
  

 // TOGGLE TODO

/*const toggleTodo = async (id: number) => {
  const todoToToggle = todos.find((todo) => todo.id === id);

  if (!todoToToggle) return;

  try {
    setMessage("");

    // Update completed status in PostgreSQL
    const updatedTodo = await updateTodoApi(
      id,
      todoToToggle.text,
      !todoToToggle.completed
    );

    // Update frontend
    setTodos((previousTodos) =>
      previousTodos.map((todo) =>
        todo.id === id ? updatedTodo : todo
      )
    );

    setMessage(
      updatedTodo.completed
        ? "Task completed successfully!"
        : "Task marked as active!"
    );

  } catch (error) {
    console.error("Error updating todo status:", error);
    setMessage("Failed to update task status.");
  }
};*/


// TOGGLE TODO
const toggleTodo = async (id: number) => {

  if (loadingTodoId !== null || isClearing) return;

  const todoToToggle = todos.find((todo) => todo.id === id);

  if (!todoToToggle) return;

  try {
    setLoadingTodoId(id);
    setLoadingAction("toggle");
    setMessage("");

    // Update completed status in PostgreSQL
    const updatedTodo = await updateTodoApi(
      id,
      todoToToggle.text,
      !todoToToggle.completed
    );

    // Update frontend
    setTodos((previousTodos) =>
      previousTodos.map((todo) =>
        todo.id === id ? updatedTodo : todo
      )
    );

    setMessage(
      updatedTodo.completed
        ? "Task completed successfully!"
        : "Task marked as active!"
    );

  } catch (error) {
    console.error("Error updating todo status:", error);
    setMessage("Failed to update task status.");

  } finally {
    setLoadingTodoId(null);
    setLoadingAction(null);
  }
};

  

  // EDIT TODO

/*const editTodo = async (id: number) => {
  const todoToEdit = todos.find((todo) => todo.id === id);

  if (!todoToEdit) return;

  const newText = window.prompt("Edit your task:", todoToEdit.text);

  if (!newText || newText.trim() === "") return;

  try {
    setMessage("");

    // Update task in PostgreSQL
    const updatedTodo = await updateTodoApi(
      id,
      newText.trim(),
      todoToEdit.completed
    );

    // Update frontend
    setTodos((previousTodos) =>
      previousTodos.map((todo) =>
        todo.id === id ? updatedTodo : todo
      )
    );

    setMessage("Task updated successfully!");

  } catch (error) {
    console.error("Error updating todo:", error);
    setMessage("Failed to update task.");
  }
};*/


// EDIT TODO
const editTodo = async (id: number) => {

  if (loadingTodoId !== null || isClearing) return;

  const todoToEdit = todos.find((todo) => todo.id === id);

  if (!todoToEdit) return;

  const newText = window.prompt(
    "Edit your task:",
    todoToEdit.text
  );

  if (!newText || newText.trim() === "") return;

  try {
    setLoadingTodoId(id);
    setLoadingAction("edit");
    setMessage("");

    // Update task in PostgreSQL
    const updatedTodo = await updateTodoApi(
      id,
      newText.trim(),
      todoToEdit.completed
    );

    // Update frontend
    setTodos((previousTodos) =>
      previousTodos.map((todo) =>
        todo.id === id ? updatedTodo : todo
      )
    );

    setMessage("Task updated successfully!");

  } catch (error) {
    console.error("Error updating todo:", error);
    setMessage("Failed to update task.");

  } finally {
    setLoadingTodoId(null);
    setLoadingAction(null);
  }
};

  // FILTER TODOS

  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;

    return true;
  });

  // TASK COUNTS

  const activeCount = todos.filter((todo) => !todo.completed).length;
  const completedCount = todos.filter((todo) => todo.completed).length;

  // CLEAR COMPLETED

/*const clearCompleted = async () => {
  const completedTodos = todos.filter((todo) => todo.completed);

  if (completedTodos.length === 0) return;

  try {
    setMessage("");

    // Delete completed tasks from PostgreSQL
    await Promise.all(
      completedTodos.map((todo) => deleteTodoApi(todo.id))
    );

    // Update frontend
    setTodos((previousTodos) =>
      previousTodos.filter((todo) => !todo.completed)
    );

    setMessage("Completed tasks cleared successfully!");

  } catch (error) {
    console.error("Error clearing completed todos:", error);
    setMessage("Failed to clear completed tasks.");
  }
};*/


// CLEAR COMPLETED
const clearCompleted = async () => {

  if (loadingTodoId !== null || isClearing) return;

  const completedTodos = todos.filter((todo) => todo.completed);

  if (completedTodos.length === 0) return;

  try {
    setIsClearing(true);
    setMessage("");

    // Delete completed tasks from PostgreSQL
    await Promise.all(
      completedTodos.map((todo) => deleteTodoApi(todo.id))
    );

    // Update frontend
    setTodos((previousTodos) =>
      previousTodos.filter((todo) => !todo.completed)
    );

    setMessage("Completed tasks cleared successfully!");

  } catch (error) {
    console.error("Error clearing completed todos:", error);
    setMessage("Failed to clear completed tasks.");

  } finally {
    setIsClearing(false);
  }
};

  // UI

  return (
    <div className="app">
      <div className="todo-container">

        <header className="todo-header">
          <h1>My To-Do List</h1>
          <p>Organize your tasks and stay productive.</p>
        </header>

        <TodoForm
          task={task}
          setTask={setTask}
          onAdd={addTodo}
           isAdding={isAdding}
        />

      

        {/* SUCCESS AND ERROR MESSAGES */}

            {message && (
              <p
                className={
                  message.startsWith("Failed")
                    ? "error-message"
                    : "success-message"
                }
              >
                {message}
              </p>
            )}

        <div className="todo-stats">
          <span>{activeCount} active</span>
          <span>{completedCount} completed</span>
        </div>

        <div className="filter-buttons">

          <button
            className={filter === "all" ? "active-filter" : ""}
            onClick={() => setFilter("all")}
          >
            All
          </button>

          <button
            className={filter === "active" ? "active-filter" : ""}
            onClick={() => setFilter("active")}
          >
            Active
          </button>

          <button
            className={filter === "completed" ? "active-filter" : ""}
            onClick={() => setFilter("completed")}
          >
            Completed
          </button>

        </div>

        {/* LOADING, ERROR AND TODO LIST */}

        {isLoading ? (
          <p className="status-message">
            Loading tasks...
          </p>
        ) : error ? (
          <div className="error-message">
            <p>{error}</p>
            <button onClick={loadTodos}>
              Try Again
            </button>
          </div>
        ) : todos.length === 0 ? (
          <p className="status-message">
            No tasks yet. Add your first task!
          </p>
        ) : filteredTodos.length === 0 ? (
          <p className="status-message">
            No tasks found for this filter.
          </p>
        ) : (
          <TodoList
            todos={filteredTodos}
            onDelete={deleteTodo}
            onToggle={toggleTodo}
            onEdit={editTodo}
            loadingTodoId={loadingTodoId}
            loadingAction={loadingAction}
          />
        )}

        {/* CLEAR COMPLETED BUTTON */}

        {completedCount > 0 && !isLoading && (
          <button
            className="clear-button"
            onClick={clearCompleted}
             disabled={isClearing || loadingTodoId !== null}
          >
             {isClearing ? "Clearing..." : "Clear Completed"}
            Clear Completed
          </button>
        )}

      </div>
    </div>
  );
}

export default App;





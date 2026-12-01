import type { Todo } from "../types/todo";

/*interface TodoItemProps {
  todo: Todo;
  onDelete: (id: number) => void;
  onToggle: (id: number) => void;
  onEdit: (id: number) => void;
}

function TodoItem({
  todo,
  onDelete,
  onToggle,
  onEdit
}: TodoItemProps) {

  return (
    <div
      className={`todo-item ${
        todo.completed ? "completed" : ""
      }`}
    >

      <div className="todo-content">

        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}//When the checkbox is clicked, send this Todo's ID to the onToggle function.
        />

        <span>{todo.text}</span>

      </div>

      <div className="todo-actions">

        <button
          className="edit-btn"
          onClick={() => onEdit(todo.id)}
        >
          Edit
        </button>

        <button
          className="delete-btn"
          onClick={() => onDelete(todo.id)}
        >
          Delete
        </button>

      </div>

    </div>
  );
}

export default TodoItem;*/




// Props received from TodoList
interface TodoItemProps {
  todo: Todo;
  onDelete: (id: number) => void;
  onToggle: (id: number) => void;
  onEdit: (id: number) => void;

  // Loading information
  isLoading: boolean;
  loadingAction: "toggle" | "edit" | "delete" | null;
}

function TodoItem({
  todo,
  onDelete,
  onToggle,
  onEdit,
  isLoading,
  loadingAction
}: TodoItemProps) {

  return (
    <div
      className={`todo-item ${
        todo.completed ? "completed" : ""
      }`}
    >

      <div className="todo-content">

        <input
          type="checkbox"
          checked={todo.completed}
          disabled={isLoading}
          onChange={() => onToggle(todo.id)}
        />

        <span>{todo.text}</span>

      </div>

      <div className="todo-actions">

        {/* EDIT BUTTON */}
        <button
          className="edit-btn"
          onClick={() => onEdit(todo.id)}
          disabled={isLoading}
        >
          {loadingAction === "edit" ? "Saving..." : "Edit"}
        </button>

        {/* DELETE BUTTON */}
        <button
          className="delete-btn"
          onClick={() => onDelete(todo.id)}
          disabled={isLoading}
        >
          {loadingAction === "delete" ? "Deleting..." : "Delete"}
        </button>

        {/* COMPLETE LOADING INDICATOR */}
        {loadingAction === "toggle" && (
          <span className="loading-text">Updating...</span>
        )}

      </div>

    </div>
  );
}

export default TodoItem;

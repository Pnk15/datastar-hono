/** @jsxImportSource hono/jsx */

export interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

export function TodoItem({ todo }: { todo: Todo }) {
  return (
    <li id={`todo-${todo.id}`} className="todo-item">
      <div className="todo-left">
        <span className={`todo-text ${todo.completed ? "completed" : ""}`}>
          {todo.text}
        </span>
      </div>

      <div className="todo-actions">
        <button
          type="button"
          className="btn btn-toggle"
          data-on:click={`@post('/todos/${todo.id}/toggle')`}
          aria-pressed={todo.completed}
        >
          {todo.completed ? "Undo" : "Done"}
        </button>

        <button
          type="button"
          className="btn btn-danger"
          data-on:click={`@delete('/todos/${todo.id}')`}
          aria-label={`Delete ${todo.text}`}
        >
          Delete
        </button>
      </div>
    </li>
  );
}

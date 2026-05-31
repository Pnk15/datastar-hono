/** @jsxImportSource hono/jsx */

import { type Todo, TodoItem } from "./Todo.js";

export function TodoList({ todos }: { todos: Todo[] }) {
  if (!todos || todos.length === 0) {
    return (
      <div id="empty-todo" className="empty">
        No todos yet — add your first item above.
      </div>
    );
  }

  return (
    <ul id="todos">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </ul>
  );
}

import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { renderToString } from "hono/jsx/dom/server";
import IndexPage from "./components/index-page.js";
const app = new Hono();
import { datastarStream } from "./datastar-sdk.js";
import { TodoItem, type Todo } from "./components/Todo.js";
import { TodoList } from "./components/TodoList.js";
import compress from "hono-compress";

let nextId = 1;

const todos: Todo[] = [];
app.use(compress({ encoding: "br" }));
app.get("/", (c) => {
  return c.html(renderToString(<IndexPage todos={todos} />));
});

app.post("/todos", async (c) => {
  const body = await c.req.parseBody();
  const text = String(body.text ?? "");

  const todo: Todo = {
    id: nextId++,
    text,
    completed: false,
  };

  todos.push(todo);

  return datastarStream(c, async (ds) => {
    if (todos.length == 1) {
      ds.replace("#empty-todo", <TodoList todos={todos}></TodoList>);
    } else {
      ds.append("#todos", <TodoItem todo={todo} />);

      ds.replace(
        "#todo-count",
        <div id="todo-count">Total: {todos.length}</div>,
      );
    }
    ds.signals({
      totalTodos: todos.length,
    });
  });
});

app.post("/todos/:id/toggle", (c) => {
  const id = Number(c.req.param("id"));

  const todo = todos.find((t) => t.id === id);

  if (!todo) {
    return c.notFound();
  }

  todo.completed = !todo.completed;

  return datastarStream(c, async (ds) => {
    ds.replace(`#todo-${todo.id}`, <TodoItem todo={todo} />);
  });
});

app.delete("/todos/:id", (c) => {
  const id = Number(c.req.param("id"));

  const index = todos.findIndex((t) => t.id === id);

  if (index === -1) {
    return c.notFound();
  }

  todos.splice(index, 1);

  return datastarStream(c, async (ds) => {
    ds.remove(`#todo-${id}`);

    ds.replace("#todo-count", <div id="todo-count">Total: {todos.length}</div>);

    ds.signals({
      totalTodos: todos.length,
    });
  });
});
const server = serve(
  {
    fetch: app.fetch,
    port: 3000,
  },
  (info) => {
    console.log(`Server is running on http://localhost:${info.port}`);
  },
);

// graceful shutdown
process.on("SIGINT", () => {
  server.close();
  process.exit(0);
});
process.on("SIGTERM", () => {
  server.close((err) => {
    if (err) {
      console.error(err);
      process.exit(1);
    }
    process.exit(0);
  });
});

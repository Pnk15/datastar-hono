import { TodoList } from "./TodoList.js";
import type { Todo } from "./Todo.js";

export default function IndexPage({ todos }: { todos: Todo[] }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>Todos</title>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@300;400;600;700&display=swap"
          rel="stylesheet"
        />

        <style>{`
          :root{
            --bg: #f7fafc;
            --card: #ffffff;
            --muted: #6b7280;
            --accent: #2563eb;
            --accent-2: #60a5fa;
            --danger: #ef4444;
            --glass: rgba(2,6,23,0.03);
            --border: rgba(15,23,42,0.06);
            --text: #0f1724;
          }

          *{box-sizing:border-box}
          html,body{height:100%}
          body{
            margin:0;
            font-family: 'Open Sans', system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial;
            background: linear-gradient(180deg, var(--bg) 0%, #ffffff 100%);
            color:var(--text);
            -webkit-font-smoothing:antialiased;
            -moz-osx-font-smoothing:grayscale;
            padding:32px;
          }

          .container{
            max-width:760px;
            margin:0 auto;
            background:var(--card);
            border-radius:12px;
            padding:24px;
            box-shadow: 0 8px 24px rgba(15,23,42,0.06);
            border: 1px solid var(--border);
          }

          header{display:flex;align-items:center;justify-content:space-between;gap:16px;margin-bottom:12px}
          h1{font-size:20px;margin:0;font-weight:600}
          .subtitle{color:var(--muted);font-size:13px;margin:0}

          form#new-todo{display:flex;gap:8px;margin:16px 0}
          form#new-todo input[name="text"]{
            flex:1;padding:10px 12px;border-radius:8px;border:1px solid var(--border);background:transparent;color:var(--text);font-size:14px;
          }
          form#new-todo input::placeholder{color:var(--muted)}

          .btn{background:transparent;border:1px solid var(--border);padding:8px 12px;border-radius:8px;color:var(--text);cursor:pointer;font-weight:600}
          .btn:hover{transform:translateY(-1px)}
          .btn:active{transform:translateY(0)}
          .btn-primary{background:linear-gradient(90deg,var(--accent-2),var(--accent));border:none;color:#fff}
          .btn-danger{background:transparent;border:1px solid rgba(239,68,68,0.12);color:var(--danger)}

          #todo-count{color:var(--muted);font-size:13px}

          ul#todos{list-style:none;padding:0;margin:16px 0;display:flex;flex-direction:column;gap:8px}
          li.todo-item{display:flex;align-items:center;justify-content:space-between;padding:12px;border-radius:10px;background:linear-gradient(180deg, rgba(2,6,23,0.02), rgba(2,6,23,0.01));border:1px solid rgba(15,23,42,0.04)}
          .todo-left{display:flex;gap:12px;align-items:center}
          .todo-text{font-size:15px}
          .todo-text.completed{text-decoration:line-through;color:var(--muted)}
          .todo-actions{display:flex;gap:8px}

          .empty{color:var(--muted);padding:18px;border-radius:8px;background:rgba(2,6,23,0.02);text-align:center}

          footer{margin-top:12px;color:var(--muted);font-size:12px;text-align:center}

          @media (max-width:520px){
            .container{padding:16px}
            h1{font-size:18px}
            form#new-todo{flex-direction:column}
            .todo-actions{justify-content:flex-end}
          }
        `}</style>

        <script
          type="module"
          src="https://cdn.jsdelivr.net/gh/starfederation/datastar@v1.0.1/bundles/datastar.js"
        ></script>
      </head>

      <body>
        <div className="container">
          <header>
            <div>
              <h1>Todos</h1>
              <p className="subtitle">A simple server-rendered todo app</p>
            </div>
            <div id="todo-count">Total: {todos.length}</div>
          </header>

          <main>
            <form id="new-todo">
              <input name="text" placeholder="Add todo" aria-label="Add todo" />

              <button
                className="btn btn-primary"
                type="button"
                data-on:click="@post('/todos',{contentType: 'form'})"
              >
                Add
              </button>
            </form>

            <TodoList todos={todos} />
          </main>

          <footer>Built with ❤️ — server-rendered JSX</footer>
        </div>
      </body>
    </html>
  );
}

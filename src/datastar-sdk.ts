import type { Context } from "hono";
import type { Child } from "hono/jsx";
import { renderToString } from "hono/jsx/dom/server";
import { streamSSE, type SSEStreamingApi } from "hono/streaming";

export type Renderable = string | Child;

export type PatchMode =
  | "replace"
  | "append"
  | "prepend"
  | "before"
  | "after"
  | "inner"
  | "outer"
  | "remove";

export interface PatchOptions {
  useViewTransition?: boolean;
  settleDuration?: number;
}

export interface SSEEvent {
  event: string;
  data: string;
}

function render(content: Renderable): string {
  return typeof content === "string" ? content : renderToString(content);
}

export class DatastarResponse {
  private queue: SSEEvent[] = [];

  constructor(private readonly stream: SSEStreamingApi) {}

  /**
   * Low-level escape hatch.
   */
  send(event: SSEEvent): this {
    this.queue.push(event);
    return this;
  }

  private patch(
    selector: string,
    mode: PatchMode,
    content?: Renderable,
    options?: PatchOptions,
  ): this {
    const lines: string[] = [];

    lines.push(`selector ${selector}`);
    lines.push(`mode ${mode}`);

    if (options?.useViewTransition) {
      lines.push("useViewTransition true");
    }

    if (typeof options?.settleDuration === "number") {
      lines.push(`settleDuration ${options.settleDuration}`);
    }

    if (content !== undefined) {
      const html = render(content);

      for (const line of html.split("\n")) {
        lines.push(`elements ${line}`);
      }
    }

    return this.send({
      event: "datastar-patch-elements",
      data: lines.join("\n"),
    });
  }

  replace(selector: string, content: Renderable, options?: PatchOptions): this {
    return this.patch(selector, "replace", content, options);
  }

  append(selector: string, content: Renderable, options?: PatchOptions): this {
    return this.patch(selector, "append", content, options);
  }

  prepend(selector: string, content: Renderable, options?: PatchOptions): this {
    return this.patch(selector, "prepend", content, options);
  }

  before(selector: string, content: Renderable, options?: PatchOptions): this {
    return this.patch(selector, "before", content, options);
  }

  after(selector: string, content: Renderable, options?: PatchOptions): this {
    return this.patch(selector, "after", content, options);
  }

  inner(selector: string, content: Renderable, options?: PatchOptions): this {
    return this.patch(selector, "inner", content, options);
  }

  outer(selector: string, content: Renderable, options?: PatchOptions): this {
    return this.patch(selector, "outer", content, options);
  }

  remove(selector: string, options?: PatchOptions): this {
    return this.patch(selector, "remove", undefined, options);
  }

  signals(signals: Record<string, unknown>): this {
    return this.send({
      event: "datastar-patch-signals",
      data: `signals ${JSON.stringify(signals)}`,
    });
  }

  dispatch(eventName: string, detail?: unknown): this {
    const lines = [`event ${eventName}`];

    if (detail !== undefined) {
      lines.push(`detail ${JSON.stringify(detail)}`);
    }

    return this.send({
      event: "datastar-dispatch-event",
      data: lines.join("\n"),
    });
  }

  async commit(): Promise<void> {
    for (const event of this.queue) {
      await this.stream.writeSSE(event);
    }

    this.queue.length = 0;
  }
}

export function datastarStream(
  c: Context,
  handler: (ds: DatastarResponse) => void | Promise<void>,
) {
  return streamSSE(c, async (stream) => {
    const ds = new DatastarResponse(stream);

    await handler(ds);

    await ds.commit();
  });
}

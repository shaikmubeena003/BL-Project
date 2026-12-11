import type { Register } from "@tanstack/react-router";
import {
  createStartHandler,
  defaultStreamHandler,
  type RequestHandler,
} from "@tanstack/react-start/server";

import { consumeLastCapturedError, describeError } from "@/lib/error-capture";
import { renderErrorPage } from "@/lib/error-page";

const handler = createStartHandler(defaultStreamHandler);

export type ServerEntry = { fetch: RequestHandler<Register> };

export function createServerEntry(entry: ServerEntry): ServerEntry {
  return {
    async fetch(...args) {
      return await entry.fetch(...args);
    },
  };
}

export default createServerEntry({
  async fetch(request, opts) {
    try {
      const response = await handler(request, opts);
      if (response.status >= 500) {
        const captured = consumeLastCapturedError();
        if (captured) {
          console.error("[SSR 500]", describeError(captured));
        }
        const accept = request.headers.get("accept") ?? "";
        if (accept.includes("text/html")) {
          return new Response(renderErrorPage(), {
            status: response.status,
            headers: { "content-type": "text/html; charset=utf-8" },
          });
        }
      }
      return response;
    } catch (error) {
      const captured = consumeLastCapturedError() ?? error;
      console.error("[SSR error]", describeError(captured));
      const accept = request.headers.get("accept") ?? "";
      if (accept.includes("text/html")) {
        return new Response(renderErrorPage(), {
          status: 500,
          headers: { "content-type": "text/html; charset=utf-8" },
        });
      }
      throw error;
    }
  },
});

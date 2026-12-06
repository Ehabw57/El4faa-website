import { setupWorker } from "msw/browser";
import { API_BASE_URL } from "../../lib/config";
import { handlers } from "./handlers";

const worker = setupWorker(...handlers);

export function startMockWorker() {
  return worker.start({
    onUnhandledFrame({ frame, defaults }) {
      const { request } = frame.data as { request: Request };

      if (new URL(request.url).pathname.startsWith(API_BASE_URL)) {
        defaults.warn();
      }
    },
  });
}

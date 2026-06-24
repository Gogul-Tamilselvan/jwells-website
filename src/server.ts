import type { ServerEntry } from "@tanstack/react-start/server-entry";

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m as { default?: ServerEntry }).default ?? (m as unknown as ServerEntry),
    );
  }
  return serverEntryPromise;
}

export default {
  async fetch(request: Request) {
    const handler = await getServerEntry();
    return handler.fetch(request);
  },
};

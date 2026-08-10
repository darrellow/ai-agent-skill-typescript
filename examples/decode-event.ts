// The producer may omit `silent`; an explicit false must survive decoding.
type EventMessage =
  | { kind: "queued"; id: string; silent?: boolean }
  | { kind: "sent"; id: string; attempt: number };

function isRecord(input: unknown): input is Record<string, unknown> {
  return typeof input === "object" && input !== null && !Array.isArray(input);
}

function decodeEvent(input: unknown): EventMessage {
  if (!isRecord(input)) throw new Error("event: expected object");
  const { kind, id } = input;
  if (typeof id !== "string" || id.length === 0) {
    throw new Error("event.id: expected nonempty string");
  }
  switch (kind) {
    case "queued":
      if (!Object.prototype.hasOwnProperty.call(input, "silent")) {
        return { kind, id };
      }
      if (typeof input.silent !== "boolean") {
        throw new Error("event.silent: expected boolean");
      }
      return { kind, id, silent: input.silent };
    case "sent": {
      const attempt = input.attempt;
      if (typeof attempt !== "number" || !Number.isSafeInteger(attempt) || attempt < 1) {
        throw new Error("event.attempt: expected positive integer");
      }
      return { kind, id, attempt };
    }
    default:
      throw new Error("event.kind: unknown tag");
  }
}

function expectError(input: unknown, message: string): void {
  try {
    decodeEvent(input);
  } catch (error) {
    if (error instanceof Error && error.message === message) return;
    throw error;
  }
  throw new Error("expected decoder to reject the payload");
}

const queued = decodeEvent({ kind: "queued", id: "p7", silent: false });
if (queued.kind !== "queued" || queued.silent !== false) throw new Error("lost false");
const old = decodeEvent({ kind: "queued", id: "p7" });
if ("silent" in old) throw new Error("materialized absent field");
const sent = decodeEvent({ kind: "sent", id: "p7", attempt: 2 });
if (sent.kind !== "sent" || sent.attempt !== 2) throw new Error("lost attempt");
expectError({ kind: "queued", id: "p7", silent: null }, "event.silent: expected boolean");
expectError({ kind: "sent", id: "p7", attempt: "2" }, "event.attempt: expected positive integer");
expectError({ kind: "recalled", id: "p7" }, "event.kind: unknown tag");

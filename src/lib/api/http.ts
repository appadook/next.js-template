import type { ApiErrorPayload } from "@/types/api";

type HttpMethod = "GET" | "POST" | "PATCH" | "PUT" | "DELETE";

type HttpOptions = {
  method?: HttpMethod;
  body?: unknown;
  signal?: AbortSignal;
  cache?: RequestCache;
};

export class HttpError extends Error {
  status: number;
  details?: unknown;

  constructor(payload: { status: number; message: string; details?: unknown }) {
    super(payload.message);
    this.name = "HttpError";
    this.status = payload.status;
    this.details = payload.details;
  }
}

export async function http<T>(path: string, options: HttpOptions = {}): Promise<T> {
  const response = await fetch(path, {
    method: options.method ?? "GET",
    headers: {
      "content-type": "application/json"
    },
    body: options.body ? JSON.stringify(options.body) : undefined,
    credentials: "same-origin",
    signal: options.signal,
    cache: options.cache ?? "no-store"
  });

  if (!response.ok) {
    const payload = (await response.json().catch(() => ({ message: "Request failed" }))) as ApiErrorPayload;

    throw new HttpError({
      status: response.status,
      message: payload.message,
      details: payload.details
    });
  }

  return (await response.json()) as T;
}

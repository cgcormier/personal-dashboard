import { invoke } from "@tauri-apps/api/core";

type InvokeArgs = Record<string, unknown>;

export async function apiGet<T>(path: string): Promise<T> {
  if (isTauriRuntime()) {
    return invokePath<T>("GET", path);
  }
  const response = await fetch(path);
  return readResponse<T>(response);
}

export async function apiPost<T>(path: string, body?: unknown): Promise<T> {
  if (isTauriRuntime()) {
    return invokePath<T>("POST", path, body);
  }
  const response = await fetch(path, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: body ? JSON.stringify(body) : undefined
  });
  return readResponse<T>(response);
}

export async function apiPatch<T>(path: string, body: unknown): Promise<T> {
  if (isTauriRuntime()) {
    return invokePath<T>("PATCH", path, body);
  }
  const response = await fetch(path, {
    method: "PATCH",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body)
  });
  return readResponse<T>(response);
}

export async function apiDelete<T>(path: string): Promise<T> {
  if (isTauriRuntime()) {
    return invokePath<T>("DELETE", path);
  }
  const response = await fetch(path, {
    method: "DELETE"
  });
  return readResponse<T>(response);
}

async function readResponse<T>(response: Response): Promise<T> {
  const body = response.status === 204 ? null : await response.json();
  if (!response.ok) {
    throw new Error(body?.error?.message ?? "Request failed");
  }
  return body.data as T;
}

function isTauriRuntime() {
  return "__TAURI_INTERNALS__" in window;
}

async function invokePath<T>(method: "GET" | "POST" | "PATCH" | "DELETE", path: string, body?: unknown): Promise<T> {
  const url = new URL(path, "http://local.dashboard");
  const parts = url.pathname.split("/").filter(Boolean);
  const queryArgs: InvokeArgs = {
    q: url.searchParams.get("q") || undefined,
    status: url.searchParams.get("status") || undefined,
    priority: url.searchParams.get("priority") || undefined,
    tag: url.searchParams.get("tag") || undefined,
    timing: url.searchParams.get("timing") || undefined,
    sort: url.searchParams.get("sort") || undefined,
    limit: url.searchParams.get("limit") || undefined,
    offset: url.searchParams.get("offset") || undefined
  };

  try {
    if (method === "GET" && path === "/api/modules") {
      return await invoke<T>("get_modules");
    }
    if (method === "GET" && path === "/api/dashboard/summary") {
      return await invoke<T>("get_dashboard_summary");
    }

    if (parts[0] !== "api") {
      throw new Error(`Unsupported desktop path: ${path}`);
    }

    const collection = parts[1];
    const id = parts[2];
    const action = parts[3];

    if (method === "GET" && collection === "todos") return await invoke<T>("list_todos", queryArgs);
    if (method === "POST" && collection === "todos" && id && action === "archive") {
      return await invoke<T>("archive_todo", { id });
    }
    if (method === "POST" && collection === "todos") return await invoke<T>("create_todo", { input: body });
    if (method === "PATCH" && collection === "todos" && id) return await invoke<T>("update_todo", { id, input: body });
    if (method === "DELETE" && collection === "todos" && id) return await invoke<T>("delete_todo", { id });

    if (method === "GET" && collection === "epiphanies") return await invoke<T>("list_epiphanies", queryArgs);
    if (method === "POST" && collection === "epiphanies" && id && action === "archive") {
      return await invoke<T>("archive_epiphany", { id });
    }
    if (method === "POST" && collection === "epiphanies") return await invoke<T>("create_epiphany", { input: body });
    if (method === "PATCH" && collection === "epiphanies" && id) {
      return await invoke<T>("update_epiphany", { id, input: body });
    }

    if (method === "GET" && collection === "watch") return await invoke<T>("list_watch", queryArgs);
    if (method === "POST" && collection === "watch" && id && action === "archive") {
      return await invoke<T>("archive_watch", { id });
    }
    if (method === "POST" && collection === "watch") return await invoke<T>("create_watch", { input: body });
    if (method === "PATCH" && collection === "watch" && id) return await invoke<T>("update_watch", { id, input: body });

    throw new Error(`Unsupported desktop path: ${method} ${path}`);
  } catch (error) {
    if (isApiError(error)) {
      throw new Error(error.message);
    }
    throw error;
  }
}

function isApiError(error: unknown): error is { message: string } {
  return typeof error === "object" && error !== null && "message" in error;
}

import { useEffect, useMemo, useState } from "react";
import { apiDelete, apiGet, apiPatch, apiPost } from "../../shared/api";
import { EmptyState, Field, StatusChip, TextArea } from "../../shared/ui";

type TodoItem = {
  id: string;
  title: string;
  notes: string;
  status: "active" | "blocked" | "completed" | "archived";
  priority: "none" | "low" | "medium" | "high";
  tags: string[];
  dueDate: string | null;
  createdAt: string;
  updatedAt: string;
  completedAt: string | null;
};

type StatusFilter = "active" | "completed" | "all";
type TimingFilter = "" | "overdue" | "today" | "upcoming" | "none";
type SortMode = "updated" | "priority" | "dueDate";

const priorities: TodoItem["priority"][] = ["none", "low", "medium", "high"];

export function TodosView() {
  const [items, setItems] = useState<TodoItem[]>([]);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<StatusFilter>("active");
  const [priority, setPriority] = useState("");
  const [tag, setTag] = useState("");
  const [timing, setTiming] = useState<TimingFilter>("");
  const [sort, setSort] = useState<SortMode>("updated");
  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");

  const endpoint = useMemo(() => {
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    params.set("status", status);
    if (priority) params.set("priority", priority);
    if (tag.trim()) params.set("tag", tag.trim());
    if (timing) params.set("timing", timing);
    params.set("sort", sort);
    return `/api/todos?${params.toString()}`;
  }, [priority, query, sort, status, tag, timing]);

  async function load() {
    setItems(await apiGet<TodoItem[]>(endpoint));
  }

  useEffect(() => {
    void load();
  }, [endpoint]);

  async function createTodo() {
    setError("");
    if (!title.trim()) {
      setError("Title is required.");
      return;
    }
    try {
      await apiPost("/api/todos", { title, notes });
      setTitle("");
      setNotes("");
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to create todo");
    }
  }

  async function updateTodo(item: TodoItem, patch: Partial<TodoItem>) {
    setError("");
    try {
      await apiPatch(`/api/todos/${item.id}`, patch);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to update todo");
    }
  }

  async function deleteTodo(item: TodoItem) {
    if (!window.confirm(`Delete "${item.title}"?`)) return;
    await apiDelete(`/api/todos/${item.id}`);
    await load();
  }

  return (
    <section className="page">
      <header className="page-header">
        <div>
          <h1>Todos</h1>
          <p>Concrete tasks, kept close enough to actually finish.</p>
        </div>
      </header>

      <div className="entry-panel">
        <Field label="Title" value={title} onChange={setTitle} placeholder="What needs to be done?" />
        <TextArea label="Notes" value={notes} onChange={setNotes} placeholder="Optional context" />
        {error ? <p className="form-error">{error}</p> : null}
        <button className="primary-action" onClick={createTodo}>
          Add
        </button>
      </div>

      <div className="list-toolbar todo-toolbar">
        <Field label="Search" value={query} onChange={setQuery} placeholder="Filter saved tasks" />
        <label className="field">
          <span>Status</span>
          <select value={status} onChange={(event) => setStatus(event.target.value as StatusFilter)}>
            <option value="active">Active</option>
            <option value="completed">Completed</option>
            <option value="all">All</option>
          </select>
        </label>
        <label className="field">
          <span>Priority</span>
          <select value={priority} onChange={(event) => setPriority(event.target.value)}>
            <option value="">Any</option>
            {priorities.map((value) => (
              <option key={value} value={value}>
                {label(value)}
              </option>
            ))}
          </select>
        </label>
        <Field label="Tag" value={tag} onChange={setTag} placeholder="dashboard" />
        <label className="field">
          <span>Timing</span>
          <select value={timing} onChange={(event) => setTiming(event.target.value as TimingFilter)}>
            <option value="">Any</option>
            <option value="overdue">Overdue</option>
            <option value="today">Today</option>
            <option value="upcoming">Upcoming</option>
            <option value="none">No date</option>
          </select>
        </label>
        <label className="field">
          <span>Sort</span>
          <select value={sort} onChange={(event) => setSort(event.target.value as SortMode)}>
            <option value="updated">Recently updated</option>
            <option value="priority">Priority</option>
            <option value="dueDate">Target date</option>
          </select>
        </label>
      </div>

      <div className="item-list">
        {items.length === 0 ? <EmptyState title="No todos match this view">Add a task or adjust the filters.</EmptyState> : null}
        {items.map((item) => (
          <article className="list-item todo-item" key={item.id}>
            <div className="todo-content">
              <input
                aria-label={`Title for ${item.title}`}
                defaultValue={item.title}
                onBlur={(event) => {
                  if (event.target.value !== item.title) void updateTodo(item, { title: event.target.value });
                }}
              />
              <textarea
                aria-label={`Notes for ${item.title}`}
                defaultValue={item.notes}
                placeholder="Notes"
                onBlur={(event) => {
                  if (event.target.value !== item.notes) void updateTodo(item, { notes: event.target.value });
                }}
              />
              <div className="todo-meta">
                <StatusChip>{label(item.status)}</StatusChip>
                <StatusChip>{label(item.priority)}</StatusChip>
                {item.dueDate ? <StatusChip>{timingLabel(item)}</StatusChip> : <StatusChip>No date</StatusChip>}
                <small>Updated {new Date(item.updatedAt).toLocaleString()}</small>
              </div>
              <div className="todo-fields">
                <label className="field">
                  <span>Priority</span>
                  <select
                    value={item.priority}
                    onChange={(event) => updateTodo(item, { priority: event.target.value as TodoItem["priority"] })}
                  >
                    {priorities.map((value) => (
                      <option key={value} value={value}>
                        {label(value)}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="field">
                  <span>Tags</span>
                  <input
                    defaultValue={item.tags.join(", ")}
                    placeholder="home, dashboard"
                    onBlur={(event) => {
                      const tags = event.target.value
                        .split(",")
                        .map((value) => value.trim())
                        .filter(Boolean);
                      if (tags.join(",") !== item.tags.join(",")) void updateTodo(item, { tags });
                    }}
                  />
                </label>
                <label className="field">
                  <span>Target date</span>
                  <input
                    type="date"
                    value={item.dueDate ?? ""}
                    onChange={(event) => updateTodo(item, { dueDate: event.target.value || null })}
                  />
                </label>
              </div>
            </div>
            <div className="item-actions todo-actions">
              {item.status === "completed" ? (
                <button onClick={() => updateTodo(item, { status: "active" })}>Reopen</button>
              ) : (
                <button onClick={() => updateTodo(item, { status: "completed" })}>Complete</button>
              )}
              <button className="secondary-action" onClick={() => deleteTodo(item)}>
                Delete
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function label(value: string) {
  return value
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (char) => char.toUpperCase())
    .trim();
}

function timingLabel(item: TodoItem) {
  if (item.status === "completed") return "Completed";
  if (!item.dueDate) return "No date";
  const today = new Date().toISOString().slice(0, 10);
  const dueDate = item.dueDate.slice(0, 10);
  if (dueDate < today) return "Overdue";
  if (dueDate === today) return "Today";
  return "Upcoming";
}

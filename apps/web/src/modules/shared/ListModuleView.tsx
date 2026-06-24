import { useEffect, useMemo, useState } from "react";
import { apiGet, apiPatch, apiPost } from "../../shared/api";
import { EmptyState, Field, StatusChip, TextArea } from "../../shared/ui";

export type ListItem = {
  id: string;
  title: string;
  notes?: string;
  body?: string;
  status?: string;
  reviewState?: string;
  priority?: string;
  updatedAt: string;
};

type Props = {
  title: string;
  description: string;
  endpoint: string;
  primaryField?: "title" | "body";
  archiveLabel?: string;
};

export function ListModuleView({ title, description, endpoint, primaryField = "title", archiveLabel = "Archive" }: Props) {
  const [items, setItems] = useState<ListItem[]>([]);
  const [query, setQuery] = useState("");
  const [titleValue, setTitleValue] = useState("");
  const [bodyValue, setBodyValue] = useState("");
  const [error, setError] = useState("");

  const filteredEndpoint = useMemo(() => `${endpoint}${query ? `?q=${encodeURIComponent(query)}` : ""}`, [endpoint, query]);

  async function load() {
    setItems(await apiGet<ListItem[]>(filteredEndpoint));
  }

  useEffect(() => {
    void load();
  }, [filteredEndpoint]);

  async function createItem() {
    setError("");
    const payload = primaryField === "body" ? { body: bodyValue, title: titleValue || undefined } : { title: titleValue, notes: bodyValue };
    try {
      await apiPost(endpoint, payload);
      setTitleValue("");
      setBodyValue("");
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to create item");
    }
  }

  async function archiveItem(item: ListItem) {
    if (item.status === "active" && endpoint.includes("todos")) {
      await apiPatch(`${endpoint}/${item.id}`, { status: "completed" });
    } else {
      await apiPost(`${endpoint}/${item.id}/archive`);
    }
    await load();
  }

  return (
    <section className="page">
      <header className="page-header">
        <div>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
      </header>

      <div className="entry-panel">
        <Field
          label={primaryField === "body" ? "Optional title" : "Title"}
          value={titleValue}
          onChange={setTitleValue}
          placeholder={primaryField === "body" ? "A short handle" : "What should be saved?"}
        />
        <TextArea
          label={primaryField === "body" ? "Epiphany" : "Notes"}
          value={bodyValue}
          onChange={setBodyValue}
          placeholder="Context, source, next thought"
        />
        {error ? <p className="form-error">{error}</p> : null}
        <button className="primary-action" onClick={createItem}>
          Add
        </button>
      </div>

      <div className="list-toolbar">
        <Field label="Search" value={query} onChange={setQuery} placeholder="Filter saved items" />
      </div>

      <div className="item-list">
        {items.length === 0 ? <EmptyState title="Nothing saved yet">Add the first item above.</EmptyState> : null}
        {items.map((item) => (
          <article className="list-item" key={item.id}>
            <div>
              <h2>{item.title}</h2>
              <p>{item.body ?? item.notes}</p>
              <small>Updated {new Date(item.updatedAt).toLocaleString()}</small>
            </div>
            <div className="item-actions">
              <StatusChip>{item.status ?? item.reviewState ?? item.priority ?? "saved"}</StatusChip>
              <button onClick={() => archiveItem(item)}>{endpoint.includes("todos") ? "Complete" : archiveLabel}</button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

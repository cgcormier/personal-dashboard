use chrono::Utc;
use rusqlite::{params, Connection, OptionalExtension};
use serde::{Deserialize, Serialize};
use serde_json::json;
use std::fs;
use std::path::Path;
use std::sync::Mutex;
use tauri::{Manager, State};
use thiserror::Error;
use uuid::Uuid;

pub struct DbState {
    conn: Mutex<Connection>,
}

#[derive(Debug, Error)]
pub enum AppError {
    #[error("Database error")]
    Database(#[from] rusqlite::Error),
    #[error("I/O error")]
    Io(#[from] std::io::Error),
    #[error("{0}")]
    Validation(String),
    #[error("Item not found")]
    NotFound,
}

#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct ApiError {
    code: String,
    message: String,
    details: Option<serde_json::Value>,
}

impl From<AppError> for ApiError {
    fn from(error: AppError) -> Self {
        match error {
            AppError::Validation(message) => Self {
                code: "VALIDATION_ERROR".into(),
                message,
                details: None,
            },
            AppError::NotFound => Self {
                code: "NOT_FOUND".into(),
                message: "Item not found".into(),
                details: None,
            },
            AppError::Database(_) | AppError::Io(_) => Self {
                code: "INTERNAL_ERROR".into(),
                message: error.to_string(),
                details: None,
            },
        }
    }
}

type CommandResult<T> = Result<T, ApiError>;

#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct DashboardModule {
    id: &'static str,
    name: &'static str,
    description: &'static str,
    status: &'static str,
    navigation_order: i64,
    data_scope: Vec<&'static str>,
}

#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct DashboardSummary {
    todos: Vec<TodoItem>,
    epiphanies: Vec<EpiphanyEntry>,
    watch: Vec<WatchItem>,
    guitar: serde_json::Value,
    music: serde_json::Value,
    agent: serde_json::Value,
}

#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct TodoItem {
    id: String,
    title: String,
    notes: String,
    status: String,
    priority: String,
    tags: Vec<String>,
    due_date: Option<String>,
    created_at: String,
    updated_at: String,
    completed_at: Option<String>,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct TodoInput {
    title: Option<String>,
    notes: Option<String>,
    status: Option<String>,
    priority: Option<String>,
    tags: Option<Vec<String>>,
    due_date: Option<String>,
}

#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct EpiphanyEntry {
    id: String,
    title: String,
    body: String,
    source_context: String,
    importance: String,
    tags: Vec<String>,
    review_state: String,
    created_at: String,
    updated_at: String,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct EpiphanyInput {
    title: Option<String>,
    body: Option<String>,
    source_context: Option<String>,
    importance: Option<String>,
    tags: Option<Vec<String>>,
    review_state: Option<String>,
}

#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct WatchItem {
    id: String,
    title: String,
    kind: String,
    status: String,
    priority: String,
    source: String,
    notes: String,
    tags: Vec<String>,
    created_at: String,
    updated_at: String,
    watched_at: Option<String>,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct WatchInput {
    title: Option<String>,
    kind: Option<String>,
    status: Option<String>,
    priority: Option<String>,
    source: Option<String>,
    notes: Option<String>,
    tags: Option<Vec<String>>,
}

#[tauri::command]
fn get_modules() -> CommandResult<Vec<DashboardModule>> {
    Ok(modules())
}

#[tauri::command]
fn get_dashboard_summary(state: State<DbState>) -> CommandResult<DashboardSummary> {
    let conn = state.conn.lock().expect("database mutex poisoned");
    Ok(DashboardSummary {
        todos: list_todos_inner(&conn, None, None)?
            .into_iter()
            .take(5)
            .collect(),
        epiphanies: list_epiphanies_inner(&conn, None, None)?
            .into_iter()
            .take(5)
            .collect(),
        watch: list_watch_inner(&conn, None, None)?
            .into_iter()
            .take(5)
            .collect(),
        guitar: json!({ "status": "roadmap" }),
        music: json!({ "status": "roadmap" }),
        agent: json!({ "status": "roadmap" }),
    })
}

#[tauri::command]
fn list_todos(
    state: State<DbState>,
    q: Option<String>,
    status: Option<String>,
) -> CommandResult<Vec<TodoItem>> {
    let conn = state.conn.lock().expect("database mutex poisoned");
    list_todos_inner(&conn, q.as_deref(), status.as_deref()).map_err(Into::into)
}

#[tauri::command]
fn create_todo(state: State<DbState>, input: TodoInput) -> CommandResult<TodoItem> {
    let conn = state.conn.lock().expect("database mutex poisoned");
    create_todo_inner(&conn, input).map_err(Into::into)
}

#[tauri::command]
fn update_todo(state: State<DbState>, id: String, input: TodoInput) -> CommandResult<TodoItem> {
    let conn = state.conn.lock().expect("database mutex poisoned");
    update_todo_inner(&conn, &id, input).map_err(Into::into)
}

#[tauri::command]
fn archive_todo(state: State<DbState>, id: String) -> CommandResult<TodoItem> {
    update_todo(
        state,
        id,
        TodoInput {
            title: None,
            notes: None,
            status: Some("archived".into()),
            priority: None,
            tags: None,
            due_date: None,
        },
    )
}

#[tauri::command]
fn list_epiphanies(
    state: State<DbState>,
    q: Option<String>,
    status: Option<String>,
) -> CommandResult<Vec<EpiphanyEntry>> {
    let conn = state.conn.lock().expect("database mutex poisoned");
    list_epiphanies_inner(&conn, q.as_deref(), status.as_deref()).map_err(Into::into)
}

#[tauri::command]
fn create_epiphany(state: State<DbState>, input: EpiphanyInput) -> CommandResult<EpiphanyEntry> {
    let conn = state.conn.lock().expect("database mutex poisoned");
    create_epiphany_inner(&conn, input).map_err(Into::into)
}

#[tauri::command]
fn update_epiphany(
    state: State<DbState>,
    id: String,
    input: EpiphanyInput,
) -> CommandResult<EpiphanyEntry> {
    let conn = state.conn.lock().expect("database mutex poisoned");
    update_epiphany_inner(&conn, &id, input).map_err(Into::into)
}

#[tauri::command]
fn archive_epiphany(state: State<DbState>, id: String) -> CommandResult<EpiphanyEntry> {
    update_epiphany(
        state,
        id,
        EpiphanyInput {
            title: None,
            body: None,
            source_context: None,
            importance: None,
            tags: None,
            review_state: Some("archived".into()),
        },
    )
}

#[tauri::command]
fn list_watch(
    state: State<DbState>,
    q: Option<String>,
    status: Option<String>,
) -> CommandResult<Vec<WatchItem>> {
    let conn = state.conn.lock().expect("database mutex poisoned");
    list_watch_inner(&conn, q.as_deref(), status.as_deref()).map_err(Into::into)
}

#[tauri::command]
fn create_watch(state: State<DbState>, input: WatchInput) -> CommandResult<WatchItem> {
    let conn = state.conn.lock().expect("database mutex poisoned");
    create_watch_inner(&conn, input).map_err(Into::into)
}

#[tauri::command]
fn update_watch(state: State<DbState>, id: String, input: WatchInput) -> CommandResult<WatchItem> {
    let conn = state.conn.lock().expect("database mutex poisoned");
    update_watch_inner(&conn, &id, input).map_err(Into::into)
}

#[tauri::command]
fn archive_watch(state: State<DbState>, id: String) -> CommandResult<WatchItem> {
    update_watch(
        state,
        id,
        WatchInput {
            title: None,
            kind: None,
            status: Some("archived".into()),
            priority: None,
            source: None,
            notes: None,
            tags: None,
        },
    )
}

pub fn run() {
    tauri::Builder::default()
        .setup(|app| {
            let app_data_dir = app.path().app_data_dir()?;
            fs::create_dir_all(&app_data_dir)?;
            let db_path = app_data_dir.join("dashboard.sqlite");
            let conn = open_database(&db_path)?;
            app.manage(DbState {
                conn: Mutex::new(conn),
            });
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            get_modules,
            get_dashboard_summary,
            list_todos,
            create_todo,
            update_todo,
            archive_todo,
            list_epiphanies,
            create_epiphany,
            update_epiphany,
            archive_epiphany,
            list_watch,
            create_watch,
            update_watch,
            archive_watch
        ])
        .run(tauri::generate_context!())
        .expect("error while running Tauri application");
}

fn open_database(path: &Path) -> Result<Connection, AppError> {
    let conn = Connection::open(path)?;
    initialize_database(&conn)?;
    Ok(conn)
}

fn initialize_database(conn: &Connection) -> Result<(), AppError> {
    conn.execute_batch(
        "
        PRAGMA foreign_keys = ON;
        CREATE TABLE IF NOT EXISTS schema_migrations (id TEXT PRIMARY KEY, applied_at TEXT NOT NULL);
        ",
    )?;
    let applied = conn
        .query_row(
            "SELECT id FROM schema_migrations WHERE id = '001_list_modules'",
            [],
            |row| row.get::<_, String>(0),
        )
        .optional()?;
    if applied.is_none() {
        conn.execute_batch(
            "
            CREATE TABLE IF NOT EXISTS todos (
              id TEXT PRIMARY KEY,
              title TEXT NOT NULL,
              notes TEXT NOT NULL DEFAULT '',
              status TEXT NOT NULL DEFAULT 'active',
              priority TEXT NOT NULL DEFAULT 'normal',
              tags TEXT NOT NULL DEFAULT '[]',
              due_date TEXT,
              created_at TEXT NOT NULL,
              updated_at TEXT NOT NULL,
              completed_at TEXT
            );

            CREATE TABLE IF NOT EXISTS epiphanies (
              id TEXT PRIMARY KEY,
              title TEXT NOT NULL,
              body TEXT NOT NULL,
              source_context TEXT NOT NULL DEFAULT '',
              importance TEXT NOT NULL DEFAULT 'normal',
              tags TEXT NOT NULL DEFAULT '[]',
              review_state TEXT NOT NULL DEFAULT 'new',
              created_at TEXT NOT NULL,
              updated_at TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS watch_items (
              id TEXT PRIMARY KEY,
              title TEXT NOT NULL,
              kind TEXT NOT NULL DEFAULT 'movie',
              status TEXT NOT NULL DEFAULT 'candidate',
              priority TEXT NOT NULL DEFAULT 'normal',
              source TEXT NOT NULL DEFAULT '',
              notes TEXT NOT NULL DEFAULT '',
              tags TEXT NOT NULL DEFAULT '[]',
              created_at TEXT NOT NULL,
              updated_at TEXT NOT NULL,
              watched_at TEXT
            );
            ",
        )?;
        conn.execute(
            "INSERT INTO schema_migrations (id, applied_at) VALUES ('001_list_modules', ?1)",
            params![now()],
        )?;
    }
    Ok(())
}

fn modules() -> Vec<DashboardModule> {
    vec![
        DashboardModule {
            id: "todos",
            name: "Todos",
            description: "Personal tasks and commitments",
            status: "enabled",
            navigation_order: 10,
            data_scope: vec!["TodoItem"],
        },
        DashboardModule {
            id: "epiphanies",
            name: "Epiphanies",
            description: "Captured realizations and ideas",
            status: "enabled",
            navigation_order: 20,
            data_scope: vec!["EpiphanyEntry"],
        },
        DashboardModule {
            id: "watch",
            name: "To Watch",
            description: "Movies and shows worth coming back to",
            status: "enabled",
            navigation_order: 30,
            data_scope: vec!["WatchItem"],
        },
        DashboardModule {
            id: "guitar",
            name: "Guitar",
            description: "Practice, repertoire, and learning goals",
            status: "roadmap",
            navigation_order: 40,
            data_scope: vec!["GuitarPracticeSession", "GuitarLearningGoal"],
        },
        DashboardModule {
            id: "music",
            name: "Music",
            description: "Listening notes and discoveries",
            status: "roadmap",
            navigation_order: 50,
            data_scope: vec!["MusicListeningItem"],
        },
        DashboardModule {
            id: "agent",
            name: "Agent",
            description: "Guarded local project assistance",
            status: "roadmap",
            navigation_order: 60,
            data_scope: vec!["AgentSession"],
        },
    ]
}

fn now() -> String {
    Utc::now().to_rfc3339()
}

fn tags_json(tags: Option<Vec<String>>) -> String {
    serde_json::to_string(&tags.unwrap_or_default()).unwrap_or_else(|_| "[]".into())
}

fn parse_tags(value: String) -> Vec<String> {
    serde_json::from_str::<Vec<String>>(&value).unwrap_or_default()
}

fn validate_required(value: Option<String>, field: &str) -> Result<String, AppError> {
    let value = value.unwrap_or_default().trim().to_string();
    if value.is_empty() {
        Err(AppError::Validation(format!("{field} is required")))
    } else {
        Ok(value)
    }
}

fn list_todos_inner(
    conn: &Connection,
    q: Option<&str>,
    status: Option<&str>,
) -> Result<Vec<TodoItem>, AppError> {
    let mut sql = "SELECT id, title, notes, status, priority, tags, due_date, created_at, updated_at, completed_at FROM todos".to_string();
    let mut clauses = Vec::new();
    if q.is_some() {
        clauses.push("(title LIKE ?1 OR notes LIKE ?1)");
    }
    if status.is_some() {
        clauses.push(if q.is_some() {
            "status = ?2"
        } else {
            "status = ?1"
        });
    }
    if !clauses.is_empty() {
        sql.push_str(" WHERE ");
        sql.push_str(&clauses.join(" AND "));
    }
    sql.push_str(" ORDER BY updated_at DESC LIMIT 100");
    let search = q.map(|value| format!("%{value}%"));
    let mut stmt = conn.prepare(&sql)?;
    let rows = match (search.as_deref(), status) {
        (Some(search), Some(status)) => stmt.query_map(params![search, status], todo_from_row)?,
        (Some(search), None) => stmt.query_map(params![search], todo_from_row)?,
        (None, Some(status)) => stmt.query_map(params![status], todo_from_row)?,
        (None, None) => stmt.query_map([], todo_from_row)?,
    };
    rows.collect::<Result<Vec<_>, _>>().map_err(Into::into)
}

fn create_todo_inner(conn: &Connection, input: TodoInput) -> Result<TodoItem, AppError> {
    let id = Uuid::new_v4().to_string();
    let title = validate_required(input.title, "title")?;
    let status = input.status.unwrap_or_else(|| "active".into());
    let timestamp = now();
    let completed_at = if status == "completed" {
        Some(timestamp.clone())
    } else {
        None
    };
    conn.execute(
        "INSERT INTO todos (id, title, notes, status, priority, tags, due_date, created_at, updated_at, completed_at) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10)",
        params![
            id,
            title,
            input.notes.unwrap_or_default(),
            status,
            input.priority.unwrap_or_else(|| "normal".into()),
            tags_json(input.tags),
            input.due_date,
            timestamp,
            timestamp,
            completed_at
        ],
    )?;
    get_todo(conn, &id)
}

fn update_todo_inner(conn: &Connection, id: &str, input: TodoInput) -> Result<TodoItem, AppError> {
    let existing = get_todo(conn, id)?;
    let status = input.status.unwrap_or(existing.status);
    let timestamp = now();
    let completed_at = if status == "completed" {
        existing.completed_at.or_else(|| Some(timestamp.clone()))
    } else {
        None
    };
    conn.execute(
        "UPDATE todos SET title = ?1, notes = ?2, status = ?3, priority = ?4, tags = ?5, due_date = ?6, updated_at = ?7, completed_at = ?8 WHERE id = ?9",
        params![
            input.title.unwrap_or(existing.title),
            input.notes.unwrap_or(existing.notes),
            status,
            input.priority.unwrap_or(existing.priority),
            tags_json(input.tags.or(Some(existing.tags))),
            input.due_date.or(existing.due_date),
            timestamp,
            completed_at,
            id
        ],
    )?;
    get_todo(conn, id)
}

fn get_todo(conn: &Connection, id: &str) -> Result<TodoItem, AppError> {
    conn.query_row(
        "SELECT id, title, notes, status, priority, tags, due_date, created_at, updated_at, completed_at FROM todos WHERE id = ?1",
        params![id],
        todo_from_row,
    )
    .optional()?
    .ok_or(AppError::NotFound)
}

fn todo_from_row(row: &rusqlite::Row<'_>) -> rusqlite::Result<TodoItem> {
    Ok(TodoItem {
        id: row.get(0)?,
        title: row.get(1)?,
        notes: row.get(2)?,
        status: row.get(3)?,
        priority: row.get(4)?,
        tags: parse_tags(row.get(5)?),
        due_date: row.get(6)?,
        created_at: row.get(7)?,
        updated_at: row.get(8)?,
        completed_at: row.get(9)?,
    })
}

fn list_epiphanies_inner(
    conn: &Connection,
    q: Option<&str>,
    status: Option<&str>,
) -> Result<Vec<EpiphanyEntry>, AppError> {
    let mut sql = "SELECT id, title, body, source_context, importance, tags, review_state, created_at, updated_at FROM epiphanies".to_string();
    let mut clauses = Vec::new();
    if q.is_some() {
        clauses.push("(title LIKE ?1 OR body LIKE ?1 OR source_context LIKE ?1)");
    }
    if status.is_some() {
        clauses.push(if q.is_some() {
            "review_state = ?2"
        } else {
            "review_state = ?1"
        });
    }
    if !clauses.is_empty() {
        sql.push_str(" WHERE ");
        sql.push_str(&clauses.join(" AND "));
    }
    sql.push_str(" ORDER BY updated_at DESC LIMIT 100");
    let search = q.map(|value| format!("%{value}%"));
    let mut stmt = conn.prepare(&sql)?;
    let rows = match (search.as_deref(), status) {
        (Some(search), Some(status)) => {
            stmt.query_map(params![search, status], epiphany_from_row)?
        }
        (Some(search), None) => stmt.query_map(params![search], epiphany_from_row)?,
        (None, Some(status)) => stmt.query_map(params![status], epiphany_from_row)?,
        (None, None) => stmt.query_map([], epiphany_from_row)?,
    };
    rows.collect::<Result<Vec<_>, _>>().map_err(Into::into)
}

fn create_epiphany_inner(
    conn: &Connection,
    input: EpiphanyInput,
) -> Result<EpiphanyEntry, AppError> {
    let id = Uuid::new_v4().to_string();
    let body = validate_required(input.body, "body")?;
    let title = input
        .title
        .filter(|value| !value.trim().is_empty())
        .unwrap_or_else(|| body.chars().take(48).collect());
    let timestamp = now();
    conn.execute(
        "INSERT INTO epiphanies (id, title, body, source_context, importance, tags, review_state, created_at, updated_at) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9)",
        params![
            id,
            title,
            body,
            input.source_context.unwrap_or_default(),
            input.importance.unwrap_or_else(|| "normal".into()),
            tags_json(input.tags),
            input.review_state.unwrap_or_else(|| "new".into()),
            timestamp,
            timestamp
        ],
    )?;
    get_epiphany(conn, &id)
}

fn update_epiphany_inner(
    conn: &Connection,
    id: &str,
    input: EpiphanyInput,
) -> Result<EpiphanyEntry, AppError> {
    let existing = get_epiphany(conn, id)?;
    let timestamp = now();
    conn.execute(
        "UPDATE epiphanies SET title = ?1, body = ?2, source_context = ?3, importance = ?4, tags = ?5, review_state = ?6, updated_at = ?7 WHERE id = ?8",
        params![
            input.title.unwrap_or(existing.title),
            input.body.unwrap_or(existing.body),
            input.source_context.unwrap_or(existing.source_context),
            input.importance.unwrap_or(existing.importance),
            tags_json(input.tags.or(Some(existing.tags))),
            input.review_state.unwrap_or(existing.review_state),
            timestamp,
            id
        ],
    )?;
    get_epiphany(conn, id)
}

fn get_epiphany(conn: &Connection, id: &str) -> Result<EpiphanyEntry, AppError> {
    conn.query_row(
        "SELECT id, title, body, source_context, importance, tags, review_state, created_at, updated_at FROM epiphanies WHERE id = ?1",
        params![id],
        epiphany_from_row,
    )
    .optional()?
    .ok_or(AppError::NotFound)
}

fn epiphany_from_row(row: &rusqlite::Row<'_>) -> rusqlite::Result<EpiphanyEntry> {
    Ok(EpiphanyEntry {
        id: row.get(0)?,
        title: row.get(1)?,
        body: row.get(2)?,
        source_context: row.get(3)?,
        importance: row.get(4)?,
        tags: parse_tags(row.get(5)?),
        review_state: row.get(6)?,
        created_at: row.get(7)?,
        updated_at: row.get(8)?,
    })
}

fn list_watch_inner(
    conn: &Connection,
    q: Option<&str>,
    status: Option<&str>,
) -> Result<Vec<WatchItem>, AppError> {
    let mut sql = "SELECT id, title, kind, status, priority, source, notes, tags, created_at, updated_at, watched_at FROM watch_items".to_string();
    let mut clauses = Vec::new();
    if q.is_some() {
        clauses.push("(title LIKE ?1 OR source LIKE ?1 OR notes LIKE ?1)");
    }
    if status.is_some() {
        clauses.push(if q.is_some() {
            "status = ?2"
        } else {
            "status = ?1"
        });
    }
    if !clauses.is_empty() {
        sql.push_str(" WHERE ");
        sql.push_str(&clauses.join(" AND "));
    }
    sql.push_str(" ORDER BY updated_at DESC LIMIT 100");
    let search = q.map(|value| format!("%{value}%"));
    let mut stmt = conn.prepare(&sql)?;
    let rows = match (search.as_deref(), status) {
        (Some(search), Some(status)) => stmt.query_map(params![search, status], watch_from_row)?,
        (Some(search), None) => stmt.query_map(params![search], watch_from_row)?,
        (None, Some(status)) => stmt.query_map(params![status], watch_from_row)?,
        (None, None) => stmt.query_map([], watch_from_row)?,
    };
    rows.collect::<Result<Vec<_>, _>>().map_err(Into::into)
}

fn create_watch_inner(conn: &Connection, input: WatchInput) -> Result<WatchItem, AppError> {
    let id = Uuid::new_v4().to_string();
    let title = validate_required(input.title, "title")?;
    let status = input.status.unwrap_or_else(|| "candidate".into());
    let timestamp = now();
    let watched_at = if status == "watched" {
        Some(timestamp.clone())
    } else {
        None
    };
    conn.execute(
        "INSERT INTO watch_items (id, title, kind, status, priority, source, notes, tags, created_at, updated_at, watched_at) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11)",
        params![
            id,
            title,
            input.kind.unwrap_or_else(|| "movie".into()),
            status,
            input.priority.unwrap_or_else(|| "normal".into()),
            input.source.unwrap_or_default(),
            input.notes.unwrap_or_default(),
            tags_json(input.tags),
            timestamp,
            timestamp,
            watched_at
        ],
    )?;
    get_watch(conn, &id)
}

fn update_watch_inner(
    conn: &Connection,
    id: &str,
    input: WatchInput,
) -> Result<WatchItem, AppError> {
    let existing = get_watch(conn, id)?;
    let status = input.status.unwrap_or(existing.status);
    let timestamp = now();
    let watched_at = if status == "watched" {
        existing.watched_at.or_else(|| Some(timestamp.clone()))
    } else {
        None
    };
    conn.execute(
        "UPDATE watch_items SET title = ?1, kind = ?2, status = ?3, priority = ?4, source = ?5, notes = ?6, tags = ?7, updated_at = ?8, watched_at = ?9 WHERE id = ?10",
        params![
            input.title.unwrap_or(existing.title),
            input.kind.unwrap_or(existing.kind),
            status,
            input.priority.unwrap_or(existing.priority),
            input.source.unwrap_or(existing.source),
            input.notes.unwrap_or(existing.notes),
            tags_json(input.tags.or(Some(existing.tags))),
            timestamp,
            watched_at,
            id
        ],
    )?;
    get_watch(conn, id)
}

fn get_watch(conn: &Connection, id: &str) -> Result<WatchItem, AppError> {
    conn.query_row(
        "SELECT id, title, kind, status, priority, source, notes, tags, created_at, updated_at, watched_at FROM watch_items WHERE id = ?1",
        params![id],
        watch_from_row,
    )
    .optional()?
    .ok_or(AppError::NotFound)
}

fn watch_from_row(row: &rusqlite::Row<'_>) -> rusqlite::Result<WatchItem> {
    Ok(WatchItem {
        id: row.get(0)?,
        title: row.get(1)?,
        kind: row.get(2)?,
        status: row.get(3)?,
        priority: row.get(4)?,
        source: row.get(5)?,
        notes: row.get(6)?,
        tags: parse_tags(row.get(7)?),
        created_at: row.get(8)?,
        updated_at: row.get(9)?,
        watched_at: row.get(10)?,
    })
}

#[cfg(test)]
mod tests {
    use super::*;

    fn memory_db() -> Connection {
        let conn = Connection::open_in_memory().expect("in-memory db");
        initialize_database(&conn).expect("migrations");
        conn
    }

    #[test]
    fn migrates_core_tables() {
        let conn = memory_db();
        let count: i64 = conn
            .query_row(
                "SELECT COUNT(*) FROM schema_migrations WHERE id = '001_list_modules'",
                [],
                |row| row.get(0),
            )
            .unwrap();
        assert_eq!(count, 1);
    }

    #[test]
    fn creates_and_searches_todos() {
        let conn = memory_db();
        let item = create_todo_inner(
            &conn,
            TodoInput {
                title: Some("Plan desktop app".into()),
                notes: Some("Tauri".into()),
                status: None,
                priority: None,
                tags: None,
                due_date: None,
            },
        )
        .unwrap();
        assert_eq!(item.status, "active");
        let found = list_todos_inner(&conn, Some("desktop"), None).unwrap();
        assert_eq!(found.len(), 1);
    }

    #[test]
    fn archives_watch_items() {
        let conn = memory_db();
        let item = create_watch_inner(
            &conn,
            WatchInput {
                title: Some("Perfect Days".into()),
                kind: None,
                status: None,
                priority: None,
                source: None,
                notes: None,
                tags: None,
            },
        )
        .unwrap();
        let archived = update_watch_inner(
            &conn,
            &item.id,
            WatchInput {
                title: None,
                kind: None,
                status: Some("archived".into()),
                priority: None,
                source: None,
                notes: None,
                tags: None,
            },
        )
        .unwrap();
        assert_eq!(archived.status, "archived");
    }
}

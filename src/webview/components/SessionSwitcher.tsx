import { createSignal, Show, For, onMount, onCleanup } from "solid-js";
import type { Session } from "../types";

interface SessionSwitcherProps {
  sessions: Session[];
  currentSessionId: string | null;
  currentSessionTitle: string;
  onSessionSelect: (sessionId: string) => void;
  onSessionDelete: (sessionId: string) => void;
  onSessionRename: (sessionId: string, newTitle: string) => Promise<void>;
  onRefreshSessions: () => Promise<void>;
}

export function SessionSwitcher(props: SessionSwitcherProps) {
  const [isOpen, setIsOpen] = createSignal(false);
  const [isLoading, setIsLoading] = createSignal(false);
  const [editingSessionId, setEditingSessionId] = createSignal<string | null>(null);
  const [editingTitle, setEditingTitle] = createSignal("");
  let containerRef: HTMLDivElement | undefined;

  const toggleDropdown = () => {
    const willOpen = !isOpen();
    setIsOpen(willOpen);
    
    // Refresh sessions in background when opening
    if (willOpen) {
      setIsLoading(true);
      props.onRefreshSessions().finally(() => {
        setIsLoading(false);
      });
    } else {
      // Cancel editing when closing
      setEditingSessionId(null);
    }
  };

  const handleSessionClick = (sessionId: string) => {
    // Don't select if editing
    if (editingSessionId()) return;
    props.onSessionSelect(sessionId);
    setIsOpen(false);
  };

  const handleDeleteClick = (e: MouseEvent, sessionId: string) => {
    e.stopPropagation();
    props.onSessionDelete(sessionId);
  };

  const handleEditClick = (e: MouseEvent, session: Session) => {
    e.stopPropagation();
    setEditingSessionId(session.id);
    setEditingTitle(session.title);
    // Focus input after render
    setTimeout(() => {
      const input = document.querySelector('.session-edit-input') as HTMLInputElement;
      input?.focus();
      input?.select();
    }, 10);
  };

  const handleEditSubmit = async (e: Event) => {
    e.preventDefault();
    e.stopPropagation();
    const sessionId = editingSessionId();
    const newTitle = editingTitle().trim();
    if (!sessionId || !newTitle) return;
    
    await props.onSessionRename(sessionId, newTitle);
    setEditingSessionId(null);
    // Refresh to show updated title
    props.onRefreshSessions();
  };

  const handleEditCancel = (e: MouseEvent | KeyboardEvent) => {
    e.stopPropagation();
    setEditingSessionId(null);
  };

  const handleEditKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Escape") {
      handleEditCancel(e);
    } else if (e.key === "Enter") {
      handleEditSubmit(e);
    }
  };

  // Close dropdown when clicking outside
  const handleClickOutside = (e: MouseEvent) => {
    if (containerRef && !containerRef.contains(e.target as Node)) {
      setIsOpen(false);
      setEditingSessionId(null);
    }
  };

  onMount(() => {
    document.addEventListener("mousedown", handleClickOutside);
  });

  onCleanup(() => {
    document.removeEventListener("mousedown", handleClickOutside);
  });

  const formatRelativeTime = (timestamp: number): string => {
    const now = Date.now();
    const diff = now - timestamp;
    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (days > 0) return `${days}d ago`;
    if (hours > 0) return `${hours}h ago`;
    if (minutes > 0) return `${minutes}m ago`;
    return "just now";
  };

  const formatSessionTitle = (title: string): string => {
    // Check if it's a default title pattern
    const match = title.match(/^(New session|Child session) - (\d{4}-\d{2}-\d{2})T(\d{2}):(\d{2})/);
    if (match) {
      const [, prefix, date, hours, minutes] = match;
      const shortPrefix = prefix === "Child session" ? "Child" : "Session";
      return `${shortPrefix} ${date} ${hours}:${minutes}`;
    }
    return title;
  };

  return (
    <div class="session-switcher" ref={containerRef}>
      <button
        class={`session-switcher-button ${isOpen() ? "active" : ""}`}
        onClick={toggleDropdown}
        aria-label="Switch session"
        aria-expanded={isOpen()}
      >
        <span class="session-title">{formatSessionTitle(props.currentSessionTitle)}</span>
      </button>

      <Show when={isOpen()}>
        <div class="session-dropdown">
          <Show when={isLoading()}>
            <div class="session-loading">Loading sessions...</div>
          </Show>
          <Show when={!isLoading()}>
            <Show
              when={props.sessions.length > 0}
              fallback={
                <div class="session-loading">No sessions found</div>
              }
            >
              <For each={props.sessions}>
                {(session) => (
                  <div
                    class={`session-item ${
                      session.id === props.currentSessionId ? "current" : ""
                    } ${editingSessionId() === session.id ? "editing" : ""}`}
                    onClick={() => handleSessionClick(session.id)}
                  >
                    <Show
                      when={editingSessionId() === session.id}
                      fallback={
                        <>
                          <div class="session-item-title">{formatSessionTitle(session.title)}</div>
                          <div class="session-item-time">
                            {formatRelativeTime(session.time.updated)}
                          </div>
                          <button
                            type="button"
                            class="session-edit-button"
                            onClick={(e) => handleEditClick(e, session)}
                            aria-label="Rename session"
                            title="Rename session"
                          >
                            <svg viewBox="0 0 16 16" fill="currentColor">
                              <path d="M12.146.146a.5.5 0 0 1 .708 0l3 3a.5.5 0 0 1 0 .708l-10 10a.5.5 0 0 1-.168.11l-5 2a.5.5 0 0 1-.65-.65l2-5a.5.5 0 0 1 .11-.168l10-10zM11.207 2.5L13.5 4.793 14.793 3.5 12.5 1.207 11.207 2.5zm1.586 3L10.5 3.207 4 9.707V10h.5a.5.5 0 0 1 .5.5v.5h.5a.5.5 0 0 1 .5.5v.5h.293l6.5-6.5zm-9.761 5.175l-.106.106-1.528 3.821 3.821-1.528.106-.106A.5.5 0 0 1 5 12.5V12h-.5a.5.5 0 0 1-.5-.5V11h-.5a.5.5 0 0 1-.468-.325z"/>
                            </svg>
                          </button>
                          <button
                            type="button"
                            class="session-delete-button"
                            onClick={(e) => handleDeleteClick(e, session.id)}
                            aria-label="Delete session"
                            title="Delete session"
                          >
                            <svg viewBox="0 0 16 16" fill="currentColor">
                              <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0V6z"/>
                              <path fill-rule="evenodd" d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1v1zM4.118 4L4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4H4.118zM2.5 3V2h11v1h-11z"/>
                            </svg>
                          </button>
                        </>
                      }
                    >
                      <input
                        type="text"
                        class="session-edit-input"
                        value={editingTitle()}
                        onInput={(e) => setEditingTitle(e.currentTarget.value)}
                        onKeyDown={handleEditKeyDown}
                        onClick={(e) => e.stopPropagation()}
                      />
                      <button
                        type="button"
                        class="session-edit-save"
                        onClick={handleEditSubmit}
                        aria-label="Save"
                        title="Save"
                      >
                        <svg viewBox="0 0 16 16" fill="currentColor">
                          <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0z"/>
                        </svg>
                      </button>
                      <button
                        type="button"
                        class="session-edit-cancel"
                        onClick={handleEditCancel}
                        aria-label="Cancel"
                        title="Cancel"
                      >
                        <svg viewBox="0 0 16 16" fill="currentColor">
                          <path d="M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708z"/>
                        </svg>
                      </button>
                    </Show>
                  </div>
                )}
              </For>
            </Show>
          </Show>
        </div>
      </Show>
    </div>
  );
}

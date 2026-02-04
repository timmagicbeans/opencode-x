interface NewSessionButtonProps {
  onClick: () => void;
}

export function NewSessionButton(props: NewSessionButtonProps) {
  return (
    <button
      class="new-session-button"
      onClick={props.onClick}
      aria-label="New session"
      title="New session"
    >
      <svg viewBox="0 0 16 16" fill="currentColor" width="14" height="14">
        <path d="M8 2a.5.5 0 0 1 .5.5v5h5a.5.5 0 0 1 0 1h-5v5a.5.5 0 0 1-1 0v-5h-5a.5.5 0 0 1 0-1h5v-5A.5.5 0 0 1 8 2z"/>
      </svg>
    </button>
  );
}

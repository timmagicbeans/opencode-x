import { Show, onMount, onCleanup, createSignal } from "solid-js";

interface QuoteButtonProps {
  onQuote: (text: string) => void;
}

export function QuoteButton(props: QuoteButtonProps) {
  const [visible, setVisible] = createSignal(false);
  const [position, setPosition] = createSignal({ x: 0, y: 0 });
  const [selectedText, setSelectedText] = createSignal("");

  const handleSelectionChange = () => {
    const selection = window.getSelection();
    if (!selection || selection.isCollapsed) {
      setVisible(false);
      return;
    }

    const text = selection.toString().trim();
    if (!text) {
      setVisible(false);
      return;
    }

    // Check if selection is within an assistant message
    const anchorNode = selection.anchorNode;
    if (!anchorNode) {
      setVisible(false);
      return;
    }

    const messageElement = (anchorNode.nodeType === Node.ELEMENT_NODE
      ? anchorNode as Element
      : anchorNode.parentElement
    )?.closest(".message--assistant");

    if (!messageElement) {
      setVisible(false);
      return;
    }

    // Get position for the button (above selection)
    const range = selection.getRangeAt(0);
    const rect = range.getBoundingClientRect();
    
    setSelectedText(text);
    setPosition({
      x: rect.left + rect.width / 2,
      y: rect.top - 8,
    });
    setVisible(true);
  };

  const handleQuoteClick = (e: MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    const text = selectedText();
    if (text) {
      props.onQuote(text);
      // Clear selection
      window.getSelection()?.removeAllRanges();
      setVisible(false);
    }
  };

  // Hide on click outside
  const handleMouseDown = (e: MouseEvent) => {
    const target = e.target as Element;
    if (!target.closest(".quote-button")) {
      // Delay hiding to allow selection to complete
      setTimeout(() => {
        const selection = window.getSelection();
        if (!selection || selection.isCollapsed) {
          setVisible(false);
        }
      }, 10);
    }
  };

  onMount(() => {
    document.addEventListener("selectionchange", handleSelectionChange);
    document.addEventListener("mousedown", handleMouseDown);
    
    onCleanup(() => {
      document.removeEventListener("selectionchange", handleSelectionChange);
      document.removeEventListener("mousedown", handleMouseDown);
    });
  });

  return (
    <Show when={visible()}>
      <button
        class="quote-button"
        style={{
          left: `${position().x}px`,
          top: `${position().y}px`,
        }}
        onClick={handleQuoteClick}
        type="button"
      >
        Quote
      </button>
    </Show>
  );
}

import { createSignal, For, Show, onMount, onCleanup } from "solid-js";

export interface ModelInfo {
  providerID: string;
  modelID: string;
  name: string;
}

interface ModelSelectorProps {
  models: ModelInfo[];
  currentModel: ModelInfo | null;
  onModelChange: (model: ModelInfo) => void;
  disabled?: boolean;
}

export function ModelSelector(props: ModelSelectorProps) {
  const [isOpen, setIsOpen] = createSignal(false);
  let containerRef: HTMLDivElement | undefined;

  const displayName = () => {
    const model = props.currentModel;
    if (!model) return "Model";
    // Shorten long model names
    const name = model.name || model.modelID;
    return name.length > 20 ? name.substring(0, 18) + "..." : name;
  };

  const handleSelect = (model: ModelInfo) => {
    props.onModelChange(model);
    setIsOpen(false);
  };

  // Close dropdown when clicking outside
  const handleClickOutside = (e: MouseEvent) => {
    if (containerRef && !containerRef.contains(e.target as Node)) {
      setIsOpen(false);
    }
  };

  onMount(() => {
    document.addEventListener("mousedown", handleClickOutside);
  });

  onCleanup(() => {
    document.removeEventListener("mousedown", handleClickOutside);
  });

  return (
    <div class="model-selector" ref={containerRef}>
      <button
        type="button"
        class="agent-switcher-button"
        onClick={() => setIsOpen(!isOpen())}
        disabled={props.disabled}
        aria-label="Select model"
        title={props.currentModel ? `${props.currentModel.providerID}/${props.currentModel.modelID}` : "Select model"}
      >
        {displayName()}
      </button>

      <Show when={isOpen() && props.models.length > 0}>
        <div class="model-dropdown">
          <For each={props.models}>
            {(model) => (
              <div
                class={`model-item ${
                  props.currentModel?.providerID === model.providerID &&
                  props.currentModel?.modelID === model.modelID
                    ? "current"
                    : ""
                }`}
                onClick={() => handleSelect(model)}
              >
                <div class="model-item-name">{model.name || model.modelID}</div>
                <div class="model-item-provider">{model.providerID}</div>
              </div>
            )}
          </For>
        </div>
      </Show>
    </div>
  );
}

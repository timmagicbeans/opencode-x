# OpenCode X

Enhanced VSCode/VSCodium extension for [OpenCode](https://opencode.ai) AI coding agent with improved UX and additional features.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![VSCode](https://img.shields.io/badge/VSCode-1.74%2B-blue.svg)

## About

**OpenCode X** is a fork of the original [OpenCode VSCode Extension](https://github.com/saffron-health/opencode-vscode-extension) with significant UI/UX improvements and new features.

### What is OpenCode?

[OpenCode](https://opencode.ai) is an AI coding agent that helps you write, edit, and understand code. It uses advanced language models (Claude, GPT, etc.) to assist with software development tasks.

## Features

### Original Features (from upstream)
- Chat interface for OpenCode AI agent
- Code context awareness
- File attachments support
- Permission system for file/command operations
- Multi-agent support

### New Features in OpenCode X

| Feature | Description |
|---------|-------------|
| **Model Selector** | Switch between AI models on-the-fly (Claude, GPT, etc.) |
| **Model Persistence** | Last used model is saved and restored |
| **Session Renaming** | Rename sessions with inline editing (pencil icon) |
| **Session Management** | All sessions visible across workspaces |
| **Quote Selection** | Select text in assistant response and quote it |
| **Paste Images** | Paste images directly from clipboard (Ctrl+V) |
| **Improved Input Layout** | Controls aligned left, submit button right |
| **Session Dropdown** | Instant opening, background loading |
| **Better Permission UI** | Clean red glow border instead of zebra stripes |
| **Improved Streaming** | Fixed reactivity issues during response streaming |
| **Session Titles** | Formatted as "Session YYYY-MM-DD HH:MM" |
| **Delete Sessions** | Trash icon on hover in session dropdown |
| **File Picker** | Paperclip button to attach files |

## Screenshots

*Coming soon*

## Installation

### Prerequisites

1. **OpenCode CLI must be installed**:
   ```bash
   curl -fsSL https://opencode.ai/install | bash
   ```

2. **OpenCode must be configured** with API credentials:
   ```bash
   opencode auth login
   ```

### From Source

1. Clone the repository:
```bash
git clone https://github.com/timmagicbeans/opencode-x.git
cd opencode-x
```

2. Install dependencies:
```bash
pnpm install
```

3. Build:
```bash
pnpm build
```

4. Package:
```bash
pnpm package
```

5. Install the generated `.vsix` file in VSCode/VSCodium:
   - Open Command Palette (Ctrl+Shift+P)
   - Run "Extensions: Install from VSIX..."
   - Select the `.vsix` file

## Usage

1. Start OpenCode server (default: `http://127.0.0.1:4096`)
2. Open VSCode/VSCodium
3. Click the OpenCode icon in the Activity Bar
4. Start chatting with the AI!

### Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Cmd/Ctrl + Enter` | Send message |
| `Shift + Cmd/Ctrl + Enter` | Queue message (while AI is responding) |
| `Escape` | Stop generation |
| `Ctrl + V` | Paste image from clipboard |

## Architecture

```
┌─────────────────────────────────────┐
│  SolidJS Webview (Chat UI)          │
│  - Input box with model selector    │
│  - Message history                  │
│  - Session management               │
│  - Permission prompts               │
└──────────┬──────────────────────────┘
           │ postMessage
           ▼
┌─────────────────────────────────────┐
│  Extension Host (Node.js)           │
│  - OpenCodeService                  │
│  - OpenCodeViewProvider             │
│  - SSE Client for real-time events  │
└──────────┬──────────────────────────┘
           │ @opencode-ai/sdk
           ▼
┌─────────────────────────────────────┐
│  OpenCode Server                    │
│  - Runs on localhost:4096           │
│  - Handles AI interactions          │
└─────────────────────────────────────┘
```

## Development

```bash
# Install dependencies
pnpm install

# Watch mode (hot reload)
pnpm watch

# Build for production
pnpm build

# Run tests
pnpm test

# E2E tests
pnpm test:e2e

# UI Kit playground
pnpm uikit

# Package for distribution
pnpm package
```

## Project Structure

```
src/
├── extension.ts              # VSCode extension entry
├── OpenCodeService.ts        # OpenCode server communication
├── OpenCodeViewProvider.ts   # Webview provider
└── webview/
    ├── App.tsx               # Main SolidJS app
    ├── App.css               # All styles
    ├── components/           # UI components
    │   ├── InputBar.tsx      # Input with model/agent selector
    │   ├── MessageList.tsx   # Message rendering
    │   ├── MessageItem.tsx   # Individual message
    │   ├── SessionSwitcher.tsx # Session dropdown
    │   ├── ModelSelector.tsx # Model switcher
    │   ├── QuoteButton.tsx   # Quote selection button
    │   └── ...
    ├── hooks/                # SolidJS hooks
    │   └── useOpenCode.tsx   # OpenCode SDK integration
    ├── state/                # State management
    │   ├── sync.tsx          # Server state sync
    │   └── eventHandlers.ts  # SSE event processing
    └── lib/                  # Utilities
        └── streamdown/       # Markdown streaming renderer
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Support the Project

If you find this extension useful, consider supporting its development:

- Star this repository
- [Report issues](https://github.com/timmagicbeans/opencode-x/issues)
- [Sponsor on GitHub](https://github.com/sponsors/timmagicbeans)

## Credits

- **Original Project**: [OpenCode VSCode Extension](https://github.com/saffron-health/opencode-vscode-extension) by Saffron Health / TanishqKancharla
- **OpenCode**: [opencode.ai](https://opencode.ai) / [GitHub](https://github.com/anomalyco/opencode)
- **Fork & Enhancements**: Tim ([@timmagicbeans](https://github.com/timmagicbeans))

## License

MIT License - see [LICENSE](LICENSE) for details.

---

Made with love by Tim

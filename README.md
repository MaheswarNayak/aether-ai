# Aether AI — Private Local RAG & Offline AI Workspace

Aether AI is a private, local-first Retrieval-Augmented Generation (RAG) and offline AI workspace. Chat with your documents, codebases, and local knowledge bases using local or remote LLMs while keeping your data, embeddings, and conversation history completely on your machine.

---

## Key Features

- **100% Private & Local-First**: All documents, vector embeddings, and chat history stay on your local machine by default.
- **Multi-Workspace RAG**: Organize documents into isolated workspaces with dedicated context windows, custom system prompts, and citation tracking.
- **Flexible LLM & Embedding Support**: Works out of the box with local inference engines (Ollama, LM Studio, LocalAI, KoboldCPP, Foundry Local) as well as cloud providers (OpenAI, Anthropic, Gemini, Bedrock, Azure, etc.).
- **Built-in Document Collector**: Ingest PDFs, DOCX, TXT, Markdown, CSV, web pages, GitHub repositories, and more into structured chunks ready for vector indexing.
- **Agents & MCP Tools**: Run local agent workflows, web browsing, SQL queries, file operations, and Model Context Protocol (MCP) tools.
- **Modern Web UI**: Fast, responsive dark/light interface with streaming responses, syntax highlighting, KaTeX math rendering, and voice/TTS support.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 18, Vite, Tailwind CSS, React Router, Phosphor Icons, Markdown-it, KaTeX, Highlight.js |
| **Backend (`server/`)** | Node.js (≥ 18), Express, Express-WS, Prisma ORM, SQLite |
| **Document Collector (`collector/`)** | Node.js, Express, LangChain Text Splitters, PDF/Office/HTML parsers |
| **Vector Database** | LanceDB (embedded local default), plus optional Chroma, Qdrant, Pinecone, Milvus, Weaviate, PGVector |
| **Local Embeddings & Speech** | Xenova Transformers (`@xenova/transformers`), ONNX Runtime Web, Piper TTS |

---

## Architecture

Aether AI is structured as a three-service monorepo:

```text
aether-ai/
├── frontend/    # React + Vite web client (UI, chat interface, workspace & settings management)
├── server/      # Express API server (auth, workspaces, LLM routing, RAG retrieval, SQLite + LanceDB)
├── collector/   # Document ingestion service (parses files/URLs into text chunks for embedding)
├── docker/      # Container build & deployment configuration
└── package.json # Root scripts for monorepo setup, database migrations, and local dev
```

### Request & RAG Flow

1. **Ingestion**: Uploaded files or URLs are sent to `collector/`, parsed into clean text, and stored in `server/storage/documents/`.
2. **Embedding & Indexing**: `server/` splits documents into chunks, computes embeddings (locally or via configured provider), and indexes vectors in `server/storage/lancedb/`.
3. **Retrieval & Generation**: When you send a message in `frontend/`, `server/` queries the workspace's vector store for relevant context, constructs the grounded prompt, and streams the LLM response back to the UI with source citations.

---

## Local Setup

### Prerequisites

- **Node.js** `>= 18.12.1`
- **Yarn** (`npm install -g yarn`) or **npm**
- *(Optional)* **Ollama** or **LM Studio** running locally for offline LLM inference

### 1. Clone & Install Dependencies

```bash
git clone https://github.com/MaheswarNayak/aether-ai.git
cd aether-ai
yarn setup
```

> `yarn setup` installs dependencies for `server/`, `collector/`, and `frontend/`, copies example `.env` files, generates the Prisma client, and runs initial SQLite database migrations and seeding.

Alternatively, you can run each step manually:

```bash
# Install dependencies
(cd server && yarn)
(cd collector && yarn)
(cd frontend && yarn)

# Copy environment templates
yarn setup:envs

# Initialize SQLite database via Prisma
yarn prisma:setup
```

### 2. Configure Environment Variables

Review and customize the generated `.env` files if needed:
- `server/.env.development` — server port (`3001`), JWT secret, storage paths, and LLM/vector DB settings
- `frontend/.env` — frontend API base URL
- `collector/.env` — document collector port (`8888`)

### 3. Run in Development Mode

Start all three services concurrently from the root directory:

```bash
yarn dev
```

Or run each service in its own terminal tab:

```bash
yarn dev:server     # Express API server (http://localhost:3001)
yarn dev:collector  # Document collector (http://localhost:8888)
yarn dev:frontend   # Vite dev server    (http://localhost:3000)
```

### 4. Production Build

```bash
# Build the frontend bundle
cd frontend && npm run build

# Start the production server
yarn prod:server
```

---

## License

MIT License. See [LICENSE](./LICENSE) for details.

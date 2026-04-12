# Diagnostic Report Manager

Frontend technical challenge project built with React, TypeScript, and Vite.

## 1) How to run locally

### Prerequisites
- Node.js 20+
- npm 10+

### Install dependencies
```bash
npm install
```

### Start development server
```bash
npm run dev
```

### Run tests
```bash
npm run test
```

### Run linting
```bash
npm run lint
```

### Build for production
```bash
npm run build
```

### Preview production build
```bash
npm run preview
```

## 2) Architecture decisions and chosen patterns

### Architecture decisions
- React + TypeScript + Vite: chosen for fast DX, strict typing, and modern tooling.
- Context-based state management: a central reports provider exposes report list, filtering, loading state, and upload actions.
- Separation of concerns: API logic (services), validation (schemas), reusable state logic (hooks), and UI rendering (components) are split by responsibility.
- Mocked API interactions: initial report list comes from static JSON and upload is simulated in service logic.
- Validation-first flow: Zod schemas validate report shapes to catch malformed data early.

### Chosen patterns
- Strategy Pattern: file behavior varies by extension (icon + validation rules), making it easy to add new file types without branching everywhere.
- Error Boundary: catches render-time failures and provides a controlled fallback UI.
- Lazy loading + Suspense: heavy/secondary pieces are deferred to keep initial render lean.
- Debounced search: limits re-filtering on every keystroke to reduce unnecessary work.
- Custom hooks: reusable logic for API handling, drag and drop, and debouncing improves maintainability.

## 3) Technical discussion: scaling uploads beyond 1GB

If reports exceed 1GB, the current mock single-request approach should evolve into a resumable, chunked upload architecture.

### Recommended improvements
1. Chunked uploads
- Split files into fixed-size chunks (for example 5-20 MB each).
- Upload chunks independently and track progress per chunk and total upload.

2. Resumable sessions
- Create an upload session ID on start.
- Persist session/chunk status locally so interrupted uploads can continue from the last successful chunk.

3. Parallel chunk transfer with backpressure
- Upload a limited number of chunks in parallel (for example 3-5).
- Dynamically adapt concurrency based on network conditions and server responses.

4. Integrity and reliability
- Add checksum/hash validation per chunk and for the final merged file.
- Implement retries with exponential backoff for transient failures.

5. Off-main-thread processing
- Use Web Workers for expensive client-side tasks (chunking, hashing, optional compression) to keep the UI responsive.

6. Streaming and observability
- Use streaming where possible and expose rich telemetry (progress, speed, estimated time, failures).
- Add upload cancellation and pause/resume controls in the UI.

7. Security and governance
- Validate file type/size server-side, not only client-side.
- Use signed upload URLs, malware scanning, and strict access controls.

### Suggested high-level flow
1. Client requests upload session metadata.
2. Client chunks file and computes per-chunk hash in a worker.
3. Client uploads chunks in parallel with retry logic.
4. Server verifies all chunks and performs final assembly.
5. Server returns final report metadata and status.

This approach improves reliability, UX, and scalability for enterprise-size diagnostic files.

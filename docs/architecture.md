# Architecture

!!! note "Target architecture"
    This page describes the design the port is built towards. Parts that are not implemented yet are listed in
    the [requirements map](requirements.md).

## Deployment

```mermaid
flowchart LR
    U[Browser] -->|HTTPS| R["Render free web service<br/>Next.js (pages + route handlers)"]
    R -->|SQL, RPC, Auth| S[("Supabase free tier<br/>Postgres + pgvector + Auth")]
    R -->|chat + embeddings| O[OpenRouter]
    R -->|HTTP| J["Job sources<br/>LinkedIn · StepStone · Arbeitsagentur"]
    GH["GitHub Actions<br/>keep-alive · backups"] -.->|daily ping| R
```

- **Next.js on Render** serves the React pages and the API (route handlers). Long operations (the assessment
  pipeline, the chat) stream progress to the browser with Server-Sent Events.
- **Supabase** stores users, sessions, the usage log and the vector chunks. Row-level security keeps each user's
  rows private; shared WEF chunks are read-only for users.
- Nothing is written to Render's disk, because the free plan has no persistent disk.

## Assessment pipeline

The three assessments run in order, because each one reads the previous result. Inside the first step,
independent work runs in parallel as soon as its inputs are ready:

```mermaid
flowchart LR
    J[Fetch job postings] --> M[Profile match<br/>embeddings]
    J --> I[Index postings<br/>for the chat]
    W[Retrieve WEF passages<br/>RAG] --> A[LLM job market<br/>assessment]
    J --> A
    A --> S[Strategic projection]
    S --> P[Development plan]
    A --> P
```

A failing side task (one job source, the match, indexing) becomes an error message in the result; it does not
stop the pipeline.

## Retrieval (advanced RAG)

1. **Query translation:** the LLM writes several reformulations plus one broader *step-back* question.
2. All query variants are embedded in **one** request.
3. Each variant is searched in pgvector (cosine distance), filtered by collection and embedding model.
4. **Reciprocal Rank Fusion** (k = 60) merges the result lists; the top passages go to the LLM with numbered
   citations.

Each embedding model has its own vectors, so switching models never mixes vector sizes.

## Code layout

| Folder | Responsibility |
|---|---|
| `src/app/` | Next.js pages and route handlers (UI and HTTP boundary, input validation) |
| `src/components/` | React components, one folder per screen area |
| `src/lib/core/` | Configuration, LLM and embedding factories, prompts, usage tracking |
| `src/lib/data/` | Data models, CV parsing, job sources, session import/export |
| `src/lib/retrieval/` | Vector store access, chunking, RAG |
| `src/lib/pipeline/` | Assessment pipeline and profile matching |
| `src/lib/chat/` | Chat agent and its tools |
| `prompts/` | Prompt templates (`---HUMAN---` splits system and human parts) |

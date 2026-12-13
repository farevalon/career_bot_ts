# Requirements map

Features of the Python app and their status in this port. Updated with every pull request.

| Feature (Python module) | Status | Where |
|---|---|---|
| Settings, option lists, defaults (`config.py`) | done | `src/lib/core/config.ts` |
| Invite-only login, per-user data (new) | not yet | PR: Supabase auth |
| LLM / embeddings factories via OpenRouter (`llm.py`, `knowledge_base.py`) | not yet | PR: core lib |
| Usage and cost tracking, CSV export (`usage.py`) | not yet | PR: core lib |
| Prompts in files (`prompts.py`, `prompts/*.md`) | not yet | PR: core lib |
| CV text extraction and profile extraction (`cv_parser.py`) | not yet | PR: pipeline |
| Job sources with independent failures (`market_data.py`) | not yet | PR: pipeline |
| WEF ingestion, chunking, vector store (`knowledge_base.py`) | not yet | PR: retrieval |
| Advanced RAG: query translation, RRF (`rag.py`) | not yet | PR: retrieval |
| Profile match and radar charts (`matching.py`, `match_view.py`) | not yet | PR: pipeline, UI |
| Three chained assessments with progress (`analysis.py`, `ui/assessment.py`) | not yet | PR: pipeline, UI |
| Tool-calling chat with follow-up questions (`chatbot.py`, `tools.py`) | not yet | PR: chat |
| Save / restore sessions, PDF report (`session_io.py`) | not yet | PR: sessions |
| Parallel execution toggle (`parallel.py`) | not yet | PR: pipeline |
| Deployment on Render + Supabase (new) | not yet | PR: deploy |

## Known limitations

- LinkedIn and StepStone are scraped from HTML; they may block cloud IPs or change their layout.
- The free Render instance sleeps after ~15 minutes idle; the first request afterwards is slow.
- Prompt rules (domain scope, injection resistance) can be bypassed by a determined user; they reduce risk but
  are not a guarantee.

# Career Consultant Bot

Career advice grounded in **World Economic Forum** reports and **live job-market data** (LinkedIn, StepStone,
Bundesagentur für Arbeit Jobbörse). This is the TypeScript/React port of the
[Python/Streamlit app](https://github.com/farevalon/career_bot), built for a public deployment that only invited
users can access.

!!! note "Status"
    The port is in progress. This site grows with each pull request; the [requirements map](requirements.md)
    shows which features are already ported.

## What it does

1. **Profile from your CV.** Upload a CV (PDF, DOCX, TXT, MD); an LLM extracts role, experience, skills,
   industries and education.
2. **Job market analysis.** Current postings from three job sources plus passages from WEF reports (retrieved
   with advanced RAG) are summarised and assessed. A **profile match** scores each posting against your profile
   with embeddings and shows radar charts.
3. **Strategic development.** A 2–5 year projection: future demand, emerging roles, strategic paths.
4. **Personal development plan.** Actions for 3 months, 6 months and 1–2 years, tailored to your seniority.
5. **Career chat.** A tool-calling assistant that searches the reports and postings, runs live job searches and
   compares your skills with a target role.
6. **Costs and sessions.** Every LLM call is tracked with tokens and cost; sessions are saved per user and can be
   exported as JSON or a PDF report.

## Technology

| Layer | Choice |
|---|---|
| App | Next.js (App Router, React, Tailwind) on Render's free web service |
| LLM and embeddings | LangChain.js through OpenRouter |
| Data, vectors, logins | Supabase free tier: Postgres + pgvector, Auth |
| Docs | MkDocs (Read the Docs theme) + TypeDoc, on GitHub Pages |

See [Architecture](architecture.md) for how the parts fit together.

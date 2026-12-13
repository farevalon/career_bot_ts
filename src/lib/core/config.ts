/**
 * Central configuration: constants, option lists and the per-user settings schema.
 *
 * Ported from the Python app's `config.py`. Secrets are read from the environment on the server only;
 * user-editable settings are validated with {@link SettingsSchema} before they are used or stored.
 *
 * @module
 */
import { z } from "zod";

/** Name shown in the page title and headers. */
export const APP_NAME = "Career Consultant Bot";

/** OpenRouter's OpenAI-compatible API. */
export const OPENROUTER_BASE_URL = "https://openrouter.ai/api/v1";

/** Chat models users may pick. Enforced on the server: anything else is rejected. */
export const MODEL_OPTIONS = ["openai/gpt-6-luna", "anthropic/claude-sonnet-5.5", "openai/gpt-6.1-sol"] as const;

/** Embedding models users may pick. Each has its own vector collection. */
export const EMBEDDING_OPTIONS = [
  "openai/text-embedding-3-small",
  "openai/text-embedding-3-large",
  "qwen/qwen3-embedding-8b",
] as const;

/** Suggested target roles; users may also type their own. */
export const TARGET_ROLES = ["Head of Data Science", "Lead Data Scientist", "Senior Researcher"] as const;

/** Example career goal pre-filled in the preferences form. */
export const DEFAULT_CAREER_GOAL =
  "Move into a data science leadership role within the next 2 years, leading a team that builds " +
  "production machine-learning and GenAI products, while keeping hands-on expertise in modelling.";

/** WEF report PDFs ingested into the knowledge base. */
export const WEF_REPORT_URLS = ["https://www3.weforum.org/docs/WEF_Future_of_Jobs_Report_2025.pdf"] as const;

/** Reasoning effort sent to OpenRouter as `reasoning.effort`; `"default"` sends nothing. */
export const REASONING_OPTIONS = ["default", "none", "minimal", "low", "medium", "high"] as const;

/** Length and depth instructions injected into the assessment prompts as `{detail}`. */
export const DETAIL_LEVELS = {
  Concise:
    "Be concise: keep every section to 2-4 short bullet points or sentences, about 300-450 words in total. " +
    "Keep all section headings and tables, but trim them to the essentials.",
  Detailed:
    "Be detailed: explain your reasoning, give concrete examples and evidence from the data in every section, " +
    "about 900-1500 words in total.",
} as const;

/** A key of {@link DETAIL_LEVELS}. */
export type DetailLevel = keyof typeof DETAIL_LEVELS;

/** Data sources the pipeline can use. `wef` is the report RAG; the others are job sites. */
export const SOURCE_LABELS = {
  wef: "World Economic Forum reports (RAG)",
  linkedin: "LinkedIn",
  stepstone: "StepStone",
  arbeitsagentur: "Bundesagentur für Arbeit Jobbörse",
} as const;

/** A key of {@link SOURCE_LABELS}. */
export type SourceName = keyof typeof SOURCE_LABELS;

/** Tabs of the main screen, in display order. */
export const TABS = [
  "User information",
  "Job market analysis",
  "Strategic development",
  "Personal development",
  "Career chat",
  "Settings",
] as const;

/** Upper bound for `maxTokens`, so one request cannot run up an unbounded bill. */
export const MAX_TOKENS_LIMIT = 16_000;

/** User-editable settings. Defaults match the Python app; bounds match its Settings tab. */
export const SettingsSchema = z.object({
  model: z.enum(MODEL_OPTIONS).default(MODEL_OPTIONS[0]),
  embeddingModel: z.enum(EMBEDDING_OPTIONS).default("openai/text-embedding-3-small"),
  temperature: z.number().min(0).max(1).default(0.3),
  maxTokens: z.number().int().min(256).max(MAX_TOKENS_LIMIT).default(4000),
  reasoningEffort: z.enum(REASONING_OPTIONS).default("default"),
  parallel: z.boolean().default(true),
  maxWorkers: z.number().int().min(2).max(8).default(4),
  maxJobsPerSource: z.number().int().min(5).max(50).default(15),
  ragQueryTranslation: z.boolean().default(true),
  ragTopN: z.number().int().min(2).max(12).default(6),
  sources: z
    .object({
      wef: z.boolean().default(true),
      linkedin: z.boolean().default(true),
      stepstone: z.boolean().default(true),
      arbeitsagentur: z.boolean().default(true),
    })
    .prefault({}),
});

/** Validated user settings. */
export type Settings = z.infer<typeof SettingsSchema>;

/** Settings with every default applied. */
export function defaultSettings(): Settings {
  return SettingsSchema.parse({});
}

/** Concurrency for independent operations; `1` means run them one after another. */
export function workers(settings: Settings): number {
  return settings.parallel ? Math.max(1, settings.maxWorkers) : 1;
}

/** Enabled job sites (every enabled source except the WEF reports). */
export function jobSources(settings: Settings): Exclude<SourceName, "wef">[] {
  return (Object.keys(settings.sources) as SourceName[]).filter(
    (name): name is Exclude<SourceName, "wef"> => name !== "wef" && settings.sources[name],
  );
}

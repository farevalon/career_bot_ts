import { describe, expect, it } from "vitest";
import {
  DETAIL_LEVELS,
  defaultSettings,
  jobSources,
  MAX_TOKENS_LIMIT,
  MODEL_OPTIONS,
  SettingsSchema,
  workers,
} from "@/lib/core/config";

describe("settings", () => {
  it("applies the Python app's defaults", () => {
    const s = defaultSettings();
    expect(s.model).toBe(MODEL_OPTIONS[0]);
    expect(s.temperature).toBe(0.3);
    expect(s.maxTokens).toBe(4000);
    expect(s.sources).toEqual({ wef: true, linkedin: true, stepstone: true, arbeitsagentur: true });
  });

  it("rejects models outside the allow-list", () => {
    expect(SettingsSchema.safeParse({ model: "some/expensive-model" }).success).toBe(false);
  });

  it("caps max tokens", () => {
    expect(SettingsSchema.safeParse({ maxTokens: MAX_TOKENS_LIMIT + 1 }).success).toBe(false);
  });

  it("runs sequentially when parallel execution is off", () => {
    expect(workers({ ...defaultSettings(), parallel: false })).toBe(1);
    expect(workers({ ...defaultSettings(), maxWorkers: 6 })).toBe(6);
  });

  it("lists enabled job sites without the WEF reports", () => {
    const s = defaultSettings();
    s.sources.stepstone = false;
    expect(jobSources(s)).toEqual(["linkedin", "arbeitsagentur"]);
  });
});

describe("detail levels", () => {
  it("offers concise and detailed instructions", () => {
    expect(Object.keys(DETAIL_LEVELS)).toEqual(["Concise", "Detailed"]);
  });
});

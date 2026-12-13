// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import HomePage from "@/app/page";
import { APP_NAME, TABS } from "@/lib/core/config";

describe("home page", () => {
  it("renders the title and every planned tab", () => {
    render(<HomePage />);
    expect(screen.getByRole("heading", { name: APP_NAME })).toBeDefined();
    for (const tab of TABS) expect(screen.getByText(tab)).toBeDefined();
  });
});

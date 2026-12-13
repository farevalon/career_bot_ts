import { APP_NAME, TABS } from "@/lib/core/config";

/** Placeholder home page; the tabbed app replaces it in the UI pull request. */
export default function HomePage() {
  return (
    <main className="mx-auto max-w-4xl p-8">
      <h1 className="text-3xl font-semibold">{APP_NAME}</h1>
      <p className="mt-2 text-slate-600">
        Career advice grounded in World Economic Forum reports and live job-market data.
      </p>
      <ul className="mt-6 flex flex-wrap gap-2" aria-label="Planned sections">
        {TABS.map((tab) => (
          <li key={tab} className="rounded-full border border-slate-300 px-3 py-1 text-sm">
            {tab}
          </li>
        ))}
      </ul>
    </main>
  );
}

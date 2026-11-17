import { createFileRoute, Link } from "@tanstack/react-router";
import { Github } from "lucide-react";
import { GITHUB_ISSUES_URL, GITHUB_URL, PRODUCT } from "@/config/site";
import { BrandMark } from "@/components/ff/shared";

const TITLE = "Privacy Policy | FocusFrame";
const DESCRIPTION =
  "FocusFrame stores everything locally in your browser. No accounts, no cloud sync, no analytics. Read our full privacy policy.";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
  }),
  component: PrivacyPage,
});

const LAST_UPDATED = "17 November 2026";

const sections = [
  {
    id: "overview",
    heading: "Overview",
    body: (
      <>
        <p>
          FocusFrame is a browser extension that replaces the default new tab
          page with a personal productivity workspace: daily focus, top three
          tasks, habits, quick links, notes, quotes and a small pixel-art world.
        </p>
        <p>
          FocusFrame is built on a local-first principle. Everything you type
          stays in your browser. The extension has no backend server, no
          accounts and no telemetry.
        </p>
      </>
    ),
  },
  {
    id: "data-collected",
    heading: "What FocusFrame does not collect",
    body: (
      <>
        <p>
          FocusFrame does <strong>not</strong> collect, transmit or store any
          information on its own servers because it has none. Specifically it
          does not collect:
        </p>
        <ul>
          <li>Your name, email address or any personal identifier.</li>
          <li>Your IP address or geographic location.</li>
          <li>Usage analytics, crash reports or telemetry.</li>
          <li>Your browsing history or the URLs you visit.</li>
          <li>
            The text you type into the daily focus field, task list, habit names
            or any other workspace field.
          </li>
          <li>Your search queries or command-bar inputs.</li>
        </ul>
      </>
    ),
  },
  {
    id: "local-storage",
    heading: "Local data storage",
    body: (
      <>
        <p>
          FocusFrame uses{" "}
          <code className="font-mono text-sm text-primary">
            chrome.storage.local
          </code>{" "}
          to persist your workspace between sessions. This storage is provided
          by your browser and remains entirely on your device. The data is never
          sent anywhere by FocusFrame.
        </p>
        <p>The following information is saved locally under the key{" "}
          <code className="font-mono text-sm text-primary">focusFrame</code>:
        </p>
        <ul>
          <li>
            <strong>Daily focus</strong> — the single intention you set for the
            day, plus an optional note.
          </li>
          <li>
            <strong>Top 3 Tasks</strong> — up to three task entries with
            completion state. Completed tasks clear at midnight; unfinished ones
            carry over.
          </li>
          <li>
            <strong>Habits</strong> — up to five named habits with a check-off
            log keyed by date (up to 400 days retained locally).
          </li>
          <li>
            <strong>Quick Links</strong> — the URLs and labels you add as
            shortcuts.
          </li>
          <li>
            <strong>Now</strong> — an editable plain-text note for the current
            moment.
          </li>
          <li>
            <strong>Quote</strong> — your pinned quote or shuffle offset, plus
            any custom quotes you add.
          </li>
          <li>
            <strong>Countdown</strong> — a label and target date you configure.
          </li>
          <li>
            <strong>Settings</strong> — module visibility, layout row
            configuration, accent colour, pixel-world pet selection, and
            command-bar preferences.
          </li>
        </ul>
        <p>
          None of this data leaves your device through FocusFrame itself.
        </p>
      </>
    ),
  },
  {
    id: "command-bar",
    heading: "Command Bar and external services",
    body: (
      <>
        <p>
          The Command Bar lets you send a query to external search engines and
          AI tools — Google, YouTube, ChatGPT, Claude, Gemini, Perplexity, Grok
          and others — by opening a URL in the current or a new tab.
        </p>
        <p>
          When you submit a query, FocusFrame constructs a destination URL
          containing your query as a URL parameter and navigates the tab to that
          URL. At the moment your browser loads that URL:
        </p>
        <ul>
          <li>
            Your query is sent directly to the third-party service you chose,
            subject to that service's own privacy policy.
          </li>
          <li>
            FocusFrame does not proxy, log or intercept the request. It simply
            causes your browser to navigate.
          </li>
          <li>
            FocusFrame has no way to observe what results the service returns or
            any subsequent interaction you have with that service.
          </li>
        </ul>
        <p>
          For services that do not support URL-based query prefill (currently
          Gemini), FocusFrame copies your query to the clipboard using{" "}
          <code className="font-mono text-sm text-primary">
            navigator.clipboard.writeText
          </code>{" "}
          and opens the service's home page so you can paste it. The copied text
          stays in your local clipboard; FocusFrame does not transmit it.
        </p>
        <p>
          Queries are also truncated if they would produce a URL longer than
          1,900 characters, in which case the clipboard fallback is used instead
          of a prefilled URL.
        </p>
        <p>
          Third-party services linked from the Command Bar have their own
          privacy policies. FocusFrame is not responsible for their data
          practices.
        </p>
      </>
    ),
  },
  {
    id: "permissions",
    heading: "Extension permissions",
    body: (
      <>
        <p>
          FocusFrame's manifest declares a single browser permission:{" "}
          <code className="font-mono text-sm text-primary">storage</code>. This
          permission is used exclusively to read and write your workspace data
          via{" "}
          <code className="font-mono text-sm text-primary">
            chrome.storage.local
          </code>
          .
        </p>
        <p>No other extension permissions are requested or used.</p>
      </>
    ),
  },
  {
    id: "fonts",
    heading: "Fonts and assets",
    body: (
      <>
        <p>
          FocusFrame bundles all required fonts locally. The extension loads
          font files from its own package (
          <code className="font-mono text-sm text-primary">fonts/</code>
          ) using local{" "}
          <code className="font-mono text-sm text-primary">@font-face</code>{" "}
          declarations. No requests are made to Google Fonts, Adobe Fonts or any
          other font CDN.
        </p>
        <p>No remote code is loaded or executed by the extension.</p>
      </>
    ),
  },
  {
    id: "analytics",
    heading: "Analytics and telemetry",
    body: (
      <>
        <p>
          FocusFrame does not include any analytics library, crash-reporting SDK
          or telemetry endpoint. No usage data is ever collected or transmitted.
        </p>
      </>
    ),
  },
  {
    id: "retention-deletion",
    heading: "Data retention and deletion",
    body: (
      <>
        <p>
          Your workspace data is retained locally until you delete it. Because
          FocusFrame stores data exclusively in browser extension storage, you
          are always in control.
        </p>
        <p>To remove your data you can:</p>
        <ul>
          <li>
            <strong>Uninstall the extension.</strong> Removing FocusFrame from
            your browser deletes its local storage.
          </li>
          <li>
            <strong>Clear extension storage manually.</strong> In Chrome or
            Edge, navigate to{" "}
            <code className="font-mono text-sm text-primary">
              chrome://extensions
            </code>
            , find FocusFrame, and use the browser's storage-clear controls.
          </li>
          <li>
            <strong>Reset individual fields.</strong> You can overwrite or clear
            any workspace field (focus, tasks, habits, links, quotes, countdown)
            directly within the extension's interface.
          </li>
        </ul>
        <p>
          Habit log entries older than 400 days are automatically discarded when
          your data is loaded.
        </p>
      </>
    ),
  },
  {
    id: "security",
    heading: "Security",
    body: (
      <>
        <p>
          Because FocusFrame operates entirely on your device and communicates
          with no server, the attack surface is limited to the extension itself
          and your local browser storage.
        </p>
        <p>
          User-supplied text (focus notes, task names, habit names, quick-link
          URLs, custom quotes) is rendered through React's default
          escaping and is not evaluated as code or inserted as raw HTML.
        </p>
        <p>
          If you discover a security issue, please report it privately via
          GitHub's private vulnerability reporting rather than opening a public
          issue. See the{" "}
          <a
            href={`${GITHUB_URL}/blob/main/SECURITY.md`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary underline underline-offset-4 hover:opacity-80"
          >
            SECURITY.md
          </a>{" "}
          file for details.
        </p>
      </>
    ),
  },
  {
    id: "children",
    heading: "Children's privacy",
    body: (
      <>
        <p>
          FocusFrame does not knowingly collect any information from children or
          any other user, as described throughout this policy. The extension
          stores data locally on the user's own device only.
        </p>
      </>
    ),
  },
  {
    id: "changes",
    heading: "Changes to this policy",
    body: (
      <>
        <p>
          If this privacy policy changes materially, the updated version will be
          published at this URL and the "Last updated" date at the top of this
          page will be revised. Continued use of FocusFrame after a policy
          update constitutes acceptance of the revised terms.
        </p>
      </>
    ),
  },
  {
    id: "contact",
    heading: "Contact",
    body: (
      <>
        <p>
          Questions, concerns or feedback about this privacy policy can be
          raised via the{" "}
          <a
            href={GITHUB_ISSUES_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary underline underline-offset-4 hover:opacity-80"
          >
            GitHub issues tracker
          </a>
          . There is no email address published at this time.
        </p>
      </>
    ),
  },
];

function PrivacyPage() {
  return (
    <>
      {/* Skip link */}
      <a
        href="#privacy-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>

      {/* Minimal nav */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 lg:px-8">
          <Link
            to="/"
            className="flex items-center gap-2.5 font-mono text-sm font-semibold tracking-tight text-foreground"
          >
            <BrandMark />
            FocusFrame
          </Link>
          <Link
            to="/"
            className="font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            ← Back to home
          </Link>
        </div>
      </header>

      <main id="privacy-content">
        {/* Hero */}
        <section className="border-b border-border py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <p className="eyebrow flex items-center gap-3">
              <span className="text-primary">01</span>
              <span className="h-px w-8 bg-border" />
              Legal
            </p>
            <h1 className="display mt-5 text-5xl text-foreground sm:text-6xl lg:text-7xl">
              Privacy Policy
            </h1>
            <p className="mt-5 max-w-xl text-lg text-muted-foreground">
              {PRODUCT.name} stores everything locally in your browser. No
              accounts. No cloud sync. No analytics.
            </p>
            <p className="mt-4 font-mono text-xs text-subtle">
              Last updated: {LAST_UPDATED}
            </p>
          </div>
        </section>

        {/* Policy content */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-12">
              {/* Table of contents — sticky on desktop */}
              <nav
                aria-label="Policy sections"
                className="hidden lg:col-span-3 lg:block"
              >
                <div className="sticky top-24">
                  <p className="eyebrow mb-4">Contents</p>
                  <ul className="space-y-2">
                    {sections.map((s) => (
                      <li key={s.id}>
                        <a
                          href={`#${s.id}`}
                          className="font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
                        >
                          {s.heading}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </nav>

              {/* Body */}
              <div className="space-y-14 lg:col-span-9">
                {sections.map((s) => (
                  <article
                    key={s.id}
                    id={s.id}
                    className="scroll-mt-24 border-t border-border pt-10 first:border-t-0 first:pt-0"
                  >
                    <h2 className="font-serif text-3xl font-normal tracking-tight text-foreground sm:text-4xl">
                      {s.heading}
                    </h2>
                    <div className="prose-policy mt-6 space-y-4 text-base leading-relaxed text-muted-foreground">
                      {s.body}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-14">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-12 lg:px-8">
          <div className="md:col-span-5">
            <p className="flex items-center gap-2.5 font-mono text-sm font-semibold text-foreground">
              <BrandMark />
              FocusFrame
            </p>
            <p className="mt-3 max-w-xs text-sm text-muted-foreground">
              A personal productivity space for your browser.
            </p>
          </div>
          <div className="md:col-span-4 md:col-start-9">
            <p className="eyebrow mb-3">Elsewhere</p>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground"
                >
                  <Github className="size-3.5" />
                  GitHub repository
                </a>
              </li>
              <li>
                <Link to="/" className="text-muted-foreground hover:text-foreground">
                  ← Back to home
                </Link>
              </li>
            </ul>
          </div>
          <p className="font-mono text-[11px] text-subtle md:col-span-12">
            © {new Date().getFullYear()} FocusFrame. Less noise. More
            intention.
          </p>
        </div>
      </footer>
    </>
  );
}

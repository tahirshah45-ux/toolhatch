# Contributing to ToolHatch

Thanks for helping. This guide covers how to report problems, propose tools and send pull requests.

## Ways to help

| You want to | Do this |
|---|---|
| Report a bug | [Open a bug report](https://github.com/tahirshah45-ux/toolhatch/issues/new?template=bug_report.yml) with steps to reproduce, browser and expected result. |
| Suggest a tool | [Open a tool request](https://github.com/tahirshah45-ux/toolhatch/issues/new?template=tool_request.yml). Say who needs it and what they search for. |
| Fix something small | Pick an issue labelled `good first issue`, comment that you are on it, then open a pull request. |
| Add a tool | Open a tool request first so we can agree on scope, then follow "Add a tool" below. |
| Report a security issue | Follow [`SECURITY.md`](SECURITY.md). Never in a public issue. |

## Set up

```bash
git clone https://github.com/<your-username>/toolhatch.git
cd toolhatch
npm install
npm run dev
```

Node 22 or newer. Before you push: `npm run check:tools && npm run build`.

## Add a tool

1. **Engine function.** Add a pure function to `engine/src/index.js`. No DOM, no network, no global state. Throw an `Error` with a plain-English message for bad input.
2. **Test.** Add cases to `scripts/check-tools.mjs`, including at least one bad-input case.
3. **UI.** Create `src/tools/<ToolName>.astro`. Use the shared classes in `src/styles/global.css` (`.panel`, `.field`, `.btn`, `.status`, `.output`) and helpers in `src/tools/_ui.js`. Prefix element ids with a short tool code (`qr-`, `mt-`).
4. **Registry.** Add an entry to `src/data/tools.ts`: title up to 60 characters, description up to 155, a one-paragraph intro, 3 steps, at least 2 FAQs written for real users, and 3 related tools.
5. **Route.** Import the component in `src/pages/[slug].astro` and map the slug. Then run `npm run readme:tools` to update the README table.

A tool is merged only when it works end to end with real input. No placeholder results and no "coming soon" pages.

## Rules for code

- Process data in the browser. A tool that must call a server needs an issue and maintainer approval first.
- No new runtime dependency without a reason in the pull request. MIT, BSD, ISC and Apache-2.0 are fine. No GPL or AGPL. Add every new package to `THIRD_PARTY_NOTICES.md`.
- Accessibility: every input has a `<label>`, buttons are `<button>`, status messages use `role="status"`, touch targets are at least 44 px, text contrast passes WCAG AA.
- No inline `<script>` without a `src` (the site runs a strict Content Security Policy). Write scripts inside the component's `<script>` tag so Astro bundles them.
- Keep the ToolHatch design tokens in `src/styles/tokens.css`. Do not add new colors without discussing them.

## Rules for writing

Clear American English, active voice, short sentences. Explain what the tool does and what the user gets. No hype words, no invented statistics.

## Commits and pull requests

- One topic per pull request. Small pull requests get reviewed faster.
- Use clear commit messages, for example `feat(tool): add HEIC to JPG converter` or `fix(json-formatter): show column for errors`.
- Sign off your commits (`git commit -s`). This confirms you wrote the change and agree to the [Developer Certificate of Origin](https://developercertificate.org/).
- Fill in the pull request template, including screenshots for UI changes at desktop and 390 px phone width.

## Licensing of contributions

- Changes inside `engine/` are contributed under the MIT License.
- Changes outside `engine/` are contributed to 911 Makers under the terms in [`LICENSE.md`](LICENSE.md), so the site can keep its single owner.

## Review

A maintainer reviews within about a week. We may ask for changes to keep tools consistent. If a pull request goes quiet for 30 days after a review, we may close it; you can reopen it any time.

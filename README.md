# Himanshu Gupta: portfolio site

Next.js 16, TypeScript, Tailwind CSS and MDX. Pages are statically rendered where possible. The contact form route handles server-side delivery.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production check
```

Needs Node.js 20.9 or newer.

## Where to edit things

| I want to change | Edit this |
| --- | --- |
| Name, headline, bio, links, email, resume button | `src/content/site.ts` |
| Experience, leadership, certificates, skills | `src/content/site.ts` |
| "Now" page text and date | `src/content/site.ts` (`now`) |
| "Other projects" cards (like Asteroids) | `src/content/site.ts` (`otherProjects`) |
| A featured project's text | `content/projects/<name>.mdx` |
| Add a new featured project | Copy an `.mdx` file in `content/projects/`, change the top block and text. It appears automatically. |
| Colours | `tailwind.config.ts` |
| Page layout | `src/app/**/page.tsx` |
| Remove the timer on the homepage | Delete `<FocusClock />` in `src/app/page.tsx` |

Case study files use plain Markdown. Avoid curly braces and angle brackets in the text, because MDX reads them as code.

## Add your resume

Put a PDF (no phone number) at `public/resume.pdf`. To hide the button, set `resumeUrl: null` in `site.ts`.

## Add live demos

When a demo has been verified, add its URL to the top block of the project's `.mdx` file (`demo: "https://..."`). A demo action appears only when a URL is present.

## Deploy (free)

1. Push this folder to a GitHub repository.
2. On vercel.com choose Add New Project, import the repository, accept the defaults.
3. Copy the address Vercel gives you into `url` in `src/content/site.ts`.

## Turn on the contact form

Without setup the form politely tells visitors to use your email. To switch it on, add these under Vercel Project Settings, Environment Variables (see `.env.example`):

- `RESEND_API_KEY`, `CONTACT_TO` (and optionally `RESEND_FROM`) for email delivery through Resend.
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY` for Cloudflare Turnstile spam protection.

Messages are forwarded and never stored. Never put a secret in a variable that starts with `NEXT_PUBLIC_`.

## Before you publish: checklist

- [ ] Check every claim on the site is still true, especially the Codec Technologies internship and the AI-use wording.
- [x] Add `public/resume.pdf`.
- [x] Switch your Git commit email to your GitHub no-reply address (GitHub Settings, Emails) so your personal address stops appearing in new commits.
- [ ] Update the `PlacementOS-2` README status line: it still says "Milestone M3, 1 canonical lesson published", but `docs/PROJECT_STATUS.md` is at M4-A2 with 489/489 tests passing. The screenshots and the README disagree, so one of them is stale.
- [x] Confirm the MST, PlacementOS and PomoFocus demos load, then add them to the `.mdx` files. **Checked 6 Dec 2026: none of the three has a publicly loadable demo.** The Streamlit URL for MST redirects to a sign-in page, PlacementOS 2.0 is not deployed, and PomoFocus has no deploy. All three keep `demo: ""`. Add a URL only after you have opened it in a browser yourself.
- [x] Write a README for the Asteroids repository stating it is a guided project.
- [x] Correct the `limecraft` line in your GitHub profile README (it is a business website, not a voxel game).
- [ ] Decide whether the contact email on the site should be a forwarding alias on your own domain.
- [x] Add an AI and tooling note to the MST case study (there is a TODO comment at the bottom of its `.mdx` file).
- [x] Point the PlacementOS case study at `PlacementOS-2` instead of the old `OS` repository, and rewrite the text to match what the current build actually does.

## Demo policy

A `demo:` URL goes in a project's `.mdx` frontmatter only after you have opened it in a browser and seen it work. A link that redirects to a login page is not a demo, and a dead link costs more than no link.

# Arun Pun — Portfolio

Static portfolio site (HTML, CSS, a little JavaScript). No build step.

## Open locally

**Option A — file URL**

1. Open `index.html` in a browser (double-click, or drag into Chrome/Edge/Firefox).
2. Contact is the `#contact` section on the same page (nav **Contact**, or `contact.html` redirects there).

**Option B — tiny local server** (useful if you want a real `http://` origin)

From this folder (Node.js):

```powershell
node serve.js .
```

Or with any static server, e.g. `npx serve` / `python -m http.server 5173`.

Then visit `http://127.0.0.1:5173` (default port in `serve.js`).

## Site map

| File | Role |
| --- | --- |
| `index.html` | Profile, Projects, Experience, Tech Stack, Education, Coding Challenges, Contact |
| `contact.html` | Redirect to `index.html#contact` |
| `css/styles.css` | Layout and theme |
| `js/projects.js` | **Project and coding-challenge data** (edit this to add work) |
| `js/main.js` | Cards, project modal, challenge-versions modal, nav |
| `assets/` | Project card screenshots (JPG) + branding |
| `assets/branding/` | AP mark, wordmark, optional pixel mark |

## Add a project

1. Open `js/projects.js`.
2. Append an object to `window.PORTFOLIO_PROJECTS` with:

```js
{
  id: "unique-kebab-id",
  name: "Display Name",
  oneLiner: "One sentence for the card.",
  description: "Two to four sentences for the modal.",
  highlights: ["Bullet one", "Bullet two"],
  tech: ["Tech1", "Tech2", "Tech3"], // 2–4 badges on the card
  liveUrl: "https://…",            // optional; omit when there is no live demo
  screenshotsUrl: "https://…",     // optional; shown in the details modal
  githubUrl: "https://github.com/…",
  image: "assets/your-image.jpg",   // optional
  imageAlt: "Short alt text",       // optional
}
```

3. Optionally drop a thumbnail into `assets/` and point `image` at it.
4. Refresh the page — no markup changes required.

Live and GitHub links appear on each personal-project card that still has a live demo, and again in the details modal. A project without a live host omits the Live button; the modal can link to recorded screenshots instead. OpsBound is a finished case study: the hosted Render demo is offline, so the card has GitHub and screenshots, and no Live button. Coding Challenges shows one card per challenge; opening a card lists that challenge's JavaScript, MVC, and Blazor versions with their Live and GitHub links. Escape, outside click, and the close button dismiss both modals.

## Deploy

Any static host works: GitHub Pages, Netlify, Vercel, Azure Static Web Apps. Publish this folder as the site root.

## Live demos linked from this site

- TheBugTracker: https://justarunsthing-thebugtracker.onrender.com/
- Relay: https://justarunsthing-relay.onrender.com/
- Aeon Registry: https://justarunsthing-aeon-registry.onrender.com/index.html
- Blog: https://justarunsthing-tech-blog.onrender.com
- MoviePro: https://justarunsthing-moviepro.netlify.app/
- FizzBuzz (JavaScript): https://justarunsthing-fizzbuzz.onrender.com/
- FizzBuzz (MVC): https://justarunsthing-fizzbuzz-mvc.onrender.com/
- FizzBuzz (Blazor): https://justarunsthing-fizzbuzz-blazor.onrender.com/
- LoanShark (JavaScript): https://justarunsthing-loanshark.onrender.com
- LoanShark (MVC): https://justarunsthing-loanshark-mvc.onrender.com
- LoanShark (Blazor): https://justarunsthing-loanshark-blazor.onrender.com

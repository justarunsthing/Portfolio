/**
 * Project data for the portfolio.
 * To add a project: append an object matching this shape, then refresh the page.
 * Required: id, name, oneLiner, description, highlights[], tech[], githubUrl
 * Optional: liveUrl, screenshotsUrl, image (path under assets/), imageAlt
 */
window.PORTFOLIO_PROJECTS = [
  {
    id: "thebugtracker",
    name: "TheBugTracker",
    oneLiner: "Multi-tenant bug tracker on .NET 10 with Blazor Interactive Auto, cookie auth, and company-isolated tickets.",
    description:
      "A multi-tenant bug tracker on .NET 10 with Blazor Interactive Auto. Companies share the app and never see each other's tickets. Identity uses cookie auth, PostgreSQL stores the work, and roles cover Admin, Project Manager, Developer, and Submitter. Tickets carry comments, attachments, and history; demo login lets a visitor try each role.",
    highlights: [
      "Each company is an isolated tenant; users, projects, and invites hang off the company",
      "Cookie auth with Admin, Project Manager, Developer, and Submitter roles",
      "Demo login signs in as Admin, Project Manager, Developer, or Submitter",
      "Live on Render with PostgreSQL, MudBlazor UI, and Scalar API docs",
    ],
    tech: [".NET 10", "Blazor Auto", "PostgreSQL", "Identity"],
    liveUrl: "https://justarunsthing-thebugtracker.onrender.com/",
    githubUrl: "https://github.com/justarunsthing/TheBugTracker",
    image: "assets/thebugtracker.jpg",
    imageAlt: "The Bug Tracker home with hero, Try it Now, Login, and Register",
  },
  {
    id: "relay",
    name: "Relay",
    oneLiner: "Real-time collaborative board: Blazor WebAssembly, REST writes, and SignalR updates on PostgreSQL.",
    description:
      "A collaborative kanban board hosted as one ASP.NET Core process: the Blazor WebAssembly client, the REST API, and the SignalR hub. REST is the only write path; after a card write succeeds, the handler broadcasts to that board's SignalR group. PostgreSQL stores the boards. A visitor can open the shared Q1 Launch Plan demo as Mia or Sam without creating an account.",
    highlights: [
      "Live demo board opens as Mia or Sam without an account",
      "Card create, update, delete, and move persist through REST, then broadcast",
      "Presence lists each viewer once, however many tabs they have open",
      "A dropped connection keeps the board on screen, then resyncs from BoardState",
    ],
    tech: [".NET 10", "Blazor WASM", "SignalR", "PostgreSQL"],
    liveUrl: "https://justarunsthing-relay.onrender.com/",
    githubUrl: "https://github.com/justarunsthing/Relay",
    image: "assets/relay.jpg",
    imageAlt: "Relay landing page with the live demo and a preview of the board",
  },
  {
    id: "aeon-registry",
    name: "Aeon Registry",
    oneLiner: ".NET 10 minimal API for a field catalog, with a public site story and a bearer-only internal narrative.",
    description:
      "An ASP.NET Core minimal API on .NET 10 for a fictional field catalog. Seven sites are seeded; each has a public narrative and an internal one that anonymous callers never receive. PostgreSQL stores the sites, artifacts, images, and catalog notes. Identity issues bearer tokens, and the live portal links to the covert sites map and Swagger.",
    highlights: [
      "Public site reads omit InternalNarrative; private reads require a bearer token",
      "Artifact images are public; uploading one requires a signed-in user",
      "Seven seeded sites, with a portal, covert sites map, and Swagger UI",
      "Identity roles and bearer tokens, with built-in register and reset routes blocked",
    ],
    tech: [".NET 10", "Minimal APIs", "PostgreSQL", "Identity"],
    liveUrl: "https://justarunsthing-aeon-registry.onrender.com/index.html",
    githubUrl: "https://github.com/justarunsthing/AeonRegistryAPI",
    image: "assets/aeon-registry.jpg",
    imageAlt: "Aeon Registry portal with links to the covert sites map and API documentation",
  },
  {
    id: "northlinedesk",
    name: "NorthlineDesk",
    oneLiner: "Strangler cutover: Web Forms desk stays, .NET 10 match service takes over via shadow → ticket → slot swap.",
    description:
      "A depot invoice-matching desk kept as .NET Framework Web Forms while the decision behind it moves to a .NET 10 match service on Azure UK South. Shadow compare, human ticket before promotion, Bicep + GitHub Actions slot swap, and an MCP/agent harness that cannot read approval or run SQL.",
    highlights: [
      "Recorded production match shows £612.00 approved and 6 unmatched after cutover",
      "ShadowGate blocks one-penny drift and unticketed disagreements",
      "Gatehouse fixtures reject shallow tests and out-of-bounds agent changes",
      "CI runs SQL cutover tests; promote requires a production reviewer",
    ],
    tech: [".NET 10", "Azure App Service", "Bicep", "SQL Server"],
    screenshotsUrl: "https://github.com/justarunsthing/NorthlineDesk/blob/main/README.md#user-content-recorded-on-23-november-2026",
    githubUrl: "https://github.com/justarunsthing/NorthlineDesk",
    image: "assets/northlinedesk.svg",
    imageAlt: "Abstract diagram suggesting a desk cutover with match and staging slots",
  },
  {
    id: "opsbound",
    name: "OpsBound",
    oneLiner: "Finished shop-operations case study: policy citations, human approval, and a Kafka stock exception. The hosted demo is offline.",
    description:
      "A finished .NET 10 console for a shop question or a sale that drops the stock. Chat cites the written policy and leaves a draft. A person approves before a command is published. A POS burst writes one low-stock row when the count crosses below 10, and a reorder waits for the same approval. Business Central is a mock. The Render demo is offline because the Redpanda Cloud trial ended. The app still runs locally with Docker Redpanda and Postgres. Recorded screenshots cover Reset, the Harbour Market question, Audit, and the low-stock exception.",
    highlights: [
      "Finished case study; the hosted Render demo is offline",
      "Harbour Market chat cites policy files and leaves a pending draft",
      "Approve publishes one command; Audit records command.applied",
      "POS burst writes one low-stock row; a reorder stays pending",
    ],
    tech: [".NET 10", "Blazor Server", "Kafka", "PostgreSQL"],
    screenshotsUrl: "https://github.com/justarunsthing/OpsBound/blob/main/README.md#user-content-recorded-walkthrough",
    githubUrl: "https://github.com/justarunsthing/OpsBound",
    image: "assets/opsbound.jpg",
    imageAlt: "OpsBound Chat with the Harbour Market invoice question, policy citations, and a pending draft",
  },
  {
    id: "blog",
    name: "Blog",
    oneLiner: "ASP.NET Core MVC blog with Identity, moderation pipeline, PostgreSQL, RSS/sitemap, and a test suite.",
    description:
      "A shipped .NET 9 MVC blog on Render with PostgreSQL and ASP.NET Identity. Posts move through Incomplete → Preview → Production with moderation history. Includes RSS, sitemap, robots/noindex controls, Brevo mail, Docker, and Blog.Tests covering notifications, rate limits, media, discovery, and admin flows.",
    highlights: [
      "Live on Render with Neon PostgreSQL",
      "Moderation history and post status pipeline",
      "RSS, sitemap, and robots/noindex for discovery control",
      "Automated tests for notifications, rate limits, and admin users",
    ],
    tech: [".NET 9", "MVC", "PostgreSQL", "Identity"],
    liveUrl: "https://justarunsthing-tech-blog.onrender.com",
    githubUrl: "https://github.com/justarunsthing/Blog",
    image: "assets/blog.jpg",
    imageAlt: "justarunsthing blog home with search hero and latest posts section",
  },
  {
    id: "movieproblazor",
    name: "MoviePro",
    oneLiner: "Blazor WebAssembly movie browser with TMDB search, favourites, and a Netlify edge proxy for the API key.",
    description:
      "A finished Blazor WASM client for browsing movies via The Movie Database: lists, search, detail, trailer, and cast. Favourites persist in localStorage. The published Netlify site proxies TMDB through an edge function so the API token never ships to the browser.",
    highlights: [
      "Blazor WebAssembly UI with theme switcher",
      "Netlify edge function keeps the TMDB token server-side",
      "Client-side routing with SPA redirects for deep links",
      "Favourites stored locally in the browser",
    ],
    tech: ["Blazor WASM", ".NET 8", "TMDB", "Netlify"],
    liveUrl: "https://justarunsthing-moviepro.netlify.app/",
    githubUrl: "https://github.com/justarunsthing/MovieProBlazor",
    image: "assets/movieproblazor.jpg",
    imageAlt: "MoviePro home hero with Now Playing, Popular, and Favourites",
  },
];

/**
 * Coding challenge groups for the Coding Challenges section.
 * One card per group. Clicking the card opens a modal with each version.
 * versions[]: name, oneLiner, liveUrl, githubUrl, optional tech[]
 * imageFit: "contain" keeps a square logo intact.
 */
window.PORTFOLIO_CHALLENGES = [
  {
    id: "fizzbuzz",
    name: "FizzBuzz",
    oneLiner: "Open the JavaScript, ASP.NET Core MVC, and Blazor WebAssembly versions.",
    description:
      "FizzBuzz implemented three ways — JavaScript, ASP.NET Core MVC, and Blazor WebAssembly.",
    tech: ["JavaScript", "ASP.NET Core", "Blazor WASM"],
    image: "assets/fizzbuzz-logo.png",
    imageAlt: "FizzBuzz app logo with bubbles and the FizzBuzz wordmark",
    imageFit: "contain",
    versions: [
      {
        id: "fizzbuzz-js",
        name: "JavaScript",
        oneLiner: "FizzBuzz in the browser with JavaScript.",
        tech: ["JavaScript"],
        liveUrl: "https://justarunsthing-fizzbuzz.onrender.com/",
        githubUrl: "https://github.com/justarunsthing/FizzBuzz",
      },
      {
        id: "fizzbuzz-mvc",
        name: "ASP.NET Core MVC",
        oneLiner: "FizzBuzz as an ASP.NET Core MVC app.",
        tech: ["ASP.NET Core", "MVC"],
        liveUrl: "https://justarunsthing-fizzbuzz-mvc.onrender.com/",
        githubUrl: "https://github.com/justarunsthing/FizzBuzzMVC",
      },
      {
        id: "fizzbuzz-blazor",
        name: "Blazor WebAssembly",
        oneLiner: "FizzBuzz as a Blazor WebAssembly app.",
        tech: ["Blazor WASM", ".NET"],
        liveUrl: "https://justarunsthing-fizzbuzz-blazor.onrender.com/",
        githubUrl: "https://github.com/justarunsthing/FizzBuzzBlazor",
      },
    ],
  },
  {
    id: "loanshark",
    name: "LoanShark",
    oneLiner: "Open the JavaScript, ASP.NET Core MVC, and Blazor WebAssembly versions.",
    description:
      "LoanShark implemented three ways — JavaScript, ASP.NET Core MVC, and Blazor WebAssembly.",
    tech: ["JavaScript", "ASP.NET Core", "Blazor WASM"],
    image: "assets/loanshark-logo.png",
    imageAlt: "LoanShark app logo with a shark and the LoanShark wordmark",
    imageFit: "contain",
    versions: [
      {
        id: "loanshark-js",
        name: "JavaScript",
        oneLiner: "LoanShark in the browser with JavaScript.",
        tech: ["JavaScript"],
        liveUrl: "https://justarunsthing-loanshark.onrender.com",
        githubUrl: "https://github.com/justarunsthing/LoanShark",
      },
      {
        id: "loanshark-mvc",
        name: "ASP.NET Core MVC",
        oneLiner: "LoanShark as an ASP.NET Core MVC app.",
        tech: ["ASP.NET Core", "MVC"],
        liveUrl: "https://justarunsthing-loanshark-mvc.onrender.com",
        githubUrl: "https://github.com/justarunsthing/LoanSharkMVC",
      },
      {
        id: "loanshark-blazor",
        name: "Blazor WebAssembly",
        oneLiner: "LoanShark as a Blazor WebAssembly app.",
        tech: ["Blazor WASM", ".NET"],
        liveUrl: "https://justarunsthing-loanshark-blazor.onrender.com",
        githubUrl: "https://github.com/justarunsthing/LoanSharkBlazor",
      },
    ],
  },
];

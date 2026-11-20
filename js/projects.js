/**
 * Project data for the portfolio.
 * To add a project: append an object matching this shape, then refresh the page.
 * Required: id, name, oneLiner, description, highlights[], tech[], liveUrl, githubUrl
 * Optional: image (path under assets/), imageAlt
 */
window.PORTFOLIO_PROJECTS = [
  {
    id: "northlinedesk",
    name: "NorthlineDesk",
    oneLiner: "Strangler cutover: Web Forms desk stays, .NET 10 match service takes over via shadow → ticket → slot swap.",
    description:
      "A depot invoice-matching desk kept as .NET Framework Web Forms while the decision behind it moves to a .NET 10 match service on Azure UK South. Shadow compare, human ticket before promotion, Bicep + GitHub Actions slot swap, and an MCP/agent harness that cannot read approval or run SQL.",
    highlights: [
      "Live production match shows £612.00 approved and 6 unmatched after cutover",
      "ShadowGate blocks one-penny drift and unticketed disagreements",
      "Gatehouse fixtures reject shallow tests and out-of-bounds agent changes",
      "CI runs SQL cutover tests; promote requires a production reviewer",
    ],
    tech: [".NET 10", "Azure App Service", "Bicep", "SQL Server"],
    liveUrl: "https://nldesk-nar6kqrn.azurewebsites.net/Match.aspx?invoice=INV-1001",
    githubUrl: "https://github.com/justarunsthing/NorthlineDesk",
    image: "assets/northlinedesk.svg",
    imageAlt: "Abstract diagram suggesting a desk cutover with match and staging slots",
  },
  {
    id: "movieproblazor",
    name: "MovieProBlazor",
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
    imageAlt: "MovieProBlazor home hero with Now Playing, Popular, and Favourites",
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
];

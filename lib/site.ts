// Absolute site URL, used for metadata, the sitemap and robots.txt.
// On Vercel this is filled in automatically from the production domain;
// set NEXT_PUBLIC_SITE_URL to override it.
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

// Advertises the RSS feed to feed readers; include in each page's `alternates`
export const rssAlternate = {
  "application/rss+xml": [
    { url: "/feed.xml", title: "Nisarg Gandhi – Articles" },
  ],
};

export const siteTitle = "Nisarg Gandhi | Full Stack Developer";

// The experience page lives on the main site at /work
export const workPath = "/work";
export const workUrl = `${siteUrl}${workPath}`;

// Former home of the experience page; middleware.ts redirects it to /work
export const legacyWorkHost = "work.nisarg-gandhi.com";

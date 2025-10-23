/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.NEXT_PUBLIC_BASE_URL || "https://example.com",
  generateRobotsTxt: true,
  generateIndexSitemap: false,
  exclude: ["/booking/*", "/api/*"],
  robotsTxtOptions: {
    policies: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/booking/", "/api/"],
      },
    ],
  },
}

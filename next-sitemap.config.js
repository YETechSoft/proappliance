// next-sitemap.config.js

/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://www.proapplianceexpress.com',
  generateRobotsTxt: true,
  sitemapSize: 5000,
  transform: async (config, path) => ({
    loc: path,
    changefreq: config.changefreq,
    priority: path.startsWith('/services/') ? 0.8 : config.priority,
  }),
};

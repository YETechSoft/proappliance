// next-sitemap.config.js

/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://www.proapplianceexpress.com',
  generateRobotsTxt: true,
  sitemapSize: 5000,
  additionalPaths: async () => [
    { loc: '/services/refrigerator', changefreq: 'daily', priority: 0.8 },
    { loc: '/services/cooktop', changefreq: 'daily', priority: 0.8 },
    { loc: '/services/oven', changefreq: 'daily', priority: 0.8 },
    { loc: '/services/dishwasher', changefreq: 'daily', priority: 0.8 },
    { loc: '/services/microwave', changefreq: 'daily', priority: 0.8 },
    { loc: '/services/stove', changefreq: 'daily', priority: 0.8 },
    { loc: '/services/washer', changefreq: 'daily', priority: 0.8 },
    { loc: '/services/dryer', changefreq: 'daily', priority: 0.8 },
    { loc: '/services/ice-machine', changefreq: 'daily', priority: 0.8 },
    { loc: '/services/range', changefreq: 'daily', priority: 0.8 },
    { loc: '/services/wine-cooler', changefreq: 'daily', priority: 0.8 },
    { loc: '/services/freezer', changefreq: 'daily', priority: 0.8 },
    { loc: '/services/garbage-disposal', changefreq: 'daily', priority: 0.8 },
    { loc: '/services/vent-hood', changefreq: 'daily', priority: 0.8 },
    { loc: '/services/kitchen-exhaust-fan', changefreq: 'daily', priority: 0.8 },
    { loc: '/services/range-hood-fan', changefreq: 'daily', priority: 0.8 },
    { loc: '/services/downdraft', changefreq: 'daily', priority: 0.8 },
  ],
};

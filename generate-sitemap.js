
const { SitemapStream, streamToPromise } = require('sitemap');
const fs = require('fs');
const path = require('path');

const SITE_URL = 'https://www.ecovoltex.co.uk';

const links = [
  { url: '/', changefreq: 'weekly', priority: 1.0 },
  { url: '/about', changefreq: 'monthly', priority: 0.8 },
  { url: '/faq', changefreq: 'monthly', priority: 0.7 },
  { url: '/contact', changefreq: 'monthly', priority: 0.8 },
  { url: '/feedback', changefreq: 'monthly', priority: 0.5 },
  { url: '/areas-we-cover', changefreq: 'monthly', priority: 0.8 },

  // Booking
  { url: '/Book%20Now', changefreq: 'monthly', priority: 0.8 },

  // Services
  { url: '/services/Electrical-Installation-Maintenance', changefreq: 'monthly', priority: 0.9 },
  { url: '/services/Emergency-Electrical', changefreq: 'monthly', priority: 0.9 },
  { url: '/services/Emergency-Call-Out', changefreq: 'monthly', priority: 0.9 },
  { url: '/services/Emergency-Call-Out', changefreq: 'monthly', priority: 0.9 },
  { url: '/services/Fire-alarms', changefreq: 'monthly', priority: 0.8 },
  { url: '/services/CCTV', changefreq: 'monthly', priority: 0.8 },
  { url: '/services/PAT-testing', changefreq: 'monthly', priority: 0.8 },
  { url: '/services/EV-Charging', changefreq: 'monthly', priority: 0.8 },
  { url: '/services/Certificates', changefreq: 'monthly', priority: 0.8 },
  { url: '/services/IT-Digital-Services', changefreq: 'monthly', priority: 0.7 }
];

async function generateSitemap() {
  const sitemap = new SitemapStream({ hostname: SITE_URL });

  links.forEach(link => sitemap.write(link));
  sitemap.end();

  const data = await streamToPromise(sitemap);

  const outputPath = path.join(__dirname, 'public', 'sitemap.xml');

  fs.writeFileSync(outputPath, data);

  console.log(`Sitemap generated successfully: ${outputPath}`);
  console.log(`Total URLs: ${links.length}`);
}

generateSitemap().catch(error => {
  console.error('Sitemap generation failed:', error);
  process.exit(1);
});

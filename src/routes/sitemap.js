import express from 'express';
import Blog from '../models/Blog.js';

const router = express.Router();

router.get('/sitemap.xml', async (req, res) => {
  try {
    const baseUrl = 'https://khatushyamdhamchhutmalpur.com';
    const currentDate = new Date().toISOString().split('T')[0];

    // Core static routes
    const staticRoutes = [
      { url: '/', priority: '1.0', changefreq: 'daily' },
      { url: '/darshan', priority: '0.9', changefreq: 'daily' },
      { url: '/events', priority: '0.8', changefreq: 'weekly' },
      { url: '/donate', priority: '0.8', changefreq: 'monthly' },
      { url: '/blog', priority: '0.8', changefreq: 'daily' },
      { url: '/gallery', priority: '0.7', changefreq: 'weekly' },
      { url: '/founder', priority: '0.7', changefreq: 'monthly' },
      { url: '/committee', priority: '0.7', changefreq: 'monthly' },
      { url: '/contact', priority: '0.8', changefreq: 'monthly' },
      { url: '/donor-dashboard', priority: '0.5', changefreq: 'monthly' },
    ];

    // Fetch dynamic blog posts from MongoDB
    let blogs = [];
    try {
      blogs = await Blog.find({}, '_id updatedAt createdAt').lean();
    } catch (dbErr) {
      console.warn('Database error while fetching blogs for sitemap:', dbErr.message);
    }

    let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
    xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;

    // Append static routes
    staticRoutes.forEach(route => {
      xml += `  <url>\n`;
      xml += `    <loc>${baseUrl}${route.url}</loc>\n`;
      xml += `    <lastmod>${currentDate}</lastmod>\n`;
      xml += `    <changefreq>${route.changefreq}</changefreq>\n`;
      xml += `    <priority>${route.priority}</priority>\n`;
      xml += `  </url>\n`;
    });

    // Append dynamic blog post routes
    blogs.forEach(blog => {
      const blogDate = blog.updatedAt 
        ? new Date(blog.updatedAt).toISOString().split('T')[0] 
        : currentDate;
      xml += `  <url>\n`;
      xml += `    <loc>${baseUrl}/blog/${blog._id}</loc>\n`;
      xml += `    <lastmod>${blogDate}</lastmod>\n`;
      xml += `    <changefreq>weekly</changefreq>\n`;
      xml += `    <priority>0.7</priority>\n`;
      xml += `  </url>\n`;
    });

    xml += `</urlset>`;

    res.header('Content-Type', 'application/xml');
    res.send(xml);
  } catch (err) {
    console.error('Error generating dynamic sitemap:', err);
    res.status(500).end();
  }
});

export default router;

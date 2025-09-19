const fs = require('fs')
const path = require('path')

module.exports = function (req, res, next) {
  if (req.url === '/sitemap.xml') {
    const sitemapPath = path.resolve(__dirname, '../static/sitemap.xml')
    try {
      if (fs.existsSync(sitemapPath)) {
        const content = fs.readFileSync(sitemapPath, 'utf8')
        res.setHeader('Content-Type', 'application/xml')
        res.end(content)
        return
      }
    } catch (err) {
      console.error('Error serving sitemap.xml:', err)
    }
  }
  
  if (req.url === '/robots.txt') {
    const robotsPath = path.resolve(__dirname, '../static/robots.txt')
    try {
      if (fs.existsSync(robotsPath)) {
        const content = fs.readFileSync(robotsPath, 'utf8')
        res.setHeader('Content-Type', 'text/plain')
        res.end(content)
        return
      }
    } catch (err) {
      console.error('Error serving robots.txt:', err)
    }
  }
  
  next()
}
// Middleware to serve static files like sitemap.xml and robots.txt
import { readFileSync } from 'fs'
import { resolve } from 'path'

export default function (req, res, next) {
  if (req.url === '/sitemap.xml') {
    try {
      const sitemap = readFileSync(resolve('./static/sitemap.xml'), 'utf8')
      res.setHeader('Content-Type', 'application/xml; charset=utf-8')
      res.end(sitemap)
      return
    } catch (error) {
      console.error('Error serving sitemap.xml:', error)
    }
  }
  
  if (req.url === '/robots.txt') {
    try {
      const robots = readFileSync(resolve('./static/robots.txt'), 'utf8')
      res.setHeader('Content-Type', 'text/plain; charset=utf-8')
      res.end(robots)
      return
    } catch (error) {
      console.error('Error serving robots.txt:', error)
    }
  }
  
  next()
}
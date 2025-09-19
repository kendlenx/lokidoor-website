const fs = require('fs');
const path = require('path');

// Static files that need to be copied to dist
const staticFiles = ['sitemap.xml', 'robots.txt', '_redirects'];

const sourceDir = path.resolve(__dirname, '../static');
const distDir = path.resolve(__dirname, '../dist');

console.log('Copying static files to dist...');

// Ensure dist directory exists
if (!fs.existsSync(distDir)) {
  console.error('Error: dist directory does not exist. Run npm run generate first.');
  process.exit(1);
}

// Copy each static file
staticFiles.forEach(file => {
  const sourcePath = path.join(sourceDir, file);
  const destPath = path.join(distDir, file);
  
  if (fs.existsSync(sourcePath)) {
    try {
      fs.copyFileSync(sourcePath, destPath);
      console.log(`✓ Copied ${file}`);
    } catch (error) {
      console.error(`✗ Failed to copy ${file}:`, error.message);
      process.exit(1);
    }
  } else {
    console.warn(`⚠ Warning: ${file} not found in static directory`);
  }
});

console.log('Static files copy completed!');
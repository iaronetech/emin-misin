import fs from 'node:fs';
import path from 'node:path';
import { privacyPage } from './privacy-page.mjs';

/**
 * Post-export script for Netlify Drop & static hosting compatibility:
 * Netlify Drop silently skips any folder named "node_modules" during browser upload,
 * which causes Expo's bundled fonts (/assets/node_modules/@expo-google-fonts/... and Ionicons)
 * to 404. Moving dist/assets/node_modules -> dist/assets/pkg and rewriting bundle URLs
 * ensures 100% of fonts and vector icons upload cleanly everywhere.
 */
const distDir = path.resolve(process.cwd(), 'dist');
const oldAssetsDir = path.join(distDir, 'assets', 'node_modules');
const newAssetsDir = path.join(distDir, 'assets', 'pkg');

if (fs.existsSync(oldAssetsDir)) {
  if (fs.existsSync(newAssetsDir)) {
    fs.rmSync(newAssetsDir, { recursive: true, force: true });
  }
  fs.renameSync(oldAssetsDir, newAssetsDir);
  console.log('Moved dist/assets/node_modules -> dist/assets/pkg');
}

function rewriteFilesRecursively(dir) {
  if (!fs.existsSync(dir)) return 0;
  let updatedCount = 0;

  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      updatedCount += rewriteFilesRecursively(fullPath);
    } else if (/\.(js|html|css|json)$/i.test(entry.name)) {
      const content = fs.readFileSync(fullPath, 'utf8');
      if (content.includes('/assets/node_modules/')) {
        const replaced = content.replaceAll('/assets/node_modules/', '/assets/pkg/');
        fs.writeFileSync(fullPath, replaced, 'utf8');
        updatedCount += 1;
      }
    }
  }
  return updatedCount;
}

const rewritten = rewriteFilesRecursively(distDir);
console.log(`Rewrote /assets/node_modules/ -> /assets/pkg/ in ${rewritten} bundle file(s).`);

// Ensure SPA _redirects file is always present inside dist/
const redirectsPath = path.join(distDir, '_redirects');
if (!fs.existsSync(redirectsPath)) {
  fs.writeFileSync(redirectsPath, '/* /index.html 200\n', 'utf8');
  console.log('Created dist/_redirects');
}

fs.writeFileSync(path.join(distDir, 'gizlilik.html'), privacyPage(), 'utf8');

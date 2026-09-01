import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Serve static assets from root with appropriate caching
app.use(express.static(__dirname, {
  extensions: ['html', 'js', 'css', 'json', 'svg', 'png', 'jpg'],
  index: ['index.html']
}));

// Ensure sub-directories are served explicitly
app.use('/data', express.static(path.join(__dirname, 'data')));
app.use('/components', express.static(path.join(__dirname, 'components')));
app.use('/css', express.static(path.join(__dirname, 'css')));
app.use('/assets', express.static(path.join(__dirname, 'assets')));
app.use('/js', express.static(path.join(__dirname, 'js')));
app.use('/js/data', express.static(path.join(__dirname, 'data')));
app.use('/js/components', express.static(path.join(__dirname, 'components')));

// SPA fallback: return index.html only for page navigation, not for missing static assets
app.get('*', (req, res) => {
  // If requesting a file with an extension (e.g. .js, .css, .json, .map, .png, etc.), return 404
  if (path.extname(req.path)) {
    return res.status(404).send('Asset not found');
  }
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`ReserveHub server running at http://0.0.0.0:${PORT}`);
});

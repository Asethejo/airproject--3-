const fs = require('fs');
const file = 'src/index.css';
let content = fs.readFileSync(file, 'utf8');

// Remove :root
content = content.replace(/:root\s*\{[^}]*\}/, '');

// Update body
content = content.replace(/body\s*\{[^}]*\}/, `body {
  background-color: var(--bg-primary);
  color: var(--text-primary);
  font-family: 'Plus Jakarta Sans', 'Outfit', sans-serif;
  overflow-x: hidden;
  min-height: 100vh;
  background-image: var(--bg-gradient);
  background-attachment: fixed;
  transition: background-color 0.3s ease, color 0.3s ease;
}`);

// Update .glass-card
content = content.replace(/\.glass-card\s*\{[^}]*\}/, `.glass-card {
  background: var(--card-bg);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid var(--card-border);
  border-radius: 18px;
  box-shadow: var(--card-shadow);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}`);

// Update .glass-card:hover
content = content.replace(/\.glass-card:hover\s*\{[^}]*\}/, `.glass-card:hover {
  border-color: var(--card-border-hover);
  box-shadow: var(--card-shadow-hover);
}`);

// Update .leaflet-tile-container
content = content.replace(/\.leaflet-tile-container\s*\{[^}]*\}/, `.leaflet-tile-container {
  filter: var(--map-filter);
  transition: filter 0.3s ease;
}`);

fs.writeFileSync(file, content);

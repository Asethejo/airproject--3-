const fs = require('fs');
const file = 'src/components/MapView.jsx';
let content = fs.readFileSync(file, 'utf8');

content = content.replace("import { useTranslation } from 'react-i18next';", 
`import { useTranslation } from 'react-i18next';
import { useAppTheme } from '../theme';`);

content = content.replace("const { t } = useTranslation();",
`const { t } = useTranslation();
  const { actualMode } = useAppTheme();
  const tileLayerRef = useRef(null);`);

content = content.replace(/const baseTile = L\.tileLayer\('https:\/\/{s}\.basemaps\.cartocdn\.com\/dark_nolabels\/{z}\/{x}\/{y}{r}\.png', \{[^}]*\}\)\.addTo\(map\);/,
`const initialUrl = actualMode === 'light' ? 'https://{s}.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}{r}.png' : 'https://{s}.basemaps.cartocdn.com/dark_nolabels/{z}/{x}/{y}{r}.png';
    const baseTile = L.tileLayer(initialUrl, {
      maxZoom: 20,
      subdomains: 'abcd'
    }).addTo(map);
    tileLayerRef.current = baseTile;`);

content = content.replace(/color: '#ffffff', \/\/ White stroke outline\s*weight: 1\.5,\s*fillColor: '#0c0d21', \/\/ Dark background matching dashboard/,
`color: actualMode === 'light' ? '#333333' : '#ffffff', // Stroke outline
            weight: 1.5,
            fillColor: actualMode === 'light' ? '#e2e8f0' : '#0c0d21', // Background matching dashboard`);

content = content.replace(/mouseover: \(e\) => \{\s*const l = e\.target;\s*l\.setStyle\(\{\s*color: '#ffffff',\s*fillColor: '#1a1c29',\s*fillOpacity: 0\.45\s*\}\);\s*\},\s*mouseout: \(e\) => \{\s*const l = e\.target;\s*l\.setStyle\(\{\s*color: '#ffffff',\s*fillColor: '#0c0d21',\s*fillOpacity: 0\.35\s*\}\);\s*\}/,
`mouseover: (e) => {
                const l = e.target;
                l.setStyle({
                  color: actualMode === 'light' ? '#111827' : '#ffffff',
                  fillColor: actualMode === 'light' ? '#cbd5e1' : '#1a1c29',
                  fillOpacity: 0.45
                });
              },
              mouseout: (e) => {
                const l = e.target;
                l.setStyle({
                  color: actualMode === 'light' ? '#333333' : '#ffffff',
                  fillColor: actualMode === 'light' ? '#e2e8f0' : '#0c0d21',
                  fillOpacity: 0.35
                });
              }`);

content = content.replace(/color: '#ffffff',\s*fillColor: '#050714',/,
`color: actualMode === 'light' ? '#333333' : '#ffffff',
          fillColor: actualMode === 'light' ? '#e2e8f0' : '#050714',`);

// Add useEffect to respond to theme changes
content = content.replace("return () => {",
`useEffect(() => {
    if (tileLayerRef.current) {
      tileLayerRef.current.setUrl(\`https://{s}.basemaps.cartocdn.com/\${actualMode === 'light' ? 'light' : 'dark'}_nolabels/{z}/{x}/{y}{r}.png\`);
    }
    if (geoJsonLayerRef.current) {
      geoJsonLayerRef.current.setStyle({
        color: actualMode === 'light' ? '#333333' : '#ffffff',
        fillColor: actualMode === 'light' ? '#e2e8f0' : '#0c0d21',
      });
    }
  }, [actualMode]);

    return () => {`);

// Ensure dependencies of mount useEffect don't include actualMode to prevent infinite re-mounting map
content = content.replace("}, []);\n\n  // 6. Draw / Update Markers dynamically", "}, []); // eslint-disable-line react-hooks/exhaustive-deps\n\n  // 6. Draw / Update Markers dynamically");

fs.writeFileSync(file, content);

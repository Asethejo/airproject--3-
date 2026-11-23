const fs = require('fs');

const updateChart = (file) => {
  if (!fs.existsSync(file)) return;
  let content = fs.readFileSync(file, 'utf8');

  if (!content.includes('useAppTheme')) {
    content = content.replace(/import { ([^}]*) } from 'recharts';/, "import { $1 } from 'recharts';\nimport { useAppTheme } from '../../theme';");
    // Some charts might not use recharts on line 1, but they do have it.
    // Let's just do a generic replace
    if (!content.includes('useAppTheme')) {
        content = content.replace("import React from 'react';", "import React from 'react';\nimport { useAppTheme } from '../../theme';");
    }
  }

  // Inject hook
  content = content.replace(/(const \w+ = \([^)]*\) => \{)\s*if \(loading\)/, "$1\n  const { actualMode } = useAppTheme();\n  if (loading)");

  // Replace wrapper class
  content = content.replace(/className="bg-gray-800 bg-opacity-40 backdrop-blur-md rounded-2xl border border-gray-700\/50 p-6 shadow-\[0_8px_30px_rgb\(0,0,0,0\.12\)\] hover:border-[a-z]+-500\/30 transition-colors duration-300"/g, 'className="glass-card" style={{ padding: "24px" }}');

  // Replace hardcoded tooltip bg
  content = content.replace(/className="bg-gray-900\/90 backdrop-blur border border-(?:blue|purple)-500\/30 p-3 rounded-lg shadow-xl"/g, 'className="backdrop-blur border p-3 rounded-lg shadow-xl" style={{ background: actualMode === "light" ? "rgba(255, 255, 255, 0.95)" : "rgba(17, 24, 39, 0.9)", borderColor: actualMode === "light" ? "rgba(124, 58, 237, 0.3)" : "rgba(168, 85, 247, 0.3)" }}');

  // Replace text colors
  content = content.replace(/className="text-gray-300/g, 'className="text-sm" style={{ color: actualMode === "light" ? "#374151" : "#d1d5db" }}');
  content = content.replace(/className="text-white font-bold/g, 'className="font-bold" style={{ color: actualMode === "light" ? "#111827" : "#ffffff" }}');
  content = content.replace(/className="text-white font-semibold/g, 'className="font-semibold" style={{ color: "var(--text-primary)" }}');

  // Update Axis colors
  content = content.replace(/stroke="#374151"/g, 'stroke={actualMode === "light" ? "#e2e8f0" : "#374151"}');
  content = content.replace(/stroke="#9ca3af"/g, 'stroke={actualMode === "light" ? "#6b7280" : "#9ca3af"}');

  fs.writeFileSync(file, content);
};

updateChart('src/components/analytics/AQIHistoryChart.jsx');
updateChart('src/components/analytics/PollutantChart.jsx');

// ForecastPanel.jsx is a bit different
let forecastFile = 'src/components/ForecastPanel.jsx';
if (fs.existsSync(forecastFile)) {
  let content = fs.readFileSync(forecastFile, 'utf8');
  if (!content.includes('useAppTheme')) {
    content = content.replace("import React from 'react';", "import React from 'react';\nimport { useAppTheme } from '../theme';");
  }
  content = content.replace(/(export default function ForecastPanel\(\{[^}]*\}\) \{)\s*const \{ t \}/, "$1\n  const { t } = useTranslation();\n  const { actualMode } = useAppTheme();");
  
  // CustomTooltip in ForecastPanel
  content = content.replace(/const CustomTooltip = \(\{[^}]*\}\) => \{/, "const CustomTooltip = ({ active, payload, label, actualMode }) => {");
  
  // Update CustomTooltip usage
  content = content.replace(/content=\{<CustomTooltip \/>\}/, "content={<CustomTooltip actualMode={actualMode} />}");

  // Fix tooltip styles
  content = content.replace(/className="bg-gray-900\/90 backdrop-blur border border-cyan-500\/30 p-3 rounded-xl shadow-2xl"/, 'className="backdrop-blur border p-3 rounded-xl shadow-2xl" style={{ background: actualMode === "light" ? "rgba(255, 255, 255, 0.95)" : "rgba(17, 24, 39, 0.9)", borderColor: actualMode === "light" ? "rgba(124, 58, 237, 0.3)" : "rgba(6, 182, 212, 0.3)" }}');
  
  content = content.replace(/className="text-gray-300 text-sm mb-2 font-medium"/, 'className="text-sm mb-2 font-medium" style={{ color: actualMode === "light" ? "#374151" : "#d1d5db" }}');

  // Fix axis
  content = content.replace(/stroke="#374151"/g, 'stroke={actualMode === "light" ? "#e2e8f0" : "#374151"}');
  content = content.replace(/stroke="#9ca3af"/g, 'stroke={actualMode === "light" ? "#6b7280" : "#9ca3af"}');

  fs.writeFileSync(forecastFile, content);
}

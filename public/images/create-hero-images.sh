#!/bin/bash

# Hero images as SVG placeholders
cat > hero-about.jpg << 'EOF'
<svg width="1200" height="400" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#1a1a1a;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#4a4a4a;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="1200" height="400" fill="url(#grad1)"/>
  <circle cx="200" cy="200" r="80" fill="white" opacity="0.1"/>
  <circle cx="1000" cy="300" r="60" fill="white" opacity="0.1"/>
  <text x="600" y="220" text-anchor="middle" font-family="Arial" font-size="48" fill="white" opacity="0.8">О нама</text>
</svg>
EOF

cat > hero-suppliers.jpg << 'EOF'
<svg width="1200" height="400" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#2a2a2a;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#5a5a5a;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="1200" height="400" fill="url(#grad2)"/>
  <rect x="100" y="100" width="200" height="200" fill="white" opacity="0.1" rx="10"/>
  <rect x="900" y="150" width="150" height="150" fill="white" opacity="0.1" rx="10"/>
  <text x="600" y="220" text-anchor="middle" font-family="Arial" font-size="42" fill="white" opacity="0.8">Добављачи</text>
</svg>
EOF

cat > hero-careers.jpg << 'EOF'
<svg width="1200" height="400" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="grad3" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#3a3a3a;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#6a6a6a;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="1200" height="400" fill="url(#grad3)"/>
  <circle cx="300" cy="250" r="70" fill="white" opacity="0.1"/>
  <circle cx="900" cy="150" r="90" fill="white" opacity="0.1"/>
  <text x="600" y="220" text-anchor="middle" font-family="Arial" font-size="48" fill="white" opacity="0.8">Каријера</text>
</svg>
EOF

cat > hero-contact.jpg << 'EOF'
<svg width="1200" height="400" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="grad4" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#4a4a4a;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#7a7a7a;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="1200" height="400" fill="url(#grad4)"/>
  <circle cx="600" cy="200" r="100" fill="white" opacity="0.1"/>
  <text x="600" y="220" text-anchor="middle" font-family="Arial" font-size="48" fill="white" opacity="0.8">Контакт</text>
</svg>
EOF

echo "Hero images created"

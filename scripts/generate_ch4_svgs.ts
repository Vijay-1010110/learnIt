import fs from 'fs';
import path from 'path';

const outDir = path.join(process.cwd(), 'public', 'assets', 'images', 'ch4_algebra');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

// Common styles
const styles = `
  <defs>
    <linearGradient id="boxGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#4B5563" />
      <stop offset="100%" stop-color="#374151" />
    </linearGradient>
    <linearGradient id="redGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#EF4444" />
      <stop offset="100%" stop-color="#B91C1C" />
    </linearGradient>
    <linearGradient id="blueGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#3B82F6" />
      <stop offset="100%" stop-color="#1D4ED8" />
    </linearGradient>
    <linearGradient id="greenGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#10B981" />
      <stop offset="100%" stop-color="#047857" />
    </linearGradient>
    <linearGradient id="yellowGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#FBBF24" />
      <stop offset="100%" stop-color="#D97706" />
    </linearGradient>
    <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="5" result="blur" />
      <feComposite in="SourceGraphic" in2="blur" operator="over" />
    </filter>
  </defs>
`;

const svgs: Record<string, string> = {
  'ch4_l1_s1_box_blocks.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 400" width="100%" height="100%">
    ${styles}
    <!-- Box for 'x' -->
    <rect x="250" y="150" width="120" height="120" rx="10" fill="url(#boxGrad)" stroke="#6B7280" stroke-width="4"/>
    <text x="310" y="225" font-family="monospace" font-size="60" fill="white" font-weight="bold" text-anchor="middle">x</text>
    <text x="310" y="320" font-family="sans-serif" font-size="30" fill="#9CA3AF" text-anchor="middle">Variable</text>
    <!-- Plus -->
    <text x="430" y="225" font-family="sans-serif" font-size="60" fill="white" font-weight="bold" text-anchor="middle">+</text>
    <!-- 3 Unit Blocks -->
    <rect x="480" y="220" width="40" height="40" rx="5" fill="url(#yellowGrad)"/>
    <rect x="540" y="220" width="40" height="40" rx="5" fill="url(#yellowGrad)"/>
    <rect x="600" y="220" width="40" height="40" rx="5" fill="url(#yellowGrad)"/>
    <text x="560" y="320" font-family="sans-serif" font-size="30" fill="#9CA3AF" text-anchor="middle">Constant (3)</text>
    <!-- Expression -->
    <text x="400" y="80" font-family="monospace" font-size="50" fill="#60A5FA" font-weight="bold" text-anchor="middle">x + 3</text>
  </svg>`,

  'ch4_l1_s2_like_terms.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 400" width="100%" height="100%">
    ${styles}
    <text x="400" y="80" font-family="monospace" font-size="50" fill="#FCA5A5" font-weight="bold" text-anchor="middle">2x + 3x</text>
    <!-- 2x -->
    <rect x="220" y="150" width="60" height="120" rx="8" fill="url(#redGrad)"/>
    <rect x="300" y="150" width="60" height="120" rx="8" fill="url(#redGrad)"/>
    <text x="290" y="320" font-family="sans-serif" font-size="30" fill="white" font-weight="bold" text-anchor="middle">2x</text>
    
    <!-- Plus -->
    <text x="400" y="225" font-family="sans-serif" font-size="60" fill="white" font-weight="bold" text-anchor="middle">+</text>
    
    <!-- 3x -->
    <rect x="440" y="150" width="60" height="120" rx="8" fill="url(#redGrad)"/>
    <rect x="520" y="150" width="60" height="120" rx="8" fill="url(#redGrad)"/>
    <rect x="600" y="150" width="60" height="120" rx="8" fill="url(#redGrad)"/>
    <text x="550" y="320" font-family="sans-serif" font-size="30" fill="white" font-weight="bold" text-anchor="middle">3x</text>
  </svg>`,

  'ch4_l1_s3_combine_terms.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 400" width="100%" height="100%">
    ${styles}
    <text x="400" y="80" font-family="monospace" font-size="50" fill="#FCA5A5" font-weight="bold" text-anchor="middle">2x + 3x = 5x</text>
    <!-- Combined Group -->
    <rect x="200" y="150" width="60" height="120" rx="8" fill="url(#redGrad)"/>
    <rect x="280" y="150" width="60" height="120" rx="8" fill="url(#redGrad)"/>
    <rect x="360" y="150" width="60" height="120" rx="8" fill="url(#redGrad)"/>
    <rect x="440" y="150" width="60" height="120" rx="8" fill="url(#redGrad)"/>
    <rect x="520" y="150" width="60" height="120" rx="8" fill="url(#redGrad)"/>
    
    <!-- Motion lines converging -->
    <path d="M 120 210 Q 160 210 180 210" stroke="white" stroke-width="4" stroke-dasharray="8,8" fill="none" opacity="0.5"/>
    <path d="M 660 210 Q 620 210 600 210" stroke="white" stroke-width="4" stroke-dasharray="8,8" fill="none" opacity="0.5"/>
    
    <text x="390" y="320" font-family="sans-serif" font-size="30" fill="white" font-weight="bold" text-anchor="middle">5x</text>
  </svg>`,

  'ch4_l1_s4_non_like_terms.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 400" width="100%" height="100%">
    ${styles}
    <text x="400" y="80" font-family="monospace" font-size="40" fill="#9CA3AF" font-weight="bold" text-anchor="middle">3x + 2y cannot be combined</text>
    <!-- 3x Red Rectangles -->
    <rect x="220" y="150" width="60" height="120" rx="8" fill="url(#redGrad)"/>
    <rect x="300" y="150" width="60" height="120" rx="8" fill="url(#redGrad)"/>
    <rect x="380" y="150" width="60" height="120" rx="8" fill="url(#redGrad)"/>
    
    <!-- Bounce effect lines -->
    <path d="M 460 170 L 480 150" stroke="#EF4444" stroke-width="4" fill="none"/>
    <path d="M 460 210 L 490 210" stroke="#EF4444" stroke-width="4" fill="none"/>
    <path d="M 460 250 L 480 270" stroke="#EF4444" stroke-width="4" fill="none"/>
    
    <!-- 2y Blue Squares -->
    <rect x="520" y="150" width="80" height="80" rx="8" fill="url(#blueGrad)"/>
    <rect x="620" y="150" width="80" height="80" rx="8" fill="url(#blueGrad)"/>
    
    <text x="330" y="320" font-family="sans-serif" font-size="30" fill="#FCA5A5" font-weight="bold" text-anchor="middle">3x</text>
    <text x="610" y="320" font-family="sans-serif" font-size="30" fill="#93C5FD" font-weight="bold" text-anchor="middle">2y</text>
  </svg>`,

  'ch4_l2_s1_groups.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 400" width="100%" height="100%">
    ${styles}
    <text x="400" y="80" font-family="monospace" font-size="50" fill="white" font-weight="bold" text-anchor="middle">3(r + 4u)</text>
    <!-- Group 1 -->
    <rect x="150" y="120" width="120" height="150" rx="10" fill="none" stroke="#6B7280" stroke-width="3" stroke-dasharray="5,5"/>
    <rect x="170" y="140" width="30" height="100" rx="4" fill="url(#redGrad)"/>
    <rect x="220" y="140" width="20" height="20" rx="4" fill="url(#yellowGrad)"/>
    <rect x="220" y="170" width="20" height="20" rx="4" fill="url(#yellowGrad)"/>
    <rect x="220" y="200" width="20" height="20" rx="4" fill="url(#yellowGrad)"/>
    <rect x="220" y="230" width="20" height="20" rx="4" fill="url(#yellowGrad)"/>
    <text x="210" y="310" font-family="sans-serif" font-size="20" fill="#D1D5DB" text-anchor="middle">r + 4u</text>

    <!-- Group 2 -->
    <rect x="340" y="120" width="120" height="150" rx="10" fill="none" stroke="#6B7280" stroke-width="3" stroke-dasharray="5,5"/>
    <rect x="360" y="140" width="30" height="100" rx="4" fill="url(#redGrad)"/>
    <rect x="410" y="140" width="20" height="20" rx="4" fill="url(#yellowGrad)"/>
    <rect x="410" y="170" width="20" height="20" rx="4" fill="url(#yellowGrad)"/>
    <rect x="410" y="200" width="20" height="20" rx="4" fill="url(#yellowGrad)"/>
    <rect x="410" y="230" width="20" height="20" rx="4" fill="url(#yellowGrad)"/>
    <text x="400" y="310" font-family="sans-serif" font-size="20" fill="#D1D5DB" text-anchor="middle">r + 4u</text>

    <!-- Group 3 -->
    <rect x="530" y="120" width="120" height="150" rx="10" fill="none" stroke="#6B7280" stroke-width="3" stroke-dasharray="5,5"/>
    <rect x="550" y="140" width="30" height="100" rx="4" fill="url(#redGrad)"/>
    <rect x="600" y="140" width="20" height="20" rx="4" fill="url(#yellowGrad)"/>
    <rect x="600" y="170" width="20" height="20" rx="4" fill="url(#yellowGrad)"/>
    <rect x="600" y="200" width="20" height="20" rx="4" fill="url(#yellowGrad)"/>
    <rect x="600" y="230" width="20" height="20" rx="4" fill="url(#yellowGrad)"/>
    <text x="590" y="310" font-family="sans-serif" font-size="20" fill="#D1D5DB" text-anchor="middle">r + 4u</text>
  </svg>`,

  'ch4_l2_s2_distribute_arcs.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 400" width="100%" height="100%">
    ${styles}
    <text x="400" y="180" font-family="monospace" font-size="80" fill="white" font-weight="bold" text-anchor="middle">
      <tspan fill="#60A5FA">3</tspan>(<tspan fill="#FCA5A5">r</tspan> + <tspan fill="#FDE047">4u</tspan>)
    </text>
    
    <!-- Arcs -->
    <path d="M 330 110 Q 380 50 420 110" fill="none" stroke="#60A5FA" stroke-width="6" stroke-linecap="round"/>
    <polygon points="410,105 425,115 425,95" fill="#60A5FA" transform="rotate(25, 420, 110)" />
    
    <path d="M 320 100 Q 420 0 520 110" fill="none" stroke="#60A5FA" stroke-width="6" stroke-linecap="round"/>
    <polygon points="510,105 525,115 525,95" fill="#60A5FA" transform="rotate(35, 520, 110)" />
    
    <text x="400" y="280" font-family="sans-serif" font-size="30" fill="#9CA3AF" text-anchor="middle">Distribute the multiplier</text>
  </svg>`,

  'ch4_l2_s3_distribute_result.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 400" width="100%" height="100%">
    ${styles}
    <text x="400" y="80" font-family="monospace" font-size="50" fill="white" font-weight="bold" text-anchor="middle">3r + 12u</text>
    
    <!-- 3r grouped -->
    <rect x="250" y="130" width="40" height="120" rx="4" fill="url(#redGrad)"/>
    <rect x="300" y="130" width="40" height="120" rx="4" fill="url(#redGrad)"/>
    <rect x="350" y="130" width="40" height="120" rx="4" fill="url(#redGrad)"/>
    
    <!-- Plus -->
    <text x="420" y="200" font-family="sans-serif" font-size="60" fill="white" font-weight="bold" text-anchor="middle">+</text>

    <!-- 12u grouped -->
    <g transform="translate(470, 140)">
      <rect x="0" y="0" width="20" height="20" rx="4" fill="url(#yellowGrad)"/><rect x="30" y="0" width="20" height="20" rx="4" fill="url(#yellowGrad)"/><rect x="60" y="0" width="20" height="20" rx="4" fill="url(#yellowGrad)"/><rect x="90" y="0" width="20" height="20" rx="4" fill="url(#yellowGrad)"/>
      <rect x="0" y="30" width="20" height="20" rx="4" fill="url(#yellowGrad)"/><rect x="30" y="30" width="20" height="20" rx="4" fill="url(#yellowGrad)"/><rect x="60" y="30" width="20" height="20" rx="4" fill="url(#yellowGrad)"/><rect x="90" y="30" width="20" height="20" rx="4" fill="url(#yellowGrad)"/>
      <rect x="0" y="60" width="20" height="20" rx="4" fill="url(#yellowGrad)"/><rect x="30" y="60" width="20" height="20" rx="4" fill="url(#yellowGrad)"/><rect x="60" y="60" width="20" height="20" rx="4" fill="url(#yellowGrad)"/><rect x="90" y="60" width="20" height="20" rx="4" fill="url(#yellowGrad)"/>
    </g>
  </svg>`,

  'ch4_l3_s1_messy_pile.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 400" width="100%" height="100%">
    ${styles}
    <text x="400" y="60" font-family="monospace" font-size="40" fill="white" font-weight="bold" text-anchor="middle">Can we group these equally?</text>
    <g transform="translate(300, 120)">
      <!-- Scatter 6 Rectangles -->
      <rect x="10" y="20" width="30" height="80" rx="4" fill="url(#redGrad)" transform="rotate(15)"/>
      <rect x="80" y="150" width="30" height="80" rx="4" fill="url(#redGrad)" transform="rotate(-10)"/>
      <rect x="-50" y="80" width="30" height="80" rx="4" fill="url(#redGrad)" transform="rotate(45)"/>
      <rect x="120" y="30" width="30" height="80" rx="4" fill="url(#redGrad)" transform="rotate(-30)"/>
      <rect x="180" y="100" width="30" height="80" rx="4" fill="url(#redGrad)" transform="rotate(5)"/>
      <rect x="30" y="180" width="30" height="80" rx="4" fill="url(#redGrad)" transform="rotate(75)"/>
      
      <!-- Scatter 12 Unit Squares -->
      <rect x="150" y="180" width="20" height="20" rx="4" fill="url(#yellowGrad)"/>
      <rect x="200" y="40" width="20" height="20" rx="4" fill="url(#yellowGrad)"/>
      <rect x="0" y="140" width="20" height="20" rx="4" fill="url(#yellowGrad)"/>
      <rect x="60" y="80" width="20" height="20" rx="4" fill="url(#yellowGrad)"/>
      <rect x="100" y="20" width="20" height="20" rx="4" fill="url(#yellowGrad)"/>
      <rect x="220" y="130" width="20" height="20" rx="4" fill="url(#yellowGrad)"/>
      <rect x="-20" y="200" width="20" height="20" rx="4" fill="url(#yellowGrad)"/>
      <rect x="80" y="110" width="20" height="20" rx="4" fill="url(#yellowGrad)"/>
      <rect x="160" y="100" width="20" height="20" rx="4" fill="url(#yellowGrad)"/>
      <rect x="240" y="70" width="20" height="20" rx="4" fill="url(#yellowGrad)"/>
      <rect x="20" y="10" width="20" height="20" rx="4" fill="url(#yellowGrad)"/>
      <rect x="110" y="210" width="20" height="20" rx="4" fill="url(#yellowGrad)"/>
    </g>
  </svg>`,

  'ch4_l3_s2_gcf.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 400" width="100%" height="100%">
    ${styles}
    <text x="400" y="80" font-family="monospace" font-size="50" fill="white" font-weight="bold" text-anchor="middle">GCF(6, 12)</text>
    
    <text x="250" y="160" font-family="sans-serif" font-size="40" fill="#FCA5A5" text-anchor="end">6</text>
    <text x="280" y="160" font-family="sans-serif" font-size="40" fill="white" text-anchor="start">divisible by 1, 2, 3, <tspan fill="#10B981" font-weight="bold" filter="url(#glow)">6</tspan></text>
    
    <text x="250" y="240" font-family="sans-serif" font-size="40" fill="#FDE047" text-anchor="end">12</text>
    <text x="280" y="240" font-family="sans-serif" font-size="40" fill="white" text-anchor="start">divisible by 1, 2, 3, 4, <tspan fill="#10B981" font-weight="bold" filter="url(#glow)">6</tspan>, 12</text>
    
    <text x="400" y="340" font-family="monospace" font-size="40" fill="#10B981" font-weight="bold" text-anchor="middle">Greatest Common Factor = 6</text>
  </svg>`,

  'ch4_l3_s3_factored.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 400" width="100%" height="100%">
    ${styles}
    <text x="400" y="60" font-family="monospace" font-size="40" fill="white" font-weight="bold" text-anchor="middle">6(x + 2)</text>
    <g transform="translate(100, 100)">
      <!-- 6 Boxes -->
      ${[0, 1, 2].map(row => 
        [0, 1].map(col => `
          <rect x="${col * 300}" y="${row * 90}" width="250" height="70" rx="8" fill="none" stroke="#6B7280" stroke-width="3" stroke-dasharray="4,4"/>
          <rect x="${col * 300 + 40}" y="${row * 90 + 10}" width="100" height="50" rx="4" fill="url(#redGrad)"/>
          <rect x="${col * 300 + 160}" y="${row * 90 + 10}" width="30" height="30" rx="4" fill="url(#yellowGrad)"/>
          <rect x="${col * 300 + 200}" y="${row * 90 + 10}" width="30" height="30" rx="4" fill="url(#yellowGrad)"/>
        `).join('')
      ).join('')}
    </g>
  </svg>`,

  'ch4_l4_s1_polynomial_blocks.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 400" width="100%" height="100%">
    ${styles}
    <text x="400" y="60" font-family="monospace" font-size="40" fill="white" font-weight="bold" text-anchor="middle">Polynomial Blocks</text>
    
    <rect x="150" y="150" width="120" height="120" rx="8" fill="url(#blueGrad)"/>
    <text x="210" y="225" font-family="monospace" font-size="40" fill="white" font-weight="bold" text-anchor="middle">x²</text>
    
    <rect x="400" y="150" width="40" height="120" rx="4" fill="url(#greenGrad)"/>
    <text x="420" y="225" font-family="monospace" font-size="30" fill="white" font-weight="bold" text-anchor="middle">x</text>
    
    <rect x="600" y="230" width="40" height="40" rx="4" fill="url(#yellowGrad)"/>
    <text x="620" y="260" font-family="monospace" font-size="20" fill="white" font-weight="bold" text-anchor="middle">1</text>
  </svg>`,

  'ch4_l4_s2_add_polynomials.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 400" width="100%" height="100%">
    ${styles}
    <text x="400" y="50" font-family="monospace" font-size="30" fill="white" font-weight="bold" text-anchor="middle">(x² + 2x) + (2x² + x) = 3x² + 3x</text>
    <!-- Group 1 -->
    <rect x="100" y="100" width="80" height="80" rx="8" fill="url(#blueGrad)"/>
    <rect x="200" y="100" width="25" height="80" rx="4" fill="url(#greenGrad)"/>
    <rect x="235" y="100" width="25" height="80" rx="4" fill="url(#greenGrad)"/>
    
    <text x="320" y="150" font-family="sans-serif" font-size="50" fill="white" font-weight="bold" text-anchor="middle">+</text>

    <!-- Group 2 -->
    <rect x="400" y="100" width="80" height="80" rx="8" fill="url(#blueGrad)"/>
    <rect x="490" y="100" width="80" height="80" rx="8" fill="url(#blueGrad)"/>
    <rect x="590" y="100" width="25" height="80" rx="4" fill="url(#greenGrad)"/>

    <!-- Equals -->
    <text x="400" y="240" font-family="sans-serif" font-size="50" fill="white" font-weight="bold" text-anchor="middle">=</text>

    <!-- Result -->
    <rect x="250" y="280" width="80" height="80" rx="8" fill="url(#blueGrad)"/>
    <rect x="340" y="280" width="80" height="80" rx="8" fill="url(#blueGrad)"/>
    <rect x="430" y="280" width="80" height="80" rx="8" fill="url(#blueGrad)"/>
    <rect x="540" y="280" width="25" height="80" rx="4" fill="url(#greenGrad)"/>
    <rect x="575" y="280" width="25" height="80" rx="4" fill="url(#greenGrad)"/>
    <rect x="610" y="280" width="25" height="80" rx="4" fill="url(#greenGrad)"/>
  </svg>`,

  'ch4_l4_s3_subtract_annihilate.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 400" width="100%" height="100%">
    ${styles}
    <text x="400" y="60" font-family="monospace" font-size="40" fill="white" font-weight="bold" text-anchor="middle">Annihilation</text>
    
    <!-- Positive -->
    <rect x="200" y="150" width="100" height="100" rx="8" fill="url(#blueGrad)"/>
    <text x="250" y="215" font-family="monospace" font-size="40" fill="white" font-weight="bold" text-anchor="middle">+x²</text>
    
    <!-- Negative -->
    <rect x="500" y="150" width="100" height="100" rx="8" fill="url(#redGrad)"/>
    <text x="550" y="215" font-family="monospace" font-size="40" fill="white" font-weight="bold" text-anchor="middle">-x²</text>
    
    <!-- Collision lines -->
    <path d="M 320 200 L 480 200" stroke="#FBBF24" stroke-width="4" stroke-dasharray="10,10" fill="none"/>
    <circle cx="400" cy="200" r="40" fill="none" stroke="#FBBF24" stroke-width="6" filter="url(#glow)"/>
    <path d="M 370 170 L 430 230 M 430 170 L 370 230" stroke="#FBBF24" stroke-width="6" filter="url(#glow)"/>
  </svg>`,

  'ch4_l4_s4_area_model.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 400" width="100%" height="100%">
    ${styles}
    <text x="400" y="50" font-family="monospace" font-size="40" fill="white" font-weight="bold" text-anchor="middle">Area Model: (x+1)(x+2)</text>
    <g transform="translate(250, 100)">
      <!-- Grid -->
      <line x1="0" y1="120" x2="300" y2="120" stroke="#6B7280" stroke-width="4"/>
      <line x1="180" y1="0" x2="180" y2="240" stroke="#6B7280" stroke-width="4"/>
      <rect x="0" y="0" width="300" height="240" fill="none" stroke="#9CA3AF" stroke-width="4"/>
      
      <!-- Labels Top -->
      <text x="90" y="-20" font-family="monospace" font-size="30" fill="#93C5FD" text-anchor="middle">x</text>
      <text x="240" y="-20" font-family="monospace" font-size="30" fill="#FDE047" text-anchor="middle">+ 1</text>
      
      <!-- Labels Left -->
      <text x="-20" y="70" font-family="monospace" font-size="30" fill="#93C5FD" text-anchor="end">x</text>
      <text x="-20" y="190" font-family="monospace" font-size="30" fill="#FDE047" text-anchor="end">+ 2</text>
    </g>
  </svg>`,

  'ch4_l5_s1_rational_expr.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 400" width="100%" height="100%">
    ${styles}
    <text x="400" y="80" font-family="monospace" font-size="40" fill="white" font-weight="bold" text-anchor="middle">Rational Expression</text>
    
    <text x="400" y="160" font-family="sans-serif" font-size="30" fill="#93C5FD" text-anchor="middle">Numerator (Polynomial)</text>
    <line x1="200" y1="200" x2="600" y2="200" stroke="white" stroke-width="6"/>
    <text x="400" y="250" font-family="sans-serif" font-size="30" fill="#FCA5A5" text-anchor="middle">Denominator (Polynomial)</text>

  </svg>`
};

for (const [filename, content] of Object.entries(svgs)) {
  fs.writeFileSync(path.join(outDir, filename), content);
  console.log('Generated ' + filename);
}

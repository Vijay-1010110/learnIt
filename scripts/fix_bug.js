const fs = require('fs');
let content = fs.readFileSync('scripts/seed_ch5_equations.ts', 'utf8');

content = content.replace('right_w = 10 + extra_r', 'right_w = extra_r');

fs.writeFileSync('scripts/seed_ch5_equations.ts', content);
console.log('Fixed right_w bug in Lesson 2 Slide 0!');

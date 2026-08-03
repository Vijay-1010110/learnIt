const fs = require('fs');
let content = fs.readFileSync('scripts/seed_ch5_equations.ts', 'utf8');

content = content.replace('actionExpr: "extra_l = min(10, extra_l + 1); _completed = (extra_l > 0 and extra_l == extra_r)"', 
                          'actionExpr: "extra_l = min(10, extra_l + 1); left_w = 3 + extra_l; _completed = (extra_l > 0 and extra_l == extra_r)"');

content = content.replace('actionExpr: "extra_l = max(0, extra_l - 1)"', 
                          'actionExpr: "extra_l = max(0, extra_l - 1); left_w = 3 + extra_l"');

content = content.replace('actionExpr: "extra_r = min(10, extra_r + 1); _completed = (extra_l > 0 and extra_l == extra_r)"', 
                          'actionExpr: "extra_r = min(10, extra_r + 1); right_w = 3 + extra_r; _completed = (extra_l > 0 and extra_l == extra_r)"');

content = content.replace('actionExpr: "extra_r = max(0, extra_r - 1)"', 
                          'actionExpr: "extra_r = max(0, extra_r - 1); right_w = 3 + extra_r"');

content = content.replace('actionExpr: "extra_l = max(0, extra_l - 1); _completed = (extra_l == 0 and extra_r == 5)"',
                          'actionExpr: "extra_l = max(0, extra_l - 1); left_w = 5 + extra_l; _completed = (extra_l == 0 and extra_r == 5)"');

content = content.replace('actionExpr: "extra_r = max(0, extra_r - 1); _completed = (extra_l == 0 and extra_r == 5)"',
                          'actionExpr: "extra_r = max(0, extra_r - 1); right_w = 10 + extra_r; _completed = (extra_l == 0 and extra_r == 5)"');

fs.writeFileSync('scripts/seed_ch5_equations.ts', content);
console.log('Replaced all expressions without regex!');

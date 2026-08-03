const fs = require('fs');
let content = fs.readFileSync('scripts/seed_ch5_equations.ts', 'utf8');
content = content.replace(/expression:\s*\"left_y\"/g, 'expression: "-(sin((right_w - left_w) * 0.087)) * 150"');
content = content.replace(/expression:\s*\"right_y\"/g, 'expression: "(sin((right_w - left_w) * 0.087)) * 150"');

// Fix the BUTTON tools to also update left_w and right_w correctly!

// Lesson 1 Slide 2
content = content.replace(/actionExpr: "extra_l = min\\(10, extra_l \\+ 1\\); _completed = \\(extra_l > 0 and extra_l == extra_r\\)"/g, 
                          'actionExpr: "extra_l = min(10, extra_l + 1); left_w = 3 + extra_l; _completed = (extra_l > 0 and extra_l == extra_r)"');

content = content.replace(/actionExpr: "extra_l = max\\(0, extra_l - 1\\)"/g, 
                          'actionExpr: "extra_l = max(0, extra_l - 1); left_w = 3 + extra_l"');

content = content.replace(/actionExpr: "extra_r = min\\(10, extra_r \\+ 1\\); _completed = \\(extra_l > 0 and extra_l == extra_r\\)"/g, 
                          'actionExpr: "extra_r = min(10, extra_r + 1); right_w = 3 + extra_r; _completed = (extra_l > 0 and extra_l == extra_r)"');

content = content.replace(/actionExpr: "extra_r = max\\(0, extra_r - 1\\)"/g, 
                          'actionExpr: "extra_r = max(0, extra_r - 1); right_w = 3 + extra_r"');

// Lesson 2 Slide 0
content = content.replace(/actionExpr: "extra_l = max\\(0, extra_l - 1\\); _completed = \\(extra_l == 0 and extra_r == 5\\)"/g,
                          'actionExpr: "extra_l = max(0, extra_l - 1); left_w = 5 + extra_l; _completed = (extra_l == 0 and extra_r == 5)"');

content = content.replace(/actionExpr: "extra_r = max\\(0, extra_r - 1\\); _completed = \\(extra_l == 0 and extra_r == 5\\)"/g,
                          'actionExpr: "extra_r = max(0, extra_r - 1); right_w = extra_r; _completed = (extra_l == 0 and extra_r == 5)"');

fs.writeFileSync('scripts/seed_ch5_equations.ts', content);
console.log('Replaced all expressions!');

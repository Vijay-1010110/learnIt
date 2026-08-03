const fs = require('fs');
let content = fs.readFileSync('scripts/seed_ch5_equations.ts', 'utf8');

// Replace rotation expression
content = content.replace(/expression: "\(\right_w - left_w\) \* 5"/g, 
                          'expression: "max(-20, min(20, (right_w - left_w) * 5))"');

// Replace left y expression
content = content.replace(/expression: "-\(sin\(\(right_w - left_w\) \* 0\.087\)\) \* 150"/g, 
                          'expression: "-(sin(max(-0.35, min(0.35, (right_w - left_w) * 0.087)))) * 150"');

// Replace right y expression
content = content.replace(/expression: "\(sin\(\(right_w - left_w\) \* 0\.087\)\) \* 150"/g, 
                          'expression: "(sin(max(-0.35, min(0.35, (right_w - left_w) * 0.087)))) * 150"');

fs.writeFileSync('scripts/seed_ch5_equations.ts', content);
console.log('Replaced all expressions with clamped versions!');

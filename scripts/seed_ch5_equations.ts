import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Helper to generate the base interactive balance scale
function getScaleVariables(leftWeight: number, rightWeight: number) {
    return [
        { id: "left_w", value: leftWeight, min: 0, max: 20 },
        { id: "right_w", value: rightWeight, min: 0, max: 20 },
        { id: "tilt_rad", value: 0 },
        { id: "tilt_deg", value: 0 },
        { id: "left_y", value: 0 },
        { id: "right_y", value: 0 }
    ];
}

function getScaleTools() {
    return [];
}

function getScaleObjects() {
    return [
        { id: "bg", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: `<rect width="800" height="400" fill="#0f172a"/>` } },
        // If imbalanced, flash red
        { id: "bg_error", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#ef4444", customProps: { svgContent: `<rect width="800" height="400" fill="#ef4444"/>` }, bindings: [{ property: "opacity", expression: "(left_w != right_w) * 0.2" }] },
        
        { id: "scale_base", assetType: "raw_svg", baseX: 400, baseY: 350, baseScale: 1, baseColor: "#ffffff", customProps: { svgContent: `<path d="M-30,0 L30,0 L10,-200 L-10,-200 Z" fill="#475569"/><circle cx="0" cy="-200" r="10" fill="#94a3b8"/>` } },
        { id: "scale_beam", assetType: "raw_svg", baseX: 400, baseY: 150, baseScale: 1, baseColor: "#ffffff", customProps: { cx: 0, cy: 0, svgContent: `<rect x="-150" y="-4" width="300" height="8" rx="4" fill="#cbd5e1"/>` }, bindings: [ { property: "rotation", expression: "max(-20, min(20, (right_w - left_w) * 5))" } ] },
        
        { id: "pan_left", assetType: "raw_svg", baseX: 250, baseY: 150, baseScale: 1, baseColor: "#ffffff", customProps: { svgContent: `<line x1="0" y1="0" x2="-25" y2="80" stroke="#cbd5e1" stroke-width="2"/><line x1="0" y1="0" x2="25" y2="80" stroke="#cbd5e1" stroke-width="2"/><path d="M-35,80 Q0,100 35,80 Z" fill="#94a3b8"/>` }, bindings: [ { property: "y", expression: "-(sin(max(-0.35, min(0.35, (right_w - left_w) * 0.087)))) * 150" } ] },
        { id: "pan_right", assetType: "raw_svg", baseX: 550, baseY: 150, baseScale: 1, baseColor: "#ffffff", customProps: { svgContent: `<line x1="0" y1="0" x2="-25" y2="80" stroke="#cbd5e1" stroke-width="2"/><line x1="0" y1="0" x2="25" y2="80" stroke="#cbd5e1" stroke-width="2"/><path d="M-35,80 Q0,100 35,80 Z" fill="#94a3b8"/>` }, bindings: [ { property: "y", expression: "(sin(max(-0.35, min(0.35, (right_w - left_w) * 0.087)))) * 150" } ] }
    ];
}

function getWeightSVG() {
    return `<path d="M-10,0 L10,0 L6,-16 L-6,-16 Z" fill="#3B82F6"/><text x="0" y="-4" font-family="monospace" font-size="10" font-weight="bold" fill="white" text-anchor="middle">1</text>`;
}

function getBoxSVG(label: string, width = 40, height = 40) {
    return `<rect x="${-width/2}" y="${-height}" width="${width}" height="${height}" rx="4" fill="#f59e0b" stroke="#d97706" stroke-width="2"/><text x="0" y="${-height/2 + 6}" font-family="monospace" font-size="20" font-weight="bold" fill="white" text-anchor="middle">${label}</text>`;
}

// ----------------------------------------------------
// Lesson 1: Why Equations Exist
// ----------------------------------------------------
function getLesson1Config(slideIndex: number, text: string) {
    if (slideIndex === 0) {
        // Slide 0: Mystery box on left, 5 weights on right. User guesses weight.
        return {
            schemaVersion: 2,
            playgroundType: "SVG_SCENE",
            requireCompletion: true,
            viewBox: "0 0 800 400",
            objects: [
                ...getScaleObjects(),
                { id: "box_l", assetType: "raw_svg", baseX: 250, baseY: 240, baseScale: 1, baseColor: "#fff", customProps: { svgContent: getBoxSVG("?", 50, 50) }, bindings: [{ property: "y", expression: "-(sin(max(-0.35, min(0.35, (right_w - left_w) * 0.087)))) * 150" }] },
                // 5 weights on right
                ...Array.from({length: 5}).map((_, i) => ({
                    id: `w_r_${i}`, assetType: "raw_svg", baseX: 550 + (i%3)*25 - 25, baseY: 240 - Math.floor(i/3)*16, baseScale: 1, baseColor: "#fff", customProps: { svgContent: getWeightSVG() }, bindings: [{ property: "y", expression: "(sin(max(-0.35, min(0.35, (right_w - left_w) * 0.087)))) * 150" }]
                })),
                // Feedback text
                { id: "feedback_ok", assetType: "raw_svg", baseX: 400, baseY: 50, baseScale: 1, baseColor: "#10B981", customProps: { svgContent: `<text x="0" y="0" font-size="24" font-weight="bold" fill="#10B981" text-anchor="middle">Correct! The scale is perfectly balanced, so it must be 5kg.</text>` }, bindings: [{ property: "opacity", expression: "(guess == 5) * 1" }] },
                { id: "feedback_err", assetType: "raw_svg", baseX: 400, baseY: 50, baseScale: 1, baseColor: "#ef4444", customProps: { svgContent: `<text x="0" y="0" font-size="24" font-weight="bold" fill="#ef4444" text-anchor="middle">Incorrect. If it was that weight, the scale would tip!</text>` }, bindings: [{ property: "opacity", expression: "(guess != 5 and guess > 0) * 1" }] }
            ],
            variables: [
                ...getScaleVariables(5, 5),
                { id: "guess", value: 0 },
                { id: "_completed", value: false }
            ],
            tools: [
                ...getScaleTools(),
                { id: "btn_3", type: "BUTTON", label: "Guess 3 kg", actionExpr: "guess = 3; left_w = 3" },
                { id: "btn_5", type: "BUTTON", label: "Guess 5 kg", actionExpr: "guess = 5; left_w = 5; _completed = true" },
                { id: "btn_imp", type: "BUTTON", label: "Impossible", actionExpr: "guess = 999; left_w = 5" }
            ],
            _developerNotes: text
        };
    } else if (slideIndex === 1) {
        // Slide 1: Conceptual morph to x = 5
        return {
            schemaVersion: 2,
            playgroundType: "SVG_SCENE",
            requireCompletion: true,
            viewBox: "0 0 800 400",
            objects: [
                { id: "bg", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: `<rect width="800" height="400" fill="#0f172a"/>` } },
                { id: "eq_x", assetType: "raw_svg", baseX: 400, baseY: 200, baseScale: 1, baseColor: "#f59e0b", customProps: { svgContent: `<text x="-30" y="0" font-size="120" font-weight="bold" font-family="monospace" fill="#f59e0b" text-anchor="end">x</text>` }, bindings: [{ property: "x", expression: "(step > 0) * -40" }] },
                { id: "eq_eq", assetType: "raw_svg", baseX: 400, baseY: 200, baseScale: 1, baseColor: "#cbd5e1", customProps: { svgContent: `<text x="0" y="0" font-size="120" font-weight="bold" font-family="monospace" fill="#cbd5e1" text-anchor="middle">=</text>` }, bindings: [{ property: "opacity", expression: "(step > 0) * 1" }] },
                { id: "eq_5", assetType: "raw_svg", baseX: 400, baseY: 200, baseScale: 1, baseColor: "#3B82F6", customProps: { svgContent: `<text x="30" y="0" font-size="120" font-weight="bold" font-family="monospace" fill="#3B82F6" text-anchor="start">5</text>` }, bindings: [{ property: "x", expression: "(step > 0) * 40" }] }
            ],
            variables: [
                { id: "step", value: 0 },
                { id: "_completed", value: false }
            ],
            tools: [
                { id: "btn", type: "BUTTON", label: "Translate to Math", actionExpr: "step = 1; _completed = true" }
            ],
            _developerNotes: text
        };
    } else {
        // Slide 2: Interactive sandbox adding weights to tip scale
        return {
            schemaVersion: 2,
            playgroundType: "SVG_SCENE",
            requireCompletion: true,
            viewBox: "0 0 800 400",
            objects: [
                ...getScaleObjects(),
                { id: "box_l", assetType: "raw_svg", baseX: 250, baseY: 240, baseScale: 1, baseColor: "#fff", customProps: { svgContent: getBoxSVG("x", 40, 40) }, bindings: [{ property: "y", expression: "-(sin(max(-0.35, min(0.35, (right_w - left_w) * 0.087)))) * 150" }] },
                
                // Dynamic weights on left (max 10)
                ...Array.from({length: 10}).map((_, i) => ({
                    id: `d_wl_${i}`, assetType: "raw_svg", baseX: 250 + (i%3)*20 - 20, baseY: 240 - 40 - Math.floor(i/3)*16, baseScale: 1, baseColor: "#fff", customProps: { svgContent: getWeightSVG() }, bindings: [{ property: "y", expression: "-(sin(max(-0.35, min(0.35, (right_w - left_w) * 0.087)))) * 150" }, { property: "opacity", expression: `(extra_l > ${i}) * 1` }]
                })),
                // 3 base weights on right + dynamic extra (max 10)
                ...Array.from({length: 3}).map((_, i) => ({
                    id: `b_wr_${i}`, assetType: "raw_svg", baseX: 550 + (i%3)*20 - 20, baseY: 240, baseScale: 1, baseColor: "#fff", customProps: { svgContent: getWeightSVG() }, bindings: [{ property: "y", expression: "(sin(max(-0.35, min(0.35, (right_w - left_w) * 0.087)))) * 150" }]
                })),
                ...Array.from({length: 10}).map((_, i) => ({
                    id: `d_wr_${i}`, assetType: "raw_svg", baseX: 550 + ((i+3)%3)*20 - 20, baseY: 240 - Math.floor((i+3)/3)*16, baseScale: 1, baseColor: "#fff", customProps: { svgContent: getWeightSVG() }, bindings: [{ property: "y", expression: "(sin(max(-0.35, min(0.35, (right_w - left_w) * 0.087)))) * 150" }, { property: "opacity", expression: `(extra_r > ${i}) * 1` }]
                })),
                
                // Feedback
                { id: "fb", assetType: "raw_svg", baseX: 400, baseY: 50, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<text x="0" y="0" font-size="24" font-weight="bold" fill="#ef4444" text-anchor="middle">Unbalanced! The equation is no longer true.</text>` }, bindings: [{ property: "opacity", expression: "(left_w != right_w) * 1" }] }
            ],
            variables: [
                ...getScaleVariables(3, 3), // Base x=3, so 3 on right
                { id: "extra_l", value: 0 },
                { id: "extra_r", value: 0 },
                { id: "_completed", value: false }
            ],
            tools: [
                { id: "calc_tilt", type: "HIDDEN_EVAL", actionExpr: "left_w = 3 + extra_l; right_w = 3 + extra_r; tilt_rad = max(-0.35, min(0.35, (right_w - left_w) * 0.087)); tilt_deg = tilt_rad * 57.3; left_y = -sin(tilt_rad) * 150; right_y = sin(tilt_rad) * 150" },
                { id: "add_l", type: "BUTTON", label: "+1 to Left", actionExpr: "extra_l = min(10, extra_l + 1); left_w = 3 + extra_l; _completed = (extra_l > 0 and extra_l == extra_r)" },
                { id: "rem_l", type: "BUTTON", label: "-1 from Left", actionExpr: "extra_l = max(0, extra_l - 1); left_w = 3 + extra_l" },
                { id: "add_r", type: "BUTTON", label: "+1 to Right", actionExpr: "extra_r = min(10, extra_r + 1); right_w = 3 + extra_r; _completed = (extra_l > 0 and extra_l == extra_r)" },
                { id: "rem_r", type: "BUTTON", label: "-1 from Right", actionExpr: "extra_r = max(0, extra_r - 1); right_w = 3 + extra_r" }
            ],
            _developerNotes: text
        };
    }
}

// ----------------------------------------------------
// Lesson 2: Solving Linear Equations
// ----------------------------------------------------
function getLesson2Config(slideIndex: number, text: string) {
    if (slideIndex === 0) {
        // Left: 1 Box + 2 weights. Right: 7 weights. Isolate the box.
        return {
            schemaVersion: 2,
            playgroundType: "SVG_SCENE",
            requireCompletion: true,
            viewBox: "0 0 800 400",
            objects: [
                ...getScaleObjects(),
                { id: "box_l", assetType: "raw_svg", baseX: 250, baseY: 240, baseScale: 1, baseColor: "#fff", customProps: { svgContent: getBoxSVG("x", 40, 40) }, bindings: [{ property: "y", expression: "-(sin(max(-0.35, min(0.35, (right_w - left_w) * 0.087)))) * 150" }] },
                
                ...Array.from({length: 2}).map((_, i) => ({
                    id: `b_wl_${i}`, assetType: "raw_svg", baseX: 250 + (i%3)*20 - 20, baseY: 240 - 40 - Math.floor(i/3)*16, baseScale: 1, baseColor: "#fff", customProps: { svgContent: getWeightSVG() }, bindings: [{ property: "y", expression: "-(sin(max(-0.35, min(0.35, (right_w - left_w) * 0.087)))) * 150" }, { property: "opacity", expression: `(extra_l > ${i}) * 1` }]
                })),
                ...Array.from({length: 7}).map((_, i) => ({
                    id: `b_wr_${i}`, assetType: "raw_svg", baseX: 550 + (i%3)*20 - 20, baseY: 240 - Math.floor(i/3)*16, baseScale: 1, baseColor: "#fff", customProps: { svgContent: getWeightSVG() }, bindings: [{ property: "y", expression: "(sin(max(-0.35, min(0.35, (right_w - left_w) * 0.087)))) * 150" }, { property: "opacity", expression: `(extra_r > ${i}) * 1` }]
                })),
                { id: "fb_success", assetType: "raw_svg", baseX: 400, baseY: 50, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<text x="0" y="0" font-size="24" font-weight="bold" fill="#10B981" text-anchor="middle">✨ Mystery Box Isolated! x = 5</text>` }, bindings: [{ property: "opacity", expression: "(_completed) * 1" }] }
            ],
            variables: [
                ...getScaleVariables(7, 7), // 1 box (5) + 2 weights = 7
                { id: "extra_l", value: 2 },
                { id: "extra_r", value: 7 },
                { id: "_completed", value: false }
            ],
            tools: [
                { id: "calc_tilt", type: "HIDDEN_EVAL", actionExpr: "left_w = 5 + extra_l; right_w = extra_r; tilt_rad = max(-0.35, min(0.35, (right_w - left_w) * 0.087)); tilt_deg = tilt_rad * 57.3; left_y = -sin(tilt_rad) * 150; right_y = sin(tilt_rad) * 150" },
                { id: "rem_l", type: "BUTTON", label: "-1 from Left", actionExpr: "extra_l = max(0, extra_l - 1); left_w = 5 + extra_l; _completed = (extra_l == 0 and extra_r == 5)" },
                { id: "rem_r", type: "BUTTON", label: "-1 from Right", actionExpr: "extra_r = max(0, extra_r - 1); right_w = extra_r; _completed = (extra_l == 0 and extra_r == 5)" }
            ],
            _developerNotes: text
        };
    } else if (slideIndex === 1) {
        // Split screen: x+2 = 7 -> x = 5
        return {
            schemaVersion: 2,
            playgroundType: "SVG_SCENE",
            requireCompletion: true,
            viewBox: "0 0 800 400",
            objects: [
                { id: "bg", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: `<rect width="800" height="400" fill="#0f172a"/>` } },
                { id: "eq1", assetType: "raw_svg", baseX: 400, baseY: 200, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<text x="0" y="0" font-size="48" font-family="monospace" fill="#fff" text-anchor="middle">x + 2 = 7</text>` }, bindings: [{ property: "opacity", expression: "(step == 0) * 1" }] },
                { id: "eq2", assetType: "raw_svg", baseX: 400, baseY: 200, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<text x="0" y="0" font-size="48" font-family="monospace" fill="#fff" text-anchor="middle">x + 2 <tspan fill="#eab308">- 2</tspan> = 7 <tspan fill="#eab308">- 2</tspan></text>` }, bindings: [{ property: "opacity", expression: "(step == 1) * 1" }] },
                { id: "eq3", assetType: "raw_svg", baseX: 400, baseY: 200, baseScale: 1, baseColor: "#10B981", customProps: { svgContent: `<text x="0" y="0" font-size="64" font-weight="bold" font-family="monospace" fill="#10B981" text-anchor="middle">x = 5</text>` }, bindings: [{ property: "opacity", expression: "(step == 2) * 1" }] }
            ],
            variables: [
                { id: "step", value: 0 },
                { id: "_completed", value: false }
            ],
            tools: [
                { id: "next", type: "BUTTON", label: "Next Step", actionExpr: "step = min(2, step + 1); _completed = (step == 2)" }
            ],
            _developerNotes: text
        };
    } else {
        // 3x = 12 → x = 4
        // State 0: Equation "3x = 12" + x x x = 12 weights visual
        // State 1: Fraction 3x/3 = 12/3 at top + same visual (x x x = 12)
        // State 2: "x = 4" equation + 1 box = 4 weights visual
        return {
            schemaVersion: 2,
            playgroundType: "SVG_SCENE",
            requireCompletion: true,
            viewBox: "0 0 800 380",
            objects: [
                { id: "bg", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: `<rect width="800" height="380" fill="#0f172a"/>` } },

                // ===================================================
                // EQUATION DISPLAY — top area (changes per state)
                // ===================================================

                // State 0: "3x = 12" label
                { id: "eq_s0", assetType: "raw_svg", baseX: 400, baseY: 60, baseScale: 1, baseColor: "#fff", customProps: { svgContent:
                    `<text x="0" y="0" font-size="44" font-family="monospace" font-weight="bold" fill="#ffffff" text-anchor="middle">3x = 12</text>`
                }, bindings: [{ property: "opacity", expression: "(divided == 0) * 1" }] },

                // State 1: 3x/3 = 12/3 fraction notation
                // LHS: "3x" numerator at x=295, line, "3" denominator
                { id: "f_lhs_num", assetType: "raw_svg", baseX: 295, baseY: 42, baseScale: 1, baseColor: "#fff", customProps: { svgContent:
                    `<text x="0" y="0" font-size="32" font-family="monospace" font-weight="bold" fill="#ffffff" text-anchor="middle">3x</text>`
                }, bindings: [{ property: "opacity", expression: "(divided == 1) * 1" }] },
                { id: "f_lhs_bar", assetType: "raw_svg", baseX: 260, baseY: 52, baseScale: 1, baseColor: "#fff", customProps: { svgContent:
                    `<line x1="0" y1="0" x2="70" y2="0" stroke="#eab308" stroke-width="3"/>`
                }, bindings: [{ property: "opacity", expression: "(divided == 1) * 1" }] },
                { id: "f_lhs_den", assetType: "raw_svg", baseX: 295, baseY: 82, baseScale: 1, baseColor: "#eab308", customProps: { svgContent:
                    `<text x="0" y="0" font-size="32" font-family="monospace" font-weight="bold" fill="#eab308" text-anchor="middle">3</text>`
                }, bindings: [{ property: "opacity", expression: "(divided == 1) * 1" }] },
                // "=" between fractions
                { id: "f_mid_eq", assetType: "raw_svg", baseX: 364, baseY: 66, baseScale: 1, baseColor: "#94a3b8", customProps: { svgContent:
                    `<text x="0" y="0" font-size="32" font-family="monospace" fill="#94a3b8">=</text>`
                }, bindings: [{ property: "opacity", expression: "(divided == 1) * 1" }] },
                // RHS: "12" numerator, line, "3" denominator
                { id: "f_rhs_num", assetType: "raw_svg", baseX: 435, baseY: 42, baseScale: 1, baseColor: "#fff", customProps: { svgContent:
                    `<text x="0" y="0" font-size="32" font-family="monospace" font-weight="bold" fill="#ffffff" text-anchor="middle">12</text>`
                }, bindings: [{ property: "opacity", expression: "(divided == 1) * 1" }] },
                { id: "f_rhs_bar", assetType: "raw_svg", baseX: 400, baseY: 52, baseScale: 1, baseColor: "#fff", customProps: { svgContent:
                    `<line x1="0" y1="0" x2="70" y2="0" stroke="#eab308" stroke-width="3"/>`
                }, bindings: [{ property: "opacity", expression: "(divided == 1) * 1" }] },
                { id: "f_rhs_den", assetType: "raw_svg", baseX: 435, baseY: 82, baseScale: 1, baseColor: "#eab308", customProps: { svgContent:
                    `<text x="0" y="0" font-size="32" font-family="monospace" font-weight="bold" fill="#eab308" text-anchor="middle">3</text>`
                }, bindings: [{ property: "opacity", expression: "(divided == 1) * 1" }] },
                // State 1 hint arrow pointing down to visual
                { id: "f_hint", assetType: "raw_svg", baseX: 400, baseY: 108, baseScale: 1, baseColor: "#64748b", customProps: { svgContent:
                    `<text x="0" y="0" font-size="14" font-family="sans-serif" fill="#64748b" text-anchor="middle">↓ see the visual below ↓</text>`
                }, bindings: [{ property: "opacity", expression: "(divided == 1) * 1" }] },

                // State 2: "x = 4" equation label
                { id: "eq_s2", assetType: "raw_svg", baseX: 400, baseY: 60, baseScale: 1, baseColor: "#10B981", customProps: { svgContent:
                    `<text x="0" y="0" font-size="44" font-family="monospace" font-weight="bold" fill="#10B981" text-anchor="middle">x = 4</text>`
                }, bindings: [{ property: "opacity", expression: "(divided == 2) * 1" }] },

                // ===================================================
                // VISUAL SCENE: x x x = 12 weights (state 0 AND 1)
                // ===================================================
                // 3 x boxes side by side
                { id: "box_a", assetType: "raw_svg", baseX: 148, baseY: 220, baseScale: 1, baseColor: "#fff", customProps: { svgContent: getBoxSVG("x", 55, 55) }, bindings: [{ property: "opacity", expression: "(divided < 2) * 1" }] },
                { id: "box_b", assetType: "raw_svg", baseX: 222, baseY: 220, baseScale: 1, baseColor: "#fff", customProps: { svgContent: getBoxSVG("x", 55, 55) }, bindings: [{ property: "opacity", expression: "(divided < 2) * 1" }] },
                { id: "box_c", assetType: "raw_svg", baseX: 296, baseY: 220, baseScale: 1, baseColor: "#fff", customProps: { svgContent: getBoxSVG("x", 55, 55) }, bindings: [{ property: "opacity", expression: "(divided < 2) * 1" }] },
                // "=" sign
                { id: "vis_eq0", assetType: "raw_svg", baseX: 374, baseY: 205, baseScale: 1, baseColor: "#94a3b8", customProps: { svgContent:
                    `<text x="0" y="0" font-size="36" font-family="monospace" fill="#94a3b8">=</text>`
                }, bindings: [{ property: "opacity", expression: "(divided < 2) * 1" }] },
                // 12 weight icons: 4 columns × 3 rows
                ...Array.from({length: 12}).map((_, i) => ({
                    id: `w0_${i}`, assetType: "raw_svg",
                    baseX: 430 + (i % 4) * 48,
                    baseY: 215 + Math.floor(i / 4) * 24,
                    baseScale: 1, baseColor: "#fff",
                    customProps: { svgContent: getWeightSVG() },
                    bindings: [{ property: "opacity", expression: "(divided < 2) * 1" }]
                })),

                // ===================================================
                // VISUAL SCENE: x = 4 weights (state 2 only)
                // ===================================================
                // Single large box on left
                { id: "sol_box", assetType: "raw_svg", baseX: 260, baseY: 205, baseScale: 1, baseColor: "#fff", customProps: { svgContent: getBoxSVG("x", 70, 70) }, bindings: [{ property: "opacity", expression: "(divided == 2) * 1" }] },
                // "=" sign
                { id: "sol_eq", assetType: "raw_svg", baseX: 352, baseY: 205, baseScale: 1, baseColor: "#94a3b8", customProps: { svgContent:
                    `<text x="0" y="0" font-size="36" font-family="monospace" fill="#94a3b8">=</text>`
                }, bindings: [{ property: "opacity", expression: "(divided == 2) * 1" }] },
                // 4 weight icons in a single row, nicely spaced
                ...Array.from({length: 4}).map((_, i) => ({
                    id: `sol_w_${i}`, assetType: "raw_svg",
                    baseX: 420 + i * 55,
                    baseY: 215,
                    baseScale: 1.3, baseColor: "#10B981",
                    customProps: { svgContent: getWeightSVG() },
                    bindings: [{ property: "opacity", expression: "(divided == 2) * 1" }]
                })),
                // State 2 caption
                { id: "sol_caption", assetType: "raw_svg", baseX: 400, baseY: 310, baseScale: 1, baseColor: "#94a3b8", customProps: { svgContent:
                    `<text x="0" y="0" font-size="18" font-family="sans-serif" fill="#94a3b8" text-anchor="middle">Each box weighs 4 kg  ✨</text>`
                }, bindings: [{ property: "opacity", expression: "(divided == 2) * 1" }] }
            ],
            variables: [
                { id: "divided", value: 0 },
                { id: "_completed", value: false }
            ],
            tools: [
                { id: "div", type: "BUTTON", label: "Divide both sides by 3", actionExpr: "divided = 1", visibleWhen: "divided == 0" },
                { id: "simplify", type: "BUTTON", label: "Simplify", actionExpr: "divided = 2; _completed = true", visibleWhen: "divided == 1" }
            ],
            _developerNotes: text
        };
    }
}

// ----------------------------------------------------
// Lesson 3: Multi-Step Equations
// ----------------------------------------------------
function getLesson3Config(slideIndex: number, text: string) {
    if (slideIndex === 0) {
        // 2x + 4 = 10. MCQ popup.
        return {
            schemaVersion: 2,
            playgroundType: "SVG_SCENE",
            requireCompletion: true,
            viewBox: "0 0 800 400",
            objects: [
                ...getScaleObjects(),
                // Left boxes
                ...Array.from({length: 2}).map((_, i) => ({ id: `box_l_${i}`, assetType: "raw_svg", baseX: 250, baseY: 240 - i*42, baseScale: 1, baseColor: "#fff", customProps: { svgContent: getBoxSVG("x", 40, 40) }, bindings: [{ property: "y", expression: "-(sin(max(-0.35, min(0.35, (right_w - left_w) * 0.087)))) * 150" }, { property: "opacity", expression: `(state != -1 or ${i} < 1) * 1` }] })),
                // Left weights (4 of them)
                ...Array.from({length: 4}).map((_, i) => ({ id: `w_l_${i}`, assetType: "raw_svg", baseX: 250 + (i%2)*20 - 10, baseY: 240 - 84 - Math.floor(i/2)*16, baseScale: 1, baseColor: "#fff", customProps: { svgContent: getWeightSVG() }, bindings: [{ property: "y", expression: "-(sin(max(-0.35, min(0.35, (right_w - left_w) * 0.087)))) * 150 + (state == -1) * 42" }, { property: "opacity", expression: "(state != 1) * 1" }] })),
                // Right weights (10 of them)
                ...Array.from({length: 10}).map((_, i) => ({ id: `w_r_${i}`, assetType: "raw_svg", baseX: 550 + (i%3)*20 - 20, baseY: 240 - Math.floor(i/3)*16, baseScale: 1, baseColor: "#fff", customProps: { svgContent: getWeightSVG() }, bindings: [{ property: "y", expression: "(sin(max(-0.35, min(0.35, (right_w - left_w) * 0.087)))) * 150" }, { property: "opacity", expression: `(state == 0) * 1 + (state == -1 and ${i} < 5) * 1 + (state == 1 and ${i} < 6) * 1` }] }))
            ],
            variables: [
                ...getScaleVariables(10, 10),
                { id: "state", value: 0 },
                { id: "_completed", value: false }
            ],
            tools: [
                { id: "calc", type: "HIDDEN_EVAL", actionExpr: "tilt_rad = max(-0.35, min(0.35, (right_w - left_w) * 0.087)); left_y = -sin(tilt_rad) * 150; right_y = sin(tilt_rad) * 150" },
                { id: "b1", type: "BUTTON", label: "Divide by 2", actionExpr: "state = -1; left_w = 7; right_w = 5", visibleWhen: "state == 0" },
                { id: "b2", type: "BUTTON", label: "Subtract 4", actionExpr: "state = 1; left_w = 6; right_w = 6; _completed = true", visibleWhen: "state == 0" },
                { id: "b3", type: "BUTTON", label: "Reset", actionExpr: "state = 0; left_w = 10; right_w = 10", visibleWhen: "state == -1" }
            ],
            _developerNotes: text
        };
    } else if (slideIndex === 1) {
        // Step-by-step solver
        return {
            schemaVersion: 2,
            playgroundType: "SVG_SCENE",
            requireCompletion: true,
            viewBox: "0 0 800 400",
            objects: [
                ...getScaleObjects(),
                { id: "eq", assetType: "raw_svg", baseX: 400, baseY: 50, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<text x="0" y="0" font-size="40" font-family="monospace" font-weight="bold" fill="#fff" text-anchor="middle">2x + 4 = 10</text>` }, bindings: [{ property: "opacity", expression: "(step == 0) * 1" }] },
                { id: "eq2", assetType: "raw_svg", baseX: 400, baseY: 65, baseScale: 1, baseColor: "#eab308", customProps: { svgContent: `<g><text x="0" y="-30" font-size="32" font-family="monospace" fill="#94a3b8" text-anchor="middle" xml:space="preserve">2x + 4 = 10</text><text x="0" y="5" font-size="32" font-family="monospace" font-weight="bold" fill="#ef4444" text-anchor="middle">-4</text><text x="86" y="5" font-size="32" font-family="monospace" font-weight="bold" fill="#ef4444" text-anchor="middle">-4</text><line x1="-120" y1="20" x2="120" y2="20" stroke="#475569" stroke-width="2"/><text x="-86" y="65" font-size="40" font-family="monospace" font-weight="bold" fill="#eab308" text-anchor="middle">2x</text><text x="38" y="65" font-size="40" font-family="monospace" font-weight="bold" fill="#eab308" text-anchor="middle">=</text><text x="86" y="65" font-size="40" font-family="monospace" font-weight="bold" fill="#eab308" text-anchor="middle">6</text></g>` }, bindings: [{ property: "opacity", expression: "(step == 1) * 1" }] },
                ...Array.from({length: 2}).map((_, i) => ({ id: `box_l_${i}`, assetType: "raw_svg", baseX: 250, baseY: 240 - i*42, baseScale: 1, baseColor: "#fff", customProps: { svgContent: getBoxSVG("x", 40, 40) }, bindings: [{ property: "y", expression: "-(sin(max(-0.35, min(0.35, (right_w - left_w) * 0.087)))) * 150" }] })),
                ...Array.from({length: 4}).map((_, i) => ({ id: `w_l_${i}`, assetType: "raw_svg", baseX: 250 + (i%2)*20 - 10, baseY: 240 - 84 - Math.floor(i/2)*16, baseScale: 1, baseColor: "#fff", customProps: { svgContent: getWeightSVG() }, bindings: [{ property: "y", expression: "-(sin(max(-0.35, min(0.35, (right_w - left_w) * 0.087)))) * 150" }, { property: "opacity", expression: "(step == 0) * 1" }] })),
                ...Array.from({length: 10}).map((_, i) => ({ id: `w_r_${i}`, assetType: "raw_svg", baseX: 550 + (i%3)*20 - 20, baseY: 240 - Math.floor(i/3)*16, baseScale: 1, baseColor: "#fff", customProps: { svgContent: getWeightSVG() }, bindings: [{ property: "y", expression: "(sin(max(-0.35, min(0.35, (right_w - left_w) * 0.087)))) * 150" }, { property: "opacity", expression: `(step == 0 or ${i} < 6) * 1` }] }))
            ],
            variables: [
                ...getScaleVariables(10, 10),
                { id: "step", value: 0 },
                { id: "_completed", value: false }
            ],
            tools: [
                { id: "calc", type: "HIDDEN_EVAL", actionExpr: "tilt_rad = 0; left_y = 0; right_y = 0" },
                { id: "b1", type: "BUTTON", label: "Subtract 4 from both sides", actionExpr: "step = 1; _completed = true", visibleWhen: "step == 0" }
            ],
            _developerNotes: text
        };
    } else {
        return {
            schemaVersion: 2,
            playgroundType: "SVG_SCENE",
            requireCompletion: true,
            viewBox: "0 0 800 400",
            objects: [
                ...getScaleObjects(),
                { id: "eq", assetType: "raw_svg", baseX: 400, baseY: 50, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<text x="0" y="0" font-size="40" font-family="monospace" font-weight="bold" fill="#eab308" text-anchor="middle">2x = 6</text>` }, bindings: [{ property: "opacity", expression: "(step == 0) * 1" }] },
                { id: "eq2", assetType: "raw_svg", baseX: 400, baseY: 65, baseScale: 1, baseColor: "#10B981", customProps: { svgContent: `<g><text x="-50" y="-30" font-size="32" font-family="monospace" fill="#94a3b8" text-anchor="middle">2x</text><text x="0" y="-30" font-size="32" font-family="monospace" fill="#94a3b8" text-anchor="middle">=</text><text x="50" y="-30" font-size="32" font-family="monospace" fill="#94a3b8" text-anchor="middle">6</text><line x1="-80" y1="-20" x2="-20" y2="-20" stroke="#ef4444" stroke-width="2"/><line x1="20" y1="-20" x2="80" y2="-20" stroke="#ef4444" stroke-width="2"/><text x="-50" y="10" font-size="32" font-family="monospace" font-weight="bold" fill="#ef4444" text-anchor="middle">2</text><text x="50" y="10" font-size="32" font-family="monospace" font-weight="bold" fill="#ef4444" text-anchor="middle">2</text><line x1="-100" y1="25" x2="100" y2="25" stroke="#475569" stroke-width="2"/><text x="-50" y="70" font-size="40" font-family="monospace" font-weight="bold" fill="#10B981" text-anchor="middle">x</text><text x="0" y="70" font-size="40" font-family="monospace" font-weight="bold" fill="#10B981" text-anchor="middle">=</text><text x="50" y="70" font-size="40" font-family="monospace" font-weight="bold" fill="#10B981" text-anchor="middle">3</text></g>` }, bindings: [{ property: "opacity", expression: "(step == 1) * 1" }] },
                ...Array.from({length: 2}).map((_, i) => ({ id: `box_l_${i}`, assetType: "raw_svg", baseX: 250, baseY: 240 - i*42, baseScale: 1, baseColor: "#fff", customProps: { svgContent: getBoxSVG("x", 40, 40) }, bindings: [{ property: "y", expression: "-(sin(max(-0.35, min(0.35, (right_w - left_w) * 0.087)))) * 150" }, { property: "opacity", expression: `(step == 0 or ${i} < 1) * 1` }] })),
                ...Array.from({length: 6}).map((_, i) => ({ id: `w_r_${i}`, assetType: "raw_svg", baseX: 550 + (i%3)*20 - 20, baseY: 240 - Math.floor(i/3)*16, baseScale: 1, baseColor: "#fff", customProps: { svgContent: getWeightSVG() }, bindings: [{ property: "y", expression: "(sin(max(-0.35, min(0.35, (right_w - left_w) * 0.087)))) * 150" }, { property: "opacity", expression: `(step == 0 or ${i} < 3) * 1` }] }))
            ],
            variables: [
                ...getScaleVariables(6, 6),
                { id: "step", value: 0 },
                { id: "_completed", value: false }
            ],
            tools: [
                { id: "calc", type: "HIDDEN_EVAL", actionExpr: "tilt_rad = 0; left_y = 0; right_y = 0" },
                { id: "b1", type: "BUTTON", label: "Divide both sides by 2", actionExpr: "step = 1; _completed = true", visibleWhen: "step == 0" }
            ],
            _developerNotes: text
        };
    }
}

// ----------------------------------------------------
// Lesson 4: Quadratic Equations
// ----------------------------------------------------
function getLesson4Config(slideIndex: number, text: string) {
    if (slideIndex === 0) {
        // Interactive square patch
        return {
            schemaVersion: 2,
            playgroundType: "SVG_SCENE",
            requireCompletion: true,
            viewBox: "0 0 800 400",
            objects: [
                { id: "bg", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: `<rect width="800" height="400" fill="#0f172a"/>` } },
                { id: "sq", assetType: "raw_svg", baseX: 400, baseY: 200, baseScale: 1, baseColor: "#10B981", customProps: { svgContent: `<rect x="-100" y="-100" width="200" height="200" fill="rgba(16,185,129,0.2)" stroke="#10B981" stroke-width="4"/>` }, bindings: [ { property: "scale", expression: "side / 5" } ] },
                { id: "txt", assetType: "raw_svg", baseX: 400, baseY: 170, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<text x="0" y="0" font-size="24" font-family="monospace" fill="#fff" text-anchor="middle">Area = </text>` } },
                ...Array.from({length: 5}).map((_, i) => ({
                    id: `a_${i+1}`, assetType: "raw_svg", baseX: 400, baseY: 210, baseScale: 1, baseColor: "#3B82F6", customProps: { svgContent: `<text x="0" y="0" font-size="32" font-weight="bold" font-family="monospace" fill="#3B82F6" text-anchor="middle">${(i+1)*(i+1)} m²</text>` }, bindings: [{ property: "opacity", expression: `(side == ${i+1}) * 1` }]
                }))
            ],
            variables: [
                { id: "side", value: 1, min: 1, max: 5 },
                { id: "_completed", value: false }
            ],
            tools: [
                { id: "b1", type: "BUTTON", label: "Smaller Side", actionExpr: "side = max(1, side - 1)" },
                { id: "b2", type: "BUTTON", label: "Larger Side", actionExpr: "side = min(5, side + 1); _completed = (side == 3)" }
            ],
            _developerNotes: text
        };
    } else if (slideIndex === 1) {
        return {
            schemaVersion: 2,
            playgroundType: "SVG_SCENE",
            requireCompletion: true,
            viewBox: "0 0 800 400",
            objects: [
                { id: "bg", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: `<rect width="800" height="400" fill="#0f172a"/>` } },
                { id: "eq", assetType: "raw_svg", baseX: 400, baseY: 150, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<text x="-30" y="0" font-size="64" font-weight="bold" font-family="monospace" fill="#fff" text-anchor="middle">x</text><text x="0" y="-30" font-size="40" font-weight="bold" font-family="monospace" fill="#eab308" text-anchor="middle">2</text><text x="70" y="0" font-size="64" font-weight="bold" font-family="monospace" fill="#fff" text-anchor="middle">= 9</text>` } },
                { id: "etym", assetType: "raw_svg", baseX: 400, baseY: 250, baseScale: 1, baseColor: "#3B82F6", customProps: { svgContent: `<text x="0" y="0" font-size="28" font-family="sans-serif" fill="#3B82F6" text-anchor="middle">"Quad" comes from the Latin "quadratus", meaning SQUARE!</text>` }, bindings: [{ property: "opacity", expression: "_completed * 1" }] }
            ],
            variables: [{ id: "_completed", value: false }],
            tools: [{ id: "b1", type: "BUTTON", label: "Reveal Etymology", actionExpr: "_completed = true", visibleWhen: "!_completed" }],
            _developerNotes: text
        };
    } else {
        return {
            schemaVersion: 2,
            playgroundType: "QUIZ",
            requireCompletion: true,
            quizzes: [
                {
                    id: "q_quad",
                    type: "MULTIPLE_CHOICE",
                    question: "Is there another number that, when multiplied by itself, also equals exactly 9?",
                    options: [
                        { id: "o1", text: "4.5", isCorrect: false },
                        { id: "o2", text: "-3", isCorrect: true },
                        { id: "o3", text: "81", isCorrect: false }
                    ],
                    explanation: "Correct! (-3) * (-3) = 9 because a negative times a negative yields a positive."
                }
            ],
            _developerNotes: text
        };
    }
}

const chaptersData = [
    {
        courseTitle: 'Mathematical Foundations',
        isHindi: false,
        chapterIndex: 5,
        chapterData: {
            title: "Equations",
            description: "Learn how to discover unknown truths using balance and symmetry.",
            order: 5,
            lessons: [
                {
                    title: "Why Equations Exist",
                    order: 0,
                    slides: [
                        getLesson1Config(0, "Imagine you are at a market. A merchant places a mystery box on one side of a balance scale and 5 identical 1-kilogram weights on the other side."),
                        getLesson1Config(1, "The word equation comes from the word equal. x = 5"),
                        getLesson1Config(2, "They are truth machines. As long as the scale remains balanced, whatever you discover must be true.")
                    ]
                },
                {
                    title: "Solving Linear Equations",
                    order: 1,
                    slides: [
                        getLesson2Config(0, "Imagine a box AND 2 extra weights on the left side, balancing perfectly with 7 weights on the right side.\n\n🎯 **Goal:** Remove weights from both sides to isolate the mystery box ($x$)!"),
                        getLesson2Config(1, `The golden rule of equations: Whatever you do to one side, you must do exactly the same to the other side.

[[if step == 0]]
🎯 **Interactive:** Click **Next Step** to apply the golden rule by subtracting 2 from both sides!
[[/if]]

[[if step == 1]]
Notice how we subtract **2** from both sides to keep the balance, shown by the highlighted **- 2** in yellow.

🎯 **Interactive:** Click **Next Step** to perform the calculation and reveal the final answer!
[[/if]]

[[if step == 2]]
✨ **Solved!** Subtracting 2 from both sides isolated the mystery box:

$$
x = 5
$$
[[/if]]`),
                        getLesson2Config(2, `We have the equation:

$$
3x = 12
$$

— three identical boxes balance 12 weights.

[[if divided == 0]]
🎯 **Interactive:** Click **Divide both sides by 3** to apply division equally to both sides of the equation!
[[/if]]

[[if divided == 1]]
↕️ **Step 1 done!** We applied $\\div 3$ to both sides:

$$\\frac{3x}{3} = \\frac{12}{3}$$

On the left, the 3s cancel. Now click **Simplify** to see the result!
[[/if]]

[[if divided == 2]]
✨ **Solved!** The 3s cancelled on the left, giving us:

$$
x = 4
$$

— each box weighs 4 kg!
[[/if]]`)
                    ]
                },
                {
                    title: "Multi-Step Equations",
                    order: 2,
                    slides: [
                        getLesson3Config(0, `Let's model the equation:

$$
2x + 4 = 10
$$

on our balance scale.

We have two mystery boxes ($2x$) and 4 extra weights on the left, balancing 10 weights on the right.

[[if state == 0]]
🎯 **Interactive:** Which step should we do first to isolate the boxes? Try clicking one of the buttons below.
[[/if]]

[[if state == -1]]
⚠️ **Oops!** If you divide by 2 first, you have to divide *everything* by 2, including the extra weights:

$$
\\frac{2x}{2} + \\frac{4}{2} = \\frac{10}{2}
$$

But often, people forget and get:

$$
x + 4 = 5
$$

The scale loses balance because we didn't apply the division equally to every term! Click **Reset** and try again.
[[/if]]

[[if state == 1]]
✅ **Correct!** It is much easier to subtract 4 from both sides first. This isolates the $2x$ term!
[[/if]]`),
                        getLesson3Config(1, `When solving multi-step equations, our goal is to isolate the mystery boxes.

Notice the 4 extra weights sitting on top of the boxes on the left? If we take them away, we have to do the same to the right side to keep the scale balanced.`),
                        getLesson3Config(2, `Now that the extra weights are gone, we have two mystery boxes balancing 6 weights.

Just like before, we can divide both sides into two equal groups to find the weight of a single box.`)
                    ]
                },
                {
                    title: "Quadratic Equations",
                    order: 3,
                    slides: [
                        getLesson4Config(0, `So far, our unknown $x$ represented simple weights. But what if our unknown is a physical dimension?

Imagine a square rug. We know its total area is $9 \\text{ m}^2$, but we don't know its side length $x$. Play with the side length of the square to find out what $x$ must be to equal an area of $9 \\text{ m}^2$!`),
                        getLesson4Config(1, `When an unknown is multiplied by itself to find an area ($x \\times x$), we write it as $x^2$. 

Equations involving a squared term are called **Quadratic Equations**. But wait... why "quad" (which usually means 4) for a power of 2? Click the button to reveal the secret!`),
                        getLesson4Config(2, `We just found that if $x = 3$, the area of our square is 9. 

But math deals with abstract numbers as well as physical objects. Here is a twist: is 3 the *only* solution to the equation $x^2 = 9$?`)
                    ]
                }
            ]
        }
    },
    {
        courseTitle: 'गणितीय नींव (Mathematical Foundations)',
        isHindi: true,
        chapterIndex: 5,
        chapterData: {
            title: "समीकरण (Equations)",
            description: "संतुलन और समरूपता का उपयोग करके अज्ञात सत्यों को खोजना सीखें।",
            order: 5,
            lessons: [
                {
                    title: "समीकरण क्यों मौजूद हैं (Why Equations Exist)",
                    order: 0,
                    slides: [
                        getLesson1Config(0, "कल्पना करें कि आप एक बाज़ार में हैं। एक व्यापारी तराजू के एक तरफ एक mystery box रखता है और दूसरी तरफ 5 एक-समान 1-किलोग्राम के weights रखता है।"),
                        getLesson1Config(1, "\"समीकरण (Equation)\" शब्द \"equal\" शब्द से आया है। x = 5"),
                        getLesson1Config(2, "ये सच्चाई की मशीनें हैं। जब तक तराजू balanced रहता है, आप जो भी खोजते हैं वह सच ही होगा।")
                    ]
                },
                {
                    title: "रैखिक समीकरण हल करना (Solving Linear Equations)",
                    order: 1,
                    slides: [
                        getLesson2Config(0, "कल्पना करें कि बाईं ओर एक बॉक्स और 2 extra weights हैं, जो दाईं ओर 7 weights के साथ बिल्कुल balance हो रहे हैं।\n\n🎯 **लक्ष्य (Goal):** रहस्यमयी बॉक्स ($x$) को अकेला (Isolate) करने के लिए दोनों तरफ से weights हटाएं!"),
                        getLesson2Config(1, `समीकरण का सुनहरा नियम (golden rule): आप एक तरफ जो भी करते हैं, आपको दूसरी तरफ भी बिल्कुल वैसा ही करना होगा।

[[if step == 0]]
🎯 **इंटरएक्टिव:** संतुलन बनाए रखने के लिए दोनों तरफ से 2 घटाने के लिए **Next Step** पर क्लिक करें!
[[/if]]

[[if step == 1]]
ध्यान दें कि संतुलन बनाए रखने के लिए हम दोनों तरफ से **2** घटाते हैं, जिसे पीले रंग (**- 2**) में हाईलाइट किया गया है।

🎯 **इंटरएक्टिव:** गणना करने और अंतिम उत्तर पाने के लिए **Next Step** पर क्लिक करें!
[[/if]]

[[if step == 2]]
✨ **हल (Solved)!** दोनों तरफ से 2 घटाने पर रहस्यमयी बॉक्स अकेला (Isolate) हो गया:

$$
x = 5
$$
[[/if]]`),
                        getLesson2Config(2, `क्या होगा यदि हमारे पास बाईं ओर 3 एक-समान बॉक्स हों ($3x$), जो दाईं ओर 12 weights के साथ balance हो रहे हों?

[[if divisor == 1]]
🎯 **इंटरएक्टिव:** दोनों तरफ को 3 बराबर समूहों (groups) में बांटने और एक अकेले बॉक्स का वज़न जानने के लिए **Divide by 3** पर क्लिक करें!
[[/if]]

[[if divisor == 3]]
✨ **विभाजित!** दोनों तरफ को 3 समूहों में बांटने पर पता चलता है कि 1 बॉक्स 4 weights के बराबर है:

$$
x = 4
$$
[[/if]]`)
                    ]
                },
                {
                    title: "बहु-चरणीय समीकरण (Multi-Step Equations)",
                    order: 2,
                    slides: [
                        getLesson3Config(0, `आइए अपने तराजू पर समीकरण:

$$
2x + 4 = 10
$$

का मॉडल बनाएं।

हमारे पास बाईं ओर दो रहस्यमयी बॉक्स ($2x$) और 4 अतिरिक्त weights हैं, जो दाईं ओर 10 weights के साथ balance हो रहे हैं।

[[if state == 0]]
🎯 **इंटरएक्टिव (Interactive):** बॉक्स को अकेला करने के लिए हमें पहले कौन सा कदम उठाना चाहिए? नीचे दिए गए बटनों में से किसी एक पर क्लिक करके देखें।
[[/if]]

[[if state == -1]]
⚠️ **Oops!** यदि आप पहले 2 से divide करते हैं, तो आपको *सब कुछ* 2 से divide करना होगा, अतिरिक्त weights को भी:

$$
\\frac{2x}{2} + \\frac{4}{2} = \\frac{10}{2}
$$

लेकिन अक्सर लोग इसे भूल जाते हैं और कर देते हैं:

$$
x + 4 = 5
$$

तराजू का संतुलन बिगड़ गया है! **Reset** पर क्लिक करें और फिर से प्रयास करें।
[[/if]]

[[if state == 1]]
✅ **सही (Correct)!** पहले दोनों तरफ से 4 घटाना (subtract) ज्यादा आसान है। इससे $2x$ term अकेला हो जाता है!
[[/if]]`),
                        getLesson3Config(1, `Multi-step equations को हल करते समय, हमारा लक्ष्य रहस्यमयी बॉक्स को अलग (isolate) करना होता है।

ध्यान दें कि बाईं ओर बॉक्स के ऊपर 4 अतिरिक्त weights रखे हैं? यदि हम उन्हें हटाते हैं, तो तराजू को संतुलित रखने के लिए हमें दाईं ओर भी वैसा ही करना होगा।`),
                        getLesson3Config(2, `अब जब अतिरिक्त weights हट गए हैं, तो हमारे पास 6 weights को balance करते हुए दो रहस्यमयी बॉक्स बचे हैं।

पहले की तरह, हम एक बॉक्स का वज़न जानने के लिए दोनों पक्षों को दो समान समूहों (equal groups) में divide कर सकते हैं।`)
                    ]
                },
                {
                    title: "द्विघात समीकरण (Quadratic Equations)",
                    order: 3,
                    slides: [
                        getLesson4Config(0, `अब तक, हमारा unknown $x$ साधारण weights को दर्शाता था। लेकिन क्या होगा यदि हमारा unknown किसी आकार (dimension) को दर्शाए?

कल्पना करें कि एक चौकोर (square) गलीचा है। हमें पता है कि उसका कुल क्षेत्रफल (Area) $9 \\text{ m}^2$ है, लेकिन हमें उसकी side की लंबाई $x$ नहीं पता। Square की side को adjust करके देखें कि $9 \\text{ m}^2$ का Area पाने के लिए $x$ क्या होना चाहिए!`),
                        getLesson4Config(1, `जब Area निकालने के लिए किसी unknown को उसी से गुणा किया जाता है ($x \\times x$), तो हम इसे $x^2$ लिखते हैं।

जिन equations में squared term होता है, उन्हें **द्विघात समीकरण (Quadratic Equations)** कहा जाता है। लेकिन ज़रा सोचिए... power 2 होने पर भी इसे "quad" (जिसका अर्थ आमतौर पर 4 होता है) क्यों कहते हैं? रहस्य जानने के लिए बटन पर क्लिक करें!`),
                        getLesson4Config(2, `हमने अभी देखा कि यदि $x = 3$ है, तो हमारे square का Area 9 होता है।

लेकिन गणित केवल भौतिक चीज़ों के बारे में नहीं है; यह numbers (संख्याओं) से भी जुड़ा है। यहाँ एक twist है: क्या $x^2 = 9$ equation का *एकमात्र* solution 3 ही है?`)
                    ]
                }
            ]
        }
    }
];

async function seedChapter() {
    for (const data of chaptersData) {
        console.log(`Processing course ${data.isHindi ? 'hi' : 'en'}...`);
        const course = await prisma.course.findFirst({
            where: { title: data.courseTitle },
            include: { chapters: true }
        });

        if (!course) {
            console.error(`Course not found: ${data.courseTitle}`);
            continue;
        }

        let chapter = course.chapters.find(c => c.order === data.chapterIndex);
        if (!chapter) {
            chapter = await prisma.chapter.create({
                data: {
                    courseId: course.id,
                    title: data.chapterData.title,
                    order: data.chapterData.order,
                }
            });
        }

        for (const lessonData of data.chapterData.lessons) {
            let lesson = await prisma.lesson.findFirst({
                where: {
                    chapterId: chapter.id,
                    order: lessonData.order
                }
            });

            if (!lesson) {
                lesson = await prisma.lesson.create({
                    data: {
                        chapterId: chapter.id,
                        title: lessonData.title,
                        order: lessonData.order,
                    }
                });
            } else {
                lesson = await prisma.lesson.update({
                    where: { id: lesson.id },
                    data: { title: lessonData.title }
                });
            }

            // Clear existing slides for this lesson and recreate slides cleanly
            await prisma.slide.deleteMany({
                where: { lessonId: lesson.id }
            });

            for (let i = 0; i < lessonData.slides.length; i++) {
                const config = lessonData.slides[i];
                await prisma.slide.create({
                    data: {
                        lessonId: lesson.id,
                        title: `Slide ${i + 1}`,
                        order: i,
                        content: config._developerNotes || "",
                        sandboxConfigJson: JSON.stringify(config)
                    }
                });
            }
            console.log(`Updated Lesson: ${lessonData.title} (${lesson.id}) with ${lessonData.slides.length} slides.`);
        }
    }
    console.log("Chapter 5 Seed complete.");
}

seedChapter()
    .catch(e => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });

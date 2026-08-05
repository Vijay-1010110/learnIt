import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// ----------------------------------------------------
// Lesson 1: Right-Angled Triangles
// ----------------------------------------------------
function getL1S1Config() {
    return {
        schemaVersion: 2, playgroundType: "SVG_SCENE", requireCompletion: true, viewBox: "0 0 800 400",
        objects: [
            { id: "bg", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: `<rect width="800" height="400" fill="#0f172a"/>` } },
            { id: "status_hdr", assetType: "raw_svg", baseX: 400, baseY: 18, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<text x="0" y="0" font-family="sans-serif" font-size="16" font-weight="bold" fill="#60a5fa" text-anchor="middle">Right-Angled Triangle: Identifying Hypotenuse, Opposite, & Adjacent</text>` } },
            
            // Triangle Interactive Scene
            { id: "tri_scene", assetType: "raw_svg", baseX: 400, baseY: 220, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<g font-family="sans-serif"></g>` }, bindings: [
                { property: "customProps.svgContent", expression: "state == 1 ? '<g font-family=\"sans-serif\"><polygon points=\"-180,80 140,80 140,-110\" fill=\"rgba(30, 41, 59, 0.85)\" stroke=\"#475569\" stroke-width=\"3\"/><rect x=\"114\" y=\"54\" width=\"26\" height=\"26\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"2.5\"/><text x=\"127\" y=\"72\" font-size=\"12\" font-weight=\"bold\" fill=\"#38bdf8\" text-anchor=\"middle\">90°</text><line x1=\"-180\" y1=\"80\" x2=\"140\" y2=\"-110\" stroke=\"#38bdf8\" stroke-width=\"7\"/><rect x=\"-150\" y=\"-50\" width=\"300\" height=\"36\" rx=\"8\" fill=\"#0f172a\" stroke=\"#38bdf8\" stroke-width=\"2\"/><text x=\"0\" y=\"-27\" font-size=\"15\" font-weight=\"bold\" fill=\"#38bdf8\" text-anchor=\"middle\">Hypotenuse (Longest Side Across 90°)</text></g>' : state == 2 ? '<g font-family=\"sans-serif\"><polygon points=\"-180,80 140,80 140,-110\" fill=\"rgba(30, 41, 59, 0.85)\" stroke=\"#475569\" stroke-width=\"3\"/><rect x=\"114\" y=\"54\" width=\"26\" height=\"26\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"2.5\"/><path d=\"M -135 80 A 45 45 0 0 0 -148 53\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"4\"/><text x=\"-120\" y=\"65\" font-size=\"15\" font-weight=\"bold\" fill=\"#f59e0b\">Angle θ</text><circle cx=\"-215\" cy=\"80\" r=\"18\" fill=\"#f59e0b\" stroke=\"#fff\" stroke-width=\"2.5\"/><text x=\"-215\" y=\"86\" font-size=\"18\" text-anchor=\"middle\">🧍</text><line x1=\"-160\" y1=\"80\" x2=\"130\" y2=\"-15\" stroke=\"#f43f5e\" stroke-width=\"3\" stroke-dasharray=\"8,6\"/><polygon points=\"130,-22 140,-15 130,-8\" fill=\"#f43f5e\"/><line x1=\"140\" y1=\"80\" x2=\"140\" y2=\"-110\" stroke=\"#f43f5e\" stroke-width=\"7\"/><rect x=\"155\" y=\"-30\" width=\"210\" height=\"36\" rx=\"8\" fill=\"#0f172a\" stroke=\"#f43f5e\" stroke-width=\"2\"/><text x=\"260\" y=\"-7\" font-size=\"15\" font-weight=\"bold\" fill=\"#fca5a5\" text-anchor=\"middle\">Opposite Side (Across θ)</text></g>' : '<g font-family=\"sans-serif\"><polygon points=\"-180,80 140,80 140,-110\" fill=\"rgba(30, 41, 59, 0.85)\" stroke=\"#475569\" stroke-width=\"3\"/><rect x=\"114\" y=\"54\" width=\"26\" height=\"26\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"2.5\"/><path d=\"M -135 80 A 45 45 0 0 0 -148 53\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"4\"/><text x=\"-120\" y=\"65\" font-size=\"15\" font-weight=\"bold\" fill=\"#f59e0b\">Angle θ</text><circle cx=\"-215\" cy=\"80\" r=\"18\" fill=\"#f59e0b\" stroke=\"#fff\" stroke-width=\"2.5\"/><text x=\"-215\" y=\"86\" font-size=\"18\" text-anchor=\"middle\">🧍</text><line x1=\"-180\" y1=\"80\" x2=\"140\" y2=\"80\" stroke=\"#10b981\" stroke-width=\"7\"/><rect x=\"-110\" y=\"100\" width=\"220\" height=\"36\" rx=\"8\" fill=\"#0f172a\" stroke=\"#10b981\" stroke-width=\"2\"/><text x=\"0\" y=\"123\" font-size=\"15\" font-weight=\"bold\" fill=\"#34d399\" text-anchor=\"middle\">Adjacent Side (Next to θ)</text></g>'" }
            ] }
        ],
        variables: [ { id: "state", value: 1 }, { id: "_completed", value: false } ],
        tools: [
            { id: "btn_next1", type: "BUTTON", label: "Next: Stand at Angle θ ➔", actionExpr: "state = 2", visibleWhen: "state == 1" },
            { id: "btn_next2", type: "BUTTON", label: "Next: See Adjacent Side ➔", actionExpr: "state = 3; _completed = true", visibleWhen: "state == 2" }
        ]
    };
}

// ----------------------------------------------------
// Lesson 2: Pythagoras Theorem (Intuition-First Discovery Arc)
// ----------------------------------------------------

// Slide 1: The Field Shortcut Problem (Park Field Scene)
function getL2S1Config() {
    return {
        schemaVersion: 2, playgroundType: "SVG_SCENE", requireCompletion: true, viewBox: "0 0 800 400",
        objects: [
            { id: "bg", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: `<rect width="800" height="400" fill="#0f172a"/>` } },
            { id: "status_hdr", assetType: "raw_svg", baseX: 400, baseY: 18, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<text x="0" y="0" font-family="sans-serif" font-size="16" font-weight="bold" fill="#60a5fa" text-anchor="middle">Slide 1: How Long is the Shortcut Across a Field?</text>` } },
            
            { id: "park_scene", assetType: "raw_svg", baseX: 400, baseY: 210, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<g font-family="sans-serif"></g>` }, bindings: [
                { property: "customProps.svgContent", expression: "path_mode == 1 ? '<g font-family=\"sans-serif\"><rect x=\"-160\" y=\"-100\" width=\"280\" height=\"180\" rx=\"16\" fill=\"rgba(16, 185, 129, 0.12)\" stroke=\"#10b981\" stroke-width=\"1.5\" stroke-dasharray=\"4 4\"/><text x=\"-20\" y=\"-70\" font-size=\"13\" font-weight=\"bold\" fill=\"#10b981\" text-anchor=\"middle\">🌳 City Park Field 🌳</text><path d=\"M -120 50 L 40 50 L 40 -70\" fill=\"none\" stroke=\"#cbd5e1\" stroke-width=\"12\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"-120\" y1=\"50\" x2=\"40\" y2=\"50\" stroke=\"#10b981\" stroke-width=\"6\"/><line x1=\"40\" y1=\"50\" x2=\"40\" y2=\"-70\" stroke=\"#f43f5e\" stroke-width=\"6\"/><circle cx=\"-120\" cy=\"50\" r=\"10\" fill=\"#38bdf8\"/><text x=\"-120\" y=\"54\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">Start</text><circle cx=\"40\" cy=\"-70\" r=\"10\" fill=\"#f59e0b\"/><text x=\"40\" y=\"-66\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">End</text><rect x=\"-65\" y=\"65\" width=\"130\" height=\"28\" rx=\"6\" fill=\"#1e293b\" stroke=\"#10b981\" stroke-width=\"1.5\"/><text x=\"0\" y=\"84\" font-size=\"14\" font-weight=\"bold\" fill=\"#34d399\" text-anchor=\"middle\">3 meters East 🚶</text><rect x=\"55\" y=\"-20\" width=\"130\" height=\"28\" rx=\"6\" fill=\"#1e293b\" stroke=\"#f43f5e\" stroke-width=\"1.5\"/><text x=\"120\" y=\"-1\" font-size=\"14\" font-weight=\"bold\" fill=\"#fca5a5\" text-anchor=\"middle\">4 meters North 🚶</text><rect x=\"-210\" y=\"-135\" width=\"420\" height=\"40\" rx=\"8\" fill=\"#1e293b\" stroke=\"#eab308\" stroke-width=\"2\"/><text x=\"0\" y=\"-110\" font-size=\"15\" font-weight=\"bold\" fill=\"#fde047\" text-anchor=\"middle\">Walking Around Corner: 3m + 4m = 7m 🚶</text></g>' : '<g font-family=\"sans-serif\"><rect x=\"-160\" y=\"-100\" width=\"280\" height=\"180\" rx=\"16\" fill=\"rgba(16, 185, 129, 0.12)\" stroke=\"#10b981\" stroke-width=\"1.5\" stroke-dasharray=\"4 4\"/><text x=\"-20\" y=\"-70\" font-size=\"13\" font-weight=\"bold\" fill=\"#10b981\" text-anchor=\"middle\">🌳 City Park Field 🌳</text><path d=\"M -120 50 L 40 50 L 40 -70\" fill=\"none\" stroke=\"#334155\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"-120\" y1=\"50\" x2=\"40\" y2=\"-70\" stroke=\"#f59e0b\" stroke-width=\"7\" stroke-dasharray=\"8 4\"/><circle cx=\"-120\" cy=\"50\" r=\"10\" fill=\"#38bdf8\"/><text x=\"-120\" y=\"54\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">Start</text><circle cx=\"40\" cy=\"-70\" r=\"10\" fill=\"#f59e0b\"/><text x=\"40\" y=\"-66\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">End</text><rect x=\"-85\" y=\"-35\" width=\"170\" height=\"32\" rx=\"8\" fill=\"#0f172a\" stroke=\"#f59e0b\" stroke-width=\"2\"/><text x=\"0\" y=\"-14\" font-size=\"15\" font-weight=\"bold\" fill=\"#f59e0b\" text-anchor=\"middle\">Direct Shortcut = 5m! 🏃</text><rect x=\"-230\" y=\"-135\" width=\"460\" height=\"42\" rx=\"8\" fill=\"#0f172a\" stroke=\"#10b981\" stroke-width=\"2.5\"/><text x=\"0\" y=\"-108\" font-size=\"15\" font-weight=\"bold\" fill=\"#34d399\" text-anchor=\"middle\">Shortcut is 5 meters (Saves 2m over walking around!) ⚡</text></g>'" }
            ] }
        ],
        variables: [ { id: "path_mode", value: 1 }, { id: "_completed", value: false } ],
        tools: [
            { id: "b_around", type: "BUTTON", label: "Walk Around (3m East + 4m North = 7m) 🚶", actionExpr: "path_mode = 1", visibleWhen: "path_mode == 2" },
            { id: "b_shortcut", type: "BUTTON", label: "Take Direct Shortcut Across Grass (5m) 🏃", actionExpr: "path_mode = 2; _completed = true", visibleWhen: "path_mode == 1" }
        ]
    };
}

// Slide 2: Building Squares out of Tiles
function getL2S2Config() {
    const greenGrid = `<rect x="-88" y="20" width="108" height="108" fill="none" stroke="#10b981" stroke-width="3"/><rect x="-88" y="20" width="36" height="36" fill="rgba(16,185,129,0.35)" stroke="#10b981" stroke-width="1.5"/><rect x="-52" y="20" width="36" height="36" fill="rgba(16,185,129,0.35)" stroke="#10b981" stroke-width="1.5"/><rect x="-16" y="20" width="36" height="36" fill="rgba(16,185,129,0.35)" stroke="#10b981" stroke-width="1.5"/><rect x="-88" y="56" width="36" height="36" fill="rgba(16,185,129,0.35)" stroke="#10b981" stroke-width="1.5"/><rect x="-52" y="56" width="36" height="36" fill="rgba(16,185,129,0.35)" stroke="#10b981" stroke-width="1.5"/><rect x="-16" y="56" width="36" height="36" fill="rgba(16,185,129,0.35)" stroke="#10b981" stroke-width="1.5"/><rect x="-88" y="92" width="36" height="36" fill="rgba(16,185,129,0.35)" stroke="#10b981" stroke-width="1.5"/><rect x="-52" y="92" width="36" height="36" fill="rgba(16,185,129,0.35)" stroke="#10b981" stroke-width="1.5"/><rect x="-16" y="92" width="36" height="36" fill="rgba(16,185,129,0.35)" stroke="#10b981" stroke-width="1.5"/>`;

    const pinkGrid = `<rect x="20" y="-124" width="144" height="144" fill="none" stroke="#f43f5e" stroke-width="3"/><rect x="20" y="-124" width="36" height="36" fill="rgba(244,63,94,0.35)" stroke="#f43f5e" stroke-width="1.5"/><rect x="56" y="-124" width="36" height="36" fill="rgba(244,63,94,0.35)" stroke="#f43f5e" stroke-width="1.5"/><rect x="92" y="-124" width="36" height="36" fill="rgba(244,63,94,0.35)" stroke="#f43f5e" stroke-width="1.5"/><rect x="128" y="-124" width="36" height="36" fill="rgba(244,63,94,0.35)" stroke="#f43f5e" stroke-width="1.5"/><rect x="20" y="-88" width="36" height="36" fill="rgba(244,63,94,0.35)" stroke="#f43f5e" stroke-width="1.5"/><rect x="56" y="-88" width="36" height="36" fill="rgba(244,63,94,0.35)" stroke="#f43f5e" stroke-width="1.5"/><rect x="92" y="-88" width="36" height="36" fill="rgba(244,63,94,0.35)" stroke="#f43f5e" stroke-width="1.5"/><rect x="128" y="-88" width="36" height="36" fill="rgba(244,63,94,0.35)" stroke="#f43f5e" stroke-width="1.5"/><rect x="20" y="-52" width="36" height="36" fill="rgba(244,63,94,0.35)" stroke="#f43f5e" stroke-width="1.5"/><rect x="56" y="-52" width="36" height="36" fill="rgba(244,63,94,0.35)" stroke="#f43f5e" stroke-width="1.5"/><rect x="92" y="-52" width="36" height="36" fill="rgba(244,63,94,0.35)" stroke="#f43f5e" stroke-width="1.5"/><rect x="128" y="-52" width="36" height="36" fill="rgba(244,63,94,0.35)" stroke="#f43f5e" stroke-width="1.5"/><rect x="20" y="-16" width="36" height="36" fill="rgba(244,63,94,0.35)" stroke="#f43f5e" stroke-width="1.5"/><rect x="56" y="-16" width="36" height="36" fill="rgba(244,63,94,0.35)" stroke="#f43f5e" stroke-width="1.5"/><rect x="92" y="-16" width="36" height="36" fill="rgba(244,63,94,0.35)" stroke="#f43f5e" stroke-width="1.5"/><rect x="128" y="-16" width="36" height="36" fill="rgba(244,63,94,0.35)" stroke="#f43f5e" stroke-width="1.5"/>`;

    const combinedHypotGrid = `<g transform="rotate(-53.13, -88, 20)"><rect x="-88" y="-160" width="180" height="180" fill="rgba(245,158,11,0.25)" stroke="#f59e0b" stroke-width="3.5"/><rect x="-88" y="-160" width="36" height="36" fill="rgba(16,185,129,0.5)" stroke="#10b981" stroke-width="1.5"/><rect x="-52" y="-160" width="36" height="36" fill="rgba(16,185,129,0.5)" stroke="#10b981" stroke-width="1.5"/><rect x="-16" y="-160" width="36" height="36" fill="rgba(16,185,129,0.5)" stroke="#10b981" stroke-width="1.5"/><rect x="20" y="-160" width="36" height="36" fill="rgba(16,185,129,0.5)" stroke="#10b981" stroke-width="1.5"/><rect x="56" y="-160" width="36" height="36" fill="rgba(16,185,129,0.5)" stroke="#10b981" stroke-width="1.5"/><rect x="-88" y="-124" width="36" height="36" fill="rgba(16,185,129,0.5)" stroke="#10b981" stroke-width="1.5"/><rect x="-52" y="-124" width="36" height="36" fill="rgba(16,185,129,0.5)" stroke="#10b981" stroke-width="1.5"/><rect x="-16" y="-124" width="36" height="36" fill="rgba(16,185,129,0.5)" stroke="#10b981" stroke-width="1.5"/><rect x="20" y="-124" width="36" height="36" fill="rgba(16,185,129,0.5)" stroke="#10b981" stroke-width="1.5"/><rect x="56" y="-124" width="36" height="36" fill="rgba(244,63,94,0.5)" stroke="#f43f5e" stroke-width="1.5"/><rect x="-88" y="-88" width="36" height="36" fill="rgba(244,63,94,0.5)" stroke="#f43f5e" stroke-width="1.5"/><rect x="-52" y="-88" width="36" height="36" fill="rgba(244,63,94,0.5)" stroke="#f43f5e" stroke-width="1.5"/><rect x="-16" y="-88" width="36" height="36" fill="rgba(244,63,94,0.5)" stroke="#f43f5e" stroke-width="1.5"/><rect x="20" y="-88" width="36" height="36" fill="rgba(244,63,94,0.5)" stroke="#f43f5e" stroke-width="1.5"/><rect x="56" y="-88" width="36" height="36" fill="rgba(244,63,94,0.5)" stroke="#f43f5e" stroke-width="1.5"/><rect x="-88" y="-52" width="36" height="36" fill="rgba(244,63,94,0.5)" stroke="#f43f5e" stroke-width="1.5"/><rect x="-52" y="-52" width="36" height="36" fill="rgba(244,63,94,0.5)" stroke="#f43f5e" stroke-width="1.5"/><rect x="-16" y="-52" width="36" height="36" fill="rgba(244,63,94,0.5)" stroke="#f43f5e" stroke-width="1.5"/><rect x="20" y="-52" width="36" height="36" fill="rgba(244,63,94,0.5)" stroke="#f43f5e" stroke-width="1.5"/><rect x="56" y="-52" width="36" height="36" fill="rgba(244,63,94,0.5)" stroke="#f43f5e" stroke-width="1.5"/><rect x="-88" y="-16" width="36" height="36" fill="rgba(244,63,94,0.5)" stroke="#f43f5e" stroke-width="1.5"/><rect x="-52" y="-16" width="36" height="36" fill="rgba(244,63,94,0.5)" stroke="#f43f5e" stroke-width="1.5"/><rect x="-16" y="-16" width="36" height="36" fill="rgba(244,63,94,0.5)" stroke="#f43f5e" stroke-width="1.5"/><rect x="20" y="-16" width="36" height="36" fill="rgba(244,63,94,0.5)" stroke="#f43f5e" stroke-width="1.5"/><rect x="56" y="-16" width="36" height="36" fill="rgba(244,63,94,0.5)" stroke="#f43f5e" stroke-width="1.5"/><text x="2" y="-70" font-size="16" font-weight="bold" fill="#ffffff" text-anchor="middle">25 Tiles (5×5)</text></g>`;

    return {
        schemaVersion: 2, playgroundType: "SVG_SCENE", requireCompletion: true, viewBox: "0 0 800 400",
        objects: [
            { id: "bg", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: `<rect width="800" height="400" fill="#0f172a"/>` } },
            { id: "status_hdr", assetType: "raw_svg", baseX: 400, baseY: 18, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<text x="0" y="0" font-family="sans-serif" font-size="16" font-weight="bold" fill="#60a5fa" text-anchor="middle">Slide 2: Turning 1D Lines into 2D Physical Tile Grids</text>` } },
            
            { id: "tile_scene", assetType: "raw_svg", baseX: 400, baseY: 220, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<g font-family="sans-serif"></g>` }, bindings: [
                { property: "customProps.svgContent", expression: `t_step == 1 ? '<g font-family=\"sans-serif\"><polygon points=\"-88,20 20,20 20,-124\" fill=\"rgba(30, 41, 59, 0.85)\" stroke=\"#38bdf8\" stroke-width=\"4\"/><rect x=\"0\" y=\"2\" width=\"20\" height=\"18\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"2\"/><rect x=\"-105\" y=\"38\" width=\"140\" height=\"32\" rx=\"6\" fill=\"#1e293b\" stroke=\"#10b981\" stroke-width=\"1.5\"/><text x=\"-35\" y=\"59\" font-size=\"14\" font-weight=\"bold\" fill=\"#34d399\" text-anchor=\"middle\">Side a = 3 meters</text><rect x=\"38\" y=\"-68\" width=\"140\" height=\"32\" rx=\"6\" fill=\"#1e293b\" stroke=\"#f43f5e\" stroke-width=\"1.5\"/><text x=\"108\" y=\"-47\" font-size=\"14\" font-weight=\"bold\" fill=\"#fca5a5\" text-anchor=\"middle\">Side b = 4 meters</text><rect x=\"-155\" y=\"-75\" width=\"140\" height=\"32\" rx=\"6\" fill=\"#1e293b\" stroke=\"#38bdf8\" stroke-width=\"1.5\"/><text x=\"-85\" y=\"-54\" font-size=\"14\" font-weight=\"bold\" fill=\"#38bdf8\" text-anchor=\"middle\">Shortcut c = ?</text></g>' : t_step == 2 ? '<g font-family=\"sans-serif\"><polygon points=\"-88,20 20,20 20,-124\" fill=\"rgba(30, 41, 59, 0.85)\" stroke=\"#38bdf8\" stroke-width=\"4\"/><rect x=\"0\" y=\"2\" width=\"20\" height=\"18\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"2\"/>${greenGrid}<text x=\"-34\" y=\"150\" font-size=\"15\" font-weight=\"bold\" fill=\"#34d399\" text-anchor=\"middle\">Base Square: 9 Tiles (3×3)</text></g>' : t_step == 3 ? '<g font-family=\"sans-serif\"><polygon points=\"-88,20 20,20 20,-124\" fill=\"rgba(30, 41, 59, 0.85)\" stroke=\"#38bdf8\" stroke-width=\"4\"/><rect x=\"0\" y=\"2\" width=\"20\" height=\"18\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"2\"/>${greenGrid}${pinkGrid}<text x=\"-34\" y=\"150\" font-size=\"15\" font-weight=\"bold\" fill=\"#34d399\" text-anchor=\"middle\">Base: 9 Tiles</text><text x=\"92\" y=\"42\" font-size=\"15\" font-weight=\"bold\" fill=\"#fca5a5\" text-anchor=\"middle\">Wall: 16 Tiles</text></g>' : '<g font-family=\"sans-serif\"><polygon points=\"-88,20 20,20 20,-124\" fill=\"rgba(30, 41, 59, 0.85)\" stroke=\"#38bdf8\" stroke-width=\"4\"/><rect x=\"0\" y=\"2\" width=\"20\" height=\"18\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"2\"/>${greenGrid}${pinkGrid}${combinedHypotGrid}<rect x=\"-250\" y=\"142\" width=\"500\" height=\"42\" rx=\"10\" fill=\"#0f172a\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/><text x=\"0\" y=\"168\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\"><tspan fill=\"#34d399\">9 Base Tiles</tspan><tspan fill=\"#cbd5e1\"> + </tspan><tspan fill=\"#fca5a5\">16 Wall Tiles</tspan><tspan fill=\"#cbd5e1\"> = </tspan><tspan fill=\"#f59e0b\">25 Shortcut Tiles</tspan><tspan fill=\"#38bdf8\">  ➔  Side = 5m!</tspan></text></g>'` }
            ] }
        ],
        variables: [ { id: "t_step", value: 1 }, { id: "_completed", value: false } ],
        tools: [
            { id: "b_t1", type: "BUTTON", label: "Build 3×3 Grid on Base (9 Tiles) 🟩", actionExpr: "t_step = 2", visibleWhen: "t_step == 1" },
            { id: "b_t2", type: "BUTTON", label: "Build 4×4 Grid on Wall (16 Tiles) 🟥", actionExpr: "t_step = 3", visibleWhen: "t_step == 2" },
            { id: "b_t3", type: "BUTTON", label: "Pack 9+16=25 Tiles on Diagonal (5×5 Grid) 🟨", actionExpr: "t_step = 4; _completed = true", visibleWhen: "t_step == 3" }
        ]
    };
}

// Slide 3: The 4-Triangle Rearrangement Proof (Why Area A + Area B = Area C)
function getL2S3Config() {
    return {
        schemaVersion: 2, playgroundType: "SVG_SCENE", requireCompletion: true, viewBox: "0 0 800 400",
        objects: [
            { id: "bg", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: `<rect width="800" height="400" fill="#0f172a"/>` } },
            { id: "status_hdr", assetType: "raw_svg", baseX: 400, baseY: 18, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<text x="0" y="0" font-family="sans-serif" font-size="16" font-weight="bold" fill="#60a5fa" text-anchor="middle">Slide 3: Physical Rearrangement Proof inside 7×7 Frame</text>` } },
            
            { id: "rearrange_scene", assetType: "raw_svg", baseX: 400, baseY: 200, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<g font-family="sans-serif"></g>` }, bindings: [
                { property: "customProps.svgContent", expression: "proof_mode == 1 ? '<g font-family=\"sans-serif\"><rect x=\"-140\" y=\"-120\" width=\"280\" height=\"280\" fill=\"#1e293b\" stroke=\"#38bdf8\" stroke-width=\"4\" rx=\"6\"/><polygon points=\"-140,-120 -140,0 -20,-120\" fill=\"rgba(56, 189, 248, 0.4)\" stroke=\"#38bdf8\" stroke-width=\"2\"/><polygon points=\"-20,-120 140,-120 140,0\" fill=\"rgba(56, 189, 248, 0.4)\" stroke=\"#38bdf8\" stroke-width=\"2\"/><polygon points=\"-140,160 -140,0 20,160\" fill=\"rgba(56, 189, 248, 0.4)\" stroke=\"#38bdf8\" stroke-width=\"2\"/><polygon points=\"20,160 140,160 140,0\" fill=\"rgba(56, 189, 248, 0.4)\" stroke=\"#38bdf8\" stroke-width=\"2\"/><rect x=\"-20\" y=\"0\" width=\"160\" height=\"160\" fill=\"rgba(244, 63, 94, 0.4)\" stroke=\"#f43f5e\" stroke-width=\"3\"/><text x=\"60\" y=\"85\" font-size=\"16\" font-weight=\"bold\" fill=\"#fca5a5\" text-anchor=\"middle\">b² = 16</text><rect x=\"-140\" y=\"-120\" width=\"120\" height=\"120\" fill=\"rgba(16, 185, 129, 0.4)\" stroke=\"#10b981\" stroke-width=\"3\"/><text x=\"-80\" y=\"-55\" font-size=\"16\" font-weight=\"bold\" fill=\"#34d399\" text-anchor=\"middle\">a² = 9</text><rect x=\"-230\" y=\"175\" width=\"460\" height=\"38\" rx=\"8\" fill=\"#0f172a\" stroke=\"#10b981\" stroke-width=\"2\"/><text x=\"0\" y=\"199\" font-size=\"15\" font-weight=\"bold\" fill=\"#34d399\" text-anchor=\"middle\">Leftover Empty Area = a² (9) + b² (16) = 25</text></g>' : '<g font-family=\"sans-serif\"><rect x=\"-140\" y=\"-120\" width=\"280\" height=\"280\" fill=\"#1e293b\" stroke=\"#38bdf8\" stroke-width=\"4\" rx=\"6\"/><polygon points=\"-140,-120 -20,-120 -140,40\" fill=\"rgba(56, 189, 248, 0.4)\" stroke=\"#38bdf8\" stroke-width=\"2\"/><polygon points=\"-20,-120 140,-120 140,-40\" fill=\"rgba(56, 189, 248, 0.4)\" stroke=\"#38bdf8\" stroke-width=\"2\"/><polygon points=\"140,-40 140,160 20,160\" fill=\"rgba(56, 189, 248, 0.4)\" stroke=\"#38bdf8\" stroke-width=\"2\"/><polygon points=\"20,160 -140,160 -140,40\" fill=\"rgba(56, 189, 248, 0.4)\" stroke=\"#38bdf8\" stroke-width=\"2\"/><polygon points=\"-140,40 -20,-120 140,-40 20,160\" fill=\"rgba(245, 158, 11, 0.45)\" stroke=\"#f59e0b\" stroke-width=\"3.5\"/><text x=\"0\" y=\"15\" font-size=\"20\" font-weight=\"bold\" fill=\"#f59e0b\" text-anchor=\"middle\">c² = 25</text><text x=\"0\" y=\"40\" font-size=\"15\" font-weight=\"bold\" fill=\"#f59e0b\" text-anchor=\"middle\">(Side c = 5)</text><rect x=\"-250\" y=\"175\" width=\"500\" height=\"38\" rx=\"8\" fill=\"#0f172a\" stroke=\"#f59e0b\" stroke-width=\"2\"/><text x=\"0\" y=\"199\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\"><tspan fill=\"#34d399\">a² (9)</tspan><tspan fill=\"#cbd5e1\"> + </tspan><tspan fill=\"#fca5a5\">b² (16)</tspan><tspan fill=\"#cbd5e1\"> = </tspan><tspan fill=\"#f59e0b\">c² (25)</tspan><tspan fill=\"#38bdf8\">  ➔  Same Leftover Area!</tspan></text></g>'" }
            ] }
        ],
        variables: [ { id: "proof_mode", value: 1 }, { id: "_completed", value: false } ],
        tools: [
            { id: "b_proof2", type: "BUTTON", label: "Slide 4 Triangles to Corners (Reveal c²) 🔄", actionExpr: "proof_mode = 2; _completed = true", visibleWhen: "proof_mode == 1" },
            { id: "b_proof1", type: "BUTTON", label: "Show Original Two Squares (a² + b²) 🔙", actionExpr: "proof_mode = 1", visibleWhen: "proof_mode == 2" }
        ]
    };
}

// Slide 4: Mathematical Synthesis & Calculation
function getL2S4Config() {
    return {
        schemaVersion: 2, playgroundType: "SVG_SCENE", requireCompletion: true, viewBox: "0 0 800 400",
        objects: [
            { id: "bg", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: `<rect width="800" height="400" fill="#0f172a"/>` } },
            { id: "status_hdr", assetType: "raw_svg", baseX: 400, baseY: 22, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<text x="0" y="0" font-family="sans-serif" font-size="17" font-weight="bold" fill="#60a5fa" text-anchor="middle">Slide 4: Mathematical Synthesis & Equation Solver</text>` } },
            
            { id: "math_step_scene", assetType: "raw_svg", baseX: 400, baseY: 210, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<g font-family="sans-serif"></g>` }, bindings: [
                { property: "customProps.svgContent", expression: "m_step == 1 ? '<g font-family=\"sans-serif\"><rect x=\"-240\" y=\"-85\" width=\"480\" height=\"150\" rx=\"14\" fill=\"#1e293b\" stroke=\"#38bdf8\" stroke-width=\"2.5\"/><text x=\"0\" y=\"-42\" font-size=\"18\" font-weight=\"bold\" fill=\"#38bdf8\" text-anchor=\"middle\">Step 1: Identify Given Side Lengths</text><text x=\"0\" y=\"2\" font-size=\"22\" font-weight=\"bold\" fill=\"#34d399\" text-anchor=\"middle\">Side a = 3   |   Side b = 4</text><text x=\"0\" y=\"42\" font-size=\"15\" fill=\"#cbd5e1\" text-anchor=\"middle\">Objective: Calculate Hypotenuse (c)</text></g>' : m_step == 2 ? '<g font-family=\"sans-serif\"><rect x=\"-240\" y=\"-85\" width=\"480\" height=\"150\" rx=\"14\" fill=\"#1e293b\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/><text x=\"0\" y=\"-42\" font-size=\"18\" font-weight=\"bold\" fill=\"#f59e0b\" text-anchor=\"middle\">Step 2: State Pythagoras Formula</text><text x=\"0\" y=\"12\" font-size=\"28\" font-weight=\"bold\" fill=\"#f59e0b\" text-anchor=\"middle\">a² + b² = c²</text></g>' : m_step == 3 ? '<g font-family=\"sans-serif\"><rect x=\"-250\" y=\"-95\" width=\"500\" height=\"170\" rx=\"14\" fill=\"#1e293b\" stroke=\"#f43f5e\" stroke-width=\"2.5\"/><text x=\"0\" y=\"-55\" font-size=\"18\" font-weight=\"bold\" fill=\"#f43f5e\" text-anchor=\"middle\">Step 3: Substitute Values & Square Terms</text><text x=\"0\" y=\"-12\" font-size=\"22\" font-weight=\"bold\" fill=\"#fca5a5\" text-anchor=\"middle\">3² + 4² = c²</text><text x=\"0\" y=\"38\" font-size=\"24\" font-weight=\"bold\" fill=\"#fca5a5\" text-anchor=\"middle\">9 + 16 = c²</text></g>' : m_step == 4 ? '<g font-family=\"sans-serif\"><rect x=\"-240\" y=\"-85\" width=\"480\" height=\"150\" rx=\"14\" fill=\"#1e293b\" stroke=\"#10b981\" stroke-width=\"2.5\"/><text x=\"0\" y=\"-42\" font-size=\"18\" font-weight=\"bold\" fill=\"#10b981\" text-anchor=\"middle\">Step 4: Combine Square Areas</text><text x=\"0\" y=\"18\" font-size=\"30\" font-weight=\"bold\" fill=\"#34d399\" text-anchor=\"middle\">25 = c²</text></g>' : '<g font-family=\"sans-serif\"><rect x=\"-260\" y=\"-105\" width=\"520\" height=\"190\" rx=\"16\" fill=\"#1e293b\" stroke=\"#10b981\" stroke-width=\"3.5\"/><text x=\"0\" y=\"-60\" font-size=\"18\" font-weight=\"bold\" fill=\"#10b981\" text-anchor=\"middle\">Step 5: Take Square Root of Both Sides</text><text x=\"0\" y=\"-15\" font-size=\"24\" font-weight=\"bold\" fill=\"#38bdf8\" text-anchor=\"middle\">c = √25</text><text x=\"0\" y=\"42\" font-size=\"34\" font-weight=\"bold\" fill=\"#f59e0b\" text-anchor=\"middle\">c = 5</text></g>'" }
            ] }
        ],
        variables: [ { id: "m_step", value: 1 }, { id: "_completed", value: false } ],
        tools: [
            { id: "b_m1", type: "BUTTON", label: "Step 2: Apply Formula (a² + b² = c²) 📐", actionExpr: "m_step = 2", visibleWhen: "m_step == 1" },
            { id: "b_m2", type: "BUTTON", label: "Step 3: Substitute & Square (3² + 4²) ✏️", actionExpr: "m_step = 3", visibleWhen: "m_step == 2" },
            { id: "b_m3", type: "BUTTON", label: "Step 4: Combine Areas (9 + 16 = 25) ➕", actionExpr: "m_step = 4", visibleWhen: "m_step == 3" },
            { id: "b_m4", type: "BUTTON", label: "Step 5: Take Square Root (c = √25 = 5) 🚀", actionExpr: "m_step = 5; _completed = true", visibleWhen: "m_step == 4" }
        ]
    };
}

// ----------------------------------------------------
// Lesson 3: The Sine Ratio
// ----------------------------------------------------
function getL3S1Config() {
    return {
        schemaVersion: 2, playgroundType: "SVG_SCENE", requireCompletion: true, viewBox: "0 0 800 400",
        objects: [
            { id: "bg", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: `<rect width="800" height="400" fill="#0f172a"/>` } },
            { id: "status_hdr", assetType: "raw_svg", baseX: 400, baseY: 18, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<text x="0" y="0" font-family="sans-serif" font-size="16" font-weight="bold" fill="#60a5fa" text-anchor="middle">The Sine Ratio: Opposite / Hypotenuse (30° Angle)</text>` } },
            
            { id: "sine_scene", assetType: "raw_svg", baseX: 400, baseY: 220, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<g font-family="sans-serif"></g>` }, bindings: [
                { property: "customProps.svgContent", expression: "scale_m == 1 ? '<g font-family=\"sans-serif\"><polygon points=\"-150,60 150,60 150,-25\" fill=\"rgba(30, 41, 59, 0.85)\" stroke=\"#38bdf8\" stroke-width=\"3.5\"/><path d=\"M -110 60 A 40 40 0 0 0 -124 38\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"3\"/><text x=\"-95\" y=\"50\" font-size=\"14\" font-weight=\"bold\" fill=\"#f59e0b\">30°</text><rect x=\"165\" y=\"0\" width=\"130\" height=\"32\" rx=\"6\" fill=\"#0f172a\" stroke=\"#f43f5e\" stroke-width=\"1.5\"/><text x=\"230\" y=\"21\" font-size=\"15\" font-weight=\"bold\" fill=\"#fca5a5\" text-anchor=\"middle\">Opposite = 1</text><rect x=\"-50\" y=\"-25\" width=\"140\" height=\"32\" rx=\"6\" fill=\"#0f172a\" stroke=\"#38bdf8\" stroke-width=\"1.5\"/><text x=\"20\" y=\"-4\" font-size=\"15\" font-weight=\"bold\" fill=\"#38bdf8\" text-anchor=\"middle\">Hypotenuse = 2</text><rect x=\"-160\" y=\"-90\" width=\"320\" height=\"38\" rx=\"8\" fill=\"#1e293b\" stroke=\"#38bdf8\" stroke-width=\"2\"/><text x=\"0\" y=\"-65\" font-size=\"16\" font-weight=\"bold\" fill=\"#38bdf8\" text-anchor=\"middle\">Ratio: 1 / 2 = 0.5</text></g>' : scale_m == 2 ? '<g font-family=\"sans-serif\"><polygon points=\"-210,80 210,80 210,-40\" fill=\"rgba(30, 41, 59, 0.85)\" stroke=\"#38bdf8\" stroke-width=\"4\"/><path d=\"M -170 80 A 40 40 0 0 0 -184 58\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"3.5\"/><text x=\"-155\" y=\"70\" font-size=\"14\" font-weight=\"bold\" fill=\"#f59e0b\">30°</text><rect x=\"225\" y=\"10\" width=\"130\" height=\"32\" rx=\"6\" fill=\"#0f172a\" stroke=\"#f43f5e\" stroke-width=\"1.5\"/><text x=\"290\" y=\"31\" font-size=\"15\" font-weight=\"bold\" fill=\"#fca5a5\" text-anchor=\"middle\">Opposite = 2</text><rect x=\"-50\" y=\"-15\" width=\"140\" height=\"32\" rx=\"6\" fill=\"#0f172a\" stroke=\"#38bdf8\" stroke-width=\"1.5\"/><text x=\"20\" y=\"6\" font-size=\"15\" font-weight=\"bold\" fill=\"#38bdf8\" text-anchor=\"middle\">Hypotenuse = 4</text><rect x=\"-180\" y=\"-95\" width=\"360\" height=\"38\" rx=\"8\" fill=\"#1e293b\" stroke=\"#38bdf8\" stroke-width=\"2\"/><text x=\"0\" y=\"-70\" font-size=\"16\" font-weight=\"bold\" fill=\"#38bdf8\" text-anchor=\"middle\">Ratio: 2 / 4 = 0.5 (Locked for 30°!)</text></g>' : '<g font-family=\"sans-serif\"><rect x=\"-200\" y=\"-75\" width=\"400\" height=\"95\" rx=\"14\" fill=\"#1e293b\" stroke=\"#10b981\" stroke-width=\"3\"/><text x=\"0\" y=\"-30\" font-size=\"22\" font-weight=\"bold\" fill=\"#34d399\" text-anchor=\"middle\">sin(30°) = Opposite / Hypotenuse</text><text x=\"0\" y=\"8\" font-size=\"18\" font-weight=\"bold\" fill=\"#f59e0b\" text-anchor=\"middle\">sin(30°) = 0.5 (Always!)</text></g>'" }
            ] }
        ],
        variables: [ { id: "scale_m", value: 1 }, { id: "_completed", value: false } ],
        tools: [
            { id: "b_grow", type: "BUTTON", label: "Grow Triangle (Scale 2x) 📐", actionExpr: "scale_m = 2", visibleWhen: "scale_m == 1" },
            { id: "b_name", type: "BUTTON", label: "Name Ratio (Sine) ✨", actionExpr: "scale_m = 3; _completed = true", visibleWhen: "scale_m == 2" }
        ]
    };
}

// ----------------------------------------------------
// Lesson 4: Cosine and Tangent Ratios
// ----------------------------------------------------
function getL4S1Config() {
    return {
        schemaVersion: 2, playgroundType: "SVG_SCENE", requireCompletion: true, viewBox: "0 0 800 400",
        objects: [
            { id: "bg", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: `<rect width="800" height="400" fill="#0f172a"/>` } },
            { id: "status_hdr", assetType: "raw_svg", baseX: 400, baseY: 18, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<text x="0" y="0" font-family="sans-serif" font-size="16" font-weight="bold" fill="#60a5fa" text-anchor="middle">Three Fundamental Ratios: Sine, Cosine, & Tangent</text>` } },
            
            { id: "trig_pair_scene", assetType: "raw_svg", baseX: 400, baseY: 220, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<g font-family="sans-serif"></g>` }, bindings: [
                { property: "customProps.svgContent", expression: "ratio_type == 1 ? '<g font-family=\"sans-serif\"><polygon points=\"-170,70 170,70 170,-70\" fill=\"rgba(30, 41, 59, 0.85)\" stroke=\"#475569\" stroke-width=\"2.5\"/><path d=\"M -125 70 A 45 45 0 0 0 -134 49\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"3.5\"/><text x=\"-115\" y=\"62\" font-size=\"15\" font-weight=\"bold\" fill=\"#f59e0b\">θ</text><line x1=\"170\" y1=\"70\" x2=\"170\" y2=\"-70\" stroke=\"#f43f5e\" stroke-width=\"7\"/><line x1=\"-170\" y1=\"70\" x2=\"170\" y2=\"-70\" stroke=\"#38bdf8\" stroke-width=\"7\"/><rect x=\"-190\" y=\"-115\" width=\"380\" height=\"38\" rx=\"8\" fill=\"#1e293b\" stroke=\"#38bdf8\" stroke-width=\"2\"/><text x=\"0\" y=\"-90\" font-size=\"16\" font-weight=\"bold\" fill=\"#38bdf8\" text-anchor=\"middle\">Sine (SOH) = Opposite / Hypotenuse</text></g>' : ratio_type == 2 ? '<g font-family=\"sans-serif\"><polygon points=\"-170,70 170,70 170,-70\" fill=\"rgba(30, 41, 59, 0.85)\" stroke=\"#475569\" stroke-width=\"2.5\"/><path d=\"M -125 70 A 45 45 0 0 0 -134 49\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"3.5\"/><text x=\"-115\" y=\"62\" font-size=\"15\" font-weight=\"bold\" fill=\"#f59e0b\">θ</text><line x1=\"-170\" y1=\"70\" x2=\"170\" y2=\"70\" stroke=\"#10b981\" stroke-width=\"7\"/><line x1=\"-170\" y1=\"70\" x2=\"170\" y2=\"-70\" stroke=\"#38bdf8\" stroke-width=\"7\"/><rect x=\"-190\" y=\"-115\" width=\"380\" height=\"38\" rx=\"8\" fill=\"#1e293b\" stroke=\"#10b981\" stroke-width=\"2\"/><text x=\"0\" y=\"-90\" font-size=\"16\" font-weight=\"bold\" fill=\"#34d399\" text-anchor=\"middle\">Cosine (CAH) = Adjacent / Hypotenuse</text></g>' : '<g font-family=\"sans-serif\"><polygon points=\"-170,70 170,70 170,-70\" fill=\"rgba(30, 41, 59, 0.85)\" stroke=\"#475569\" stroke-width=\"2.5\"/><path d=\"M -125 70 A 45 45 0 0 0 -134 49\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"3.5\"/><text x=\"-115\" y=\"62\" font-size=\"15\" font-weight=\"bold\" fill=\"#f59e0b\">θ</text><line x1=\"170\" y1=\"70\" x2=\"170\" y2=\"-70\" stroke=\"#f43f5e\" stroke-width=\"7\"/><line x1=\"-170\" y1=\"70\" x2=\"170\" y2=\"70\" stroke=\"#10b981\" stroke-width=\"7\"/><rect x=\"-190\" y=\"-115\" width=\"380\" height=\"38\" rx=\"8\" fill=\"#1e293b\" stroke=\"#f59e0b\" stroke-width=\"2\"/><text x=\"0\" y=\"-90\" font-size=\"16\" font-weight=\"bold\" fill=\"#f59e0b\" text-anchor=\"middle\">Tangent (TOA) = Opposite / Adjacent</text></g>'" }
            ] }
        ],
        variables: [ { id: "ratio_type", value: 1 }, { id: "_completed", value: false } ],
        tools: [
            { id: "b_cos", type: "BUTTON", label: "Show Cosine (Adjacent / Hypotenuse) 🟩", actionExpr: "ratio_type = 2", visibleWhen: "ratio_type == 1" },
            { id: "b_tan", type: "BUTTON", label: "Show Tangent (Opposite / Adjacent) 🟧", actionExpr: "ratio_type = 3; _completed = true", visibleWhen: "ratio_type == 2" }
        ]
    };
}

// ----------------------------------------------------
// Lesson 5: Using SOH CAH TOA
// ----------------------------------------------------
function getL5S1Config() {
    return {
        schemaVersion: 2, playgroundType: "SVG_SCENE", requireCompletion: true, viewBox: "0 0 800 400",
        objects: [
            { id: "bg", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: `<rect width="800" height="400" fill="#0f172a"/>` } },
            { id: "status_hdr", assetType: "raw_svg", baseX: 400, baseY: 18, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<text x="0" y="0" font-family="sans-serif" font-size="16" font-weight="bold" fill="#60a5fa" text-anchor="middle">Solving Missing Sides with SOH CAH TOA (Angle = 40°, Adj = 10)</text>` } },
            
            { id: "soh_scene", assetType: "raw_svg", baseX: 400, baseY: 220, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<g font-family="sans-serif"></g>` }, bindings: [
                { property: "customProps.svgContent", expression: "solve_step == 1 ? '<g font-family=\"sans-serif\"><polygon points=\"-170,70 170,70 170,-70\" fill=\"rgba(30, 41, 59, 0.85)\" stroke=\"#38bdf8\" stroke-width=\"3.5\"/><path d=\"M -125 70 A 45 45 0 0 0 -134 49\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"3.5\"/><text x=\"-112\" y=\"62\" font-size=\"15\" font-weight=\"bold\" fill=\"#f59e0b\">40°</text><rect x=\"-70\" y=\"90\" width=\"140\" height=\"32\" rx=\"6\" fill=\"#0f172a\" stroke=\"#10b981\" stroke-width=\"1.5\"/><text x=\"0\" y=\"111\" font-size=\"15\" font-weight=\"bold\" fill=\"#34d399\" text-anchor=\"middle\">Adjacent = 10</text><rect x=\"185\" y=\"-15\" width=\"140\" height=\"32\" rx=\"6\" fill=\"#0f172a\" stroke=\"#f43f5e\" stroke-width=\"1.5\"/><text x=\"255\" y=\"6\" font-size=\"15\" font-weight=\"bold\" fill=\"#fca5a5\" text-anchor=\"middle\">Opposite = ?</text></g>' : solve_step == 2 ? '<g font-family=\"sans-serif\"><rect x=\"-190\" y=\"-75\" width=\"380\" height=\"95\" rx=\"14\" fill=\"#1e293b\" stroke=\"#f59e0b\" stroke-width=\"3\"/><text x=\"0\" y=\"-30\" font-size=\"24\" font-weight=\"bold\" fill=\"#f59e0b\" text-anchor=\"middle\">SOH   CAH   [TOA]</text><text x=\"0\" y=\"8\" font-size=\"15\" fill=\"#34d399\" text-anchor=\"middle\">TOA: tan(40°) = Opposite / Adjacent</text></g>' : solve_step == 3 ? '<g font-family=\"sans-serif\"><rect x=\"-200\" y=\"-75\" width=\"400\" height=\"80\" rx=\"12\" fill=\"#1e293b\" stroke=\"#38bdf8\" stroke-width=\"2.5\"/><text x=\"0\" y=\"-25\" font-size=\"22\" font-weight=\"bold\" fill=\"#38bdf8\" text-anchor=\"middle\">tan(40°) = Opposite / 10</text></g>' : '<g font-family=\"sans-serif\"><rect x=\"-220\" y=\"-85\" width=\"440\" height=\"110\" rx=\"14\" fill=\"#1e293b\" stroke=\"#10b981\" stroke-width=\"3\"/><text x=\"0\" y=\"-35\" font-size=\"20\" font-weight=\"bold\" fill=\"#34d399\" text-anchor=\"middle\">Opposite = 10 × tan(40°)</text><text x=\"0\" y=\"10\" font-size=\"24\" font-weight=\"bold\" fill=\"#f59e0b\" text-anchor=\"middle\">Opposite ≈ 8.39</text></g>'" }
            ] }
        ],
        variables: [ { id: "solve_step", value: 1 }, { id: "_completed", value: false } ],
        tools: [
            { id: "b_check", type: "BUTTON", label: "Check SOH CAH TOA 🔍", actionExpr: "solve_step = 2", visibleWhen: "solve_step == 1" },
            { id: "b_eq", type: "BUTTON", label: "Set Up Equation ✏️", actionExpr: "solve_step = 3", visibleWhen: "solve_step == 2" },
            { id: "b_solve", type: "BUTTON", label: "Solve Equation (Multiply by 10) 🚀", actionExpr: "solve_step = 4; _completed = true", visibleWhen: "solve_step == 3" }
        ]
    };
}

// ----------------------------------------------------
// Lesson 6: Finding Angles
// ----------------------------------------------------
function getL6S1Config() {
    return {
        schemaVersion: 2, playgroundType: "SVG_SCENE", requireCompletion: true, viewBox: "0 0 800 400",
        objects: [
            { id: "bg", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: `<rect width="800" height="400" fill="#0f172a"/>` } },
            { id: "status_hdr", assetType: "raw_svg", baseX: 400, baseY: 18, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<text x="0" y="0" font-family="sans-serif" font-size="16" font-weight="bold" fill="#60a5fa" text-anchor="middle">Inverse Trigonometry: Finding Mystery Angles (Opp = 3, Hyp = 5)</text>` } },
            
            { id: "inverse_scene", assetType: "raw_svg", baseX: 400, baseY: 220, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<g font-family="sans-serif"></g>` }, bindings: [
                { property: "customProps.svgContent", expression: "inv_step == 1 ? '<g font-family=\"sans-serif\"><polygon points=\"-160,70 160,70 160,-55\" fill=\"rgba(30, 41, 59, 0.85)\" stroke=\"#38bdf8\" stroke-width=\"3.5\"/><path d=\"M -115 70 A 45 45 0 0 0 -120 54\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"3.5\"/><text x=\"-100\" y=\"62\" font-size=\"15\" font-weight=\"bold\" fill=\"#f59e0b\">θ = ?</text><rect x=\"175\" y=\"-10\" width=\"130\" height=\"32\" rx=\"6\" fill=\"#0f172a\" stroke=\"#f43f5e\" stroke-width=\"1.5\"/><text x=\"240\" y=\"11\" font-size=\"15\" font-weight=\"bold\" fill=\"#fca5a5\" text-anchor=\"middle\">Opp = 3</text><rect x=\"-50\" y=\"-20\" width=\"130\" height=\"32\" rx=\"6\" fill=\"#0f172a\" stroke=\"#38bdf8\" stroke-width=\"1.5\"/><text x=\"15\" y=\"1\" font-size=\"15\" font-weight=\"bold\" fill=\"#38bdf8\" text-anchor=\"middle\">Hyp = 5</text><rect x=\"-140\" y=\"-95\" width=\"280\" height=\"36\" rx=\"8\" fill=\"#1e293b\" stroke=\"#f59e0b\" stroke-width=\"2\"/><text x=\"0\" y=\"-72\" font-size=\"15\" font-weight=\"bold\" fill=\"#f59e0b\" text-anchor=\"middle\">sin(θ) = 3 / 5 = 0.6</text></g>' : inv_step == 2 ? '<g font-family=\"sans-serif\"><rect x=\"-190\" y=\"-75\" width=\"380\" height=\"80\" rx=\"12\" fill=\"#1e293b\" stroke=\"#38bdf8\" stroke-width=\"2.5\"/><text x=\"0\" y=\"-25\" font-size=\"22\" font-weight=\"bold\" fill=\"#38bdf8\" text-anchor=\"middle\">θ = sin⁻¹(0.6)</text></g>' : '<g font-family=\"sans-serif\"><polygon points=\"-160,70 160,70 160,-55\" fill=\"rgba(30, 41, 59, 0.85)\" stroke=\"#38bdf8\" stroke-width=\"3.5\"/><path d=\"M -115 70 A 45 45 0 0 0 -120 54\" fill=\"none\" stroke=\"#10b981\" stroke-width=\"3.5\"/><text x=\"-100\" y=\"62\" font-size=\"15\" font-weight=\"bold\" fill=\"#34d399\">θ = 36.9°</text><rect x=\"-160\" y=\"-95\" width=\"320\" height=\"40\" rx=\"10\" fill=\"#1e293b\" stroke=\"#10b981\" stroke-width=\"2.5\"/><text x=\"0\" y=\"-69\" font-size=\"17\" font-weight=\"bold\" fill=\"#34d399\" text-anchor=\"middle\">✅ Mystery Angle θ = 36.9°</text></g>'" }
            ] }
        ],
        variables: [ { id: "inv_step", value: 1 }, { id: "_completed", value: false } ],
        tools: [
            { id: "b_rev", type: "BUTTON", label: "Reverse (Inverse Sine) 🔄", actionExpr: "inv_step = 2", visibleWhen: "inv_step == 1" },
            { id: "b_calc", type: "BUTTON", label: "Calculate Angle 🧮", actionExpr: "inv_step = 3; _completed = true", visibleWhen: "inv_step == 2" }
        ]
    };
}

// ----------------------------------------------------
// Lesson 7: Trigonometric Identities
// ----------------------------------------------------
function getL7S1Config() {
    return {
        schemaVersion: 2, playgroundType: "SVG_SCENE", requireCompletion: true, viewBox: "0 0 800 400",
        objects: [
            { id: "bg", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: `<rect width="800" height="400" fill="#0f172a"/>` } },
            { id: "status_hdr", assetType: "raw_svg", baseX: 400, baseY: 18, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<text x="0" y="0" font-family="sans-serif" font-size="16" font-weight="bold" fill="#60a5fa" text-anchor="middle">Pythagorean Trigonometric Identity: sin²(θ) + cos²(θ) = 1</text>` } },
            
            { id: "identity_scene", assetType: "raw_svg", baseX: 400, baseY: 220, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<g font-family="sans-serif"></g>` }, bindings: [
                { property: "customProps.svgContent", expression: "id_step == 1 ? '<g font-family=\"sans-serif\"><polygon points=\"-150,60 150,60 150,-40\" fill=\"rgba(30, 41, 59, 0.85)\" stroke=\"#38bdf8\" stroke-width=\"3.5\"/><path d=\"M -110 60 A 40 40 0 0 0 -117 46\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"3.5\"/><text x=\"-100\" y=\"54\" font-size=\"15\" font-weight=\"bold\" fill=\"#f59e0b\">θ</text><rect x=\"-60\" y=\"-20\" width=\"150\" height=\"34\" rx=\"6\" fill=\"#0f172a\" stroke=\"#38bdf8\" stroke-width=\"1.5\"/><text x=\"15\" y=\"2\" font-size=\"15\" font-weight=\"bold\" fill=\"#38bdf8\" text-anchor=\"middle\">Hypotenuse c = 1</text></g>' : id_step == 2 ? '<g font-family=\"sans-serif\"><polygon points=\"-150,60 150,60 150,-40\" fill=\"rgba(30, 41, 59, 0.85)\" stroke=\"#38bdf8\" stroke-width=\"3.5\"/><path d=\"M -110 60 A 40 40 0 0 0 -117 46\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"3.5\"/><text x=\"-100\" y=\"54\" font-size=\"15\" font-weight=\"bold\" fill=\"#f59e0b\">θ</text><rect x=\"165\" y=\"-10\" width=\"140\" height=\"34\" rx=\"6\" fill=\"#0f172a\" stroke=\"#f43f5e\" stroke-width=\"1.5\"/><text x=\"235\" y=\"12\" font-size=\"15\" font-weight=\"bold\" fill=\"#fca5a5\" text-anchor=\"middle\">Opp = sin(θ)</text><rect x=\"-60\" y=\"80\" width=\"140\" height=\"34\" rx=\"6\" fill=\"#0f172a\" stroke=\"#10b981\" stroke-width=\"1.5\"/><text x=\"10\" y=\"102\" font-size=\"15\" font-weight=\"bold\" fill=\"#34d399\" text-anchor=\"middle\">Adj = cos(θ)</text></g>' : id_step == 3 ? '<g font-family=\"sans-serif\"><rect x=\"-160\" y=\"-75\" width=\"320\" height=\"75\" rx=\"12\" fill=\"#1e293b\" stroke=\"#38bdf8\" stroke-width=\"2.5\"/><text x=\"0\" y=\"-30\" font-size=\"24\" font-weight=\"bold\" fill=\"#38bdf8\" text-anchor=\"middle\">a² + b² = c²</text></g>' : id_step == 4 ? '<g font-family=\"sans-serif\"><rect x=\"-160\" y=\"-75\" width=\"320\" height=\"75\" rx=\"12\" fill=\"#1e293b\" stroke=\"#38bdf8\" stroke-width=\"2.5\"/><text x=\"0\" y=\"-30\" font-size=\"24\" font-weight=\"bold\" fill=\"#38bdf8\" text-anchor=\"middle\">a² + b² = 1²</text></g>' : '<g font-family=\"sans-serif\"><rect x=\"-220\" y=\"-85\" width=\"440\" height=\"105\" rx=\"16\" fill=\"#1e293b\" stroke=\"#10b981\" stroke-width=\"3.5\"/><text x=\"0\" y=\"-32\" font-size=\"24\" font-weight=\"bold\" fill=\"#34d399\" text-anchor=\"middle\">sin²(θ) + cos²(θ) = 1</text><text x=\"0\" y=\"7\" font-size=\"14\" fill=\"#cbd5e1\" text-anchor=\"middle\">Always true for any angle θ!</text></g>'" }
            ] }
        ],
        variables: [ { id: "id_step", value: 1 }, { id: "_completed", value: false } ],
        tools: [
            { id: "b_lbl", type: "BUTTON", label: "Label Sides (sin θ & cos θ) 🏷️", actionExpr: "id_step = 2", visibleWhen: "id_step == 1" },
            { id: "b_prep", type: "BUTTON", label: "Prepare Pythagoras Equation 📐", actionExpr: "id_step = 3", visibleWhen: "id_step == 2" },
            { id: "b_subc", type: "BUTTON", label: "Substitute c = 1 1️⃣", actionExpr: "id_step = 4", visibleWhen: "id_step == 3" },
            { id: "b_subab", type: "BUTTON", label: "Substitute Sides to Form Identity ✨", actionExpr: "id_step = 5; _completed = true", visibleWhen: "id_step == 4" }
        ]
    };
}

// ----------------------------------------------------
// Bilingual Slide Markdown Contents
// ----------------------------------------------------
const slideContentsEn = [
    // Lesson 1
    [
        "Imagine a ladder leaning against a wall. The ground, the wall, and the ladder form a right-angled triangle.\n\nThe longest side across from the 90-degree corner is always called the **Hypotenuse**.\n\n$$\n\\text{Hypotenuse} \\implies \\text{Side Across From } 90^\\circ\n$$\n\nClick **Next** below to step into a corner and identify the other sides!"
    ],
    // Lesson 2: Pythagoras Theorem (4 Slides Discovery Arc)
    [
        // Slide 1: The Field Shortcut Problem (Curiosity & Reality)
        "Imagine walking 3 meters East across a park, then turning a sharp 90° corner and walking 4 meters North.\n\nIf you want to take a direct diagonal shortcut straight back to where you started, how long is your shortcut?\n\nCan you just add the two walking distances ($3 + 4 = 7$)?\n\nNo! Walking around the corner is 7 meters. The diagonal shortcut cuts straight through the middle, so it MUST be shorter than 7 meters!\n\n$$\n\\text{Walking Around Corner} = 3 + 4 = 7\\text{ meters}\n$$\n\n$$\n\\text{Direct Diagonal Shortcut} = 5\\text{ meters}\n$$\n\nClick the buttons below to compare walking around the corner versus taking the 5-meter shortcut!",

        // Slide 2: Building Squares out of Tiles
        "How did ancient builders calculate that a 3m base and 4m wall creates a 5m diagonal shortcut?\n\nThey discovered a surprising physical secret: Instead of looking at 1D line lengths, **build a 2D square of tiles on each side**!\n\n- **Base ($3\\text{m}$)**: Builds a $3 \\times 3$ grid $= 9$ tiles.\n- **Wall ($4\\text{m}$)**: Builds a $4 \\times 4$ grid $= 16$ tiles.\n\n$$\n\\text{Total Ground Tiles} = 9 + 16 = 25 \\text{ tiles}\n$$\n\nIf you pack all 25 tiles along the diagonal, it forms a **$5 \\times 5$ square**! A 25-tile square HAS side lengths of **5 meters** ($\\\sqrt{25} = 5$)!\n\nClick below to build the physical tile grids and pack the 25 tiles on the diagonal!",

        // Slide 3: The Universal Proof — Does This Tile Magic Always Work?
        "Was 3-4-5 just a lucky coincidence? Or does the area of the two side squares ALWAYS equal the diagonal square?\n\nLet us test it for ANY right-angled corner:\n\nImagine a large square frame of size $(a + b)$. Inside it, we place 4 identical right-angled triangles.\n\n- **Layout 1**: Leftover empty space leaves TWO squares: $a^2$ and $b^2$. Total empty area $= a^2 + b^2$.\n- **Layout 2**: Shift the 4 triangles to the 4 corners! The empty space in the middle tilts into a SINGLE square of side $c$ ($c^2$).\n\n$$\n\\text{Empty Space 1 } (a^2 + b^2) = \\text{Empty Space 2 } (c^2) \\implies a^2 + b^2 = c^2\n$$\n\nClick **Slide 4 Triangles to Corners** below to watch the empty area morph into $c^2$!",

        // Slide 4: Naming & Shorthand — Pythagoras Theorem
        "Over 2,500 years ago, ancient Greek mathematician **Pythagoras** (and builders in India, Egypt, and China) formalized this universal physical discovery:\n\nFor ANY right-angled triangle, the area of the two side squares equals the area of the diagonal square:\n\n$$\na^2 + b^2 = c^2 \\implies c = \\sqrt{a^2 + b^2}\n$$\n\nFor our 3-4-5 field shortcut:\n\n$$\nc = \\sqrt{3^2 + 4^2} = \\sqrt{9 + 16} = \\sqrt{25} = 5\\text{ meters}\n$$\n\nClick through the steps below to simplify the equation step-by-step!"
    ],
    // Lesson 3
    [
        "For any specific angle, the ratio of the **Opposite** side divided by the **Hypotenuse** stays perfectly constant!\n\nWe call this permanent proportion the **Sine Ratio**:\n\n$$\n\\sin(\\theta) = \\frac{\\text{Opposite}}{\\text{Hypotenuse}}\n$$\n\n$$\n\\sin(30^\\circ) = \\frac{1}{2} = 0.5\n$$\n\nClick **Grow Triangle** to scale up the triangle and see the ratio stay locked at 0.5!"
    ],
    // Lesson 4
    [
        "Just as Sine links Opposite and Hypotenuse, the other side pairs also form permanent ratios:\n\n- **Cosine (cos)**: Adjacent / Hypotenuse\n- **Tangent (tan)**: Opposite / Adjacent\n\n$$\n\\cos(\\theta) = \\frac{\\text{Adjacent}}{\\text{Hypotenuse}} \\quad | \\quad \\tan(\\theta) = \\frac{\\text{Opposite}}{\\text{Adjacent}}\n$$\n\nClick the buttons below to inspect Cosine and Tangent pairings!"
    ],
    // Lesson 5
    [
        "How do we remember which ratio to use? We use the famous memory shortcut **SOH CAH TOA**!\n\nSuppose we have an angle of $40^\\circ$, Adjacent side $= 10$, and want to find Opposite side:\n\n$$\n\\tan(40^\\circ) = \\frac{\\text{Opposite}}{10}\n$$\n\n$$\n\\text{Opposite} = 10 \\times \\tan(40^\\circ) \\approx 8.39\n$$\n\nClick **Check SOH CAH TOA** below to solve for the missing side!"
    ],
    // Lesson 6
    [
        "What if we know the side lengths and want to work backwards to find the mystery angle?\n\nWe use **Inverse Trigonometry** ($\sin^{-1}$):\n\n$$\n\\sin(\\theta) = 0.6 \\implies \\theta = \\sin^{-1}(0.6) \\approx 36.9^\\circ\n$$\n\nClick **Reverse** below to perform the inverse lookup and reveal the mystery angle!"
    ],
    // Lesson 7
    [
        "What happens if we combine Pythagoras ($a^2 + b^2 = c^2$) with a right triangle of Hypotenuse $= 1$?\n\nThe Opposite side becomes $\sin(\\theta)$ and the Adjacent side becomes $\cos(\\theta)$, yielding the most famous trigonometric identity:\n\n$$\n\\sin^2(\\theta) + \\cos^2(\\theta) = 1\n$$\n\nClick through the steps below to substitute the terms and uncover the identity!"
    ]
];

const slideContentsHi = [
    // Lesson 1
    [
        "दीवार के सहारे टिकी सीढ़ी की कल्पना करें। ज़मीन, दीवार और सीढ़ी एक समकोण त्रिभुज बनाते हैं।\n\n90-डिग्री के कोने के ठीक सामने वाली सबसे लंबी भुजा को हमेशा **कर्ण (Hypotenuse)** कहा जाता है।\n\n$$\n\\text{Hypotenuse} \\implies \\text{Longest Side Across From } 90^\\circ\n$$\n\nअन्य भुजाओं की पहचान करने के लिए नीचे **Next** पर क्लिक करें!"
    ],
    // Lesson 2: पाइथागोरस प्रमेय (4 Slides Discovery Arc)
    [
        // Slide 1
        "एक पार्क में 3 मीटर पूर्व चलने, फिर एक तीखे 90° कोने पर मुड़कर 4 मीटर उत्तर चलने की कल्पना करें।\n\nयदि आप सीधे प्रारंभिक बिंदु पर वापस जाने के लिए सीधा तिरछा शॉर्टकट लेते हैं, तो आपका शॉर्टकट कितना लंबा होगा?\n\nक्या आप दोनों चलने की दूरियों को जोड़ सकते हैं ($3 + 4 = 7$)?\n\nनहीं! कोने के चारों ओर चलना 7 मीटर है। तिरछा शॉर्टकट सीधे बीच से होकर गुज़रता है, इसलिए यह 7 मीटर से छोटा होना चाहिए!\n\n$$\n\\text{Walking Around Corner} = 3 + 4 = 7\\text{ meters}\n$$\n\n$$\n\\text{Direct Diagonal Shortcut} = 5\\text{ meters}\n$$\n\nकोने के चारों ओर चलने और 5-मीटर के शॉर्टकट की तुलना करने के लिए नीचे दिए गए बटनों पर क्लिक करें!",

        // Slide 2
        "प्राचीन राजगीरों ने यह कैसे पता लगाया कि 3 मीटर आधार और 4 मीटर दीवार से 5 मीटर का तिरछा शॉर्टकट बनता है?\n\nउन्होंने एक आश्चर्यजनक भौतिक रहस्य की खोज की: 1D रेखा की लंबाइयों को देखने के बजाय, **प्रत्येक भुजा पर टाइलों का एक 2D वर्ग बनाएँ**!\n\n- **आधार ($3\\text{m}$)**: $3 \\times 3$ ग्रिड $= 9$ टाइलें बनाता है।\n- **दीवार ($4\\text{m}$)**: $4 \\times 4$ ग्रिड $= 16$ टाइलें बनाता है।\n\n$$\n\\text{कुल ज़मीनी टाइलें} = 9 + 16 = 25 \\text{ टाइलें}\n$$\n\nयदि आप सभी 25 टाइलों को तिरछी रेखा पर पैक करते हैं, तो यह एक **$5 \\times 5$ वर्ग** बनाता है! 25-टाइल वाले वर्ग की भुजा की लंबाई **5 मीटर** ($\\\sqrt{25} = 5$) होती है!\n\nभौतिक टाइल ग्रिड बनाने और 25 टाइलों को तिरछी रेखा पर पैक करने के लिए नीचे क्लिक करें!",

        // Slide 3
        "क्या 3-4-5 केवल एक संयोग था? या दो भुजाओं के वर्गों का क्षेत्रफल हमेशा तिरछे वर्ग के बराबर होता है?\n\nआइए किसी भी समकोण कोने के लिए इसका परीक्षण करें:\n\n$(a + b)$ आकार के एक बड़े वर्गाकार फ्रेम की कल्पना करें। इसके अंदर हम 4 समान समकोण त्रिभुज रखते हैं।\n\n- **लेआउट 1**: खाली स्थान दो वर्ग छोड़ता है: $a^2$ और $b^2$। कुल खाली क्षेत्रफल $= a^2 + b^2$।\n- **लेआउट 2**: 4 त्रिभुजों को 4 कोनों पर सरकाएँ! बीच का खाली स्थान भुजा $c$ के एक एकल वर्ग ($c^2$) में बदल जाता है।\n\n$$\n\\text{Empty Space 1 } (a^2 + b^2) = \\text{Empty Space 2 } (c^2) \\implies a^2 + b^2 = c^2\n$$\n\nखाली स्थान को $c^2$ में बदलते देखने के लिए नीचे **Slide 4 Triangles to Corners** पर क्लिक करें!",

        // Slide 4
        "2,500 साल से भी पहले, प्राचीन यूनानी गणितज्ञ **पाइथागोरस** (और भारत, मिस्र और चीन के राजगीरों) ने इस सार्वभौमिक भौतिक खोज को गणितीय संकेतन में संक्षेप में व्यक्त किया:\n\nकिसी भी समकोण त्रिभुज के लिए, दो भुजाओं के वर्गों का क्षेत्रफल तिरछे वर्ग के क्षेत्रफल के बराबर होता है:\n\n$$\na^2 + b^2 = c^2 \\implies c = \\sqrt{a^2 + b^2}\n$$\n\nहमारे 3-4-5 फ़ील्ड शॉर्टकट के लिए:\n\n$$\nc = \\sqrt{3^2 + 4^2} = \\sqrt{9 + 16} = \\sqrt{25} = 5\\text{ मीटर}\n$$\n\nसमीकरण को चरण-दर-चरण सरल बनाने के लिए नीचे दिए गए चरणों पर क्लिक करें!"
    ],
    // Lesson 3
    [
        "किसी भी कोण के लिए, **Opposite (लंब)** और **Hypotenuse (कर्ण)** का अनुपात हमेशा स्थिर रहता है!\n\nइस अनुपात को **साइन अनुपात (Sine Ratio)** कहा जाता है:\n\n$$\n\\sin(\\theta) = \\frac{\\text{Opposite}}{\\text{Hypotenuse}}\n$$\n\n$$\n\\sin(30^\\circ) = \\frac{1}{2} = 0.5\n$$\n\nत्रिभुज को बड़ा करने और अनुपात 0.5 पर लॉक देखने के लिए **Grow Triangle** पर क्लिक करें!"
    ],
    // Lesson 4
    [
        "जिस तरह Sine, Opposite और Hypotenuse को जोड़ता है, उसी तरह अन्य जोड़े भी स्थिर अनुपात बनाते हैं:\n\n- **Cosine (cos)**: Adjacent / Hypotenuse\n- **Tangent (tan)**: Opposite / Adjacent\n\n$$\n\\cos(\\theta) = \\frac{\\text{Adjacent}}{\\text{Hypotenuse}} \\quad | \\quad \\tan(\\theta) = \\frac{\\text{Opposite}}{\\text{Adjacent}}\n$$\n\nCosine और Tangent जोड़ों को देखने के लिए नीचे बटनों पर क्लिक करें!"
    ],
    // Lesson 5
    [
        "हम कैसे याद रखें कि किस अनुपात का उपयोग करना है? हम **SOH CAH TOA** का उपयोग करते हैं!\n\nमान लीजिए कोण $40^\\circ$, Adjacent $= 10$, और हमें Opposite खोजना है:\n\n$$\n\\tan(40^\\circ) = \\frac{\\text{Opposite}}{10} \\implies \\text{Opposite} = 10 \\times \\tan(40^\\circ) \\approx 8.39\n$$\n\nअज्ञात भुजा हल करने के लिए नीचे **Check SOH CAH TOA** पर क्लिक करें!"
    ],
    // Lesson 6
    [
        "क्या होगा यदि हमें भुजाएँ पता हों और हम रहस्यमयी कोण खोजना चाहते हों?\n\nहम **प्रतिलोम त्रिकोणमिति (Inverse Trigonometry)** का उपयोग करते हैं:\n\n$$\n\\sin(\\theta) = 0.6 \\implies \\theta = \\sin^{-1}(0.6) \\approx 36.9^\\circ\n$$\n\nकोण खोजने के लिए नीचे **Reverse** पर क्लिक करें!"
    ],
    // Lesson 7
    [
        "क्या होगा यदि हम पाइथागोरस ($a^2 + b^2 = c^2$) को Hypotenuse $= 1$ वाले त्रिभुज के साथ मिला दें?\n\nOpposite भुजा $\sin(\\theta)$ और Adjacent भुजा $\cos(\\theta)$ बन जाती है:\n\n$$\n\\sin^2(\\theta) + \\cos^2(\\theta) = 1\n$$\n\nसर्वसमिका को उजागर करने के लिए नीचे दिए गए चरणों पर क्लिक करें!"
    ]
];

async function seed() {
    console.log("Seeding Chapter 10: Trigonometry Basics...");
    const enCourse = await prisma.course.findFirst({ where: { title: "Mathematical Foundations" } });
    const hiCourse = await prisma.course.findFirst({ where: { title: "गणितीय नींव (Mathematical Foundations)" } });

    if (!enCourse || !hiCourse) {
        console.error("Courses not found. Run previous seeds first.");
        return;
    }

    const courses = [
        { db: enCourse, isHindi: false },
        { db: hiCourse, isHindi: true }
    ];

    for (const c of courses) {
        const chapterTitle = c.isHindi ? "त्रिकोणमिति के मूल सिद्धांत (Trigonometry Basics)" : "Trigonometry Basics";
        
        let chapter = await prisma.chapter.findFirst({ where: { title: chapterTitle, courseId: c.db.id } });
        if (!chapter) {
            chapter = await prisma.chapter.create({ data: { title: chapterTitle, courseId: c.db.id, order: 10 } });
        } else {
            await prisma.chapter.update({ where: { id: chapter.id }, data: { order: 10 } });
        }

        const lessons = [
            { title: "Right-Angled Triangles", hiTitle: "समकोण त्रिभुज", configs: [getL1S1Config] },
            { title: "Pythagoras Theorem", hiTitle: "पाइथागोरस प्रमेय", configs: [getL2S1Config, getL2S2Config, getL2S3Config, getL2S4Config] },
            { title: "The Sine Ratio", hiTitle: "साइन अनुपात", configs: [getL3S1Config] },
            { title: "Cosine and Tangent Ratios", hiTitle: "कोसाइन और टेंजेंट अनुपात", configs: [getL4S1Config] },
            { title: "Using SOH CAH TOA", hiTitle: "SOH CAH TOA का उपयोग", configs: [getL5S1Config] },
            { title: "Finding Angles", hiTitle: "कोण खोजना", configs: [getL6S1Config] },
            { title: "Trigonometric Identities", hiTitle: "त्रिकोणमितीय सर्वसमिकाएँ", configs: [getL7S1Config] }
        ];

        let lessonOrder = 1;
        for (let lIdx = 0; lIdx < lessons.length; lIdx++) {
            const lData = lessons[lIdx];
            const lTitle = c.isHindi ? lData.hiTitle : lData.title;

            let lesson = await prisma.lesson.findFirst({
                where: { chapterId: chapter.id, title: lTitle }
            });

            if (!lesson) {
                lesson = await prisma.lesson.create({
                    data: {
                        chapterId: chapter.id,
                        title: lTitle,
                        order: lessonOrder++
                    }
                });
            }

            const slideTexts = c.isHindi ? slideContentsHi[lIdx] : slideContentsEn[lIdx];

            for (let sIdx = 0; sIdx < slideTexts.length; sIdx++) {
                const configGen = lData.configs[sIdx] || lData.configs[0];
                const sandboxConfig = configGen();

                const existingSlide = await prisma.slide.findFirst({
                    where: { lessonId: lesson.id, order: sIdx + 1 }
                });

                if (existingSlide) {
                    await prisma.slide.update({
                        where: { id: existingSlide.id },
                        data: {
                            title: sIdx === 0 ? lTitle : `${lTitle} (Part ${sIdx + 1})`,
                            content: slideTexts[sIdx],
                            sandboxConfigJson: JSON.stringify(sandboxConfig)
                        }
                    });
                } else {
                    await prisma.slide.create({
                        data: {
                            lessonId: lesson.id,
                            title: sIdx === 0 ? lTitle : `${lTitle} (Part ${sIdx + 1})`,
                            content: slideTexts[sIdx],
                            order: sIdx + 1,
                            sandboxConfigJson: JSON.stringify(sandboxConfig)
                        }
                    });
                }
            }
        }
    }
    console.log("Chapter 10: Trigonometry Basics seeded successfully.");
}

seed()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });

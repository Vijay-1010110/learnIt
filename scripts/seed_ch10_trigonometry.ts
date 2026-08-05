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
// Lesson 2: Pythagoras Theorem
// ----------------------------------------------------
function getL2S1Config() {
    // 3x3 Green Grid (9 tiles)
    const greenGrid = `<rect x="-39" y="15" width="26" height="26" fill="rgba(16,185,129,0.35)" stroke="#10b981" stroke-width="1.5"/><rect x="-13" y="15" width="26" height="26" fill="rgba(16,185,129,0.35)" stroke="#10b981" stroke-width="1.5"/><rect x="13" y="15" width="26" height="26" fill="rgba(16,185,129,0.35)" stroke="#10b981" stroke-width="1.5"/><rect x="-39" y="41" width="26" height="26" fill="rgba(16,185,129,0.35)" stroke="#10b981" stroke-width="1.5"/><rect x="-13" y="41" width="26" height="26" fill="rgba(16,185,129,0.35)" stroke="#10b981" stroke-width="1.5"/><rect x="13" y="41" width="26" height="26" fill="rgba(16,185,129,0.35)" stroke="#10b981" stroke-width="1.5"/><rect x="-39" y="67" width="26" height="26" fill="rgba(16,185,129,0.35)" stroke="#10b981" stroke-width="1.5"/><rect x="-13" y="67" width="26" height="26" fill="rgba(16,185,129,0.35)" stroke="#10b981" stroke-width="1.5"/><rect x="13" y="67" width="26" height="26" fill="rgba(16,185,129,0.35)" stroke="#10b981" stroke-width="1.5"/>`;

    // 4x4 Pink Grid (16 tiles)
    const pinkGrid = `<rect x="39" y="-89" width="26" height="26" fill="rgba(244,63,94,0.35)" stroke="#f43f5e" stroke-width="1.5"/><rect x="65" y="-89" width="26" height="26" fill="rgba(244,63,94,0.35)" stroke="#f43f5e" stroke-width="1.5"/><rect x="91" y="-89" width="26" height="26" fill="rgba(244,63,94,0.35)" stroke="#f43f5e" stroke-width="1.5"/><rect x="117" y="-89" width="26" height="26" fill="rgba(244,63,94,0.35)" stroke="#f43f5e" stroke-width="1.5"/><rect x="39" y="-63" width="26" height="26" fill="rgba(244,63,94,0.35)" stroke="#f43f5e" stroke-width="1.5"/><rect x="65" y="-63" width="26" height="26" fill="rgba(244,63,94,0.35)" stroke="#f43f5e" stroke-width="1.5"/><rect x="91" y="-63" width="26" height="26" fill="rgba(244,63,94,0.35)" stroke="#f43f5e" stroke-width="1.5"/><rect x="117" y="-63" width="26" height="26" fill="rgba(244,63,94,0.35)" stroke="#f43f5e" stroke-width="1.5"/><rect x="39" y="-37" width="26" height="26" fill="rgba(244,63,94,0.35)" stroke="#f43f5e" stroke-width="1.5"/><rect x="65" y="-37" width="26" height="26" fill="rgba(244,63,94,0.35)" stroke="#f43f5e" stroke-width="1.5"/><rect x="91" y="-37" width="26" height="26" fill="rgba(244,63,94,0.35)" stroke="#f43f5e" stroke-width="1.5"/><rect x="117" y="-37" width="26" height="26" fill="rgba(244,63,94,0.35)" stroke="#f43f5e" stroke-width="1.5"/><rect x="39" y="-11" width="26" height="26" fill="rgba(244,63,94,0.35)" stroke="#f43f5e" stroke-width="1.5"/><rect x="65" y="-11" width="26" height="26" fill="rgba(244,63,94,0.35)" stroke="#f43f5e" stroke-width="1.5"/><rect x="91" y="-11" width="26" height="26" fill="rgba(244,63,94,0.35)" stroke="#f43f5e" stroke-width="1.5"/><rect x="117" y="-11" width="26" height="26" fill="rgba(244,63,94,0.35)" stroke="#f43f5e" stroke-width="1.5"/>`;

    // 5x5 Combined Gold Grid (9 Green tiles + 16 Pink tiles = 25 tiles)
    const combinedHypotGrid = `<g transform="rotate(-53.13, -39, 15)"><rect x="-39" y="-115" width="130" height="130" fill="none" stroke="#f59e0b" stroke-width="3.5"/><rect x="-39" y="-115" width="26" height="26" fill="rgba(16,185,129,0.5)" stroke="#10b981" stroke-width="1.5"/><rect x="-13" y="-115" width="26" height="26" fill="rgba(16,185,129,0.5)" stroke="#10b981" stroke-width="1.5"/><rect x="13" y="-115" width="26" height="26" fill="rgba(16,185,129,0.5)" stroke="#10b981" stroke-width="1.5"/><rect x="39" y="-115" width="26" height="26" fill="rgba(16,185,129,0.5)" stroke="#10b981" stroke-width="1.5"/><rect x="65" y="-115" width="26" height="26" fill="rgba(16,185,129,0.5)" stroke="#10b981" stroke-width="1.5"/><rect x="-39" y="-89" width="26" height="26" fill="rgba(16,185,129,0.5)" stroke="#10b981" stroke-width="1.5"/><rect x="-13" y="-89" width="26" height="26" fill="rgba(16,185,129,0.5)" stroke="#10b981" stroke-width="1.5"/><rect x="13" y="-89" width="26" height="26" fill="rgba(16,185,129,0.5)" stroke="#10b981" stroke-width="1.5"/><rect x="39" y="-89" width="26" height="26" fill="rgba(16,185,129,0.5)" stroke="#10b981" stroke-width="1.5"/><rect x="65" y="-89" width="26" height="26" fill="rgba(244,63,94,0.5)" stroke="#f43f5e" stroke-width="1.5"/><rect x="-39" y="-63" width="26" height="26" fill="rgba(244,63,94,0.5)" stroke="#f43f5e" stroke-width="1.5"/><rect x="-13" y="-63" width="26" height="26" fill="rgba(244,63,94,0.5)" stroke="#f43f5e" stroke-width="1.5"/><rect x="13" y="-63" width="26" height="26" fill="rgba(244,63,94,0.5)" stroke="#f43f5e" stroke-width="1.5"/><rect x="39" y="-63" width="26" height="26" fill="rgba(244,63,94,0.5)" stroke="#f43f5e" stroke-width="1.5"/><rect x="65" y="-63" width="26" height="26" fill="rgba(244,63,94,0.5)" stroke="#f43f5e" stroke-width="1.5"/><rect x="-39" y="-37" width="26" height="26" fill="rgba(244,63,94,0.5)" stroke="#f43f5e" stroke-width="1.5"/><rect x="-13" y="-37" width="26" height="26" fill="rgba(244,63,94,0.5)" stroke="#f43f5e" stroke-width="1.5"/><rect x="13" y="-37" width="26" height="26" fill="rgba(244,63,94,0.5)" stroke="#f43f5e" stroke-width="1.5"/><rect x="39" y="-37" width="26" height="26" fill="rgba(244,63,94,0.5)" stroke="#f43f5e" stroke-width="1.5"/><rect x="65" y="-37" width="26" height="26" fill="rgba(244,63,94,0.5)" stroke="#f43f5e" stroke-width="1.5"/><rect x="-39" y="-11" width="26" height="26" fill="rgba(244,63,94,0.5)" stroke="#f43f5e" stroke-width="1.5"/><rect x="-13" y="-11" width="26" height="26" fill="rgba(244,63,94,0.5)" stroke="#f43f5e" stroke-width="1.5"/><rect x="13" y="-11" width="26" height="26" fill="rgba(244,63,94,0.5)" stroke="#f43f5e" stroke-width="1.5"/><rect x="39" y="-11" width="26" height="26" fill="rgba(244,63,94,0.5)" stroke="#f43f5e" stroke-width="1.5"/><rect x="65" y="-11" width="26" height="26" fill="rgba(244,63,94,0.5)" stroke="#f43f5e" stroke-width="1.5"/><text x="26" y="-45" font-size="14" font-weight="bold" fill="#ffffff" text-anchor="middle">25 Tiles (5×5)</text></g>`;

    return {
        schemaVersion: 2, playgroundType: "SVG_SCENE", requireCompletion: true, viewBox: "0 0 800 400",
        objects: [
            { id: "bg", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: `<rect width="800" height="400" fill="#0f172a"/>` } },
            { id: "status_hdr", assetType: "raw_svg", baseX: 400, baseY: 18, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<text x="0" y="0" font-family="sans-serif" font-size="16" font-weight="bold" fill="#60a5fa" text-anchor="middle">Why Pythagoras Works: Physical Tile Combination</text>` } },
            
            { id: "pythagoras_scene", assetType: "raw_svg", baseX: 400, baseY: 200, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<g font-family="sans-serif"></g>` }, bindings: [
                { property: "customProps.svgContent", expression: `step == 1 ? '<g font-family=\"sans-serif\"><polygon points=\"-39,15 39,15 39,-89\" fill=\"rgba(30, 41, 59, 0.85)\" stroke=\"#38bdf8\" stroke-width=\"3.5\"/><rect x=\"23\" y=\"-1\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"2\"/><rect x=\"-65\" y=\"30\" width=\"130\" height=\"30\" rx=\"6\" fill=\"#1e293b\" stroke=\"#10b981\" stroke-width=\"1.5\"/><text x=\"0\" y=\"50\" font-size=\"14\" font-weight=\"bold\" fill=\"#34d399\" text-anchor=\"middle\">Side a = 3 tiles</text><rect x=\"55\" y=\"-45\" width=\"130\" height=\"30\" rx=\"6\" fill=\"#1e293b\" stroke=\"#f43f5e\" stroke-width=\"1.5\"/><text x=\"120\" y=\"-25\" font-size=\"14\" font-weight=\"bold\" fill=\"#fca5a5\" text-anchor=\"middle\">Side b = 4 tiles</text><rect x=\"-85\" y=\"-50\" width=\"140\" height=\"30\" rx=\"6\" fill=\"#1e293b\" stroke=\"#38bdf8\" stroke-width=\"1.5\"/><text x=\"-15\" y=\"-30\" font-size=\"14\" font-weight=\"bold\" fill=\"#38bdf8\" text-anchor=\"middle\">Hypotenuse c = ?</text></g>' : step == 2 ? '<g font-family=\"sans-serif\"><polygon points=\"-39,15 39,15 39,-89\" fill=\"rgba(30, 41, 59, 0.85)\" stroke=\"#38bdf8\" stroke-width=\"3.5\"/><rect x=\"23\" y=\"-1\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"2\"/>${greenGrid}<text x=\"0\" y=\"108\" font-size=\"14\" font-weight=\"bold\" fill=\"#34d399\" text-anchor=\"middle\">Square A: 9 Tiles (3×3)</text></g>' : step == 3 ? '<g font-family=\"sans-serif\"><polygon points=\"-39,15 39,15 39,-89\" fill=\"rgba(30, 41, 59, 0.85)\" stroke=\"#38bdf8\" stroke-width=\"3.5\"/><rect x=\"23\" y=\"-1\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"2\"/>${greenGrid}${pinkGrid}<text x=\"0\" y=\"108\" font-size=\"14\" font-weight=\"bold\" fill=\"#34d399\" text-anchor=\"middle\">Square A: 9 Tiles</text><text x=\"91\" y=\"40\" font-size=\"14\" font-weight=\"bold\" fill=\"#fca5a5\" text-anchor=\"middle\">Square B: 16 Tiles</text></g>' : '<g font-family=\"sans-serif\"><polygon points=\"-39,15 39,15 39,-89\" fill=\"rgba(30, 41, 59, 0.85)\" stroke=\"#38bdf8\" stroke-width=\"3.5\"/><rect x=\"23\" y=\"-1\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"2\"/>${greenGrid}${pinkGrid}${combinedHypotGrid}<rect x=\"-240\" y=\"115\" width=\"480\" height=\"42\" rx=\"10\" fill=\"#0f172a\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/><text x=\"0\" y=\"141\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\"><tspan fill=\"#34d399\">9 Green Tiles</tspan><tspan fill=\"#cbd5e1\"> + </tspan><tspan fill=\"#fca5a5\">16 Pink Tiles</tspan><tspan fill=\"#cbd5e1\"> = </tspan><tspan fill=\"#f59e0b\">25 Total Tiles</tspan><tspan fill=\"#38bdf8\">  ➔  Side = √25 = 5!</tspan></text></g>'` }
            ] }
        ],
        variables: [ { id: "step", value: 1 }, { id: "_completed", value: false } ],
        tools: [
            { id: "b1", type: "BUTTON", label: "Build Square A Grid (3×3 = 9 Tiles) 🟩", actionExpr: "step = 2", visibleWhen: "step == 1" },
            { id: "b2", type: "BUTTON", label: "Build Square B Grid (4×4 = 16 Tiles) 🟥", actionExpr: "step = 3", visibleWhen: "step == 2" },
            { id: "b3", type: "BUTTON", label: "Pour 9 + 16 Tiles into Hypotenuse Square (5×5 = 25) 🟨", actionExpr: "step = 4; _completed = true", visibleWhen: "step == 3" }
        ]
    };
}

function getL2S2Config() {
    return {
        schemaVersion: 2, playgroundType: "SVG_SCENE", requireCompletion: true, viewBox: "0 0 800 400",
        objects: [
            { id: "bg", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: `<rect width="800" height="400" fill="#0f172a"/>` } },
            { id: "status_hdr", assetType: "raw_svg", baseX: 400, baseY: 22, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<text x="0" y="0" font-family="sans-serif" font-size="17" font-weight="bold" fill="#60a5fa" text-anchor="middle">Step-by-Step Mathematical Derivation</text>` } },
            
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
    // Lesson 2
    [
        "If you walk 3 blocks east, then 4 blocks north, how far are you from where you started in a straight line?\n\nPythagoras discovered that building squares on the two shorter sides equals the square of the longest side:\n\n$$\na^2 + b^2 = c^2\n$$\n\nClick the buttons below to build the physical squares and combine their areas!",
        "Now let us construct the exact mathematical steps to calculate the hypotenuse algebraically:\n\n1. **Identify Given Sides**: $a = 3, \\, b = 4$\n2. **Apply Pythagoras Formula**: $a^2 + b^2 = c^2$\n3. **Substitute & Square**: $3^2 + 4^2 = c^2 \\implies 9 + 16 = c^2$\n4. **Combine Areas**: $25 = c^2$\n5. **Take Square Root**: $c = \\sqrt{25} = 5$\n\n$$\nc = \\sqrt{a^2 + b^2} = \\sqrt{3^2 + 4^2} = \\sqrt{25} = 5\n$$\n\nClick through the steps below to watch the equation simplify step-by-step!"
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
    // Lesson 2
    [
        "यदि आप 3 ब्लॉक पूर्व और 4 ब्लॉक उत्तर चलते हैं, तो आप प्रारंभिक बिंदु से कितनी दूर हैं?\n\nपाइथागोरस ने पाया कि दो छोटी भुजाओं पर बने वर्गों का योग सबसे लंबी भुजा पर बने वर्ग के बराबर होता है:\n\n$$\na^2 + b^2 = c^2\n$$\n\nवर्गों को बनाने और उनके क्षेत्रफल को मिलाने के लिए नीचे दिए गए बटनों पर क्लिक करें!",
        "आइए अब बीजीय रूप से कर्ण की गणना करने के लिए सटीक गणितीय चरणों का निर्माण करें:\n\n1. **दी गई भुजाएँ लिखें**: $a = 3, \\, b = 4$\n2. **पाइथागोरस सूत्र लागू करें**: $a^2 + b^2 = c^2$\n3. **मान रखें और वर्ग करें**: $3^2 + 4^2 = c^2 \\implies 9 + 16 = c^2$\n4. **क्षेत्रफल जोड़ें**: $25 = c^2$\n5. **वर्गमूल निकालें**: $c = \\sqrt{25} = 5$\n\n$$\nc = \\sqrt{a^2 + b^2} = \\sqrt{3^2 + 4^2} = \\sqrt{25} = 5\n$$\n\nसमीकरण के सरल होने के चरणों को देखने के लिए नीचे क्लिक करें!"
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
            { title: "Pythagoras Theorem", hiTitle: "पाइथागोरस प्रमेय", configs: [getL2S1Config, getL2S2Config] },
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
                            title: sIdx === 0 ? lTitle : `${lTitle} (Step-by-Step Math)`,
                            content: slideTexts[sIdx],
                            sandboxConfigJson: JSON.stringify(sandboxConfig)
                        }
                    });
                } else {
                    await prisma.slide.create({
                        data: {
                            lessonId: lesson.id,
                            title: sIdx === 0 ? lTitle : `${lTitle} (Step-by-Step Math)`,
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

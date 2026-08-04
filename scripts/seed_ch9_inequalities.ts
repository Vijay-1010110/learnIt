import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// ----------------------------------------------------
// Lesson 1: What is an Inequality? (Equal vs. Flexible Boundaries)
// ----------------------------------------------------
function getL1S1Config() {
    return {
        schemaVersion: 2, playgroundType: "SVG_SCENE", requireCompletion: true, viewBox: "0 0 800 400",
        objects: [
            { id: "bg", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: `<rect width="800" height="400" fill="#0f172a"/>` } },
            { id: "status_hdr", assetType: "raw_svg", baseX: 400, baseY: 18, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<text x="0" y="0" font-family="sans-serif" font-size="16" font-weight="bold" fill="#60a5fa" text-anchor="middle">Everyday Boundaries: Height Requirement (Height ≥ 4 Feet)</text>` } },
            
            // Rollercoaster Gate & Height Post
            { id: "height_post", assetType: "raw_svg", baseX: 400, baseY: 245, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `
            <g font-family="sans-serif">
                <!-- Ground -->
                <rect x="-350" y="80" width="700" height="15" rx="4" fill="#334155"/>

                <!-- Height Measuring Pole -->
                <rect x="-220" y="-120" width="20" height="200" rx="4" fill="#475569"/>
                
                <!-- 4 Feet Required Mark (at y = -40px) -->
                <line x1="-240" y1="-40" x2="-180" y2="-40" stroke="#ef4444" stroke-width="4"/>
                <rect x="-310" y="-52" width="65" height="24" rx="6" fill="#1e293b" stroke="#ef4444" stroke-width="1.5"/>
                <text x="-278" y="-36" font-size="11" font-weight="bold" fill="#fca5a5" text-anchor="middle">Limit: 4 ft</text>

                <!-- Rollercoaster Car Graphic -->
                <rect x="100" y="-20" width="180" height="90" rx="14" fill="#1e293b" stroke="#3b82f6" stroke-width="3"/>
                <text x="190" y="30" font-size="28" text-anchor="middle">🎢</text>
                <text x="190" y="55" font-size="12" font-weight="bold" fill="#60a5fa" text-anchor="middle">Rollercoaster Express</text>
            </g>` } },

            // Interactive Rider Graphic (Height animated dynamically)
            { id: "rider", assetType: "raw_svg", baseX: 400, baseY: 245, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<g font-family="sans-serif"><circle cx="-100" cy="0" r="16" fill="#f59e0b"/><text x="-100" y="6" font-size="18" text-anchor="middle">🧍</text></g>` }, bindings: [
                { property: "customProps.svgContent", expression: "'<g font-family=\"sans-serif\"><line x1=\"-100\" y1=\"80\" x2=\"-100\" y2=\"' + (80 - height * 30) + '\" stroke=\"#38bdf8\" stroke-width=\"6\"/><circle cx=\"-100\" cy=\"' + (80 - height * 30 - 16) + '\" r=\"16\" fill=\"' + (height >= 4 ? '#10b981' : '#f59e0b') + '\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"-100\" y=\"' + (80 - height * 30 - 10) + '\" font-size=\"18\" text-anchor=\"middle\">' + (height >= 4 ? '😃' : '😟') + '</text><rect x=\"-155\" y=\"' + (80 - height * 30 - 45) + '\" width=\"110\" height=\"22\" rx=\"5\" fill=\"#0f172a\" stroke=\"' + (height >= 4 ? '#10b981' : '#ef4444') + '\" stroke-width=\"1.5\"/><text x=\"-100\" y=\"' + (80 - height * 30 - 30) + '\" font-size=\"11\" font-weight=\"bold\" fill=\"' + (height >= 4 ? '#34d399' : '#fca5a5') + '\" text-anchor=\"middle\">Height = ' + height + ' ft</text></g>'" }
            ] },

            // Status Indicator Lamp
            { id: "status_lamp", assetType: "raw_svg", baseX: 400, baseY: 345, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<g font-family="sans-serif"><rect x="-160" y="-18" width="320" height="36" rx="8" fill="#1e293b" stroke="#ef4444" stroke-width="2"/><text x="0" y="5" font-size="13" font-weight="bold" fill="#fca5a5" text-anchor="middle">❌ Too Short! Height < 4 ft</text></g>` }, bindings: [
                { property: "customProps.svgContent", expression: "height >= 4 ? '<g font-family=\"sans-serif\"><rect x=\"-180\" y=\"-18\" width=\"360\" height=\"36\" rx=\"8\" fill=\"#1e293b\" stroke=\"#10b981\" stroke-width=\"2\"/><text x=\"0\" y=\"5\" font-size=\"13\" font-weight=\"bold\" fill=\"#34d399\" text-anchor=\"middle\">✅ Allowed to Ride! Height ≥ 4 ft</text></g>' : '<g font-family=\"sans-serif\"><rect x=\"-180\" y=\"-18\" width=\"360\" height=\"36\" rx=\"8\" fill=\"#1e293b\" stroke=\"#ef4444\" stroke-width=\"2\"/><text x=\"0\" y=\"5\" font-size=\"13\" font-weight=\"bold\" fill=\"#fca5a5\" text-anchor=\"middle\">❌ Too Short! Height < 4 ft</text></g>'" }
            ] }
        ],
        variables: [ { id: "height", value: 2 }, { id: "_completed", value: false } ],
        tools: [
            { id: "slider", type: "SLIDER", targetVariableId: "height", label: "Adjust Rider Height (Feet)", min: 2, max: 6, step: 1, defaultValue: 2, actionExpr: "height = _val; _completed = (height >= 4) ? true : _completed" }
        ]
    };
}

function getL1S2Config() {
    return {
        schemaVersion: 2, playgroundType: "SVG_SCENE", requireCompletion: true, viewBox: "0 0 800 400",
        objects: [
            { id: "bg", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: `<rect width="800" height="400" fill="#0f172a"/>` } },
            { id: "status_hdr", assetType: "raw_svg", baseX: 400, baseY: 18, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<text x="0" y="0" font-family="sans-serif" font-size="16" font-weight="bold" fill="#60a5fa" text-anchor="middle">The Four Inequality Symbols</text>` } },
            
            // 4 Symbol Cards Grid
            { id: "symbol_cards", assetType: "raw_svg", baseX: 400, baseY: 245, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `
            <g font-family="sans-serif">
                <!-- Card 1: < (Strict Less Than) -->
                <rect x="-310" y="-90" width="140" height="150" rx="12" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
                <text x="-240" y="-30" font-size="42" font-weight="bold" fill="#38bdf8" text-anchor="middle">&lt;</text>
                <text x="-240" y="15" font-size="13" font-weight="bold" fill="#e2e8f0" text-anchor="middle">Less Than</text>
                <text x="-240" y="40" font-size="11" fill="#94a3b8" text-anchor="middle">x &lt; 5 (Excludes 5)</text>

                <!-- Card 2: > (Strict Greater Than) -->
                <rect x="-150" y="-90" width="140" height="150" rx="12" fill="#1e293b" stroke="#f59e0b" stroke-width="2"/>
                <text x="-80" y="-30" font-size="42" font-weight="bold" fill="#f59e0b" text-anchor="middle">&gt;</text>
                <text x="-80" y="15" font-size="13" font-weight="bold" fill="#e2e8f0" text-anchor="middle">Greater Than</text>
                <text x="-80" y="40" font-size="11" fill="#94a3b8" text-anchor="middle">x &gt; 5 (Excludes 5)</text>

                <!-- Card 3: ≤ (Less Than or Equal) -->
                <rect x="10" y="-90" width="140" height="150" rx="12" fill="#1e293b" stroke="#34d399" stroke-width="2"/>
                <text x="80" y="-30" font-size="42" font-weight="bold" fill="#34d399" text-anchor="middle">≤</text>
                <text x="80" y="15" font-size="13" font-weight="bold" fill="#e2e8f0" text-anchor="middle">Less/Equal</text>
                <text x="80" y="40" font-size="11" fill="#94a3b8" text-anchor="middle">x ≤ 5 (Includes 5)</text>

                <!-- Card 4: ≥ (Greater Than or Equal) -->
                <rect x="170" y="-90" width="140" height="150" rx="12" fill="#1e293b" stroke="#f43f5e" stroke-width="2"/>
                <text x="240" y="-30" font-size="42" font-weight="bold" fill="#f43f5e" text-anchor="middle">≥</text>
                <text x="240" y="15" font-size="13" font-weight="bold" fill="#e2e8f0" text-anchor="middle">Greater/Equal</text>
                <text x="240" y="40" font-size="11" fill="#94a3b8" text-anchor="middle">x ≥ 5 (Includes 5)</text>
            </g>` } }
        ],
        variables: [ { id: "_completed", value: true } ],
        tools: []
    };
}

// ----------------------------------------------------
// Lesson 2: Inequalities on the Number Line
// ----------------------------------------------------
function getL2S1Config() {
    return {
        schemaVersion: 2, playgroundType: "SVG_SCENE", requireCompletion: true, viewBox: "0 0 800 400",
        objects: [
            { id: "bg", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: `<rect width="800" height="400" fill="#0f172a"/>` } },
            { id: "status_hdr", assetType: "raw_svg", baseX: 400, baseY: 18, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<text x="0" y="0" font-family="sans-serif" font-size="16" font-weight="bold" fill="#60a5fa" text-anchor="middle">Open Circle (Strict >) vs Closed Circle (Inclusive ≥)</text>` } },
            
            // Dynamic Number Line Scene
            { id: "number_line", assetType: "raw_svg", baseX: 400, baseY: 245, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<g font-family="sans-serif"></g>` }, bindings: [
                { property: "customProps.svgContent", expression: "mode == 1 ? '<g font-family=\"sans-serif\"><line x1=\"-300\" y1=\"0\" x2=\"300\" y2=\"0\" stroke=\"#475569\" stroke-width=\"4\"/><line x1=\"0\" y1=\"0\" x2=\"280\" y2=\"0\" stroke=\"#38bdf8\" stroke-width=\"6\"/><polygon points=\"280,-8 300,0 280,8\" fill=\"#38bdf8\"/><circle cx=\"0\" cy=\"0\" r=\"10\" fill=\"#0f172a\" stroke=\"#38bdf8\" stroke-width=\"4\"/><text x=\"0\" y=\"35\" font-size=\"14\" font-weight=\"bold\" fill=\"#60a5fa\" text-anchor=\"middle\">3</text><rect x=\"-70\" y=\"-65\" width=\"140\" height=\"28\" rx=\"6\" fill=\"#1e293b\" stroke=\"#38bdf8\" stroke-width=\"1.5\"/><text x=\"0\" y=\"-47\" font-size=\"13\" font-weight=\"bold\" fill=\"#38bdf8\" text-anchor=\"middle\">Strict: x > 3 (Hollow)</text></g>' : '<g font-family=\"sans-serif\"><line x1=\"-300\" y1=\"0\" x2=\"300\" y2=\"0\" stroke=\"#475569\" stroke-width=\"4\"/><line x1=\"0\" y1=\"0\" x2=\"280\" y2=\"0\" stroke=\"#10b981\" stroke-width=\"6\"/><polygon points=\"280,-8 300,0 280,8\" fill=\"#10b981\"/><circle cx=\"0\" cy=\"0\" r=\"10\" fill=\"#10b981\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"0\" y=\"35\" font-size=\"14\" font-weight=\"bold\" fill=\"#34d399\" text-anchor=\"middle\">3</text><rect x=\"-70\" y=\"-65\" width=\"140\" height=\"28\" rx=\"6\" fill=\"#1e293b\" stroke=\"#10b981\" stroke-width=\"1.5\"/><text x=\"0\" y=\"-47\" font-size=\"13\" font-weight=\"bold\" fill=\"#34d399\" text-anchor=\"middle\">Inclusive: x ≥ 3 (Solid)</text></g>'" }
            ] }
        ],
        variables: [ { id: "mode", value: 1 }, { id: "_completed", value: false } ],
        tools: [
            { id: "btn1", type: "BUTTON", label: "Show Strict (x > 3)", actionExpr: "mode = 1", visibleWhen: "mode == 2" },
            { id: "btn2", type: "BUTTON", label: "Show Inclusive (x ≥ 3)", actionExpr: "mode = 2; _completed = true", visibleWhen: "mode == 1" }
        ]
    };
}

function getL2S2Config() {
    return {
        schemaVersion: 2, playgroundType: "SVG_SCENE", requireCompletion: true, viewBox: "0 0 800 400",
        objects: [
            { id: "bg", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: `<rect width="800" height="400" fill="#0f172a"/>` } },
            { id: "status_hdr", assetType: "raw_svg", baseX: 400, baseY: 18, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<text x="0" y="0" font-family="sans-serif" font-size="16" font-weight="bold" fill="#60a5fa" text-anchor="middle">Compound Inequalities & Bounded Ranges (2 < x ≤ 7)</text>` } },
            
            { id: "range_scene", assetType: "raw_svg", baseX: 400, baseY: 245, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<g font-family="sans-serif"></g>` }, bindings: [
                { property: "customProps.svgContent", expression: "'<g font-family=\"sans-serif\"><line x1=\"-300\" y1=\"0\" x2=\"300\" y2=\"0\" stroke=\"#475569\" stroke-width=\"4\"/><line x1=\"' + (-200 + min_v * 40) + '\" y1=\"0\" x2=\"' + (-200 + max_v * 40) + '\" y2=\"0\" stroke=\"#f59e0b\" stroke-width=\"7\"/><circle cx=\"' + (-200 + min_v * 40) + '\" cy=\"0\" r=\"9\" fill=\"#0f172a\" stroke=\"#f59e0b\" stroke-width=\"3\"/><circle cx=\"' + (-200 + max_v * 40) + '\" cy=\"0\" r=\"9\" fill=\"#f59e0b\" stroke=\"#fff\" stroke-width=\"2\"/><rect x=\"-120\" y=\"-65\" width=\"240\" height=\"28\" rx=\"6\" fill=\"#1e293b\" stroke=\"#f59e0b\" stroke-width=\"1.5\"/><text x=\"0\" y=\"-47\" font-size=\"13\" font-weight=\"bold\" fill=\"#f59e0b\" text-anchor=\"middle\">Bounded Zone: ' + min_v + ' &lt; x ≤ ' + max_v + '</text></g>'" }
            ] }
        ],
        variables: [ { id: "min_v", value: 2 }, { id: "max_v", value: 7 }, { id: "_completed", value: false } ],
        tools: [
            { id: "slider_min", type: "SLIDER", targetVariableId: "min_v", label: "Lower Boundary (Open)", min: 0, max: 4, step: 1, defaultValue: 2, actionExpr: "min_v = _val" },
            { id: "slider_max", type: "SLIDER", targetVariableId: "max_v", label: "Upper Boundary (Closed)", min: 5, max: 9, step: 1, defaultValue: 7, actionExpr: "max_v = _val; _completed = (min_v == 2 && max_v == 7) ? true : _completed" }
        ]
    };
}

// ----------------------------------------------------
// Lesson 3: Solving Linear Inequalities (Negative Flip Rule)
// ----------------------------------------------------
function getL3S1Config() {
    return {
        schemaVersion: 2, playgroundType: "SVG_SCENE", requireCompletion: true, viewBox: "0 0 800 400",
        objects: [
            { id: "bg", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: `<rect width="800" height="400" fill="#0f172a"/>` } },
            { id: "status_hdr", assetType: "raw_svg", baseX: 400, baseY: 18, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<text x="0" y="0" font-family="sans-serif" font-size="16" font-weight="bold" fill="#60a5fa" text-anchor="middle">Adding & Subtracting Across Inequalities (x + 3 > 7)</text>` } },
            
            // Equation Shift Animation
            { id: "balance_scene", assetType: "raw_svg", baseX: 400, baseY: 245, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<g font-family="sans-serif"></g>` }, bindings: [
                { property: "customProps.svgContent", expression: "step == 1 ? '<g font-family=\"sans-serif\"><rect x=\"-160\" y=\"-60\" width=\"320\" height=\"80\" rx=\"12\" fill=\"#1e293b\" stroke=\"#38bdf8\" stroke-width=\"2\"/><text x=\"0\" y=\"-15\" font-size=\"24\" font-weight=\"bold\" fill=\"#38bdf8\" text-anchor=\"middle\">x + 3 > 7</text><text x=\"0\" y=\"10\" font-size=\"13\" fill=\"#cbd5e1\" text-anchor=\"middle\">Target: Isolate x by subtracting 3</text></g>' : '<g font-family=\"sans-serif\"><rect x=\"-160\" y=\"-60\" width=\"320\" height=\"80\" rx=\"12\" fill=\"#1e293b\" stroke=\"#10b981\" stroke-width=\"2\"/><text x=\"0\" y=\"-15\" font-size=\"24\" font-weight=\"bold\" fill=\"#34d399\" text-anchor=\"middle\">x > 4</text><text x=\"0\" y=\"10\" font-size=\"13\" fill=\"#cbd5e1\" text-anchor=\"middle\">Boundary direction stays unchanged!</text></g>'" }
            ] }
        ],
        variables: [ { id: "step", value: 1 }, { id: "_completed", value: false } ],
        tools: [
            { id: "btn1", type: "BUTTON", label: "Subtract 3 From Both Sides (-3) ➖", actionExpr: "step = 2; _completed = true", visibleWhen: "step == 1" }
        ]
    };
}

function getL3S2Config() {
    return {
        schemaVersion: 2, playgroundType: "SVG_SCENE", requireCompletion: true, viewBox: "0 0 800 400",
        objects: [
            { id: "bg", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: `<rect width="800" height="400" fill="#0f172a"/>` } },
            { id: "status_hdr", assetType: "raw_svg", baseX: 400, baseY: 18, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<text x="0" y="0" font-family="sans-serif" font-size="16" font-weight="bold" fill="#60a5fa" text-anchor="middle">The Negative Flip Rule: Multiplying / Dividing by Negative Numbers</text>` } },
            
            // Negative Flip Animation Scene
            { id: "flip_scene", assetType: "raw_svg", baseX: 400, baseY: 245, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<g font-family="sans-serif"></g>` }, bindings: [
                { property: "customProps.svgContent", expression: "flipped ? '<g font-family=\"sans-serif\"><rect x=\"-200\" y=\"-70\" width=\"400\" height=\"100\" rx=\"14\" fill=\"#1e293b\" stroke=\"#ef4444\" stroke-width=\"3\"/><text x=\"0\" y=\"-25\" font-size=\"24\" font-weight=\"bold\" fill=\"#fca5a5\" text-anchor=\"middle\">-2x > 6 ➔ Divide by -2</text><text x=\"0\" y=\"15\" font-size=\"26\" font-weight=\"bold\" fill=\"#f59e0b\" text-anchor=\"middle\">x < -3  🔄 (Sign Flipped!)</text></g>' : '<g font-family=\"sans-serif\"><rect x=\"-200\" y=\"-70\" width=\"400\" height=\"100\" rx=\"14\" fill=\"#1e293b\" stroke=\"#3b82f6\" stroke-width=\"2\"/><text x=\"0\" y=\"-25\" font-size=\"24\" font-weight=\"bold\" fill=\"#60a5fa\" text-anchor=\"middle\">-2x > 6</text><text x=\"0\" y=\"15\" font-size=\"13\" fill=\"#cbd5e1\" text-anchor=\"middle\">Click below to divide both sides by -2</text></g>'" }
            ] }
        ],
        variables: [ { id: "flipped", value: false }, { id: "_completed", value: false } ],
        tools: [
            { id: "btn_flip", type: "BUTTON", label: "Divide by -2 (FLIP SIGN!) 🔄", delayMs: 800, actionExpr: "flipped = true; _completed = true", visibleWhen: "flipped == false" }
        ]
    };
}

// ----------------------------------------------------
// Lesson 4: Graphing 2D Inequalities on Coordinate Plane
// ----------------------------------------------------
function getL4S1Config() {
    return {
        schemaVersion: 2, playgroundType: "SVG_SCENE", requireCompletion: true, viewBox: "0 0 800 400",
        objects: [
            { id: "bg", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: `<rect width="800" height="400" fill="#0f172a"/>` } },
            { id: "status_hdr", assetType: "raw_svg", baseX: 400, baseY: 18, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<text x="0" y="0" font-family="sans-serif" font-size="16" font-weight="bold" fill="#60a5fa" text-anchor="middle">2D Boundary Lines: Solid (≤, ≥) vs Dashed (<, >)</text>` } },
            
            { id: "boundary_scene", assetType: "raw_svg", baseX: 400, baseY: 245, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<g font-family="sans-serif"></g>` }, bindings: [
                { property: "customProps.svgContent", expression: "is_strict ? '<g font-family=\"sans-serif\"><line x1=\"-300\" y1=\"0\" x2=\"300\" y2=\"0\" stroke=\"#3b82f6\" stroke-width=\"3\"/><line x1=\"0\" y1=\"-140\" x2=\"0\" y2=\"120\" stroke=\"#10b981\" stroke-width=\"3\"/><line x1=\"-200\" y1=\"100\" x2=\"200\" y2=\"-100\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-dasharray=\"10,8\"/><rect x=\"-90\" y=\"-120\" width=\"180\" height=\"24\" rx=\"6\" fill=\"#1e293b\" stroke=\"#f59e0b\" stroke-width=\"1.5\"/><text x=\"0\" y=\"-104\" font-size=\"12\" font-weight=\"bold\" fill=\"#f59e0b\" text-anchor=\"middle\">Dashed Line: y < x + 1</text></g>' : '<g font-family=\"sans-serif\"><line x1=\"-300\" y1=\"0\" x2=\"300\" y2=\"0\" stroke=\"#3b82f6\" stroke-width=\"3\"/><line x1=\"0\" y1=\"-140\" x2=\"0\" y2=\"120\" stroke=\"#10b981\" stroke-width=\"3\"/><line x1=\"-200\" y1=\"100\" x2=\"200\" y2=\"-100\" stroke=\"#10b981\" stroke-width=\"4\"/><rect x=\"-90\" y=\"-120\" width=\"180\" height=\"24\" rx=\"6\" fill=\"#1e293b\" stroke=\"#10b981\" stroke-width=\"1.5\"/><text x=\"0\" y=\"-104\" font-size=\"12\" font-weight=\"bold\" fill=\"#34d399\" text-anchor=\"middle\">Solid Line: y ≤ x + 1</text></g>'" }
            ] }
        ],
        variables: [ { id: "is_strict", value: true }, { id: "_completed", value: false } ],
        tools: [
            { id: "btn_toggle", type: "BUTTON", label: "Toggle Solid / Dashed Line ✏️", actionExpr: "is_strict = !is_strict; _completed = true" }
        ]
    };
}

function getL4S2Config() {
    return {
        schemaVersion: 2, playgroundType: "SVG_SCENE", requireCompletion: true, viewBox: "0 0 800 400",
        objects: [
            { id: "bg", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: `<rect width="800" height="400" fill="#0f172a"/>` } },
            { id: "status_hdr", assetType: "raw_svg", baseX: 400, baseY: 18, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<text x="0" y="0" font-family="sans-serif" font-size="16" font-weight="bold" fill="#60a5fa" text-anchor="middle">Shading the Half-Plane Solution Region</text>` } },
            
            { id: "shade_scene", assetType: "raw_svg", baseX: 400, baseY: 245, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<g font-family="sans-serif"></g>` }, bindings: [
                { property: "customProps.svgContent", expression: "shaded ? '<g font-family=\"sans-serif\"><polygon points=\"-300,150 300,-150 300,150 -300,150\" fill=\"rgba(56, 189, 248, 0.25)\" stroke=\"none\"/><line x1=\"-300\" y1=\"0\" x2=\"300\" y2=\"0\" stroke=\"#3b82f6\" stroke-width=\"3\"/><line x1=\"0\" y1=\"-140\" x2=\"0\" y2=\"120\" stroke=\"#10b981\" stroke-width=\"3\"/><line x1=\"-300\" y1=\"150\" x2=\"300\" y2=\"-150\" stroke=\"#38bdf8\" stroke-width=\"4\"/><rect x=\"-120\" y=\"-120\" width=\"240\" height=\"28\" rx=\"6\" fill=\"#1e293b\" stroke=\"#38bdf8\" stroke-width=\"1.5\"/><text x=\"0\" y=\"-102\" font-size=\"12\" font-weight=\"bold\" fill=\"#38bdf8\" text-anchor=\"middle\">Shaded Half-Plane: y ≤ x + 1</text></g>' : '<g font-family=\"sans-serif\"><line x1=\"-300\" y1=\"0\" x2=\"300\" y2=\"0\" stroke=\"#3b82f6\" stroke-width=\"3\"/><line x1=\"0\" y1=\"-140\" x2=\"0\" y2=\"120\" stroke=\"#10b981\" stroke-width=\"3\"/><line x1=\"-300\" y1=\"150\" x2=\"300\" y2=\"-150\" stroke=\"#38bdf8\" stroke-width=\"4\"/></g>'" }
            ] }
        ],
        variables: [ { id: "shaded", value: false }, { id: "_completed", value: false } ],
        tools: [
            { id: "btn_shade", type: "BUTTON", label: "Shade Solution Half-Plane 🎨", delayMs: 800, actionExpr: "shaded = true; _completed = true", visibleWhen: "shaded == false" }
        ]
    };
}

// ----------------------------------------------------
// Bilingual Slide Markdown Contents
// ----------------------------------------------------
const slideContentsEn = [
    // Lesson 1 (2 slides)
    [
        "Imagine standing at the entrance of a rollercoaster. An equation says \"You must be *exactly* 4 feet tall.\"\n\nBut real life uses flexible rules! An inequality says \"You must be **at least** 4 feet tall ($H \\ge 4$).\"\n\n$$\n\\text{Height Requirement} \\implies H \\ge 4\n$$\n\nScrub the slider below to test rider heights and check who gets allowed to ride!",
        "In mathematics, we use 4 primary inequality symbols to express boundaries:\n\n- $<$ : Less than (strictly smaller)\n- $>$ : Greater than (strictly bigger)\n- $\\le$ : Less than or equal to (includes boundary)\n- $\\ge$ : Greater than or equal to (includes boundary)\n\n$$\n\\text{Strict } (<, >) \\quad \\text{vs} \\quad \\text{Inclusive } (\\le, \\ge)\n$$\n\nReview the 4 symbol cards on the right!"
    ],
    // Lesson 2 (2 slides)
    [
        "How do we plot inequalities on a number line?\n\n- **Strict ($x > 3$)**: We use an **open (hollow) circle** $\\circ$ at 3 because 3 itself is NOT included.\n- **Inclusive ($x \\ge 3$)**: We use a **solid (filled) circle** $\\bullet$ at 3 because 3 IS included.\n\n$$\n\\text{Strict } \\implies \\circ \\quad | \\quad \\text{Inclusive } \\implies \\bullet\n$$\n\nClick the buttons below to toggle between strict and inclusive boundaries!",
        "What if a value is bounded between two limits? We call this a **Compound Inequality**!\n\nFor example, a comfortable room temperature might be between $2$ and $7$:\n$$\n2 < x \\le 7\n$$\n\nScrub the boundary sliders below to adjust the lower and upper limits on the number line!"
    ],
    // Lesson 3 (2 slides)
    [
        "Solving linear inequalities is very similar to solving equations. Adding or subtracting a number shifts both sides without altering the boundary direction:\n\n$$\nx + 3 > 7 \\implies x > 4\n$$\n\nClick **Subtract 3** below to isolate $x$ and keep the boundary intact!",
        "Here is the single most critical secret rule in all of algebra:\n\nWhen you **multiply or divide by a negative number**, the number line direction reverses, so you MUST **FLIP THE INEQUALITY SIGN**!\n\n$$\n-2x > 6 \\implies x < -3\n$$\n\nClick **Divide by -2** below to execute the negative sign flip!"
    ],
    // Lesson 4 (2 slides)
    [
        "When graphing inequalities on a 2D coordinate plane, the boundary line divides the entire plane into two halves (called **half-planes**):\n\n- **Strict ($<, >$)**: Drawn with a **dashed line** (points on the line are excluded).\n- **Inclusive ($\\le, \\ge$)**: Drawn with a **solid line** (points on the line are included).\n\n$$\n\\text{Strict } \\implies \\text{Dashed} \\quad | \\quad \\text{Inclusive } \\implies \\text{Solid}\n$$\n\nClick **Toggle Solid / Dashed Line** below to see the boundary line transform!",
        "Finally, to show all possible solutions to $y \\le x + 1$, we shade the entire side of the plane that satisfies the rule!\n\n$$\ny \\le x + 1 \\implies \\text{Shade Region Below Line}\n$$\n\nClick **Shade Solution Half-Plane** below to illuminate the solution region on the graph!"
    ]
];

const slideContentsHi = [
    // Lesson 1 (2 slides)
    [
        "किसी रोलरकोस्टर के प्रवेश द्वार पर खड़े होने की कल्पना करें। एक समीकरण कहता है \"आपकी लंबाई *बिल्कुल* 4 फीट होनी चाहिए।\"\n\nलेकिन वास्तविक जीवन में लचीले नियमों का उपयोग होता है! एक असमानता (inequality) कहती है \"आपकी लंबाई **कम से कम** 4 फीट ($H \\ge 4$) होनी चाहिए।\"\n\n$$\n\\text{Height Requirement} \\implies H \\ge 4\n$$\n\nनीचे दिए गए स्लाइडर को खिसकाकर राइडर की लंबाई टेस्ट करें!",
        "गणित में, हम सीमाओं (boundaries) को व्यक्त करने के लिए 4 मुख्य असमानता प्रतीकों का उपयोग करते हैं:\n\n- $<$ : से छोटा (strictly smaller)\n- $>$ : से बड़ा (strictly bigger)\n- $\\le$ : से छोटा या बराबर (includes boundary)\n- $\\ge$ : से बड़ा या बराबर (includes boundary)\n\n$$\n\\text{Strict } (<, >) \\quad \\text{vs} \\quad \\text{Inclusive } (\\le, \\ge)\n$$\n\nदाईं ओर 4 प्रतीक कार्ड का अवलोकन करें!",
    ],
    // Lesson 2 (2 slides)
    [
        "हम संख्या रेखा पर असमानताओं को कैसे प्लॉट करते हैं?\n\n- **Strict ($x > 3$)**: हम 3 पर एक **खुला (खोखला) वृत्त** $\\circ$ उपयोग करते हैं क्योंकि 3 शामिल नहीं है।\n- **Inclusive ($x \\ge 3$)**: हम 3 पर एक **ठोस (भरा हुआ) वृत्त** $\\bullet$ उपयोग करते हैं क्योंकि 3 शामिल है।\n\n$$\n\\text{Strict } \\implies \\text{Hollow } \\circ \\quad | \\quad \\text{Inclusive } \\implies \\text{Solid } \\bullet\n$$\n\nनीचे दिए गए बटनों पर क्लिक करके सीमाओं को बदलें!",
        "क्या होगा यदि कोई मान दो सीमाओं के बीच हो? इसे हम **संबद्ध असमानता (Compound Inequality)** कहते हैं!\n\nउदाहरण के लिए, तापमान $2$ और $7$ के बीच हो सकता है:\n$$\n2 < x \\le 7\n$$\n\nनीचे दिए गए स्लाइडर्स से संख्या रेखा पर सीमाओं को समायोजित करें!",
    ],
    // Lesson 3 (2 slides)
    [
        "रैखिक असमानताओं को हल करना समीकरणों को हल करने जैसा ही है। किसी संख्या को जोड़ना या घटाना सीमा की दिशा को बदले बिना दोनों पक्षों को खिसकाता है:\n\n$$\nx + 3 > 7 \\implies x > 4\n$$\n\n$x$ को अलग करने के लिए नीचे **Subtract 3** पर क्लिक करें!",
        "यहाँ बीजगणित का सबसे महत्वपूर्ण गुप्त नियम है:\n\nजब आप **ऋणात्मक (negative) संख्या से गुणा या भाग करते हैं**, तो संख्या रेखा की दिशा उलट जाती है, इसलिए आपको **असमानता के चिन्ह को पलटना (FLIP)** होगा!\n\n$$\n-2x > 6 \\implies x < -3\n$$\n\nचिन्ह पलटने के लिए नीचे **Divide by -2** पर क्लिक करें!",
    ],
    // Lesson 4 (2 slides)
    [
        "2D निर्देशांक समतल पर असमानताओं को प्लॉट करते समय, सीमा रेखा पूरे समतल को दो आधे भागों (**half-planes**) में बांटती है:\n\n- **Strict ($<, >$)**: एक **डैश वाली रेखा** (dashed line) से खींची जाती है।\n- **Inclusive ($\\le, \\ge$)**: एक **ठोस रेखा** (solid line) से खींची जाती है।\n\n$$\n\\text{Strict } \\implies \\text{Dashed Line} \\quad | \\quad \\text{Inclusive } \\implies \\text{Solid Line}\n$$\n\nरेखा का रूप बदलने के लिए नीचे बटन पर क्लिक करें!",
        "$y \\le x + 1$ के सभी हलों को दिखाने के लिए, हम समतल के उस पूरे हिस्से को छायांकित (shade) करते हैं जो नियम को पूरा करता है!\n\n$$\ny \\le x + 1 \\implies \\text{Shade Region Below Line}\n$$\n\nग्राफ पर हल क्षेत्र को देखने के लिए नीचे **Shade Solution Half-Plane** पर क्लिक करें!"
    ]
];

async function seed() {
    console.log("Seeding Chapter 9: Inequalities (Rules and Boundaries)...");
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
        const chapterTitle = c.isHindi ? "असमानताएँ: नियम और सीमाएँ (Inequalities: Rules and Boundaries)" : "Inequalities (Rules and Boundaries)";
        
        let chapter = await prisma.chapter.findFirst({ where: { title: chapterTitle, courseId: c.db.id } });
        if (!chapter) {
            chapter = await prisma.chapter.create({ data: { title: chapterTitle, courseId: c.db.id, order: 9 } });
        } else {
            await prisma.chapter.update({ where: { id: chapter.id }, data: { order: 9 } });
        }

        const lessons = [
            {
                title: "What is an Inequality?",
                hiTitle: "असमानता क्या है?",
                slides: [
                    { configGen: getL1S1Config, title: "Everyday Height Limits" },
                    { configGen: getL1S2Config, title: "The Four Symbols" }
                ]
            },
            {
                title: "Inequalities on the Number Line",
                hiTitle: "संख्या रेखा पर असमानताएँ",
                slides: [
                    { configGen: getL2S1Config, title: "Open vs Closed Circles" },
                    { configGen: getL2S2Config, title: "Compound Boundaries" }
                ]
            },
            {
                title: "Solving Linear Inequalities",
                hiTitle: "रैखिक असमानताओं को हल करना",
                slides: [
                    { configGen: getL3S1Config, title: "Shifting Boundaries" },
                    { configGen: getL3S2Config, title: "The Negative Flip Rule" }
                ]
            },
            {
                title: "Graphing 2D Inequalities",
                hiTitle: "2D असमानताओं का ग्राफ बनाना",
                slides: [
                    { configGen: getL4S1Config, title: "Solid vs Dashed Lines" },
                    { configGen: getL4S2Config, title: "Shading Half-Planes" }
                ]
            }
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

            for (let sIdx = 0; sIdx < lData.slides.length; sIdx++) {
                const sData = lData.slides[sIdx];
                const content = slideTexts[sIdx];
                const sandboxConfig = sData.configGen();

                const existingSlide = await prisma.slide.findFirst({
                    where: { lessonId: lesson.id, order: sIdx + 1 }
                });

                if (existingSlide) {
                    await prisma.slide.update({
                        where: { id: existingSlide.id },
                        data: {
                            title: sData.title,
                            content: content,
                            sandboxConfigJson: JSON.stringify(sandboxConfig)
                        }
                    });
                } else {
                    await prisma.slide.create({
                        data: {
                            lessonId: lesson.id,
                            title: sData.title,
                            content: content,
                            order: sIdx + 1,
                            sandboxConfigJson: JSON.stringify(sandboxConfig)
                        }
                    });
                }
            }
        }
    }
    console.log("Chapter 9: Inequalities seeded successfully.");
}

seed()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });

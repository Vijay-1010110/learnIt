import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// ----------------------------------------------------
// Lesson 1: The Grid (Cartesian Plane)
// ----------------------------------------------------
function getL1S1Config() {
    return {
        schemaVersion: 2, playgroundType: "SVG_SCENE", requireCompletion: true, viewBox: "0 0 800 400",
        objects: [
            { id: "bg", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: `<rect width="800" height="400" fill="#0f172a"/>` } },
            { id: "status_hdr", assetType: "raw_svg", baseX: 400, baseY: 18, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<text x="0" y="0" font-family="sans-serif" font-size="16" font-weight="bold" fill="#60a5fa" text-anchor="middle">City Map: Locating Positions with Reference Points</text>` } },
            
            // City Map (Buildings & Roads with Edge Direction Labels)
            { id: "city_map", assetType: "raw_svg", baseX: 400, baseY: 245, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `
            <g font-family="sans-serif">
                <!-- City Roads -->
                <rect x="-350" y="-120" width="700" height="240" rx="12" fill="#1e293b" stroke="#334155" stroke-width="2"/>
                <line x1="-350" y1="0" x2="350" y2="0" stroke="#475569" stroke-width="28"/>
                <line x1="0" y1="-120" x2="0" y2="120" stroke="#475569" stroke-width="28"/>
                
                <!-- Road Direction Labels (East, West, North, South) -->
                <!-- EAST (Right Edge) -->
                <rect x="270" y="-14" width="70" height="28" rx="6" fill="#0f172a" stroke="#38bdf8" stroke-width="1.5"/>
                <text x="305" y="4" font-size="11" font-weight="bold" fill="#38bdf8" text-anchor="middle">EAST →</text>

                <!-- WEST (Left Edge) -->
                <rect x="-340" y="-14" width="70" height="28" rx="6" fill="#0f172a" stroke="#94a3b8" stroke-width="1.5"/>
                <text x="-305" y="4" font-size="11" font-weight="bold" fill="#94a3b8" text-anchor="middle">← WEST</text>

                <!-- NORTH (Top Edge) -->
                <rect x="-42" y="-115" width="84" height="24" rx="6" fill="#0f172a" stroke="#ef4444" stroke-width="1.5"/>
                <text x="0" y="-99" font-size="11" font-weight="bold" fill="#ef4444" text-anchor="middle">NORTH ↑</text>

                <!-- SOUTH (Bottom Edge) -->
                <rect x="-42" y="91" width="84" height="24" rx="6" fill="#0f172a" stroke="#94a3b8" stroke-width="1.5"/>
                <text x="0" y="107" font-size="11" font-weight="bold" fill="#94a3b8" text-anchor="middle">SOUTH ↓</text>

                <!-- Buildings -->
                <rect x="-280" y="-95" width="100" height="60" rx="6" fill="#334155" stroke="#475569" stroke-width="2"/>
                <text x="-230" y="-60" font-size="11" fill="#94a3b8" text-anchor="middle">🏬 Library</text>
                
                <rect x="220" y="-95" width="90" height="60" rx="6" fill="#334155" stroke="#475569" stroke-width="2"/>
                <text x="265" y="-60" font-size="11" fill="#94a3b8" text-anchor="middle">🏫 School</text>

                <rect x="-280" y="25" width="100" height="60" rx="6" fill="#334155" stroke="#475569" stroke-width="2"/>
                <text x="-230" y="60" font-size="11" fill="#94a3b8" text-anchor="middle">🏥 Hospital</text>

                <!-- Coffee Shop Target at (3 East = 135px, 2 North = -70px) -->
                <rect x="90" y="-118" width="90" height="42" rx="8" fill="#78350f" stroke="#f59e0b" stroke-width="2"/>
                <text x="135" y="-92" font-size="11" font-weight="bold" fill="#fff" text-anchor="middle">☕ Coffee Shop</text>
            </g>` } },

            // Town Square Central Star (State >= 2)
            { id: "town_square", assetType: "raw_svg", baseX: 400, baseY: 245, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `
            <g font-family="sans-serif">
                <circle cx="0" cy="0" r="22" fill="rgba(245, 158, 11, 0.2)" stroke="#f59e0b" stroke-width="2"/>
                <text x="0" y="6" font-size="20" fill="#f59e0b" text-anchor="middle">⭐</text>
                <rect x="-60" y="26" width="120" height="22" rx="6" fill="#0f172a" stroke="#f59e0b" stroke-width="1.5"/>
                <text x="0" y="41" font-size="11" font-weight="bold" fill="#f59e0b" text-anchor="middle">Town Square (Center)</text>
            </g>` }, bindings: [{ property: "opacity", expression: "(state >= 2) * 1" }] },

            // Step 1: Path East (State >= 3)
            { id: "path_east", assetType: "raw_svg", baseX: 400, baseY: 245, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `
            <g font-family="sans-serif">
                <!-- Blue Dashed Path East: 135px -->
                <path d="M 0 0 L 135 0" fill="none" stroke="#38bdf8" stroke-width="4" stroke-dasharray="6,4"/>
                
                <!-- East Step Waypoint Dots (Right) -->
                <circle cx="45" cy="0" r="5" fill="#38bdf8" stroke="#fff" stroke-width="1.5"/>
                <text x="45" y="18" font-size="10" font-weight="bold" fill="#38bdf8" text-anchor="middle">1 East</text>

                <circle cx="90" cy="0" r="5" fill="#38bdf8" stroke="#fff" stroke-width="1.5"/>
                <text x="90" y="18" font-size="10" font-weight="bold" fill="#38bdf8" text-anchor="middle">2 East</text>

                <circle cx="135" cy="0" r="6" fill="#f59e0b" stroke="#fff" stroke-width="2"/>
                <text x="135" y="18" font-size="10" font-weight="bold" fill="#f59e0b" text-anchor="middle">3 East (Corner)</text>
            </g>` }, bindings: [{ property: "opacity", expression: "(state >= 3) * 1" }] },

            // Step 2: Path North (State >= 4)
            { id: "path_north", assetType: "raw_svg", baseX: 400, baseY: 245, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `
            <g font-family="sans-serif">
                <!-- Mint Green Dashed Path North: -70px -->
                <path d="M 135 0 L 135 -70" fill="none" stroke="#10b981" stroke-width="4" stroke-dasharray="6,4"/>

                <!-- North Step Waypoint Dots (Up) -->
                <circle cx="135" cy="-35" r="5" fill="#34d399" stroke="#fff" stroke-width="1.5"/>
                <text x="148" y="-31" font-size="10" font-weight="bold" fill="#34d399" text-anchor="start">1 North</text>

                <circle cx="135" cy="-70" r="7" fill="#ef4444" stroke="#fff" stroke-width="2"/>
                <text x="148" y="-66" font-size="10" font-weight="bold" fill="#ef4444" text-anchor="start">2 North (Arrived! ☕)</text>
            </g>` }, bindings: [{ property: "opacity", expression: "(state >= 4) * 1" }] }
        ],
        variables: [ { id: "state", value: 1 }, { id: "_completed", value: false } ],
        tools: [
            { id: "btn1", type: "BUTTON", label: "Show Town Square", delayMs: 700, actionExpr: "state = 2", visibleWhen: "state == 1" },
            { id: "btn2", type: "BUTTON", label: "Step 1: Walk 3 Blocks East ➔", delayMs: 800, actionExpr: "state = 3", visibleWhen: "state == 2" },
            { id: "btn3", type: "BUTTON", label: "Step 2: Turn & Walk 2 Blocks North ↑", delayMs: 800, actionExpr: "state = 4; _completed = true", visibleWhen: "state == 3" },
            { id: "btn_reset", type: "BUTTON", label: "Reset Map", actionExpr: "state = 1", visibleWhen: "state == 4" }
        ]
    };
}

function getL1S2Config() {
    return {
        schemaVersion: 2, playgroundType: "SVG_SCENE", requireCompletion: true, viewBox: "0 0 800 400",
        objects: [
            { id: "bg", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: `<rect width="800" height="400" fill="#0f172a"/>` } },
            { id: "status_hdr", assetType: "raw_svg", baseX: 400, baseY: 18, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<text x="0" y="0" font-family="sans-serif" font-size="16" font-weight="bold" fill="#60a5fa" text-anchor="middle">The Origin (0,0) & The Grid</text>` } },
            
            // City background with star at center
            { id: "city_base", assetType: "raw_svg", baseX: 400, baseY: 245, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `
            <g font-family="sans-serif">
                <rect x="-350" y="-120" width="700" height="240" rx="12" fill="#1e293b" stroke="#334155" stroke-width="2"/>
                <circle cx="0" cy="0" r="18" fill="#f59e0b"/>
                <text x="0" y="6" font-size="16" fill="#0f172a" text-anchor="middle">⭐</text>
                <rect x="-65" y="24" width="130" height="22" rx="6" fill="#0f172a" stroke="#f59e0b" stroke-width="1.5"/>
                <text x="0" y="39" font-size="11" font-weight="bold" fill="#f59e0b" text-anchor="middle">Origin (0,0)</text>
            </g>` } },

            // Grid Overlay (State 2)
            { id: "grid_lines", assetType: "raw_svg", baseX: 400, baseY: 245, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `
            <g stroke="#38bdf8" stroke-width="1" opacity="0.6">
                <line x1="-350" y1="-80" x2="350" y2="-80" stroke-dasharray="4,4"/>
                <line x1="-350" y1="-40" x2="350" y2="-40" stroke-dasharray="4,4"/>
                <line x1="-350" y1="40" x2="350" y2="40" stroke-dasharray="4,4"/>
                <line x1="-350" y1="80" x2="350" y2="80" stroke-dasharray="4,4"/>
                
                <line x1="-240" y1="-120" x2="-240" y2="120" stroke-dasharray="4,4"/>
                <line x1="-120" y1="-120" x2="-120" y2="120" stroke-dasharray="4,4"/>
                <line x1="120" y1="-120" x2="120" y2="120" stroke-dasharray="4,4"/>
                <line x1="240" y1="-120" x2="240" y2="120" stroke-dasharray="4,4"/>

                <!-- Main Axes Highlighted -->
                <line x1="-350" y1="0" x2="350" y2="0" stroke="#3b82f6" stroke-width="3"/>
                <line x1="0" y1="-120" x2="0" y2="120" stroke="#10b981" stroke-width="3"/>
            </g>` }, bindings: [{ property: "opacity", expression: "(state == 2) * 1" }] }
        ],
        variables: [ { id: "state", value: 1 }, { id: "_completed", value: false } ],
        tools: [
            { id: "btn1", type: "BUTTON", label: "Draw Grid", delayMs: 800, actionExpr: "state = 2; _completed = true", visibleWhen: "state == 1" }
        ]
    };
}

function getL1S3Config() {
    return {
        schemaVersion: 2, playgroundType: "SVG_SCENE", requireCompletion: true, viewBox: "0 0 800 400",
        objects: [
            { id: "bg", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: `<rect width="800" height="400" fill="#0f172a"/>` } },
            { id: "status_hdr", assetType: "raw_svg", baseX: 400, baseY: 18, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<text x="0" y="0" font-family="sans-serif" font-size="16" font-weight="bold" fill="#60a5fa" text-anchor="middle">The Coordinate Axes: X-axis & Y-axis</text>` } },
            
            { id: "axes_grid", assetType: "raw_svg", baseX: 400, baseY: 245, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `
            <g font-family="sans-serif">
                <!-- Grid Lines -->
                <g stroke="#334155" stroke-width="1" stroke-dasharray="4,4">
                    <line x1="-350" y1="-80" x2="350" y2="-80"/>
                    <line x1="-350" y1="-40" x2="350" y2="-40"/>
                    <line x1="-350" y1="40" x2="350" y2="40"/>
                    <line x1="-350" y1="80" x2="350" y2="80"/>
                    <line x1="-240" y1="-120" x2="-240" y2="120"/>
                    <line x1="-120" y1="-120" x2="-120" y2="120"/>
                    <line x1="120" y1="-120" x2="120" y2="120"/>
                    <line x1="240" y1="-120" x2="240" y2="120"/>
                </g>

                <!-- X-Axis (Blue) -->
                <line x1="-350" y1="0" x2="350" y2="0" stroke="#3b82f6" stroke-width="5"/>
                <polygon points="350,-6 362,0 350,6" fill="#3b82f6"/>
                <polygon points="-350,-6 -362,0 -350,6" fill="#3b82f6"/>
                <rect x="250" y="-32" width="100" height="24" rx="6" fill="#1e293b" stroke="#3b82f6" stroke-width="1.5"/>
                <text x="300" y="-16" font-size="12" font-weight="bold" fill="#60a5fa" text-anchor="middle">X-axis (Horizontal)</text>

                <!-- Y-Axis (Green) -->
                <line x1="0" y1="-120" x2="0" y2="120" stroke="#10b981" stroke-width="5"/>
                <polygon points="-6,-120 0,-132 6,-120" fill="#10b981"/>
                <polygon points="-6,120 0,132 6,120" fill="#10b981"/>
                <rect x="15" y="-120" width="100" height="24" rx="6" fill="#1e293b" stroke="#10b981" stroke-width="1.5"/>
                <text x="65" y="-104" font-size="12" font-weight="bold" fill="#34d399" text-anchor="middle">Y-axis (Vertical)</text>

                <!-- Origin Center -->
                <circle cx="0" cy="0" r="8" fill="#f59e0b" stroke="#fff" stroke-width="2"/>
                <text x="-15" y="22" font-size="13" font-weight="bold" fill="#f59e0b">Origin (0,0)</text>
            </g>` } }
        ],
        variables: [ { id: "state", value: 1 }, { id: "_completed", value: true } ],
        tools: []
    };
}

// ----------------------------------------------------
// Lesson 2: Plotting Points (X and Y)
// ----------------------------------------------------
function getL2S1Config() {
    return {
        schemaVersion: 2, playgroundType: "SVG_SCENE", requireCompletion: true, viewBox: "0 0 800 400",
        objects: [
            { id: "bg", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: `<rect width="800" height="400" fill="#0f172a"/>` } },
            { id: "status_hdr", assetType: "raw_svg", baseX: 400, baseY: 18, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<text x="0" y="0" font-family="sans-serif" font-size="16" font-weight="bold" fill="#60a5fa" text-anchor="middle">Plotting Ordered Pairs: Address (3, 4)</text>` } },
            
            // Grid background
            { id: "grid_base", assetType: "raw_svg", baseX: 400, baseY: 250, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `
            <g font-family="sans-serif">
                <!-- Axes -->
                <line x1="-350" y1="0" x2="350" y2="0" stroke="#3b82f6" stroke-width="3"/>
                <line x1="0" y1="-140" x2="0" y2="120" stroke="#10b981" stroke-width="3"/>
                <circle cx="0" cy="0" r="6" fill="#f59e0b"/>
                <text x="-65" y="20" font-size="12" fill="#94a3b8">Origin (0,0)</text>

                <!-- Ticks on X (3 units right = 120px) -->
                <line x1="120" y1="-6" x2="120" y2="6" stroke="#3b82f6" stroke-width="3"/>
                <text x="120" y="46" font-size="13" font-weight="bold" fill="#60a5fa" text-anchor="middle">X = 3</text>

                <!-- Ticks on Y (4 units up = 120px) -->
                <line x1="-6" y1="-120" x2="6" y2="-120" stroke="#10b981" stroke-width="3"/>
                <text x="-35" y="-115" font-size="13" font-weight="bold" fill="#34d399" text-anchor="middle">Y = 4</text>
            </g>` } },

            // Step 1: Walk X-axis Right (State >= 2)
            { id: "walk_x", assetType: "raw_svg", baseX: 400, baseY: 250, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `
            <g font-family="sans-serif">
                <!-- 3 steps Right along X-axis -->
                <path d="M 0 0 L 120 0" stroke="#60a5fa" stroke-width="4" stroke-dasharray="6,4"/>
                <circle cx="120" cy="0" r="5" fill="#38bdf8" stroke="#fff" stroke-width="1.5"/>
                <rect x="10" y="10" width="115" height="20" rx="4" fill="#0f172a" stroke="#38bdf8" stroke-width="1.5"/>
                <text x="67" y="24" font-size="11" font-weight="bold" fill="#60a5fa" text-anchor="middle">Step 1: Walk 3 Right ➔</text>
            </g>` }, bindings: [{ property: "opacity", expression: "(state >= 2) * 1" }] },

            // Step 2: Walk Y-axis Up (State >= 3)
            { id: "walk_y", assetType: "raw_svg", baseX: 400, baseY: 250, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `
            <g font-family="sans-serif">
                <!-- 4 steps Up along Y-axis -->
                <path d="M 120 0 L 120 -120" stroke="#34d399" stroke-width="4" stroke-dasharray="6,4"/>
                <circle cx="120" cy="-120" r="5" fill="#34d399" stroke="#fff" stroke-width="1.5"/>
                <rect x="135" y="-65" width="95" height="20" rx="4" fill="#0f172a" stroke="#34d399" stroke-width="1.5"/>
                <text x="182" y="-51" font-size="11" font-weight="bold" fill="#34d399" text-anchor="middle">Step 2: Walk 4 Up ↑</text>
            </g>` }, bindings: [{ property: "opacity", expression: "(state >= 3) * 1" }] },

            // Step 3: Uncover Treasure Chest at (3, 4) (State 4)
            { id: "treasure_chest", assetType: "raw_svg", baseX: 520, baseY: 130, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `
            <g font-family="sans-serif">
                <circle cx="0" cy="0" r="22" fill="rgba(245, 158, 11, 0.25)" stroke="#f59e0b" stroke-width="2"/>
                <rect x="-18" y="-14" width="36" height="28" rx="4" fill="#b45309" stroke="#f59e0b" stroke-width="2"/>
                <rect x="-20" y="-18" width="40" height="10" rx="3" fill="#d97706"/>
                <circle cx="0" cy="0" r="4" fill="#fef3c7"/>
                <rect x="-70" y="24" width="140" height="22" rx="6" fill="#0f172a" stroke="#f59e0b" stroke-width="1.5"/>
                <text x="0" y="39" font-size="11" font-weight="bold" fill="#f59e0b" text-anchor="middle">🏴‍☠️ Treasure at (3, 4)!</text>
            </g>` }, bindings: [{ property: "opacity", expression: "(state == 4) * 1" }] }
        ],
        variables: [ { id: "state", value: 1 }, { id: "_completed", value: false } ],
        tools: [
            { id: "btn1", type: "BUTTON", label: "Step 1: Walk X = 3 Right ➔", delayMs: 800, actionExpr: "state = 2", visibleWhen: "state == 1" },
            { id: "btn2", type: "BUTTON", label: "Step 2: Turn & Walk Y = 4 Up ↑", delayMs: 800, actionExpr: "state = 3", visibleWhen: "state == 2" },
            { id: "btn3", type: "BUTTON", label: "Open Treasure Chest 🏴‍☠️", delayMs: 600, actionExpr: "state = 4; _completed = true", visibleWhen: "state == 3" },
            { id: "btn_reset", type: "BUTTON", label: "Reset Marker", actionExpr: "state = 1", visibleWhen: "state == 4" }
        ]
    };
}

function getL2S2Config() {
    return {
        schemaVersion: 2, playgroundType: "SVG_SCENE", requireCompletion: true, viewBox: "0 0 800 400",
        objects: [
            { id: "bg", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: `<rect width="800" height="400" fill="#0f172a"/>` } },
            { id: "status_hdr", assetType: "raw_svg", baseX: 400, baseY: 18, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<text x="0" y="0" font-family="sans-serif" font-size="16" font-weight="bold" fill="#60a5fa" text-anchor="middle">Negative Coordinates: Find the Key at (-2, -3)</text>` } },
            
            // Full 4-Quadrant Grid
            { id: "grid_4quad", assetType: "raw_svg", baseX: 400, baseY: 250, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `
            <g font-family="sans-serif">
                <!-- Axes -->
                <line x1="-350" y1="0" x2="350" y2="0" stroke="#3b82f6" stroke-width="3"/>
                <line x1="0" y1="-120" x2="0" y2="120" stroke="#10b981" stroke-width="3"/>
                <circle cx="0" cy="0" r="5" fill="#f59e0b"/>

                <!-- Target marker ring at (-2, -3) = (-80, 90) -->
                <circle cx="-80" cy="90" r="16" fill="none" stroke="#ef4444" stroke-width="2" stroke-dasharray="4,4"/>
                <text x="-80" y="122" font-size="11" font-weight="bold" fill="#fca5a5" text-anchor="middle">Target (-2, -3)</text>
            </g>` } },

            // Marker position feedback
            { id: "user_marker", assetType: "raw_svg", baseX: 400, baseY: 250, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<g font-family="sans-serif"><circle cx="0" cy="0" r="10" fill="#38bdf8" stroke="#fff" stroke-width="2"/></g>` }, bindings: [{ property: "customProps.svgContent", expression: "'<g font-family=\"sans-serif\"><circle cx=\"' + (x * 40) + '\" cy=\"' + (-y * 30) + '\" r=\"12\" fill=\"' + (x == -2 && y == -3 ? '#10b981' : '#38bdf8') + '\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"' + (x * 40) + '\" y=\"' + (-y * 30 - 18) + '\" font-size=\"13\" font-weight=\"bold\" fill=\"#fff\" text-anchor=\"middle\">(' + x + ', ' + y + ')</text></g>'" }] },

            // Revealed Key Success Badge
            { id: "key_revealed", assetType: "raw_svg", baseX: 320, baseY: 330, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `
            <g font-family="sans-serif">
                <rect x="-100" y="-18" width="200" height="36" rx="8" fill="#1e293b" stroke="#10b981" stroke-width="2"/>
                <text x="0" y="5" font-size="13" font-weight="bold" fill="#34d399" text-anchor="middle">🔑 Found Key at (-2, -3)!</text>
            </g>` }, bindings: [{ property: "opacity", expression: "(x == -2 and y == -3) * 1" }] }
        ],
        variables: [ { id: "x", value: 0 }, { id: "y", value: 0 }, { id: "_completed", value: false } ],
        tools: [
            { id: "slider_x", type: "SLIDER", targetVariableId: "x", label: "X Position (Left / Right)", min: -5, max: 5, step: 1, defaultValue: 0, actionExpr: "x = _val; _completed = (x == -2 and y == -3) ? true : _completed" },
            { id: "slider_y", type: "SLIDER", targetVariableId: "y", label: "Y Position (Down / Up)", min: -5, max: 5, step: 1, defaultValue: 0, actionExpr: "y = _val; _completed = (x == -2 and y == -3) ? true : _completed" }
        ]
    };
}

// ----------------------------------------------------
// Lesson 3: Graphing a Line
// ----------------------------------------------------
function getL3S1Config() {
    return {
        schemaVersion: 2, playgroundType: "SVG_SCENE", requireCompletion: true, viewBox: "0 0 800 400",
        objects: [
            { id: "bg", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: `<rect width="800" height="400" fill="#0f172a"/>` } },
            { id: "status_hdr", assetType: "raw_svg", baseX: 400, baseY: 18, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<text x="0" y="0" font-family="sans-serif" font-size="16" font-weight="bold" fill="#60a5fa" text-anchor="middle">Graphing the Line Rule: Y = X</text>` } },
            
            { id: "grid_line_scene", assetType: "raw_svg", baseX: 370, baseY: 270, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `
            <g font-family="sans-serif">
                <!-- Grid Lines (65px per unit) -->
                <g stroke="#334155" stroke-width="1" stroke-dasharray="5,5">
                    <line x1="65" y1="-235" x2="65" y2="70"/>
                    <line x1="130" y1="-235" x2="130" y2="70"/>
                    <line x1="195" y1="-235" x2="195" y2="70"/>
                    <line x1="-65" y1="-235" x2="-65" y2="70"/>
                    <line x1="-95" y1="-65" x2="235" y2="-65"/>
                    <line x1="-95" y1="-130" x2="235" y2="-130"/>
                    <line x1="-95" y1="-195" x2="235" y2="-195"/>
                    <line x1="-95" y1="65" x2="235" y2="65"/>
                </g>

                <!-- Axes (Enlarged 65px per unit, truncated to -1.5) -->
                <line x1="-95" y1="0" x2="235" y2="0" stroke="#3b82f6" stroke-width="4"/>
                <line x1="0" y1="95" x2="0" y2="-235" stroke="#10b981" stroke-width="4"/>
                <circle cx="0" cy="0" r="6" fill="#f59e0b"/>
                <text x="-16" y="20" font-size="13" font-weight="bold" fill="#94a3b8">0</text>

                <!-- X-Axis Unit Numbers 1, 2, 3 -->
                <line x1="65" y1="-7" x2="65" y2="7" stroke="#3b82f6" stroke-width="3"/>
                <text x="65" y="24" font-size="14" font-weight="bold" fill="#60a5fa" text-anchor="middle">1</text>

                <line x1="130" y1="-7" x2="130" y2="7" stroke="#3b82f6" stroke-width="3"/>
                <text x="130" y="24" font-size="14" font-weight="bold" fill="#60a5fa" text-anchor="middle">2</text>

                <line x1="195" y1="-7" x2="195" y2="7" stroke="#3b82f6" stroke-width="3"/>
                <text x="195" y="24" font-size="14" font-weight="bold" fill="#60a5fa" text-anchor="middle">3</text>

                <line x1="-65" y1="-7" x2="-65" y2="7" stroke="#3b82f6" stroke-width="3"/>
                <text x="-65" y="24" font-size="14" font-weight="bold" fill="#94a3b8" text-anchor="middle">-1</text>

                <!-- Y-Axis Unit Numbers 1, 2, 3 -->
                <line x1="-7" y1="-65" x2="7" y2="-65" stroke="#10b981" stroke-width="3"/>
                <text x="-20" y="-60" font-size="14" font-weight="bold" fill="#34d399" text-anchor="middle">1</text>

                <line x1="-7" y1="-130" x2="7" y2="-130" stroke="#10b981" stroke-width="3"/>
                <text x="-20" y="-125" font-size="14" font-weight="bold" fill="#34d399" text-anchor="middle">2</text>

                <line x1="-7" y1="-195" x2="7" y2="-195" stroke="#10b981" stroke-width="3"/>
                <text x="-20" y="-190" font-size="14" font-weight="bold" fill="#34d399" text-anchor="middle">3</text>

                <line x1="-7" y1="65" x2="7" y2="65" stroke="#10b981" stroke-width="3"/>
                <text x="-24" y="70" font-size="14" font-weight="bold" fill="#94a3b8" text-anchor="middle">-1</text>
            </g>` } },

            // Point (1, 1) (State 2+)
            { id: "pt1", assetType: "raw_svg", baseX: 370, baseY: 270, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `
            <g font-family="sans-serif">
                <circle cx="65" cy="-65" r="9" fill="#60a5fa" stroke="#fff" stroke-width="2.5"/>
                <text x="80" y="-60" font-size="14" font-weight="bold" fill="#60a5fa">(1, 1)</text>
            </g>` }, bindings: [{ property: "opacity", expression: "(state >= 2) * 1" }] },

            // Points (2, 2) and (3, 3) (State 3+)
            { id: "pts23", assetType: "raw_svg", baseX: 370, baseY: 270, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `
            <g font-family="sans-serif">
                <circle cx="130" cy="-130" r="9" fill="#60a5fa" stroke="#fff" stroke-width="2.5"/>
                <text x="145" y="-125" font-size="14" font-weight="bold" fill="#60a5fa">(2, 2)</text>

                <circle cx="195" cy="-195" r="9" fill="#60a5fa" stroke="#fff" stroke-width="2.5"/>
                <text x="210" y="-190" font-size="14" font-weight="bold" fill="#60a5fa">(3, 3)</text>
            </g>` }, bindings: [{ property: "opacity", expression: "(state >= 3) * 1" }] },

            // Drawn Line (State 4)
            { id: "drawn_line", assetType: "raw_svg", baseX: 370, baseY: 270, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `
            <g font-family="sans-serif">
                <line x1="-80" y1="80" x2="225" y2="-225" stroke="#f59e0b" stroke-width="5"/>
                <rect x="90" y="-250" width="115" height="28" rx="6" fill="#1e293b" stroke="#f59e0b" stroke-width="1.5"/>
                <text x="147" y="-231" font-size="13" font-weight="bold" fill="#fbbf24" text-anchor="middle">Line Y = X</text>
            </g>` }, bindings: [{ property: "opacity", expression: "(state == 4) * 1" }] }
        ],
        variables: [ { id: "state", value: 1 }, { id: "_completed", value: false } ],
        tools: [
            { id: "btn1", type: "BUTTON", label: "Plot Point (1, 1)", delayMs: 600, actionExpr: "state = 2", visibleWhen: "state == 1" },
            { id: "btn2", type: "BUTTON", label: "Plot (2, 2) & (3, 3)", delayMs: 700, actionExpr: "state = 3", visibleWhen: "state == 2" },
            { id: "btn3", type: "BUTTON", label: "Draw Continuous Line", delayMs: 800, actionExpr: "state = 4; _completed = true", visibleWhen: "state == 3" }
        ]
    };
}

function getL3S2Config() {
    return {
        schemaVersion: 2, playgroundType: "SVG_SCENE", requireCompletion: true, viewBox: "0 0 800 400",
        objects: [
            { id: "bg", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: `<rect width="800" height="400" fill="#0f172a"/>` } },
            { id: "status_hdr", assetType: "raw_svg", baseX: 400, baseY: 18, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<text x="0" y="0" font-family="sans-serif" font-size="16" font-weight="bold" fill="#60a5fa" text-anchor="middle">Infinite Points: Train Moving Along Line Y = X</text>` } },
            
            { id: "line_track", assetType: "raw_svg", baseX: 370, baseY: 270, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `
            <g font-family="sans-serif">
                <!-- Grid Lines (65px per unit) -->
                <g stroke="#334155" stroke-width="1" stroke-dasharray="5,5">
                    <line x1="65" y1="-235" x2="65" y2="70"/>
                    <line x1="130" y1="-235" x2="130" y2="70"/>
                    <line x1="195" y1="-235" x2="195" y2="70"/>
                    <line x1="-65" y1="-235" x2="-65" y2="70"/>
                    <line x1="-95" y1="-65" x2="235" y2="-65"/>
                    <line x1="-95" y1="-130" x2="235" y2="-130"/>
                    <line x1="-95" y1="-195" x2="235" y2="-195"/>
                    <line x1="-95" y1="65" x2="235" y2="65"/>
                </g>

                <!-- Axes (Enlarged 65px per unit, truncated to -1.5) -->
                <line x1="-95" y1="0" x2="235" y2="0" stroke="#3b82f6" stroke-width="4"/>
                <line x1="0" y1="95" x2="0" y2="-235" stroke="#10b981" stroke-width="4"/>
                <circle cx="0" cy="0" r="6" fill="#f59e0b"/>
                <text x="-16" y="20" font-size="13" font-weight="bold" fill="#94a3b8">0</text>

                <!-- X-Axis Unit Numbers 1, 2, 3 -->
                <line x1="65" y1="-7" x2="65" y2="7" stroke="#3b82f6" stroke-width="3"/>
                <text x="65" y="24" font-size="14" font-weight="bold" fill="#60a5fa" text-anchor="middle">1</text>

                <line x1="130" y1="-7" x2="130" y2="7" stroke="#3b82f6" stroke-width="3"/>
                <text x="130" y="24" font-size="14" font-weight="bold" fill="#60a5fa" text-anchor="middle">2</text>

                <line x1="195" y1="-7" x2="195" y2="7" stroke="#3b82f6" stroke-width="3"/>
                <text x="195" y="24" font-size="14" font-weight="bold" fill="#60a5fa" text-anchor="middle">3</text>

                <line x1="-65" y1="-7" x2="-65" y2="7" stroke="#3b82f6" stroke-width="3"/>
                <text x="-65" y="24" font-size="14" font-weight="bold" fill="#94a3b8" text-anchor="middle">-1</text>

                <!-- Y-Axis Unit Numbers 1, 2, 3 -->
                <line x1="-7" y1="-65" x2="7" y2="-65" stroke="#10b981" stroke-width="3"/>
                <text x="-20" y="-60" font-size="14" font-weight="bold" fill="#34d399" text-anchor="middle">1</text>

                <line x1="-7" y1="-130" x2="7" y2="-130" stroke="#10b981" stroke-width="3"/>
                <text x="-20" y="-125" font-size="14" font-weight="bold" fill="#34d399" text-anchor="middle">2</text>

                <line x1="-7" y1="-195" x2="7" y2="-195" stroke="#10b981" stroke-width="3"/>
                <text x="-20" y="-190" font-size="14" font-weight="bold" fill="#34d399" text-anchor="middle">3</text>

                <line x1="-7" y1="65" x2="7" y2="65" stroke="#10b981" stroke-width="3"/>
                <text x="-24" y="70" font-size="14" font-weight="bold" fill="#94a3b8" text-anchor="middle">-1</text>

                <!-- Line Track Y = X (Gold) -->
                <line x1="-80" y1="80" x2="225" y2="-225" stroke="#475569" stroke-width="7"/>
                <line x1="-80" y1="80" x2="225" y2="-225" stroke="#f59e0b" stroke-width="4" stroke-dasharray="8,4"/>
            </g>` } },

            // Train position on line
            { id: "train_obj", assetType: "raw_svg", baseX: 370, baseY: 270, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<g font-family="sans-serif"><circle cx="0" cy="0" r="12" fill="#f59e0b"/></g>` }, bindings: [{ property: "customProps.svgContent", expression: "'<g font-family=\"sans-serif\"><rect x=\"' + (pos * 65 - 20) + '\" y=\"' + (-pos * 65 - 14) + '\" width=\"40\" height=\"28\" rx=\"6\" fill=\"#f59e0b\" stroke=\"#78350f\" stroke-width=\"2\"/><text x=\"' + (pos * 65) + '\" y=\"' + (-pos * 65 + 5) + '\" font-size=\"16\" text-anchor=\"middle\">🚂</text><rect x=\"' + (pos * 65 - 55) + '\" y=\"' + (-pos * 65 - 42) + '\" width=\"110\" height=\"22\" rx=\"5\" fill=\"#0f172a\" stroke=\"#f59e0b\" stroke-width=\"1.5\"/><text x=\"' + (pos * 65) + '\" y=\"' + (-pos * 65 - 27) + '\" font-size=\"12\" font-weight=\"bold\" fill=\"#f59e0b\" text-anchor=\"middle\">Pos: (' + pos + ', ' + pos + ')</text></g>'" }] }
        ],
        variables: [ { id: "pos", value: 0 }, { id: "_completed", value: false } ],
        tools: [
            { id: "slider", type: "SLIDER", targetVariableId: "pos", label: "Move Train Along Track", min: -1, max: 3, step: 1, defaultValue: 0, actionExpr: "pos = _val; _completed = (pos >= 3) ? true : _completed" }
        ]
    };
}

// ----------------------------------------------------
// Lesson 4: Slope (Steepness)
// ----------------------------------------------------
function getL4S1Config() {
    return {
        schemaVersion: 2, playgroundType: "SVG_SCENE", requireCompletion: true, viewBox: "0 0 800 400",
        objects: [
            { id: "bg", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: `<rect width="800" height="400" fill="#0f172a"/>` } },
            { id: "status_hdr", assetType: "raw_svg", baseX: 400, baseY: 18, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<text x="0" y="0" font-family="sans-serif" font-size="16" font-weight="bold" fill="#60a5fa" text-anchor="middle">Slope: Measuring Steepness (Rise over Run)</text>` } },
            
            // Comparison graphs (State 1)
            { id: "state1_comp", assetType: "raw_svg", baseX: 400, baseY: 245, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `
            <g font-family="sans-serif">
                <!-- Flat Line Left -->
                <rect x="-300" y="-70" width="220" height="140" rx="10" fill="#1e293b" stroke="#334155" stroke-width="2"/>
                <line x1="-280" y1="30" x2="-100" y2="10" stroke="#38bdf8" stroke-width="4"/>
                <text x="-190" y="-45" font-size="14" font-weight="bold" fill="#38bdf8" text-anchor="middle">Flat Slope (Gentle)</text>

                <!-- Steep Line Right -->
                <rect x="80" y="-70" width="220" height="140" rx="10" fill="#1e293b" stroke="#334155" stroke-width="2"/>
                <line x1="120" y1="50" x2="260" y2="-20" stroke="#ef4444" stroke-width="4"/>
                <text x="190" y="-45" font-size="14" font-weight="bold" fill="#fca5a5" text-anchor="middle">Steep Slope (High Effort)</text>
            </g>` }, bindings: [{ property: "opacity", expression: "(state == 1) * 1" }] },

            // Rise over Run concept (State 2)
            { id: "state2_formula", assetType: "raw_svg", baseX: 400, baseY: 245, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `
            <g font-family="sans-serif">
                <rect x="-180" y="-70" width="360" height="140" rx="14" fill="#1e293b" stroke="#3b82f6" stroke-width="3"/>
                <text x="0" y="-25" font-size="22" font-weight="bold" fill="#60a5fa" text-anchor="middle">Slope = Rise / Run</text>
                <text x="0" y="15" font-size="14" fill="#cbd5e1" text-anchor="middle">Rise = Vertical Change (Up)</text>
                <text x="0" y="40" font-size="14" fill="#cbd5e1" text-anchor="middle">Run = Horizontal Change (Right)</text>
            </g>` }, bindings: [{ property: "opacity", expression: "(state == 2) * 1" }] },

            // Build Stairs Animation (State 3)
            { id: "state3_stairs", assetType: "raw_svg", baseX: 400, baseY: 245, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `
            <g font-family="sans-serif">
                <!-- Grid Axes -->
                <line x1="-300" y1="80" x2="300" y2="80" stroke="#475569" stroke-width="3"/>
                <line x1="-200" y1="-140" x2="-200" y2="100" stroke="#475569" stroke-width="3"/>

                <!-- Stair steps: Run 40px (1 unit), Rise 80px (2 units) -->
                <path d="M -200 80 L -160 80 L -160 0 L -120 0 L -120 -80 L -80 -80" stroke="#f59e0b" stroke-width="3" fill="none"/>
                <!-- Line through stair tips -->
                <line x1="-200" y1="80" x2="-60" y2="-120" stroke="#10b981" stroke-width="4"/>

                <!-- Labels -->
                <rect x="-80" y="10" width="160" height="24" rx="6" fill="#1e293b" stroke="#10b981" stroke-width="1.5"/>
                <text x="0" y="26" font-size="12" font-weight="bold" fill="#34d399" text-anchor="middle">Slope = 2 / 1 = 2</text>
            </g>` }, bindings: [{ property: "opacity", expression: "(state == 3) * 1" }] }
        ],
        variables: [ { id: "state", value: 1 }, { id: "_completed", value: false } ],
        tools: [
            { id: "btn1", type: "BUTTON", label: "See Rise over Run", actionExpr: "state = 2", visibleWhen: "state == 1" },
            { id: "btn2", type: "BUTTON", label: "Build Stairs (Rise 2 / Run 1)", delayMs: 800, actionExpr: "state = 3; _completed = true", visibleWhen: "state == 2" }
        ]
    };
}

function getL4S2Config() {
    return {
        schemaVersion: 2, playgroundType: "SVG_SCENE", requireCompletion: true, viewBox: "0 0 800 400",
        objects: [
            { id: "bg", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: `<rect width="800" height="400" fill="#0f172a"/>` } },
            { id: "status_hdr", assetType: "raw_svg", baseX: 400, baseY: 18, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<text x="0" y="0" font-family="sans-serif" font-size="16" font-weight="bold" fill="#60a5fa" text-anchor="middle">Interactive Hill Slope & Hiker Effort</text>` } },
            
            { id: "slope_scene", assetType: "raw_svg", baseX: 400, baseY: 245, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<g font-family="sans-serif"><line x1="-300" y1="80" x2="300" y2="80" stroke="#475569" stroke-width="3"/></g>` }, bindings: [{ property: "customProps.svgContent", expression: "'<g font-family=\"sans-serif\"><line x1=\"-300\" y1=\"80\" x2=\"300\" y2=\"80\" stroke=\"#475569\" stroke-width=\"3\"/><line x1=\"-200\" y1=\"80\" x2=\"200\" y2=\"' + (80 - slope * 50) + '\" stroke=\"' + (slope == 0 ? '#38bdf8' : slope >= 3 ? '#ef4444' : '#10b981') + '\" stroke-width=\"5\"/><text x=\"0\" y=\"' + (40 - slope * 25) + '\" font-size=\"24\" text-anchor=\"middle\">' + (slope == 0 ? '🚶' : slope >= 3 ? '🧗' : '🏃') + '</text><rect x=\"-70\" y=\"-110\" width=\"140\" height=\"24\" rx=\"6\" fill=\"#1e293b\" stroke=\"#3b82f6\" stroke-width=\"1.5\"/><text x=\"0\" y=\"-94\" font-size=\"12\" font-weight=\"bold\" fill=\"#60a5fa\" text-anchor=\"middle\">Current Slope = ' + slope + '</text></g>'" }] }
        ],
        variables: [ { id: "slope", value: 1 }, { id: "_completed", value: false } ],
        tools: [
            { id: "slider", type: "SLIDER", targetVariableId: "slope", label: "Hill Slope (Steepness)", min: 0, max: 4, step: 1, defaultValue: 1, actionExpr: "slope = _val; _completed = (slope >= 3) ? true : _completed" }
        ]
    };
}

// ----------------------------------------------------
// Lesson 5: The Y-Intercept (Starting Point)
// ----------------------------------------------------
function getL5S1Config() {
    return {
        schemaVersion: 2, playgroundType: "SVG_SCENE", requireCompletion: true, viewBox: "0 0 800 400",
        objects: [
            { id: "bg", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: `<rect width="800" height="400" fill="#0f172a"/>` } },
            { id: "status_hdr", assetType: "raw_svg", baseX: 400, baseY: 18, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<text x="0" y="0" font-family="sans-serif" font-size="16" font-weight="bold" fill="#60a5fa" text-anchor="middle">Parallel Lines & Head Start</text>` } },
            
            { id: "race_track", assetType: "raw_svg", baseX: 400, baseY: 245, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `
            <g font-family="sans-serif">
                <!-- Axes -->
                <line x1="-95" y1="0" x2="235" y2="0" stroke="#3b82f6" stroke-width="4"/>
                <line x1="0" y1="95" x2="0" y2="-235" stroke="#10b981" stroke-width="4"/>
                <circle cx="0" cy="0" r="6" fill="#f59e0b"/>

                <!-- Blue Line (Y-Intercept = 3 ➔ -120px at 40px/unit) -->
                <line x1="-80" y1="-40" x2="225" y2="-345" stroke="#3b82f6" stroke-width="4"/>
                <circle cx="0" cy="-120" r="7" fill="#60a5fa" stroke="#fff" stroke-width="2"/>
                <text x="-95" y="-115" font-size="12" font-weight="bold" fill="#60a5fa">Blue Start (0, 3)</text>

                <!-- Red Line (Y-Intercept = 0) -->
                <line x1="-80" y1="80" x2="225" y2="-225" stroke="#ef4444" stroke-width="4"/>
                <circle cx="0" cy="0" r="7" fill="#fca5a5" stroke="#fff" stroke-width="2"/>
                <text x="15" y="20" font-size="12" font-weight="bold" fill="#fca5a5">Red Start (0, 0)</text>
            </g>` } },

            // Animated Blue Runner (Glides along Y = X + 3 from state 2 to state 3)
            { 
                id: "blue_runner", assetType: "raw_svg", baseX: 400, baseY: 125, baseScale: 1, baseColor: "#fff", 
                customProps: { svgContent: `
                <g font-family="sans-serif">
                    <circle cx="0" cy="0" r="15" fill="#3b82f6" stroke="#fff" stroke-width="2.5"/>
                    <text x="0" y="5" font-size="16" text-anchor="middle">🏃‍♂️</text>
                    <rect x="-45" y="-36" width="90" height="20" rx="5" fill="#0f172a" stroke="#60a5fa" stroke-width="1.5"/>
                    <text x="0" y="-22" font-size="11" font-weight="bold" fill="#60a5fa" text-anchor="middle">Blue Runner</text>
                </g>` },
                bindings: [
                    { property: "x", expression: "(state >= 3) * 120" },
                    { property: "y", expression: "-(state >= 3) * 120" },
                    { property: "opacity", expression: "(state >= 2) * 1" }
                ] 
            },

            // Animated Red Runner (Glides along Y = X from state 2 to state 3)
            { 
                id: "red_runner", assetType: "raw_svg", baseX: 400, baseY: 245, baseScale: 1, baseColor: "#fff", 
                customProps: { svgContent: `
                <g font-family="sans-serif">
                    <circle cx="0" cy="0" r="15" fill="#ef4444" stroke="#fff" stroke-width="2.5"/>
                    <text x="0" y="5" font-size="16" text-anchor="middle">🏃‍♀️</text>
                    <rect x="-45" y="20" width="90" height="20" rx="5" fill="#0f172a" stroke="#fca5a5" stroke-width="1.5"/>
                    <text x="0" y="34" font-size="11" font-weight="bold" fill="#fca5a5" text-anchor="middle">Red Runner</text>
                </g>` },
                bindings: [
                    { property: "x", expression: "(state >= 3) * 120" },
                    { property: "y", expression: "-(state >= 3) * 120" },
                    { property: "opacity", expression: "(state >= 2) * 1" }
                ] 
            },

            // Race Result Banner (State 3)
            {
                id: "race_result", assetType: "raw_svg", baseX: 400, baseY: 345, baseScale: 1, baseColor: "#fff",
                customProps: { svgContent: `
                <g font-family="sans-serif">
                    <rect x="-180" y="-18" width="360" height="36" rx="8" fill="#1e293b" stroke="#f59e0b" stroke-width="2"/>
                    <text x="0" y="5" font-size="12" font-weight="bold" fill="#f59e0b" text-anchor="middle">🏆 Parallel Lines! Blue runner started ahead and stays ahead!</text>
                </g>` },
                bindings: [{ property: "opacity", expression: "(state == 3) * 1" }]
            }
        ],
        variables: [ { id: "state", value: 1 }, { id: "_completed", value: false } ],
        tools: [
            { id: "btn1", type: "BUTTON", label: "Ready Runners 🏃‍♂️🏃‍♀️", delayMs: 700, actionExpr: "state = 2", visibleWhen: "state == 1" },
            { id: "btn2", type: "BUTTON", label: "Start Race! 🏁", delayMs: 1200, actionExpr: "state = 3; _completed = true", visibleWhen: "state == 2" }
        ]
    };
}

function getL5S2Config() {
    return {
        schemaVersion: 2, playgroundType: "SVG_SCENE", requireCompletion: true, viewBox: "0 0 800 400",
        objects: [
            { id: "bg", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: `<rect width="800" height="400" fill="#0f172a"/>` } },
            { id: "status_hdr", assetType: "raw_svg", baseX: 400, baseY: 18, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<text x="0" y="0" font-family="sans-serif" font-size="16" font-weight="bold" fill="#60a5fa" text-anchor="middle">Shifting Y-Intercept (Vertical Translation)</text>` } },
            
            { id: "intercept_scene", assetType: "raw_svg", baseX: 400, baseY: 245, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<g font-family="sans-serif"><line x1="-350" y1="0" x2="350" y2="0" stroke="#3b82f6" stroke-width="3"/><line x1="0" y1="-140" x2="0" y2="120" stroke="#10b981" stroke-width="3"/></g>` }, bindings: [{ property: "customProps.svgContent", expression: "'<g font-family=\"sans-serif\"><line x1=\"-350\" y1=\"0\" x2=\"350\" y2=\"0\" stroke=\"#3b82f6\" stroke-width=\"3\"/><line x1=\"0\" y1=\"-140\" x2=\"0\" y2=\"120\" stroke=\"#10b981\" stroke-width=\"3\"/><line x1=\"-200\" y1=\"' + (200 - headstart * 20) + '\" x2=\"200\" y2=\"' + (-200 - headstart * 20) + '\" stroke=\"#ef4444\" stroke-width=\"4\"/><circle cx=\"0\" cy=\"' + (-headstart * 20) + '\" r=\"8\" fill=\"#f87171\" stroke=\"#fff\" stroke-width=\"2\"/><rect x=\"15\" y=\"' + (-headstart * 20 - 12) + '\" width=\"130\" height=\"24\" rx=\"6\" fill=\"#1e293b\" stroke=\"#ef4444\" stroke-width=\"1.5\"/><text x=\"80\" y=\"' + (-headstart * 20 + 4) + '\" font-size=\"12\" font-weight=\"bold\" fill=\"#fca5a5\" text-anchor=\"middle\">Y-Intercept (0, ' + headstart + ')</text></g>'" }] }
        ],
        variables: [ { id: "headstart", value: 0 }, { id: "_completed", value: false } ],
        tools: [
            { id: "slider", type: "SLIDER", targetVariableId: "headstart", label: "Red Runner Head Start (Y-Intercept)", min: -3, max: 5, step: 1, defaultValue: 0, actionExpr: "headstart = _val; _completed = (headstart >= 3) ? true : _completed" }
        ]
    };
}

// ----------------------------------------------------
// Bilingual Slide Markdown Contents
// ----------------------------------------------------
const slideContentsEn = [
    // Lesson 1 (3 slides)
    [
        `Imagine you need to tell a friend where you are in a large city. If you just say "I am at the coffee shop," they might not know which one.

How do you describe a precise location?

[[if state == 1]]
> 📍 **STEP 1 of 3: Establishing a Reference Point**
> 
> We use reference points! Let's start at a central location we both know, like the town square.
> 
> 👉 **Next Action:** Click **Show Town Square** below to establish our starting point!
[[/if]]

[[if state == 2]]
> ⭐ **STEP 2 of 3: Town Square Established**
> 
> Great! The Town Square is marked as our central reference point $(0,0)$.
> 
> 👉 **Next Action:** Click **Draw Grid** to map the city.
[[/if]]

[[if state == 3]]
> 🗺️ **STEP 3 of 3: City Grid Mapped**
> 
> The horizontal road is the **X-axis**, and the vertical road is the **Y-axis**.
[[/if]]`,

        `This idea of starting from a center point and moving in two directions (side-to-side, then up-and-down) is the foundation of graphing.

In mathematics, we call this center point the **Origin** ($0,0$). It is where our journey always begins.

$
\\text{Origin} = (0, 0)
$

[[if state == 1]]
> 📍 **STEP 1 of 2: Origin (0,0)**
> 
> 👉 **Next Action:** Click **Draw Grid** below to see how mathematicians map the city!
[[/if]]

[[if state == 2]]
> 🗺️ **STEP 2 of 2: Full Cartesian Grid**
> 
> Observe how the grid lines extend infinitely in all 4 directions!
[[/if]]`,

        `Now the city looks like a grid!

The horizontal road passing through the origin is called the **X-axis**, and the vertical road is the **Y-axis**.

$
\\text{Horizontal Road} \\implies \\text{X-axis}
$
$
\\text{Vertical Road} \\implies \\text{Y-axis}
$

Observe how the two axes meet right at the Origin!`
    ],
    // Lesson 2 (2 slides)
    [
        `Now that we have our grid, how do we write down an exact address? We use a pair of numbers called an **Ordered Pair**.

We always list the horizontal movement (along the X-axis) first, followed by the vertical movement (along the Y-axis):
$
(X, Y) = (3, 4)
$

[[if state == 1]]
> 📍 **STEP 1 of 3: Address (3, 4)**
> 
> 👉 **Next Action:** Click **Step 1: Walk X = 3 Right** to start at the Origin and walk 3 units East.
[[/if]]

[[if state == 2]]
> 🚶 **STEP 2 of 3: Walked 3 Units Right**
> 
> You walked 3 units along the X-axis.
> 
> 👉 **Next Action:** Click **Step 2: Turn & Walk Y = 4 Up** to walk 4 units North.
[[/if]]

[[if state == 3]]
> 🏁 **STEP 3 of 3: Reached Destination (3, 4)**
> 
> 👉 **Next Action:** Click **Open Treasure Chest** to claim your reward!
[[/if]]

[[if state == 4]]
> 🏴‍☠️ **TREASURE UNCOVERED!**
> 
> You found the treasure chest at coordinates $(3, 4)$!
[[/if]]`,

        `What if we want to go left or down? We use negative numbers!

- Moving Left $\\implies$ Negative X
- Moving Down $\\implies$ Negative Y

$
\\text{Target Address} = (-2, -3)
$

[[if x == -2 and y == -3]]
> 🔑 **KEY UNLOCKED AT (-2, -3)!**
> 
> Perfect! Both coordinates $X = -2$ and $Y = -3$ are negative in Quadrant III.
[[else]]
> 📍 **SCRUB SLIDERS TO TARGET (-2, -3)**
> 
> Adjust the X slider to $-2$ and Y slider to $-3$ to locate the key!
[[/if]]`
    ],
    // Lesson 3 (2 slides)
    [
        `We know how to plot single points. But what happens if we plot a series of points that follow a specific rule?

Let's test the rule: *"The Y value is exactly equal to the X value."*
$
 Y = X 
$

[[if state == 1]]
> 📍 **STEP 1 of 3: Plot Initial Point**
> 
> 👉 **Next Action:** Click **Plot Point (1, 1)**.
[[/if]]

[[if state == 2]]
> 📍 **STEP 2 of 3: Plot Second Point**
> 
> 👉 **Next Action:** Click **Plot Point (2, 2)**.
[[/if]]

[[if state == 3]]
> 📏 **STEP 3 of 3: Connect Points into Line**
> 
> Notice how all points lying on $Y = X$ form a perfect straight line!
[[/if]]`,

        `A line isn't just three points; it is made up of **infinite points** that follow the rule — even the fractions between whole numbers!

$
\\text{Line } Y = X \\implies \\text{Infinite Points}
$

Scrub the slider below to move the train along our line and watch its coordinates update in real time!`
    ],
    // Lesson 4 (2 slides)
    [
        `Not all lines look the same. Some are flat, and some are very steep. Think about walking up a hill!

The steepness of a line is called its **Slope**. We measure it by comparing how far the line goes UP (the **Rise**) to how far it goes RIGHT (the **Run**):
$
\\text{Slope} = \\frac{\\text{Rise}}{\\text{Run}}
$

[[if state == 1]]
> 📍 **STEP 1 of 2: Slope Formula**
> 
> 👉 **Next Action:** Click **Build Stairs** to construct a path with slope $= 2$.
[[/if]]

[[if state == 2]]
> 🪜 **STEP 2 of 2: Stairs Built (Slope = 2)**
> 
> The path rises 2 units for every 1 unit run forward!
[[/if]]`,

        `Let's experiment with steepness!

- Slope of 3 means the hill goes UP 3 steps for every 1 step forward.
- Slope of 0 means the hill is completely flat!

$
\\text{Slope } m = \\frac{\\Delta Y}{\\Delta X}
$

Scrub the Slope slider below to change the hill steepness and observe the hiker's effort!`
    ],
    // Lesson 5 (2 slides)
    [
        `We've seen how the slope changes the steepness of a line. But what if two lines have the exact same steepness?

Imagine two runners running at the exact same speed:
$
\\text{Same Slope} \\implies \\text{Parallel Lines}
$

[[if state == 1]]
> 📍 **STEP 1 of 3: Parallel Lines Setup**
> 
> 👉 **Next Action:** Click **Ready Runners**.
[[/if]]

[[if state == 2]]
> 🏃 **STEP 2 of 3: Runners Ready**
> 
> 👉 **Next Action:** Click **Start Race!**.
[[/if]]

[[if state == 3]]
> 🏁 **STEP 3 of 3: Parallel Race**
> 
> Both runners move at identical speeds along parallel lines, so they will NEVER cross!
[[/if]]`,

        `The blue runner is ahead because they got a **head start**! They started their race at 3 on the Y-axis instead of 0.

The point where a line crosses the vertical Y-axis is called the **Y-Intercept**. It's the starting position when $X = 0$:
$
\\text{Y-Intercept} = (0, Y_{\\text{start}})
$

Scrub the slider below to give the red runner a different head start and shift the line vertically!`
    ]
];

const slideContentsHi = [
    // Lesson 1 (3 slides)
    [
        "कल्पना करें कि आपको किसी दोस्त को बताना है कि आप एक बड़े शहर में कहाँ हैं। यदि आप सिर्फ यह कहते हैं कि \"मैं कॉफी शॉप पर हूँ,\" तो शायद उन्हें पता न चले कि कौन सी वाली।\n\nआप एक सटीक लोकेशन (precise location) कैसे बताएंगे?\n\nहम रेफ़रेंस पॉइंट्स (reference points) का उपयोग करते हैं! आइए एक ऐसी केंद्रीय जगह से शुरू करें जिसे हम दोनों जानते हैं, जैसे कि टाउन स्क्वायर।\n\nहमारा शुरुआती बिंदु तय करने के लिए नीचे **Show Town Square** पर क्लिक करें!",
        "एक केंद्र बिंदु से शुरू करने और दो दिशाओं (दाएं-बाएं, फिर ऊपर-नीचे) में चलने का यह विचार ग्राफिंग (graphing) की नींव है।\n\nगणित में, हम इस केंद्र बिंदु को **मूल बिंदु (Origin)** ($0,0$) कहते हैं। यहीं से हमारी यात्रा हमेशा शुरू होती है।\n\n$$\n\\text{Origin (मूल बिंदु)} = (0, 0)\n$$\n\nगणितज्ञ शहर का मैप कैसे बनाते हैं, यह देखने के लिए नीचे **Draw Grid** पर क्लिक करें!",
        "अब शहर एक ग्रिड (grid) जैसा दिखता है!\n\nमूल बिंदु से गुजरने वाली हॉरिजॉन्टल (horizontal) सड़क को **एक्स-अक्ष (X-axis)** कहा जाता है, और वर्टिकल (vertical) सड़क को **वाई-अक्ष (Y-axis)** कहा जाता है।\n\n$$\n\\text{Horizontal Line} \\implies \\text{X-axis}\n$$\n$$\n\\text{Vertical Line} \\implies \\text{Y-axis}\n$$\n\nध्यान दें कि दोनों अक्ष मूल बिंदु (Origin) पर एक दूसरे से मिलते हैं!"
    ],
    // Lesson 2 (2 slides)
    [
        "अब जब हमारे पास ग्रिड है, तो हम एक सटीक एड्रेस (address) कैसे लिखते हैं? हम नंबरों के एक जोड़े का उपयोग करते हैं जिसे **Ordered Pair** कहा जाता है।\n\nहम हमेशा पहले हॉरिजॉन्टल मूवमेंट (एक्स-अक्ष के साथ) लिखते हैं, उसके बाद वर्टिकल मूवमेंट (वाई-अक्ष के साथ):\n$$\n(X, Y) = (3, 4)\n$$\n\nखजाने के संदूक तक का रास्ता देखने के लिए **Next: Walk to (3, 4)** पर क्लिक करें!",
        "क्या होगा यदि हम बाईं ओर या नीचे जाना चाहते हैं? हम नेगेटिव नंबरों (negative numbers) का उपयोग करते हैं!\n\n- बाईं ओर चलना $\\implies$ नेगेटिव X\n- नीचे जाना $\\implies$ नेगेटिव Y\n\n$$\n\\text{Target Address} = (-2, -3)\n$$\n\nमार्कर को $(-2, -3)$ पर ड्रैग करने और छिपी हुई चाबी खोजने के लिए नीचे दिए गए स्लाइडर को खिसकाएं!"
    ],
    // Lesson 3 (2 slides)
    [
        "हम सिंगल पॉइंट्स को प्लॉट करना जानते हैं। लेकिन क्या होगा यदि हम कई पॉइंट्स प्लॉट करें जो एक विशेष नियम (rule) का पालन करते हैं?\n\nआइए इस नियम को आज़माएँ: *\"Y की वैल्यू X की वैल्यू के बिल्कुल बराबर है।\"*\n$$\n Y = X \n$$\n\nपॉइंट्स प्लॉट करने और उनके द्वारा बनाए गए पैटर्न की खोज के लिए नीचे दिए गए बटनों पर क्लिक करें!",
        "एक रेखा सिर्फ तीन पॉइंट्स नहीं होती; यह **अनंत (infinite) पॉइंट्स** से बनी होती है जो नियम का पालन करते हैं — यहाँ तक कि पूर्ण संख्याओं के बीच के भिन्न (fractions) भी!\n\n$$\n\\text{Line } Y = X \\implies \\text{अनंत पॉइंट्स}\n$$\n\nहमारी रेखा पर ट्रेन को आगे बढ़ाने और इसके कोऑर्डिनेट्स को लाइव देखने के लिए स्लाइडर को खिसकाएं!"
    ],
    // Lesson 4 (2 slides)
    [
        "सभी रेखाएँ एक जैसी नहीं दिखतीं। कुछ सपाट (flat) होती हैं, और कुछ बहुत खड़ी (steep) होती हैं। किसी पहाड़ी पर चढ़ने के बारे में सोचें!\n\nएक रेखा के खड़ीपन को उसका **ढलान (Slope)** कहा जाता है। हम इसे यह तुलना करके मापते हैं कि रेखा कितनी ऊपर (**Rise**) जाती है और कितनी दाईं ओर (**Run**) जाती है:\n$$\n\\text{Slope (ढलान)} = \\frac{\\text{Rise}}{\\text{Run}}\n$$\n\n2 की ढलान वाला रास्ता बनाने के लिए नीचे **Build Stairs** पर क्लिक करें!",
        "चलिए खड़ीपन के साथ थोड़ा प्रयोग करते हैं!\n\n- 3 की ढलान का मतलब है कि पहाड़ी हर 1 कदम आगे बढ़ने पर 3 कदम ऊपर जाती है।\n- 0 की ढलान का मतलब है कि पहाड़ी पूरी तरह से सपाट है!\n\n$$\n\\text{Slope } m = \\frac{\\Delta Y}{\\Delta X}\n$$\n\nपहाड़ी की ढलान बदलने और हाइकर के प्रयास को देखने के लिए ढलान स्लाइडर को खिसकाएं!"
    ],
    // Lesson 5 (2 slides)
    [
        "हमने देखा है कि ढलान एक रेखा के खड़ीपन को कैसे बदलती है। लेकिन क्या होगा यदि दो रेखाओं की खड़ीपन बिल्कुल एक समान हो?\n\nकल्पना करें कि दो धावक (runners) बिल्कुल एक ही गति से दौड़ रहे हैं:\n$$\n\\text{समान ढलान} \\implies \\text{समानांतर रेखाएँ (Parallel Lines)}\n$$\n\nनीला धावक हमेशा आगे क्यों रहता है, यह देखने के लिए **Ready Runners** फिर **Start Race!** पर क्लिक करें!",
        "नीला धावक इसलिए आगे है क्योंकि उसे दौड़ में पहले शुरुआत (**head start**) मिली थी! उन्होंने अपनी दौड़ Y-अक्ष पर 0 के बजाय 3 से शुरू की।\n\nवह बिंदु जहाँ एक रेखा वर्टिकल Y-अक्ष को काटती है, उसे **वाई-इंटरसेप्ट (Y-Intercept)** कहा जाता है। यह हमारी रेखा की शुरुआती पोज़िशन है जब $X = 0$ होता है:\n$$\n\\text{Y-Intercept} = (0, Y_{\\text{start}})\n$$\n\nलाल धावक को एक अलग हेड स्टार्ट देने और रेखा को ऊपर-नीचे खिसकाने के लिए स्लाइडर का उपयोग करें!"
    ]
];

async function seed() {
    console.log("Seeding Chapter 8: Graphing & The Coordinate Plane...");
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
        const chapterTitle = c.isHindi ? "ग्राफिंग और निर्देशांक समतल (Graphing & The Coordinate Plane)" : "Graphing & The Coordinate Plane";
        let chapter = await prisma.chapter.findFirst({ where: { title: chapterTitle, courseId: c.db.id } });
        if (!chapter) {
            chapter = await prisma.chapter.create({ data: { title: chapterTitle, courseId: c.db.id, order: 8 } });
        } else {
            await prisma.chapter.update({ where: { id: chapter.id }, data: { order: 8 } });
        }

        const lessons = [
            {
                title: "The Grid (Cartesian Plane)",
                hiTitle: "ग्रिड (The Cartesian Plane)",
                slides: [
                    { configGen: getL1S1Config, title: "City Map" },
                    { configGen: getL1S2Config, title: "The Origin" },
                    { configGen: getL1S3Config, title: "X and Y Axes" }
                ]
            },
            {
                title: "Plotting Points (X and Y)",
                hiTitle: "पॉइंट्स प्लॉट करना (Plotting Points)",
                slides: [
                    { configGen: getL2S1Config, title: "Ordered Pairs" },
                    { configGen: getL2S2Config, title: "Negative Coordinates" }
                ]
            },
            {
                title: "Graphing a Line",
                hiTitle: "रेखा का ग्राफ बनाना (Graphing a Line)",
                slides: [
                    { configGen: getL3S1Config, title: "Line Rule Y = X" },
                    { configGen: getL3S2Config, title: "Infinite Points Line" }
                ]
            },
            {
                title: "Slope (Steepness)",
                hiTitle: "ढलान (Slope)",
                slides: [
                    { configGen: getL4S1Config, title: "Rise over Run" },
                    { configGen: getL4S2Config, title: "Steepness Slider" }
                ]
            },
            {
                title: "The Y-Intercept (Starting Point)",
                hiTitle: "वाई-इंटरसेप्ट (The Y-Intercept)",
                slides: [
                    { configGen: getL5S1Config, title: "Parallel Lines Race" },
                    { configGen: getL5S2Config, title: "Y-Intercept Shift" }
                ]
            }
        ];

        for (let i = 0; i < lessons.length; i++) {
            const lData = lessons[i];
            const lTitle = c.isHindi ? lData.hiTitle : lData.title;
            let lesson = await prisma.lesson.findFirst({ where: { title: lTitle, chapterId: chapter.id } });
            if (!lesson) {
                lesson = await prisma.lesson.create({ data: { title: lTitle, chapterId: chapter.id, order: i } });
            }

            for (let j = 0; j < lData.slides.length; j++) {
                const sData = lData.slides[j];
                const configStr = JSON.stringify(sData.configGen());
                const slideContent = c.isHindi ? slideContentsHi[i][j] : slideContentsEn[i][j];

                let slide = await prisma.slide.findFirst({ where: { lessonId: lesson.id, order: j } });
                if (!slide) {
                    await prisma.slide.create({
                        data: {
                            lessonId: lesson.id,
                            order: j,
                            title: c.isHindi ? `स्लाइड ${j + 1}` : `Slide ${j + 1}`,
                            content: slideContent,
                            sandboxConfigJson: configStr
                        }
                    });
                } else {
                    await prisma.slide.update({
                        where: { id: slide.id },
                        data: { content: slideContent, sandboxConfigJson: configStr }
                    });
                }
            }
        }
    }
    console.log("Chapter 8 seeded successfully.");
}

seed().catch(e => {
    console.error(e);
    process.exit(1);
}).finally(async () => {
    await prisma.$disconnect();
});

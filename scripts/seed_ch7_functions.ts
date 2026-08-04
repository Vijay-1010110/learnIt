import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// ----------------------------------------------------
// Lesson 1: What is a Function? (Vending Machine)
// ----------------------------------------------------
function getLesson1Config(slideIndex: number, text: string) {
    return {
        schemaVersion: 2, playgroundType: "SVG_SCENE", requireCompletion: true, viewBox: "0 0 800 400",
        objects: [
            { id: "bg", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: `<rect width="800" height="400" fill="#0f172a"/>` } },
            { id: "status_msg", assetType: "raw_svg", baseX: 400, baseY: 25, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<text x="0" y="0" font-family="sans-serif" font-size="16" font-weight="bold" fill="#60a5fa" text-anchor="middle">Vending Machine: Input 'A1' ➔ Predictable Output</text>` } },
            { id: "machine", assetType: "raw_svg", baseX: 400, baseY: 230, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `
            <g font-family="sans-serif">
                <!-- Vending Machine Body -->
                <rect x="-180" y="-160" width="360" height="300" rx="16" fill="#1e293b" stroke="#3b82f6" stroke-width="4"/>
                <!-- Glass Window -->
                <rect x="-150" y="-130" width="220" height="180" rx="8" fill="#0f172a" stroke="#334155" stroke-width="2"/>
                
                <!-- Shelf A1 (Chocolate) -->
                <line x1="-150" y1="-40" x2="70" y2="-40" stroke="#475569" stroke-width="3"/>
                <rect x="-120" y="-90" width="70" height="40" rx="4" fill="#78350f" stroke="#f59e0b" stroke-width="2"/>
                <text x="-85" y="-65" font-size="12" font-weight="bold" fill="#fff" text-anchor="middle">CHOC (A1)</text>
                
                <!-- Shelf A2 (Apple) -->
                <rect x="-30" y="-90" width="70" height="40" rx="4" fill="#dc2626" stroke="#ef4444" stroke-width="2"/>
                <text x="5" y="-65" font-size="12" font-weight="bold" fill="#fff" text-anchor="middle">APPLE (A2)</text>

                <!-- Control Panel -->
                <rect x="90" y="-130" width="70" height="180" rx="8" fill="#0f172a" stroke="#334155" stroke-width="2"/>
                <rect x="100" y="-110" width="50" height="30" rx="4" fill="#3b82f6"/>
                <text x="125" y="-90" font-size="14" font-weight="bold" fill="#fff" text-anchor="middle">A1</text>
                
                <!-- Coin Slot -->
                <rect x="115" y="-60" width="20" height="6" rx="2" fill="#94a3b8"/>
                <text x="125" y="-40" font-size="10" fill="#94a3b8" text-anchor="middle">COIN</text>

                <!-- Dispenser Bin -->
                <rect x="-150" y="70" width="220" height="50" rx="6" fill="#0f172a" stroke="#475569" stroke-width="2"/>
                <text x="-40" y="100" font-size="12" fill="#64748b" text-anchor="middle">Delivery Bin</text>
            </g>` } },
            { id: "processing_msg", assetType: "raw_svg", baseX: 400, baseY: 170, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<g font-family="sans-serif"><rect x="-110" y="-18" width="220" height="36" rx="8" fill="#1e293b" stroke="#f59e0b" stroke-width="2"/><text x="0" y="5" font-size="13" font-weight="bold" fill="#f59e0b" text-anchor="middle">⚙️ Dispensing A1 Chocolate...</text></g>` }, bindings: [{ property: "opacity", expression: "(state == 15) * 1" }] },
            { id: "chocolate_dispensed", assetType: "raw_svg", baseX: 360, baseY: 330, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `
            <g font-family="sans-serif">
                <rect x="-50" y="-20" width="100" height="40" rx="6" fill="#78350f" stroke="#f59e0b" stroke-width="3"/>
                <text x="0" y="5" font-size="14" font-weight="bold" fill="#fff" text-anchor="middle">🍫 Chocolate</text>
            </g>` }, bindings: [{ property: "opacity", expression: "(state == 2) * 1" }] }
        ],
        variables: [ { id: "state", value: 1 }, { id: "_completed", value: false } ],
        tools: [
            { id: "btn", type: "BUTTON", label: "Insert Coin & Press A1", processingExpr: "state = 15", delayMs: 1200, actionExpr: "state = 2; _completed = true", visibleWhen: "state == 1" }
        ],
        _developerNotes: text
    };
}

// ----------------------------------------------------
// Lesson 2: Inputs and Outputs (Plant Growth)
// ----------------------------------------------------
function getLesson2Config(slideIndex: number, text: string) {
    return {
        schemaVersion: 2, playgroundType: "SVG_SCENE", requireCompletion: true, viewBox: "0 0 800 400",
        objects: [
            { id: "bg", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: `<rect width="800" height="400" fill="#0f172a"/>` } },
            { id: "pot", assetType: "raw_svg", baseX: 400, baseY: 320, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `
            <g font-family="sans-serif">
                <path d="M -60 -40 L 60 -40 L 40 40 L -40 40 Z" fill="#b45309" stroke="#d97706" stroke-width="3"/>
                <ellipse cx="0" cy="-40" rx="60" ry="12" fill="#451a03"/>
            </g>` } },
            { id: "plant_stem", assetType: "raw_svg", baseX: 400, baseY: 280, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<line x1="0" y1="0" x2="0" y2="-20" stroke="#10b981" stroke-width="12" stroke-linecap="round"/>` }, bindings: [{ property: "customProps.svgContent", expression: "'<g><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"-' + (20 + water * 20) + '\" stroke=\"#10b981\" stroke-width=\"12\" stroke-linecap=\"round\"/><circle cx=\"0\" cy=\"-' + (25 + water * 20) + '\" r=\"' + (10 + water * 2) + '\" fill=\"#34d399\"/></g>'" }] },
            { id: "io_display", assetType: "raw_svg", baseX: 400, baseY: 50, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<text x="0" y="0" font-family="sans-serif" font-size="18" font-weight="bold" fill="#60a5fa" text-anchor="middle">Input (Water): 0 Liters ➔ Output (Height): 20 cm</text>` }, bindings: [{ property: "customProps.svgContent", expression: "'<text x=\"0\" y=\"0\" font-family=\"sans-serif\" font-size=\"18\" font-weight=\"bold\" fill=\"#60a5fa\" text-anchor=\"middle\">Input (Water): ' + water + ' Liters ➔ Output (Height): ' + (20 + water * 5) + ' cm</text>'" }] }
        ],
        variables: [ { id: "water", value: 0 }, { id: "_completed", value: false } ],
        tools: [
            { id: "slider", type: "SLIDER", targetVariableId: "water", label: "Amount of Water (Liters)", actionExpr: "water = _val; _completed = (water >= 4) ? true : _completed", min: 0, max: 10, step: 1, defaultValue: 0 }
        ],
        _developerNotes: text
    };
}

// ----------------------------------------------------
// Lesson 3: Function Notation f(x) = x + 3
// ----------------------------------------------------
function getLesson3Config(slideIndex: number, text: string) {
    return {
        schemaVersion: 2, playgroundType: "SVG_SCENE", requireCompletion: true, viewBox: "0 0 800 400",
        objects: [
            { id: "bg", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: `<rect width="800" height="400" fill="#0f172a"/>` } },
            { id: "step1_text", assetType: "raw_svg", baseX: 400, baseY: 200, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `
            <g font-family="sans-serif" font-size="18" font-weight="bold" fill="#cbd5e1" text-anchor="middle">
                <text x="0" y="-30">"The machine that takes an input x,</text>
                <text x="0" y="10">adds 3 to it, and gives an output."</text>
                <text x="0" y="50" font-size="14" fill="#94a3b8">(Too long to write every time!)</text>
            </g>` }, bindings: [{ property: "opacity", expression: "(state == 1) * 1" }] },
            { id: "step2_shorthand", assetType: "raw_svg", baseX: 400, baseY: 200, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `
            <g font-family="sans-serif">
                <rect x="-140" y="-70" width="280" height="140" rx="16" fill="#1e293b" stroke="#3b82f6" stroke-width="4"/>
                <text x="0" y="-15" font-size="32" font-weight="bold" fill="#60a5fa" text-anchor="middle">Machine f</text>
                <text x="0" y="30" font-size="24" font-weight="bold" fill="#34d399" text-anchor="middle">Input (x) ➔ f(x)</text>
            </g>` }, bindings: [{ property: "opacity", expression: "(state == 2) * 1" }] },
            { id: "step3_formula", assetType: "raw_svg", baseX: 400, baseY: 200, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `
            <g font-family="monospace" font-weight="bold">
                <rect x="-200" y="-80" width="400" height="160" rx="16" fill="#1e293b" stroke="#10b981" stroke-width="4"/>
                <text x="0" y="-10" font-size="44" fill="#34d399" text-anchor="middle">f(x) = x + 3</text>
                <text x="0" y="45" font-family="sans-serif" font-size="16" fill="#cbd5e1" text-anchor="middle">"Function f takes x and adds 3"</text>
            </g>` }, bindings: [{ property: "opacity", expression: "(state == 3) * 1" }] }
        ],
        variables: [ { id: "state", value: 1 }, { id: "_completed", value: false } ],
        tools: [
            { id: "btn1", type: "BUTTON", label: "Invent Shorthand", actionExpr: "state = 2", visibleWhen: "state == 1" },
            { id: "btn2", type: "BUTTON", label: "Reveal Formula", actionExpr: "state = 3; _completed = true", visibleWhen: "state == 2" }
        ],
        _developerNotes: text
    };
}

// ----------------------------------------------------
// Lesson 4: The Domain (Toaster Allowed Inputs)
// ----------------------------------------------------
function getLesson4Config(slideIndex: number, text: string) {
    return {
        schemaVersion: 2, playgroundType: "SVG_SCENE", requireCompletion: true, viewBox: "0 0 800 400",
        objects: [
            { id: "bg", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: `<rect width="800" height="400" fill="#0f172a"/>` } },
            { id: "toaster", assetType: "raw_svg", baseX: 400, baseY: 220, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `
            <g font-family="sans-serif">
                <!-- Toaster Body -->
                <rect x="-140" y="-90" width="280" height="180" rx="20" fill="#334155" stroke="#64748b" stroke-width="4"/>
                <rect x="-110" y="-80" width="220" height="20" rx="6" fill="#0f172a"/>
                <circle cx="90" cy="0" r="16" fill="#1e293b" stroke="#f59e0b" stroke-width="3"/>
                <line x1="90" y1="0" x2="90" y2="40" stroke="#f59e0b" stroke-width="6" stroke-linecap="round"/>
            </g>` } },
            { id: "bread_success", assetType: "raw_svg", baseX: 400, baseY: 100, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `
            <g font-family="sans-serif">
                <rect x="-60" y="-30" width="120" height="50" rx="10" fill="#d97706" stroke="#f59e0b" stroke-width="3"/>
                <text x="0" y="4" font-size="16" font-weight="bold" fill="#fff" text-anchor="middle">🍞 Golden Toast</text>
                <text x="0" y="45" font-size="14" font-weight="bold" fill="#34d399" text-anchor="middle">Valid Input! In Domain.</text>
            </g>` }, bindings: [{ property: "opacity", expression: "(state == 2) * 1" }] },
            { id: "rock_error", assetType: "raw_svg", baseX: 400, baseY: 100, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `
            <g font-family="sans-serif">
                <circle cx="-30" cy="-10" r="12" fill="#ef4444"/>
                <circle cx="30" cy="-20" r="8" fill="#f59e0b"/>
                <rect x="-140" y="-35" width="280" height="60" rx="10" fill="#7f1d1d" stroke="#ef4444" stroke-width="3"/>
                <text x="0" y="-5" font-size="16" font-weight="bold" fill="#fff" text-anchor="middle">💥 TOASTER BROKE!</text>
                <text x="0" y="18" font-size="13" font-weight="bold" fill="#fca5a5" text-anchor="middle">Rock is NOT in the Domain!</text>
            </g>` }, bindings: [{ property: "opacity", expression: "(state == 3) * 1" }] }
        ],
        variables: [ { id: "state", value: 1 }, { id: "_completed", value: false } ],
        tools: [
            { id: "btn_bread", type: "BUTTON", label: "Insert Bread", actionExpr: "state = 2; _completed = true", visibleWhen: "state == 1" },
            { id: "btn_rock", type: "BUTTON", label: "Insert Rock", actionExpr: "state = 3; _completed = true", visibleWhen: "state == 1" },
            { id: "btn_reset", type: "BUTTON", label: "Reset Toaster", actionExpr: "state = 1", visibleWhen: "state != 1" }
        ],
        _developerNotes: text
    };
}

// ----------------------------------------------------
// Lesson 5: The Range (Catapult Simulation)
// ----------------------------------------------------
function getLesson5Config(slideIndex: number, text: string) {
    return {
        schemaVersion: 2, playgroundType: "SVG_SCENE", requireCompletion: true, viewBox: "0 0 800 400",
        objects: [
            { id: "bg", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: `<rect width="800" height="400" fill="#0f172a"/>` } },
            { id: "ground", assetType: "raw_svg", baseX: 0, baseY: 320, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `
            <g font-family="sans-serif">
                <line x1="50" y1="0" x2="750" y2="0" stroke="#475569" stroke-width="4"/>
                <!-- Allowed Range Zone (0 to 50m) -->
                <rect x="100" y="-10" width="300" height="20" rx="4" fill="rgba(16, 185, 129, 0.25)" stroke="#10b981" stroke-width="2"/>
                <text x="250" y="25" font-size="14" font-weight="bold" fill="#34d399" text-anchor="middle">Range Zone (0m to 50m)</text>
                
                <!-- Unreachable Zone (50m to 100m) -->
                <rect x="400" y="-10" width="300" height="20" rx="4" fill="rgba(239, 68, 68, 0.15)" stroke="#ef4444" stroke-dasharray="4,4" stroke-width="1.5"/>
                <text x="550" y="25" font-size="14" font-weight="bold" fill="#fca5a5" text-anchor="middle">Unreachable (Out of Range)</text>
            </g>` } },
            { id: "catapult", assetType: "raw_svg", baseX: 100, baseY: 320, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `
            <g font-family="sans-serif">
                <polygon points="-20,0 20,0 0,-40" fill="#b45309"/>
                <circle cx="0" cy="-40" r="6" fill="#f59e0b"/>
            </g>` } },
            { id: "rock_landing", assetType: "raw_svg", baseX: 100, baseY: 310, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<circle cx="0" cy="0" r="10" fill="#94a3b8" stroke="#fff" stroke-width="2"/>` }, bindings: [{ property: "customProps.svgContent", expression: "'<g font-family=\"sans-serif\"><circle cx=\"' + (tension * 30) + '\" cy=\"0\" r=\"10\" fill=\"#94a3b8\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"' + (tension * 30) + '\" y=\"-20\" font-size=\"14\" font-weight=\"bold\" fill=\"#34d399\" text-anchor=\"middle\">Distance: ' + (tension * 5) + 'm</text></g>'" }] }
        ],
        variables: [ { id: "tension", value: 0 }, { id: "_completed", value: false } ],
        tools: [
            { id: "slider", type: "SLIDER", targetVariableId: "tension", label: "Spring Tension (Domain Input)", actionExpr: "tension = _val; _completed = (tension >= 5) ? true : _completed", min: 0, max: 10, step: 1, defaultValue: 0 }
        ],
        _developerNotes: text
    };
}

// ----------------------------------------------------
// Lesson 6: Composite Functions g(f(x))
// ----------------------------------------------------
// ----------------------------------------------------
// Lesson 6: Composite Functions g(f(x))
// ----------------------------------------------------
function getLesson6Config(slideIndex: number, text: string) {
    return {
        schemaVersion: 2, playgroundType: "SVG_SCENE", requireCompletion: true, viewBox: "0 0 800 400",
        objects: [
            { id: "bg", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: `<rect width="800" height="400" fill="#0f172a"/>` } },
            { id: "status_msg", assetType: "raw_svg", baseX: 400, baseY: 25, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<text x="0" y="0" font-family="sans-serif" font-size="16" font-weight="bold" fill="#60a5fa" text-anchor="middle">Composite Function: g(f(wood)) Assembly Line</text>` } },
            { id: "factory_line", assetType: "raw_svg", baseX: 400, baseY: 230, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `
            <g font-family="sans-serif">
                <!-- Conveyor Belt -->
                <rect x="-360" y="30" width="720" height="16" rx="5" fill="#1e293b" stroke="#475569" stroke-width="2"/>
                <line x1="-360" y1="38" x2="360" y2="38" stroke="#334155" stroke-width="2" stroke-dasharray="12,6"/>
                
                <!-- Machine f (Shaper) -->
                <rect x="-230" y="-90" width="140" height="120" rx="14" fill="#0f172a" stroke="#3b82f6" stroke-width="4"/>
                <text x="-160" y="-45" font-size="20" font-weight="bold" fill="#60a5fa" text-anchor="middle">Machine f</text>
                <text x="-160" y="-20" font-size="12" fill="#cbd5e1" text-anchor="middle">🪚 Shapes Wood</text>

                <!-- Arrow f -> g -->
                <path d="M -70 -30 L -20 -30" stroke="#64748b" stroke-width="3" stroke-dasharray="4,4"/>

                <!-- Machine g (Painter) -->
                <rect x="90" y="-90" width="140" height="120" rx="14" fill="#0f172a" stroke="#ef4444" stroke-width="4"/>
                <text x="160" y="-45" font-size="20" font-weight="bold" fill="#fca5a5" text-anchor="middle">Machine g</text>
                <text x="160" y="-20" font-size="12" fill="#cbd5e1" text-anchor="middle">🎨 Paints Red</text>
            </g>` } },
            { id: "wood_input", assetType: "raw_svg", baseX: 95, baseY: 230, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `
            <g font-family="sans-serif">
                <!-- Wood Log Cylinder Base -->
                <rect x="-35" y="-16" width="60" height="32" rx="6" fill="#b45309" stroke="#78350f" stroke-width="2"/>
                <line x1="-25" y1="-7" x2="15" y2="-7" stroke="#92400e" stroke-width="2" stroke-dasharray="6,3"/>
                <line x1="-20" y1="7" x2="20" y2="7" stroke="#92400e" stroke-width="2" stroke-dasharray="8,3"/>
                <!-- Tree Rings (End Face) -->
                <ellipse cx="25" cy="0" rx="9" ry="16" fill="#d97706" stroke="#78350f" stroke-width="2"/>
                <ellipse cx="25" cy="0" rx="5" ry="10" fill="none" stroke="#92400e" stroke-width="1.5"/>
                <circle cx="25" cy="0" r="2" fill="#78350f"/>
                <!-- Badge -->
                <rect x="-65" y="26" width="130" height="22" rx="6" fill="#1e293b" stroke="#d97706" stroke-width="1.5"/>
                <text x="0" y="41" font-size="11" font-weight="bold" fill="#f59e0b" text-anchor="middle">🪵 Input x = Wood</text>
            </g>` }, bindings: [{ property: "opacity", expression: "(state == 1) * 1" }] },
            { id: "chair_unpainted", assetType: "raw_svg", baseX: 400, baseY: 230, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `
            <g font-family="sans-serif">
                <!-- Chair Back Slats -->
                <rect x="-20" y="-50" width="40" height="7" rx="2" fill="#d97706"/>
                <line x1="-12" y1="-43" x2="-12" y2="-12" stroke="#b45309" stroke-width="3"/>
                <line x1="0" y1="-43" x2="0" y2="-12" stroke="#b45309" stroke-width="3"/>
                <line x1="12" y1="-43" x2="12" y2="-12" stroke="#b45309" stroke-width="3"/>
                <!-- Chair Seat -->
                <rect x="-24" y="-12" width="48" height="7" rx="3" fill="#f59e0b" stroke="#b45309" stroke-width="1.5"/>
                <!-- Chair Legs -->
                <line x1="-18" y1="-5" x2="-20" y2="24" stroke="#b45309" stroke-width="4" stroke-linecap="round"/>
                <line x1="18" y1="-5" x2="20" y2="24" stroke="#b45309" stroke-width="4" stroke-linecap="round"/>
                <line x1="-9" y1="-5" x2="-11" y2="18" stroke="#78350f" stroke-width="2.5" stroke-linecap="round"/>
                <line x1="9" y1="-5" x2="11" y2="18" stroke="#78350f" stroke-width="2.5" stroke-linecap="round"/>
                <line x1="-18" y1="9" x2="18" y2="9" stroke="#92400e" stroke-width="2"/>
                <!-- Badge -->
                <rect x="-65" y="26" width="130" height="22" rx="6" fill="#1e293b" stroke="#f59e0b" stroke-width="1.5"/>
                <text x="0" y="41" font-size="11" font-weight="bold" fill="#f59e0b" text-anchor="middle">🪑 f(wood) = Chair</text>
            </g>` }, bindings: [{ property: "opacity", expression: "(state == 2) * 1" }] },
            { id: "processing_f", assetType: "raw_svg", baseX: 240, baseY: 230, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `
            <g font-family="sans-serif">
                <rect x="-70" y="-90" width="140" height="120" rx="14" fill="#0f172a" stroke="#60a5fa" stroke-width="4"/>
                <text x="0" y="-45" font-size="20" font-weight="bold" fill="#60a5fa" text-anchor="middle">Machine f</text>
                <text x="0" y="-15" font-size="12" font-weight="bold" fill="#f59e0b" text-anchor="middle">⚙️ Shaping Wood...</text>
                <text x="0" y="15" font-size="14" font-weight="bold" fill="#38bdf8" text-anchor="middle">Processing...</text>
            </g>` }, bindings: [{ property: "opacity", expression: "(state == 15) * 1" }] },
            { id: "processing_g", assetType: "raw_svg", baseX: 560, baseY: 230, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `
            <g font-family="sans-serif">
                <rect x="-70" y="-90" width="140" height="120" rx="14" fill="#0f172a" stroke="#f43f5e" stroke-width="4"/>
                <text x="0" y="-45" font-size="20" font-weight="bold" fill="#fca5a5" text-anchor="middle">Machine g</text>
                <text x="0" y="-15" font-size="12" font-weight="bold" fill="#fca5a5" text-anchor="middle">🎨 Painting Red...</text>
                <text x="0" y="15" font-size="14" font-weight="bold" fill="#fb7185" text-anchor="middle">Processing...</text>
            </g>` }, bindings: [{ property: "opacity", expression: "(state == 25) * 1" }] },
            { id: "chair_painted", assetType: "raw_svg", baseX: 705, baseY: 230, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `
            <g font-family="sans-serif">
                <!-- Chair Back Slats -->
                <rect x="-20" y="-50" width="40" height="7" rx="2" fill="#ef4444"/>
                <line x1="-12" y1="-43" x2="-12" y2="-12" stroke="#dc2626" stroke-width="3"/>
                <line x1="0" y1="-43" x2="0" y2="-12" stroke="#dc2626" stroke-width="3"/>
                <line x1="12" y1="-43" x2="12" y2="-12" stroke="#dc2626" stroke-width="3"/>
                <!-- Chair Seat -->
                <rect x="-24" y="-12" width="48" height="7" rx="3" fill="#f87171" stroke="#dc2626" stroke-width="1.5"/>
                <!-- Chair Legs -->
                <line x1="-18" y1="-5" x2="-20" y2="24" stroke="#dc2626" stroke-width="4" stroke-linecap="round"/>
                <line x1="18" y1="-5" x2="20" y2="24" stroke="#dc2626" stroke-width="4" stroke-linecap="round"/>
                <line x1="-9" y1="-5" x2="-11" y2="18" stroke="#991b1b" stroke-width="2.5" stroke-linecap="round"/>
                <line x1="9" y1="-5" x2="11" y2="18" stroke="#991b1b" stroke-width="2.5" stroke-linecap="round"/>
                <line x1="-18" y1="9" x2="18" y2="9" stroke="#b91c1c" stroke-width="2"/>
                <!-- Sparkles -->
                <text x="-30" y="-30" font-size="12" fill="#fca5a5">✨</text>
                <text x="20" y="-30" font-size="12" fill="#fca5a5">✨</text>
                <!-- Badge -->
                <rect x="-80" y="26" width="160" height="22" rx="6" fill="#1e293b" stroke="#ef4444" stroke-width="1.5"/>
                <text x="0" y="41" font-size="11" font-weight="bold" fill="#fca5a5" text-anchor="middle">✨ g(f(wood)) = Red Chair!</text>
            </g>` }, bindings: [{ property: "opacity", expression: "(state == 3) * 1" }] }
        ],
        variables: [ { id: "state", value: 1 }, { id: "_completed", value: false } ],
        tools: [
            { id: "btn1", type: "BUTTON", label: "Run Machine f (Shape Wood)", processingExpr: "state = 15", delayMs: 1200, actionExpr: "state = 2", visibleWhen: "state == 1" },
            { id: "btn2", type: "BUTTON", label: "Run Machine g (Paint Chair)", processingExpr: "state = 25", delayMs: 1200, actionExpr: "state = 3; _completed = true", visibleWhen: "state == 2" }
        ],
        _developerNotes: text
    };
}

// ----------------------------------------------------
// Lesson 7: Inverse Functions f⁻¹(x)
// ----------------------------------------------------
// ----------------------------------------------------
// Lesson 7: Inverse Functions f⁻¹(x)
// ----------------------------------------------------
function getLesson7Config(slideIndex: number, text: string) {
    return {
        schemaVersion: 2, playgroundType: "SVG_SCENE", requireCompletion: true, viewBox: "0 0 800 400",
        objects: [
            { id: "bg", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: `<rect width="800" height="400" fill="#0f172a"/>` } },
            { id: "status_msg", assetType: "raw_svg", baseX: 400, baseY: 25, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<text x="0" y="0" font-family="sans-serif" font-size="16" font-weight="bold" fill="#60a5fa" text-anchor="middle">Inverse Function: Undo the Action of Machine f</text>` } },
            { id: "factory_conveyor", assetType: "raw_svg", baseX: 400, baseY: 230, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `
            <g font-family="sans-serif">
                <!-- Conveyor Belt -->
                <rect x="-360" y="30" width="720" height="16" rx="5" fill="#1e293b" stroke="#475569" stroke-width="2"/>
                <line x1="-360" y1="38" x2="360" y2="38" stroke="#334155" stroke-width="2" stroke-dasharray="12,6"/>
                
                <!-- Forward Machine f (Wrapper) -->
                <rect x="-230" y="-90" width="140" height="120" rx="14" fill="#0f172a" stroke="#3b82f6" stroke-width="4"/>
                <text x="-160" y="-45" font-size="20" font-weight="bold" fill="#60a5fa" text-anchor="middle">Machine f</text>
                <text x="-160" y="-20" font-size="12" fill="#cbd5e1" text-anchor="middle">🎁 Wraps Gift</text>

                <!-- Arrow f -> f⁻¹ -->
                <path d="M -70 -30 L -20 -30" stroke="#64748b" stroke-width="3" stroke-dasharray="4,4"/>

                <!-- Inverse Machine f⁻¹ (Unwrapper) -->
                <rect x="90" y="-90" width="140" height="120" rx="14" fill="#0f172a" stroke="#10b981" stroke-width="4"/>
                <text x="160" y="-45" font-size="20" font-weight="bold" fill="#34d399" text-anchor="middle">Inverse f⁻¹</text>
                <text x="160" y="-20" font-size="12" fill="#cbd5e1" text-anchor="middle">🎀 Unwraps Gift</text>
            </g>` } },
            
            // State 1: Toy Input
            { id: "toy_input", assetType: "raw_svg", baseX: 95, baseY: 230, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `
            <g font-family="sans-serif">
                <!-- Teddy Bear Head & Ears -->
                <circle cx="-12" cy="-28" r="7" fill="#b45309"/>
                <circle cx="12" cy="-28" r="7" fill="#b45309"/>
                <circle cx="0" cy="-18" r="16" fill="#d97706" stroke="#78350f" stroke-width="1.5"/>
                <!-- Snout & Eyes -->
                <circle cx="-5" cy="-20" r="2" fill="#1e293b"/>
                <circle cx="5" cy="-20" r="2" fill="#1e293b"/>
                <ellipse cx="0" cy="-14" rx="6" ry="4" fill="#fef3c7"/>
                <circle cx="0" cy="-15" r="2" fill="#78350f"/>
                <!-- Body -->
                <circle cx="0" cy="8" r="18" fill="#d97706" stroke="#78350f" stroke-width="1.5"/>
                <ellipse cx="0" cy="8" rx="10" ry="11" fill="#fef3c7"/>
                <!-- Badge -->
                <rect x="-65" y="26" width="130" height="22" rx="6" fill="#1e293b" stroke="#d97706" stroke-width="1.5"/>
                <text x="0" y="41" font-size="11" font-weight="bold" fill="#f59e0b" text-anchor="middle">🧸 Input x = Toy</text>
            </g>` }, bindings: [{ property: "opacity", expression: "(state == 1) * 1" }] },

            // State 15: Processing Wrap
            { id: "processing_wrap", assetType: "raw_svg", baseX: 240, baseY: 230, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `
            <g font-family="sans-serif">
                <rect x="-70" y="-90" width="140" height="120" rx="14" fill="#0f172a" stroke="#60a5fa" stroke-width="4"/>
                <text x="0" y="-45" font-size="20" font-weight="bold" fill="#60a5fa" text-anchor="middle">Machine f</text>
                <text x="0" y="-15" font-size="12" font-weight="bold" fill="#f59e0b" text-anchor="middle">🎁 Wrapping Box...</text>
                <text x="0" y="15" font-size="14" font-weight="bold" fill="#38bdf8" text-anchor="middle">Processing...</text>
            </g>` }, bindings: [{ property: "opacity", expression: "(state == 15) * 1" }] },

            // State 2: Wrapped Gift Box
            { id: "gift_wrapped", assetType: "raw_svg", baseX: 400, baseY: 230, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `
            <g font-family="sans-serif">
                <!-- Gift Box Body -->
                <rect x="-24" y="-30" width="48" height="44" rx="4" fill="#3b82f6" stroke="#1d4ed8" stroke-width="2"/>
                <rect x="-27" y="-36" width="54" height="10" rx="2" fill="#2563eb"/>
                <!-- Red Ribbon Vertical & Horizontal -->
                <rect x="-6" y="-36" width="12" height="50" fill="#ef4444"/>
                <rect x="-24" y="-12" width="48" height="10" fill="#ef4444"/>
                <!-- Ribbon Bow -->
                <circle cx="-6" cy="-40" r="5" fill="#fca5a5" stroke="#ef4444" stroke-width="1.5"/>
                <circle cx="6" cy="-40" r="5" fill="#fca5a5" stroke="#ef4444" stroke-width="1.5"/>
                <!-- Badge -->
                <rect x="-75" y="26" width="150" height="22" rx="6" fill="#1e293b" stroke="#3b82f6" stroke-width="1.5"/>
                <text x="0" y="41" font-size="11" font-weight="bold" fill="#60a5fa" text-anchor="middle">🎁 f(Toy) = Wrapped Gift</text>
            </g>` }, bindings: [{ property: "opacity", expression: "(state == 2) * 1" }] },

            // State 25: Processing Unwrap
            { id: "processing_unwrap", assetType: "raw_svg", baseX: 560, baseY: 230, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `
            <g font-family="sans-serif">
                <rect x="-70" y="-90" width="140" height="120" rx="14" fill="#0f172a" stroke="#10b981" stroke-width="4"/>
                <text x="0" y="-45" font-size="20" font-weight="bold" fill="#34d399" text-anchor="middle">Inverse f⁻¹</text>
                <text x="0" y="-15" font-size="12" font-weight="bold" fill="#34d399" text-anchor="middle">🎀 Unwrapping Bow...</text>
                <text x="0" y="15" font-size="14" font-weight="bold" fill="#6ee7b7" text-anchor="middle">Processing...</text>
            </g>` }, bindings: [{ property: "opacity", expression: "(state == 25) * 1" }] },

            // State 3: Unwrapped Toy Returned
            { id: "toy_returned", assetType: "raw_svg", baseX: 705, baseY: 230, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `
            <g font-family="sans-serif">
                <!-- Teddy Bear Head & Ears -->
                <circle cx="-12" cy="-28" r="7" fill="#b45309"/>
                <circle cx="12" cy="-28" r="7" fill="#b45309"/>
                <circle cx="0" cy="-18" r="16" fill="#d97706" stroke="#78350f" stroke-width="1.5"/>
                <!-- Snout & Eyes -->
                <circle cx="-5" cy="-20" r="2" fill="#1e293b"/>
                <circle cx="5" cy="-20" r="2" fill="#1e293b"/>
                <ellipse cx="0" cy="-14" rx="6" ry="4" fill="#fef3c7"/>
                <circle cx="0" cy="-15" r="2" fill="#78350f"/>
                <!-- Body -->
                <circle cx="0" cy="8" r="18" fill="#d97706" stroke="#78350f" stroke-width="1.5"/>
                <ellipse cx="0" cy="8" rx="10" ry="11" fill="#fef3c7"/>
                <!-- Sparkles -->
                <text x="-30" y="-20" font-size="12" fill="#34d399">✨</text>
                <text x="20" y="-20" font-size="12" fill="#34d399">✨</text>
                <!-- Badge -->
                <rect x="-85" y="26" width="170" height="22" rx="6" fill="#1e293b" stroke="#10b981" stroke-width="1.5"/>
                <text x="0" y="41" font-size="11" font-weight="bold" fill="#34d399" text-anchor="middle">✨ f⁻¹(Gift) = Original Toy!</text>
            </g>` }, bindings: [{ property: "opacity", expression: "(state == 3) * 1" }] }
        ],
        variables: [ { id: "state", value: 1 }, { id: "_completed", value: false } ],
        tools: [
            { id: "btn1", type: "BUTTON", label: "Wrap Present (Run Machine f)", processingExpr: "state = 15", delayMs: 1200, actionExpr: "state = 2", visibleWhen: "state == 1" },
            { id: "btn2", type: "BUTTON", label: "Unwrap Present (Run Inverse f⁻¹)", processingExpr: "state = 25", delayMs: 1200, actionExpr: "state = 3; _completed = true", visibleWhen: "state == 2" },
            { id: "btn3", type: "BUTTON", label: "Reset Stage", actionExpr: "state = 1", visibleWhen: "state == 3" }
        ],
        _developerNotes: text
    };
}

// ----------------------------------------------------
// Lesson 8: The Master Key (Complete Factory Chain)
// ----------------------------------------------------
function getLesson8Config(slideIndex: number, text: string) {
    return {
        schemaVersion: 2, playgroundType: "SVG_SCENE", requireCompletion: true, viewBox: "0 0 800 400",
        objects: [
            { id: "bg", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: `<rect width="800" height="400" fill="#0f172a"/>` } },
            { id: "chain_diagram", assetType: "raw_svg", baseX: 400, baseY: 180, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `
            <g font-family="sans-serif">
                <!-- Node 1: Temperature (Domain) -->
                <rect x="-350" y="-60" width="160" height="120" rx="12" fill="#1e293b" stroke="#3b82f6" stroke-width="3"/>
                <text x="-270" y="-20" font-size="16" font-weight="bold" fill="#60a5fa" text-anchor="middle">Input: Temp (°C)</text>
                <text x="-270" y="10" font-size="12" fill="#94a3b8" text-anchor="middle">Domain: [15°C, 35°C]</text>

                <!-- Arrow 1 -->
                <line x1="-190" y1="0" x2="-130" y2="0" stroke="#475569" stroke-width="3" marker-end="url(#arrow)"/>

                <!-- Node 2: Customers f(x) -->
                <rect x="-130" y="-60" width="160" height="120" rx="12" fill="#1e293b" stroke="#f59e0b" stroke-width="3"/>
                <text x="-50" y="-20" font-size="16" font-weight="bold" fill="#f59e0b" text-anchor="middle">Machine f</text>
                <text x="-50" y="10" font-size="12" fill="#94a3b8" text-anchor="middle">Customers</text>

                <!-- Arrow 2 -->
                <line x1="30" y1="0" x2="90" y2="0" stroke="#475569" stroke-width="3"/>

                <!-- Node 3: Profit g(f(x)) (Range) -->
                <rect x="90" y="-60" width="220" height="120" rx="12" fill="#1e293b" stroke="#10b981" stroke-width="3"/>
                <text x="200" y="-20" font-size="16" font-weight="bold" fill="#34d399" text-anchor="middle">Machine g ➔ Profit (₹)</text>
                <text x="200" y="10" font-size="12" fill="#94a3b8" text-anchor="middle">Range: [₹0, ₹10,000]</text>
            </g>` } },
            { id: "dynamic_flow", assetType: "raw_svg", baseX: 400, baseY: 310, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<text x="0" y="0" font-family="sans-serif" font-size="16" font-weight="bold" fill="#34d399" text-anchor="middle">Set temperature slider to simulate full flow</text>` }, bindings: [{ property: "customProps.svgContent", expression: "'<g font-family=\"sans-serif\"><rect x=\"-250\" y=\"-25\" width=\"500\" height=\"40\" rx=\"8\" fill=\"#1e293b\" stroke=\"#10b981\" stroke-width=\"2\"/><text x=\"0\" y=\"2\" font-size=\"15\" font-weight=\"bold\" fill=\"#34d399\" text-anchor=\"middle\">Temp: ' + temp + '°C ➔ Customers: ' + ((temp - 15) * 10) + ' ➔ Profit: ₹' + ((temp - 15) * 10 * 50) + '</text></g>'" }] }
        ],
        variables: [ { id: "temp", value: 25 }, { id: "state", value: 1 }, { id: "_completed", value: false } ],
        tools: [
            { id: "slider", type: "SLIDER", targetVariableId: "temp", label: "Day's Temperature (°C)", actionExpr: "temp = _val; _completed = true", min: 15, max: 35, step: 1, defaultValue: 25 }
        ],
        _developerNotes: text
    };
}

// ----------------------------------------------------
// Bilingual Slide Markdown Contents
// ----------------------------------------------------
const slideContentsEn = [
    // Lesson 1
    [
        "Have you ever wondered how a vending machine always knows exactly what to give you when you press a specific button?\n\nThink of a **function** like a predictable machine. You provide an input, the machine executes its job, and it produces a specific output.\n\n$$\n\\text{Input (A1)} \\implies \\text{Output (Chocolate)}\n$$\n\nClick **Insert Coin & Press A1** below to test the machine!"
    ],
    // Lesson 2
    [
        "In mathematics, we measure how one quantity changes when it depends on another.\n\nLet's observe a plant growing:\n- **Input**: Amount of Water (liters) — what we control.\n- **Output**: Plant Height (cm) — what changes as a result.\n\n$$\n\\text{Height} = \\text{Function}(\\text{Water})\n$$\n\nScrub the slider below to add water and watch how the plant responds!"
    ],
    // Lesson 3
    [
        "Writing out long descriptions like \"The machine that takes an input, adds 3, and gives an output\" over and over is exhausting!\n\nMathematicians created a sleek shorthand:\n1. Name the machine $f$.\n2. Name the input $x$.\n3. The machine holding the input is written as $f(x)$.\n\n$$\nf(x) = x + 3\n$$\n\nClick the buttons below to see how wordy descriptions transform into math notation!"
    ],
    [
        // Lesson 4
        "Not every input can be processed by every machine.\n\nTry putting a rock into a toaster! The toaster is only designed to handle bread.\n\nIn mathematics, the complete set of all allowed inputs is called the **Domain**:\n$$\n\\text{Domain} = \\{ \\text{All Allowed Inputs} \\}\n$$\n\nClick **Insert Bread** and **Insert Rock** below to discover what is inside the domain!"
    ],
    [
        // Lesson 5
        "If the **Domain** is what can go in, the **Range** is what can come out!\n\nLet's test a catapult. Even at maximum spring tension, the catapult can only throw rocks up to 50 meters:\n$$\n\\text{Range} = [0\\text{m}, 50\\text{m}]\n$$\n\nScrub the spring tension slider below to test the limits of our Range!"
    ],
    [
        // Lesson 6
        "What happens when we hook two machines together in an assembly line?\n\n- Machine $f$ shapes raw wood into an unpainted chair.\n- Machine $g$ paints the chair red.\n\n$$\n\\text{Final Output} = g(f(\\text{wood}))\n$$\n\nClick the buttons to run each machine in sequence and build a composite function!"
    ],
    [
        // Lesson 7
        "If you know the result of a machine, can you work backwards to find what was put inside?\n\nAn **Inverse Function** ($f^{-1}$) runs the original machine in reverse to undo its action:\n- Machine $f$ wraps a toy into a gift box.\n- Inverse Machine $f^{-1}$ unwraps the gift box to return the original toy!\n\n$$\nf(\\text{Toy}) = \\text{Present}\n$$\n$$\n\\Downarrow\n$$\n$$\nf^{-1}(\\text{Present}) = \\text{Toy}\n$$\n\nClick **Wrap Present** then **Unwrap Present** to see the inverse machine in action!"
    ],
    [
        // Lesson 8
        "Let's combine everything into a complete mental model!\n\nImagine running an ice cream stand:\n1. **Domain**: Outdoor Temperature ($15^\\circ\\text{C}$ to $35^\\circ\\text{C}$).\n2. **Function $f$**: Temperature dictates customer count.\n3. **Function $g$**: Customer count dictates total profit (**Range**).\n\nScrub the temperature slider below to simulate the full system from Input to Output!"
    ]
];

const slideContentsHi = [
    // Lesson 1
    [
        "क्या आपने कभी सोचा है कि जब आप एक विशेष बटन दबाते हैं तो वेंडिंग मशीन (vending machine) को हमेशा कैसे पता होता है कि आपको क्या देना है?\n\nएक **फलन (Function)** को एक अनुमानित (predictable) मशीन की तरह सोचें। आप एक इनपुट (Input) देते हैं, मशीन अपना काम करती है, और एक विशिष्ट आउटपुट (Output) देती है।\n\n$$\n\\text{Input (A1)} \\implies \\text{Output (चॉकलेट)}\n$$\n\nमशीन का परीक्षण करने के लिए नीचे **Insert Coin & Press A1** पर क्लिक करें!"
    ],
    // Lesson 2
    [
        "गणित में, हम यह मापते हैं कि जब एक मात्रा दूसरी पर निर्भर करती है तो उसमें कैसे बदलाव आता है।\n\nआइए एक पौधे के विकास को देखें:\n- **इनपुट (Input)**: पानी की मात्रा (लीटर) — जिसे हम नियंत्रित करते हैं।\n- **आउटपुट (Output)**: पौधे की ऊँचाई (सेमी) — जो परिणाम स्वरूप बदलती है।\n\n$$\n\\text{ऊँचाई} = \\text{Function}(\\text{पानी})\n$$\n\nपानी डालने और देखने के लिए नीचे दिए गए स्लाइडर को खिसकाएं कि पौधा कैसे प्रतिक्रिया देता है!"
    ],
    // Lesson 3
    [
        "बार-बार \"वह मशीन जो इनपुट x लेती है, उसमें 3 जोड़ती है, और आउटपुट देती है\" जैसा लंबा विवरण लिखना थका देने वाला है!\n\nगणितज्ञों ने एक संक्षिप्त संकेतन (Shorthand) बनाया:\n1. मशीन का नाम $f$ रखें।\n2. इनपुट का नाम $x$ रखें।\n3. इनपुट रखने वाली मशीन को $f(x)$ के रूप में लिखा जाता है।\n\n$$\nf(x) = x + 3\n$$\n\nयह देखने के लिए नीचे दिए गए बटनों पर क्लिक करें कि लंबे विवरण गणितीय संकेतन में कैसे बदलते हैं!"
    ],
    // Lesson 4
    [
        "हर इनपुट को हर मशीन द्वारा प्रोसेस नहीं किया जा सकता।\n\nटोस्टर में पत्थर डालने की कोशिश करें! टोस्टर केवल ब्रेड को प्रोसेस करने के लिए डिज़ाइन किया गया है।\n\nगणित में, सभी स्वीकृत इनपुट के पूरे सेट को **प्रांत (Domain)** कहा जाता है:\n$$\n\\text{Domain} = \\{ \\text{सभी स्वीकृत इनपुट} \\}\n$$\n\nयह खोजने के लिए नीचे दिए गए **Insert Bread** और **Insert Rock** पर क्लिक करें कि डोमेन के अंदर क्या है!"
    ],
    // Lesson 5
    [
        "यदि **डोमेन (Domain)** वह है जो अंदर जा सकता है, तो **परिसर (Range)** वह है जो बाहर आ सकता है!\n\nआइए एक गुलेल (catapult) का परीक्षण करें। अधिकतम तनाव पर भी, गुलेल केवल 50 मीटर तक ही पत्थर फेंक सकती है:\n$$\n\\text{Range} = [0\\text{m}, 50\\text{m}]\n$$\n\nहमारी रेंज की सीमाओं का परीक्षण करने के लिए नीचे दिए गए तनाव स्लाइडर को खिसकाएं!"
    ],
    // Lesson 6
    [
        "क्या होता है जब हम एक असेंबली लाइन में दो मशीनों को एक साथ जोड़ते हैं?\n\n- मशीन $f$ कच्ची लकड़ी को बिना पेंट की हुई कुर्सी में बदलती है।\n- मशीन $g$ कुर्सी को लाल रंग से पेंट करती है।\n\n$$\n\\text{अंतिम आउटपुट} = g(f(\\text{लकड़ी}))\n$$\n\nप्रत्येक मशीन को क्रम में चलाने और एक composite function बनाने के लिए बटनों पर क्लिक करें!"
    ],
    [
        // Lesson 7
        "यदि आप किसी मशीन का परिणाम जानते हैं, तो क्या आप अंदर रखी गई वस्तु को खोजने के लिए उल्टी दिशा में काम कर सकते हैं?\n\nएक **व्युत्क्रम फलन (Inverse Function)** ($f^{-1}$) अपने कार्य को पूर्ववत (undo) करने के लिए मूल मशीन को रिवर्स में चलाता है:\n- मशीन $f$ एक खिलौने को उपहार (Gift Box) में पैक करती है।\n- व्युत्क्रम मशीन $f^{-1}$ उपहार को खोलकर मूल खिलौना वापस देती है!\n\n$$\nf(\\text{खिलौना}) = \\text{उपहार}\n$$\n$$\n\\Downarrow\n$$\n$$\nf^{-1}(\\text{उपहार}) = \\text{खिलौना}\n$$\n\nउपहार को पैक करने और खोलने के लिए नीचे दिए गए बटनों पर क्लिक करें!"
    ],
    [
        // Lesson 8
        "आइए सब कुछ एक संपूर्ण मेंटल मॉडल में जोड़ें!\n\nएक आइसक्रीम स्टैंड चलाने की कल्पना करें:\n1. **डोमेन (Domain)**: बाहर का तापमान ($15^\\circ\\text{C}$ से $35^\\circ\\text{C}$)।\n2. **मशीन $f$**: तापमान ग्राहकों की संख्या तय करता है।\n3. **मशीन $g$**: ग्राहकों की संख्या कुल लाभ (**Range**) तय करती है।\n\nइनपुट से आउटपुट तक पूरे सिस्टम को अनुकरण (simulate) करने के लिए नीचे दिए गए तापमान स्लाइडर को खिसकाएं!"
    ]
];

async function seed() {
    console.log("Seeding Chapter 7: Functions & Relations...");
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
        const chapterTitle = c.isHindi ? "फलन और संबंध (Functions & Relations)" : "Functions & Relations";
        let chapter = await prisma.chapter.findFirst({ where: { title: chapterTitle, courseId: c.db.id } });
        if (!chapter) {
            chapter = await prisma.chapter.create({ data: { title: chapterTitle, courseId: c.db.id, order: 7 } });
        }

        const lessons = [
            { title: "What is a Function?", hiTitle: "फलन क्या है (What is a Function?)", configGen: getLesson1Config },
            { title: "Inputs and Outputs", hiTitle: "इनपुट और आउटपुट (Inputs and Outputs)", configGen: getLesson2Config },
            { title: "Function Notation", hiTitle: "फलन संकेतन (Function Notation)", configGen: getLesson3Config },
            { title: "The Domain", hiTitle: "प्रांत (The Domain)", configGen: getLesson4Config },
            { title: "The Range", hiTitle: "परिसर (The Range)", configGen: getLesson5Config },
            { title: "Composite Functions", hiTitle: "संयुक्त फलन (Composite Functions)", configGen: getLesson6Config },
            { title: "Inverse Functions", hiTitle: "व्युत्क्रम फलन (Inverse Functions)", configGen: getLesson7Config },
            { title: "The Master Key", hiTitle: "मास्टर की (The Master Key)", configGen: getLesson8Config }
        ];

        for (let i = 0; i < lessons.length; i++) {
            const lData = lessons[i];
            const lTitle = c.isHindi ? lData.hiTitle : lData.title;
            let lesson = await prisma.lesson.findFirst({ where: { title: lTitle, chapterId: chapter.id } });
            if (!lesson) {
                lesson = await prisma.lesson.create({ data: { title: lTitle, chapterId: chapter.id, order: i } });
            }

            const configStr = JSON.stringify(lData.configGen(0, "Auto-seeded generated config"));
            const slideContent = c.isHindi ? slideContentsHi[i][0] : slideContentsEn[i][0];

            let slide = await prisma.slide.findFirst({ where: { lessonId: lesson.id, order: 0 } });
            if (!slide) {
                await prisma.slide.create({
                    data: {
                        lessonId: lesson.id,
                        order: 0,
                        title: c.isHindi ? `स्लाइड 0` : `Slide 0`,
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
    console.log("Chapter 7 seeded successfully.");
}

seed().catch(e => {
    console.error(e);
    process.exit(1);
}).finally(async () => {
    await prisma.$disconnect();
});

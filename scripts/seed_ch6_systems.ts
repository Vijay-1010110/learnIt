import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

function getGridSVG() {
    let svg = `
    <defs>
        <clipPath id="grid-clip">
            <rect x="30" y="30" width="480" height="480" rx="4"/>
        </clipPath>
    </defs>
    <!-- Square Grid Background -->
    <rect x="30" y="30" width="480" height="480" fill="#0f172a" stroke="#334155" stroke-width="2" rx="4"/>
    
    <!-- Grid Lines (Clipped to Square Box) -->
    <g stroke="#1e293b" stroke-width="1" clip-path="url(#grid-clip)">
        ${Array.from({length: 25}).map((_, i) => `<line x1="${30 + i*20}" y1="30" x2="${30 + i*20}" y2="510"/>`).join('')}
        ${Array.from({length: 25}).map((_, i) => `<line x1="30" y1="${30 + i*20}" x2="510" y2="${30 + i*20}"/>`).join('')}
    </g>
    
    <!-- X and Y Axes -->
    <line x1="270" y1="30" x2="270" y2="510" stroke="#F87171" stroke-width="3"/>
    <line x1="30" y1="270" x2="510" y2="270" stroke="#60A5FA" stroke-width="3"/>
    
    <!-- Axis Labels -->
    <text x="505" y="260" font-size="13" font-weight="bold" fill="#60A5FA" text-anchor="end">X-Axis</text>
    <text x="280" y="50" font-size="13" font-weight="bold" fill="#F87171" text-anchor="start">Y-Axis</text>`;
    
    const labels = [];
    for (let i = -10; i <= 10; i += 5) {
        if (i !== 0) {
            labels.push(`<text x="${270 + i*20}" y="285" font-size="11" fill="#94a3b8" text-anchor="middle">${i}</text>`);
            labels.push(`<text x="255" y="${270 - i*20 + 4}" font-size="11" fill="#94a3b8" text-anchor="end">${i}</text>`);
        }
    }
    return svg + labels.join('');
}

function getApplicationGridSVG() {
    let ticks = [];
    // X-axis ticks (0 to 10 GB)
    for (let gb = 0; gb <= 10; gb += 2) {
        const x = 60 + gb * 40;
        ticks.push(`<text x="${x}" y="495" font-size="12" fill="#94a3b8" text-anchor="middle">${gb} GB</text>`);
        ticks.push(`<line x1="${x}" y1="470" x2="${x}" y2="475" stroke="#475569" stroke-width="2"/>`);
    }
    // Y-axis ticks (₹0 to ₹500)
    for (let cost = 0; cost <= 500; cost += 100) {
        const y = 470 - cost * 0.8;
        ticks.push(`<text x="52" y="${y + 4}" font-size="11" fill="#94a3b8" text-anchor="end">₹${cost}</text>`);
        ticks.push(`<line x1="55" y1="${y}" x2="60" y2="${y}" stroke="#475569" stroke-width="2"/>`);
    }

    return `
    <defs>
        <clipPath id="app-grid-clip">
            <rect x="60" y="30" width="440" height="440" rx="4"/>
        </clipPath>
    </defs>

    <!-- Grid Background -->
    <rect x="60" y="30" width="440" height="440" fill="#0f172a" stroke="#334155" stroke-width="2" rx="4"/>

    <!-- Grid Lines -->
    <g stroke="#1e293b" stroke-width="1" clip-path="url(#app-grid-clip)">
        ${Array.from({length: 11}).map((_, i) => `<line x1="${60 + i*40}" y1="30" x2="${60 + i*40}" y2="470"/>`).join('')}
        ${Array.from({length: 11}).map((_, i) => `<line x1="60" y1="${30 + i*44}" x2="500" y2="${30 + i*44}"/>`).join('')}
    </g>

    <!-- X and Y Axes -->
    <line x1="60" y1="470" x2="500" y2="470" stroke="#60A5FA" stroke-width="3"/>
    <line x1="60" y1="30" x2="60" y2="470" stroke="#F87171" stroke-width="3"/>

    <!-- Axis Titles -->
    <text x="280" y="525" font-family="sans-serif" font-size="13" font-weight="bold" fill="#60A5FA" text-anchor="middle">Data Usage (GB)</text>
    <text x="60" y="20" font-family="sans-serif" font-size="13" font-weight="bold" fill="#F87171" text-anchor="start">Total Cost (₹)</text>

    ${ticks.join('')}`;
}

// ----------------------------------------------------
// Lesson 1: Why Systems Exist
// ----------------------------------------------------
function getLesson1Config(slideIndex: number, text: string) {
    if (slideIndex === 0) {
        return {
            schemaVersion: 2, playgroundType: "SVG_SCENE", requireCompletion: true, viewBox: "0 0 800 400",
            objects: [
                { id: "bg", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: `<rect width="800" height="400" fill="#0f172a"/>` } },
                { id: "safe", assetType: "raw_svg", baseX: 400, baseY: 200, baseScale: 1, baseColor: "#475569", customProps: { svgContent: `<rect x="-150" y="-100" width="300" height="200" rx="10" fill="#334155" stroke="#475569" stroke-width="4"/><circle cx="80" cy="0" r="40" fill="#1e293b" stroke="#475569" stroke-width="4"/>` } },
                { id: "x_label", assetType: "raw_svg", baseX: 300, baseY: 200, baseScale: 1, baseColor: "#60A5FA", customProps: { svgContent: `<text x="0" y="-25" font-size="22" font-weight="bold" fill="#60A5FA" text-anchor="middle">X</text>` } },
                { id: "y_label", assetType: "raw_svg", baseX: 380, baseY: 200, baseScale: 1, baseColor: "#F87171", customProps: { svgContent: `<text x="0" y="-25" font-size="22" font-weight="bold" fill="#F87171" text-anchor="middle">Y</text>` } },
                { id: "x_val", assetType: "raw_svg", baseX: 300, baseY: 200, baseScale: 1, baseColor: "#3B82F6", customProps: { svgContent: `<text x="0" y="25" font-size="40" font-family="monospace" font-weight="bold" fill="#3B82F6" text-anchor="middle">5</text>` }, bindings: [{ property: "customProps.svgContent", expression: "'<text x=\"0\" y=\"25\" font-size=\"40\" font-family=\"monospace\" font-weight=\"bold\" fill=\"#3B82F6\" text-anchor=\"middle\">' + x_val + '</text>'" }] },
                { id: "y_val", assetType: "raw_svg", baseX: 380, baseY: 200, baseScale: 1, baseColor: "#ef4444", customProps: { svgContent: `<text x="0" y="25" font-size="40" font-family="monospace" font-weight="bold" fill="#ef4444" text-anchor="middle">5</text>` }, bindings: [{ property: "customProps.svgContent", expression: "'<text x=\"0\" y=\"25\" font-size=\"40\" font-family=\"monospace\" font-weight=\"bold\" fill=\"#ef4444\" text-anchor=\"middle\">' + y_val + '</text>'" }] },
                { id: "err_feedback", assetType: "raw_svg", baseX: 400, baseY: 60, baseScale: 1, baseColor: "#ef4444", customProps: { svgContent: `<text x="0" y="0" font-size="18" fill="#F87171" font-weight="bold" text-anchor="middle">Invalid combination! X + Y must equal 10.</text>` }, bindings: [{ property: "customProps.svgContent", expression: "'<text x=\"0\" y=\"0\" font-size=\"18\" fill=\"#F87171\" font-weight=\"bold\" text-anchor=\"middle\">' + x_val + ' + ' + y_val + ' = ' + (x_val + y_val) + ' (Not 10!). X + Y must equal 10.</text>'" }, { property: "opacity", expression: "(state == 3) * 1" }] },
                { id: "success_feedback", assetType: "raw_svg", baseX: 400, baseY: 60, baseScale: 1, baseColor: "#f59e0b", customProps: { svgContent: `<text x="0" y="0" font-size="18" fill="#34D399" font-weight="bold" text-anchor="middle">Safe remains locked! Infinite combinations equal 10.</text>` }, bindings: [{ property: "customProps.svgContent", expression: "'<text x=\"0\" y=\"0\" font-size=\"18\" fill=\"#34D399\" font-weight=\"bold\" text-anchor=\"middle\">' + x_val + ' + ' + y_val + ' = 10 satisfies clue, but safe remains locked! Infinite pairs exist.</text>'" }, { property: "opacity", expression: "(state == 2) * 1" }] }
            ],
            variables: [ { id: "x_val", value: 5 }, { id: "y_val", value: 5 }, { id: "state", value: 1 }, { id: "_completed", value: false } ],
            tools: [
                { id: "btn_inc_x", type: "BUTTON", label: "X + 1", actionExpr: "x_val = x_val + 1; state = 1", visibleWhen: "state != 2" },
                { id: "btn_dec_x", type: "BUTTON", label: "X - 1", actionExpr: "x_val = x_val - 1; state = 1", visibleWhen: "state != 2" },
                { id: "btn_inc_y", type: "BUTTON", label: "Y + 1", actionExpr: "y_val = y_val + 1; state = 1", visibleWhen: "state != 2" },
                { id: "btn_dec_y", type: "BUTTON", label: "Y - 1", actionExpr: "y_val = y_val - 1; state = 1", visibleWhen: "state != 2" },
                { id: "btn_try", type: "BUTTON", label: "Try Passcode", actionExpr: "state = (x_val + y_val == 10) ? 2 : 3; _completed = (x_val + y_val == 10) ? true : false", visibleWhen: "state != 2" }
            ],
            _developerNotes: text
        };
    } else if (slideIndex === 1) {
        return {
            schemaVersion: 2, playgroundType: "SVG_SCENE", requireCompletion: true, viewBox: "0 0 800 130",
            objects: [
                { id: "bg", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: `<rect width="800" height="130" fill="#0f172a"/>` } },
                { id: "panel1", assetType: "raw_svg", baseX: 200, baseY: 35, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<text x="0" y="0" font-size="22" fill="#3B82F6" text-anchor="middle">X + Y = 10</text>` } },
                { id: "panel2", assetType: "raw_svg", baseX: 600, baseY: 35, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<text x="0" y="0" font-size="22" fill="#ef4444" text-anchor="middle">X - Y = 2</text>` } },
                { id: "val1", assetType: "raw_svg", baseX: 200, baseY: 85, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<text x="0" y="0" font-size="36" fill="white" text-anchor="middle">0 + 10 = 10</text>` }, bindings: [{ property: "customProps.svgContent", expression: "'<text x=\"0\" y=\"0\" font-size=\"36\" fill=\"white\" text-anchor=\"middle\">' + x_scrub + ' + ' + (10 - x_scrub) + ' = 10</text>'" }] },
                { id: "val2", assetType: "raw_svg", baseX: 600, baseY: 85, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<text x="0" y="0" font-size="36" fill="white" text-anchor="middle">0 - (-2) = 2</text>` }, bindings: [{ property: "customProps.svgContent", expression: "'<text x=\"0\" y=\"0\" font-size=\"36\" fill=\"white\" text-anchor=\"middle\">' + x_scrub + ' - ' + ((x_scrub - 2) < 0 ? '(' + (x_scrub - 2) + ')' : (x_scrub - 2)) + ' = 2</text>'" }] }
            ],
            variables: [ { id: "x_scrub", value: 0 }, { id: "_completed", value: false } ],
            tools: [
                { id: "btn_left", type: "BUTTON", label: "◀ Decrease X", actionExpr: "x_scrub = x_scrub - 1", visibleWhen: "x_scrub > 0" },
                { id: "btn_right", type: "BUTTON", label: "Increase X ▶", actionExpr: "x_scrub = x_scrub + 1; _completed = (x_scrub == 6) ? true : _completed", visibleWhen: "x_scrub < 10" }
            ],
            _developerNotes: text
        };
    } else if (slideIndex === 2) {
        return {
            schemaVersion: 2, playgroundType: "SVG_SCENE", requireCompletion: true, viewBox: "0 0 800 400",
            objects: [
                { id: "bg", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: `<rect width="800" height="400" fill="#0f172a"/>` } },
                { id: "venn1", assetType: "raw_svg", baseX: 300, baseY: 200, baseScale: 1, baseColor: "#3B82F6", customProps: { svgContent: `<circle cx="0" cy="0" r="150" fill="#3B82F6" opacity="0.4" stroke="#60A5FA" stroke-width="4"/><text x="-50" y="-120" font-size="16" fill="white" text-anchor="middle">X + Y = 10</text>` } },
                { id: "venn2", assetType: "raw_svg", baseX: 500, baseY: 200, baseScale: 1, baseColor: "#ef4444", customProps: { svgContent: `<circle cx="0" cy="0" r="150" fill="#ef4444" opacity="0.4" stroke="#F87171" stroke-width="4"/><text x="50" y="-120" font-size="16" fill="white" text-anchor="middle">X - Y = 2</text>` } },
                { id: "pair1", assetType: "raw_svg", baseX: 100, baseY: 100, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<rect x="-30" y="-15" width="60" height="30" rx="4" fill="#334155"/><text x="0" y="5" font-size="16" fill="white" text-anchor="middle">(5,5)</text>` }, bindings: [{ property: "x", expression: "(attempt == 1) * 150" }, { property: "y", expression: "(attempt == 1) * 100" }] },
                { id: "pair2", assetType: "raw_svg", baseX: 700, baseY: 100, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<rect x="-30" y="-15" width="60" height="30" rx="4" fill="#334155"/><text x="0" y="5" font-size="16" fill="white" text-anchor="middle">(4,2)</text>` }, bindings: [{ property: "x", expression: "(attempt == 2) * -150" }, { property: "y", expression: "(attempt == 2) * 100" }] },
                { id: "pair3", assetType: "raw_svg", baseX: 400, baseY: 50, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<rect x="-30" y="-15" width="60" height="30" rx="4" fill="#10B981"/><text x="0" y="5" font-size="16" fill="white" text-anchor="middle">(6,4)</text>` }, bindings: [{ property: "y", expression: "(attempt == 3) * 150" }] }
            ],
            variables: [ { id: "attempt", value: 0 }, { id: "_completed", value: false } ],
            tools: [
                { id: "btn_p1", type: "BUTTON", label: "Drag (5,5)", actionExpr: "attempt = 1", visibleWhen: "attempt == 0" },
                { id: "btn_p2", type: "BUTTON", label: "Drag (4,2)", actionExpr: "attempt = 2", visibleWhen: "attempt == 1" },
                { id: "btn_p3", type: "BUTTON", label: "Drag (6,4)", actionExpr: "attempt = 3; _completed = true", visibleWhen: "attempt == 2" }
            ],
            _developerNotes: text
        };
    } else {
        return {
            schemaVersion: 2, playgroundType: "SVG_SCENE", requireCompletion: true, viewBox: "0 0 800 400",
            objects: [
                { id: "bg", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: `<rect width="800" height="400" fill="#0f172a"/>` } },
                { id: "safe_unlocked", assetType: "raw_svg", baseX: 400, baseY: 200, baseScale: 1, baseColor: "#10B981", customProps: { svgContent: `<rect x="-150" y="-100" width="300" height="200" rx="10" fill="#334155" stroke="#10B981" stroke-width="4"/><circle cx="80" cy="0" r="40" fill="#10B981" stroke="#34D399" stroke-width="4"/><text x="-60" y="20" font-size="60" fill="#10B981" font-family="monospace">6 4</text>` } }
            ],
            variables: [ { id: "state", value: 1 }, { id: "_completed", value: false } ],
            tools: [ { id: "btn", type: "BUTTON", label: "Discover the Tools", actionExpr: "state = 2; _completed = true", visibleWhen: "state == 1" } ],
            _developerNotes: text
        };
    }
}

// ----------------------------------------------------
// Lesson 2: Graphical Solution
// ----------------------------------------------------
function getLesson2Config(slideIndex: number, text: string) {
    if (slideIndex === 0) {
        return {
            schemaVersion: 2, playgroundType: "SVG_SCENE", requireCompletion: true, viewBox: "0 0 540 540",
            objects: [
                { id: "grid", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: getGridSVG() } },
                { id: "eq1", assetType: "raw_svg", baseX: 270, baseY: 15, baseScale: 1, baseColor: "#3B82F6", customProps: { svgContent: `<rect x="-65" y="-12" width="130" height="26" fill="#1e293b" rx="6" stroke="#3B82F6" stroke-width="2"/><text x="0" y="5" font-size="15" fill="#3B82F6" font-weight="bold" font-family="monospace" text-anchor="middle">X + Y = 10</text>` } },
                { id: "p1", assetType: "raw_svg", baseX: 270, baseY: 70, baseScale: 1, baseColor: "#3B82F6", customProps: { svgContent: `<circle cx="0" cy="0" r="6" fill="#3B82F6"/><text x="12" y="4" fill="#3B82F6" font-size="12" font-family="monospace" font-weight="bold">(0, 10)</text>` }, bindings: [{ property: "opacity", expression: "(state >= 2) * 1" }] },
                { id: "p2", assetType: "raw_svg", baseX: 370, baseY: 170, baseScale: 1, baseColor: "#3B82F6", customProps: { svgContent: `<circle cx="0" cy="0" r="6" fill="#3B82F6"/><text x="12" y="4" fill="#3B82F6" font-size="12" font-family="monospace" font-weight="bold">(5, 5)</text>` }, bindings: [{ property: "opacity", expression: "(state >= 3) * 1" }] },
                { id: "p3", assetType: "raw_svg", baseX: 470, baseY: 270, baseScale: 1, baseColor: "#3B82F6", customProps: { svgContent: `<circle cx="0" cy="0" r="6" fill="#3B82F6"/><text x="-12" y="-10" fill="#3B82F6" font-size="12" font-family="monospace" font-weight="bold" text-anchor="end">(10, 0)</text>` }, bindings: [{ property: "opacity", expression: "(state >= 4) * 1" }] },
                { id: "line1", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#3B82F6", customProps: { svgContent: `<g clip-path="url(#grid-clip)"><line x1="30" y1="-170" x2="710" y2="510" stroke="#3B82F6" stroke-width="4"/></g>` }, bindings: [{ property: "opacity", expression: "(state >= 5) * 1" }] }
            ],
            variables: [ { id: "state", value: 1 }, { id: "_completed", value: false } ],
            tools: [
                { id: "btn_p1", type: "BUTTON", label: "Plot (0,10)", actionExpr: "state = 2", visibleWhen: "state == 1" },
                { id: "btn_p2", type: "BUTTON", label: "Plot (5,5)", actionExpr: "state = 3", visibleWhen: "state == 2" },
                { id: "btn_p3", type: "BUTTON", label: "Plot (10,0)", actionExpr: "state = 4", visibleWhen: "state == 3" },
                { id: "btn_line1", type: "BUTTON", label: "Connect Points with Line", actionExpr: "state = 5; _completed = true", visibleWhen: "state == 4" }
            ],
            _developerNotes: text
        };
    } else if (slideIndex === 1) {
        return {
            schemaVersion: 2, playgroundType: "SVG_SCENE", requireCompletion: true, viewBox: "0 0 540 540",
            objects: [
                { id: "grid", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: getGridSVG() } },
                { id: "line1", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#3B82F6", customProps: { svgContent: `<g clip-path="url(#grid-clip)"><line x1="30" y1="-170" x2="710" y2="510" stroke="#3B82F6" stroke-width="4"/></g>` } },
                { id: "eq1", assetType: "raw_svg", baseX: 270, baseY: 15, baseScale: 1, baseColor: "#3B82F6", customProps: { svgContent: `<rect x="-65" y="-12" width="130" height="26" fill="#1e293b" rx="6" stroke="#3B82F6" stroke-width="2"/><text x="0" y="5" font-size="15" fill="#3B82F6" font-weight="bold" font-family="monospace" text-anchor="middle">X + Y = 10</text>` } },
                { id: "eq2", assetType: "raw_svg", baseX: 270, baseY: 525, baseScale: 1, baseColor: "#ef4444", customProps: { svgContent: `<rect x="-65" y="-12" width="130" height="26" fill="#1e293b" rx="6" stroke="#ef4444" stroke-width="2"/><text x="0" y="5" font-size="15" fill="#ef4444" font-weight="bold" font-family="monospace" text-anchor="middle">X - Y = 2</text>` } },
                { id: "p4", assetType: "raw_svg", baseX: 310, baseY: 270, baseScale: 1, baseColor: "#ef4444", customProps: { svgContent: `<circle cx="0" cy="0" r="6" fill="#ef4444"/><text x="12" y="15" fill="#ef4444" font-size="12" font-family="monospace" font-weight="bold">(2, 0)</text>` }, bindings: [{ property: "opacity", expression: "(state >= 2) * 1" }] },
                { id: "p5", assetType: "raw_svg", baseX: 350, baseY: 230, baseScale: 1, baseColor: "#ef4444", customProps: { svgContent: `<circle cx="0" cy="0" r="6" fill="#ef4444"/><text x="12" y="15" fill="#ef4444" font-size="12" font-family="monospace" font-weight="bold">(4, 2)</text>` }, bindings: [{ property: "opacity", expression: "(state >= 3) * 1" }] },
                { id: "p6", assetType: "raw_svg", baseX: 390, baseY: 190, baseScale: 1, baseColor: "#ef4444", customProps: { svgContent: `<circle cx="0" cy="0" r="6" fill="#ef4444"/><text x="12" y="-10" fill="#ef4444" font-size="12" font-family="monospace" font-weight="bold">(6, 4)</text>` }, bindings: [{ property: "opacity", expression: "(state >= 4) * 1" }] },
                { id: "line2", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#ef4444", customProps: { svgContent: `<g clip-path="url(#grid-clip)"><line x1="30" y1="550" x2="550" y2="30" stroke="#ef4444" stroke-width="4"/></g>` }, bindings: [{ property: "opacity", expression: "(state >= 5) * 1" }] }
            ],
            variables: [ { id: "state", value: 1 }, { id: "_completed", value: false } ],
            tools: [
                { id: "btn_p1", type: "BUTTON", label: "Plot (2,0)", actionExpr: "state = 2", visibleWhen: "state == 1" },
                { id: "btn_p2", type: "BUTTON", label: "Plot (4,2)", actionExpr: "state = 3", visibleWhen: "state == 2" },
                { id: "btn_p3", type: "BUTTON", label: "Plot (6,4)", actionExpr: "state = 4", visibleWhen: "state == 3" },
                { id: "btn_line2", type: "BUTTON", label: "Connect Points with Red Line", actionExpr: "state = 5; _completed = true", visibleWhen: "state == 4" }
            ],
            _developerNotes: text
        };
    } else if (slideIndex === 2) {
        return {
            schemaVersion: 2, playgroundType: "SVG_SCENE", requireCompletion: true, viewBox: "0 0 540 540",
            objects: [
                { id: "grid", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: getGridSVG() } },
                { id: "line1", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#3B82F6", customProps: { svgContent: `<g clip-path="url(#grid-clip)"><line x1="30" y1="-170" x2="710" y2="510" stroke="#3B82F6" stroke-width="4"/></g>` } },
                { id: "line2", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#ef4444", customProps: { svgContent: `<g clip-path="url(#grid-clip)"><line x1="30" y1="550" x2="550" y2="30" stroke="#ef4444" stroke-width="4"/></g>` } },
                { id: "eq1", assetType: "raw_svg", baseX: 270, baseY: 15, baseScale: 1, baseColor: "#3B82F6", customProps: { svgContent: `<rect x="-65" y="-12" width="130" height="26" fill="#1e293b" rx="6" stroke="#3B82F6" stroke-width="2"/><text x="0" y="5" font-size="15" fill="#3B82F6" font-weight="bold" font-family="monospace" text-anchor="middle">X + Y = 10</text>` } },
                { id: "eq2", assetType: "raw_svg", baseX: 270, baseY: 525, baseScale: 1, baseColor: "#ef4444", customProps: { svgContent: `<rect x="-65" y="-12" width="130" height="26" fill="#1e293b" rx="6" stroke="#ef4444" stroke-width="2"/><text x="0" y="5" font-size="15" fill="#ef4444" font-weight="bold" font-family="monospace" text-anchor="middle">X - Y = 2</text>` } },
                { id: "intersection", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#10B981", customProps: { svgContent: `
                    <g clip-path="url(#grid-clip)">
                        <line x1="390" y1="190" x2="390" y2="270" stroke="#10B981" stroke-width="2" stroke-dasharray="4"/>
                        <line x1="390" y1="190" x2="270" y2="190" stroke="#10B981" stroke-width="2" stroke-dasharray="4"/>
                    </g>
                    <circle cx="390" cy="190" r="8" fill="#10B981" stroke="#fff" stroke-width="2"/>
                    <rect x="270" y="110" width="150" height="65" fill="#1e293b" rx="8" stroke="#10B981" stroke-width="2"/>
                    <text x="345" y="132" font-size="16" fill="white" font-weight="bold" text-anchor="middle">Solution: (6, 4)</text>
                    <text x="345" y="150" font-size="14" fill="#3B82F6" font-family="monospace" text-anchor="middle">6 + 4 = 10</text>
                    <text x="345" y="165" font-size="14" fill="#ef4444" font-family="monospace" text-anchor="middle">6 - 4 = 2</text>
                ` }, bindings: [{ property: "opacity", expression: "(state == 2) * 1" }] }
            ],
            variables: [ { id: "state", value: 1 }, { id: "_completed", value: false } ],
            tools: [ { id: "btn", type: "BUTTON", label: "Identify Intersection", actionExpr: "state = 2; _completed = true", visibleWhen: "state == 1" } ],
            _developerNotes: text
        };
    } else {
        return {
            schemaVersion: 2, playgroundType: "SVG_SCENE", requireCompletion: true, viewBox: "0 0 540 540",
            objects: [
                { id: "grid", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: getGridSVG() }, bindings: [{ property: "scale", expression: "zoom" }, { property: "x", expression: "(1 - zoom) * 390" }, { property: "y", expression: "(1 - zoom) * 190" }] },
                { id: "line1", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#3B82F6", customProps: { svgContent: `<g clip-path="url(#grid-clip)"><line x1="30" y1="-170" x2="710" y2="510" stroke="#3B82F6" stroke-width="4"/></g>` }, bindings: [{ property: "scale", expression: "zoom" }, { property: "x", expression: "(1 - zoom) * 390" }, { property: "y", expression: "(1 - zoom) * 190" }] },
                { id: "line2", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#ef4444", customProps: { svgContent: `<g clip-path="url(#grid-clip)"><line x1="30" y1="550" x2="550" y2="30" stroke="#ef4444" stroke-width="4"/></g>` }, bindings: [{ property: "scale", expression: "zoom" }, { property: "x", expression: "(1 - zoom) * 390" }, { property: "y", expression: "(1 - zoom) * 190" }] },
                { id: "intersection", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#10B981", customProps: { svgContent: `
                    <circle cx="390" cy="190" r="8" fill="#10B981" stroke="#fff" stroke-width="2"/>
                ` }, bindings: [{ property: "scale", expression: "zoom" }, { property: "x", expression: "(1 - zoom) * 390" }, { property: "y", expression: "(1 - zoom) * 190" }] },
                { id: "hud", assetType: "raw_svg", baseX: 270, baseY: 480, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<rect x="-140" y="-25" width="280" height="50" fill="#1e293b" rx="8" stroke="#10B981" stroke-width="2"/><text x="0" y="-5" font-size="18" fill="white" font-weight="bold" text-anchor="middle">Unique Solution</text><text x="0" y="14" font-size="14" fill="#cbd5e1" text-anchor="middle">There is only ONE point that works.</text>` } }
            ],
            variables: [ { id: "zoom", value: 1 }, { id: "_completed", value: false } ],
            tools: [ { id: "btn", type: "BUTTON", label: "Zoom In", actionExpr: "zoom = zoom + 0.8; _completed = true", visibleWhen: "zoom < 2.5" } ],
            _developerNotes: text
        };
    }
}

// ----------------------------------------------------
// Lesson 3: Substitution
// ----------------------------------------------------
function getLesson3Config(slideIndex: number, text: string) {
    if (slideIndex === 0) {
        return {
            schemaVersion: 2, playgroundType: "SVG_SCENE", requireCompletion: true, viewBox: "0 0 800 400",
            objects: [
                { id: "bg", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: `<rect width="800" height="400" fill="#0f172a"/>` } },
                { id: "scale1", assetType: "raw_svg", baseX: 400, baseY: 200, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<path d="M-50,0 L50,0 L10,-100 L-10,-100 Z" fill="#475569"/><rect x="-150" y="-100" width="300" height="6" fill="#cbd5e1"/>` } },
                { id: "boxA", assetType: "raw_svg", baseX: 300, baseY: 100, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<rect x="-20" y="-40" width="40" height="40" fill="#ef4444" rx="4"/><text x="0" y="-15" font-family="monospace" font-size="20" font-weight="bold" fill="white" text-anchor="middle">A</text>` } },
                { id: "boxB", assetType: "raw_svg", baseX: 350, baseY: 100, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<rect x="-20" y="-40" width="40" height="40" fill="#3B82F6" rx="4"/><text x="0" y="-15" font-family="monospace" font-size="20" font-weight="bold" fill="white" text-anchor="middle">B</text>` } },
                { id: "w10", assetType: "raw_svg", baseX: 500, baseY: 100, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<rect x="-20" y="-40" width="40" height="40" fill="#10B981" rx="4"/><text x="0" y="-15" font-family="monospace" font-size="20" font-weight="bold" fill="white" text-anchor="middle">10</text>` } },
                { id: "clue2", assetType: "raw_svg", baseX: 400, baseY: 300, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<rect x="-20" y="-40" width="40" height="40" fill="#ef4444" rx="4"/><text x="0" y="-15" font-family="monospace" font-size="20" font-weight="bold" fill="white" text-anchor="middle">A</text><text x="35" y="-15" font-size="24" fill="white" text-anchor="middle">=</text><rect x="60" y="-40" width="40" height="40" fill="#3B82F6" rx="4"/><text x="80" y="-15" font-family="monospace" font-size="20" font-weight="bold" fill="white" text-anchor="middle">B</text><text x="115" y="-15" font-size="24" fill="white" text-anchor="middle">+</text><rect x="130" y="-40" width="40" height="40" fill="#f59e0b" rx="4"/><text x="150" y="-15" font-family="monospace" font-size="20" font-weight="bold" fill="white" text-anchor="middle">2</text>` } }
            ],
            variables: [ { id: "state", value: 1 }, { id: "_completed", value: false } ],
            tools: [ { id: "btn", type: "BUTTON", label: "Acknowledge Clues", actionExpr: "state = 2; _completed = true", visibleWhen: "state == 1" } ],
            _developerNotes: text
        };
    } else if (slideIndex === 1) {
        return {
            schemaVersion: 2, playgroundType: "SVG_SCENE", requireCompletion: true, viewBox: "0 0 800 400",
            objects: [
                { id: "bg", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: `<rect width="800" height="400" fill="#0f172a"/>` } },
                { id: "scale1", assetType: "raw_svg", baseX: 400, baseY: 200, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<path d="M-50,0 L50,0 L10,-100 L-10,-100 Z" fill="#475569"/><rect x="-150" y="-100" width="300" height="6" fill="#cbd5e1"/>` } },
                { id: "boxA", assetType: "raw_svg", baseX: 300, baseY: 100, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<rect x="-20" y="-40" width="40" height="40" fill="#ef4444" rx="4"/><text x="0" y="-15" font-family="monospace" font-size="20" font-weight="bold" fill="white" text-anchor="middle">A</text>` }, bindings: [{ property: "opacity", expression: "(state == 1) * 1" }] },
                { id: "boxB", assetType: "raw_svg", baseX: 350, baseY: 100, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<rect x="-20" y="-40" width="40" height="40" fill="#3B82F6" rx="4"/><text x="0" y="-15" font-family="monospace" font-size="20" font-weight="bold" fill="white" text-anchor="middle">B</text>` } },
                { id: "subB", assetType: "raw_svg", baseX: 280, baseY: 100, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<rect x="-20" y="-40" width="40" height="40" fill="#3B82F6" rx="4"/><text x="0" y="-15" font-family="monospace" font-size="20" font-weight="bold" fill="white" text-anchor="middle">B</text>` }, bindings: [{ property: "opacity", expression: "(state == 2) * 1" }] },
                { id: "sub2", assetType: "raw_svg", baseX: 320, baseY: 100, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<rect x="-20" y="-40" width="40" height="40" fill="#f59e0b" rx="4"/><text x="0" y="-15" font-family="monospace" font-size="20" font-weight="bold" fill="white" text-anchor="middle">2</text>` }, bindings: [{ property: "opacity", expression: "(state == 2) * 1" }] },
                { id: "w10", assetType: "raw_svg", baseX: 500, baseY: 100, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<rect x="-20" y="-40" width="40" height="40" fill="#10B981" rx="4"/><text x="0" y="-15" font-family="monospace" font-size="20" font-weight="bold" fill="white" text-anchor="middle">10</text>` } },
                { id: "clue2", assetType: "raw_svg", baseX: 400, baseY: 300, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<rect x="-20" y="-40" width="40" height="40" fill="#ef4444" rx="4"/><text x="0" y="-15" font-family="monospace" font-size="20" font-weight="bold" fill="white" text-anchor="middle">A</text><text x="35" y="-15" font-size="24" fill="white" text-anchor="middle">=</text><rect x="60" y="-40" width="40" height="40" fill="#3B82F6" rx="4"/><text x="80" y="-15" font-family="monospace" font-size="20" font-weight="bold" fill="white" text-anchor="middle">B</text><text x="115" y="-15" font-size="24" fill="white" text-anchor="middle">+</text><rect x="130" y="-40" width="40" height="40" fill="#f59e0b" rx="4"/><text x="150" y="-15" font-family="monospace" font-size="20" font-weight="bold" fill="white" text-anchor="middle">2</text>` }, bindings: [{ property: "opacity", expression: "(state == 1) * 1" }] }
            ],
            variables: [ { id: "state", value: 1 }, { id: "_completed", value: false } ],
            tools: [ { id: "btn", type: "BUTTON", label: "Substitute Box A", actionExpr: "state = 2; _completed = true", visibleWhen: "state == 1" } ],
            _developerNotes: text
        };
    } else if (slideIndex === 2) {
        return {
            schemaVersion: 2, playgroundType: "SVG_SCENE", requireCompletion: true, viewBox: "0 0 800 400",
            objects: [
                { id: "bg", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: `<rect width="800" height="400" fill="#0f172a"/>` } },
                { id: "step1_rules", assetType: "raw_svg", baseX: 400, baseY: 200, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `
                <g font-family="monospace" font-size="24" font-weight="bold" xml:space="preserve">
                    <text x="0" y="-30" fill="#60A5FA" text-anchor="middle">Clue 1:  Box A + Box B = 10</text>
                    <text x="0" y="20" fill="#F87171" text-anchor="middle">Clue 2:  Box A = Box B + 2</text>
                </g>` }, bindings: [{ property: "opacity", expression: "(state == 1) * 1" }] },
                { id: "step2_sub", assetType: "raw_svg", baseX: 400, baseY: 180, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `
                <g font-family="monospace" font-size="26" font-weight="bold" xml:space="preserve">
                    <text x="0" y="-55" fill="#94a3b8" text-anchor="middle">   A   + B = 10</text>
                    <text x="0" y="-20" fill="#F87171" text-anchor="middle">(B + 2)        </text>
                    <line x1="-150" y1="-5" x2="150" y2="-5" stroke="#475569" stroke-width="2"/>
                    <text x="0" y="25" fill="#cbd5e1" text-anchor="middle">(B + 2) + B = 10</text>
                    <text x="0" y="65" fill="#34D399" text-anchor="middle"> 2B + 2 = 10   </text>
                </g>` }, bindings: [{ property: "opacity", expression: "(state == 2) * 1" }] }
            ],
            variables: [ { id: "state", value: 1 }, { id: "_completed", value: false } ],
            tools: [ { id: "btn", type: "BUTTON", label: "Substitute & Translate to Math", actionExpr: "state = 2; _completed = true", visibleWhen: "state == 1" } ],
            _developerNotes: text
        };
    } else if (slideIndex === 3) {
        return {
            schemaVersion: 2, playgroundType: "SVG_SCENE", requireCompletion: true, viewBox: "0 0 800 400",
            objects: [
                { id: "bg", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: `<rect width="800" height="400" fill="#0f172a"/>` } },
                { id: "math_step1", assetType: "raw_svg", baseX: 400, baseY: 150, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `
                <g font-family="monospace" font-size="24" font-weight="bold" xml:space="preserve">
                    <text x="0" y="-30" fill="#94a3b8" text-anchor="middle">2B + 2 = 10</text>
                    <text x="0" y="0" fill="#ef4444" text-anchor="middle">  - 2   - 2</text>
                    <line x1="-100" y1="15" x2="100" y2="15" stroke="#475569" stroke-width="2"/>
                    <text x="0" y="45" fill="#cbd5e1" text-anchor="middle">2B     = 8 </text>
                </g>` } },
                { id: "math_step2", assetType: "raw_svg", baseX: 400, baseY: 150, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `
                <g font-family="monospace" font-size="24" font-weight="bold" xml:space="preserve">
                    <text x="0" y="75" fill="#ef4444" text-anchor="middle">÷2       ÷2</text>
                    <line x1="-100" y1="90" x2="100" y2="90" stroke="#475569" stroke-width="2"/>
                    <text x="0" y="120" fill="#10B981" text-anchor="middle"> B     = 4 </text>
                </g>` }, bindings: [{ property: "opacity", expression: "(state == 2) * 1" }] }
            ],
            variables: [ { id: "state", value: 1 }, { id: "_completed", value: false } ],
            tools: [
                { id: "btn1", type: "BUTTON", label: "Divide by 2", actionExpr: "state = 2; _completed = true", visibleWhen: "state == 1" }
            ],
            _developerNotes: text
        };
    } else {
        return {
            schemaVersion: 2, playgroundType: "SVG_SCENE", requireCompletion: true, viewBox: "0 0 800 400",
            objects: [
                { id: "bg", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: `<rect width="800" height="400" fill="#0f172a"/>` } },
                { id: "math_step1", assetType: "raw_svg", baseX: 400, baseY: 150, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `
                <g font-family="monospace" font-size="24" font-weight="bold" xml:space="preserve">
                    <text x="0" y="-30" fill="#94a3b8" text-anchor="middle">A = B + 2</text>
                    <text x="0" y="0" fill="#ef4444" text-anchor="middle">    4    </text>
                    <line x1="-80" y1="15" x2="80" y2="15" stroke="#475569" stroke-width="2"/>
                    <text x="0" y="45" fill="#cbd5e1" text-anchor="middle">A = 4 + 2</text>
                </g>` } },
                { id: "math_step2", assetType: "raw_svg", baseX: 400, baseY: 150, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `
                <g font-family="monospace" font-size="24" font-weight="bold" xml:space="preserve">
                    <line x1="-80" y1="60" x2="80" y2="60" stroke="#475569" stroke-width="2"/>
                    <text x="0" y="90" fill="#10B981" text-anchor="middle">A = 6</text>
                </g>` }, bindings: [{ property: "opacity", expression: "(state == 2) * 1" }] }
            ],
            variables: [ { id: "state", value: 1 }, { id: "_completed", value: false } ],
            tools: [
                { id: "btn1", type: "BUTTON", label: "Substitute B=4", actionExpr: "state = 2; _completed = true", visibleWhen: "state == 1" }
            ],
            _developerNotes: text
        };
    }
}

// ----------------------------------------------------
// Lesson 4: Elimination
// ----------------------------------------------------
function getLesson4Config(slideIndex: number, text: string) {
    if (slideIndex === 0) {
        return {
            schemaVersion: 2, playgroundType: "SVG_SCENE", requireCompletion: true, viewBox: "0 0 800 400",
            objects: [
                { id: "bg", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: `<rect width="800" height="400" fill="#0f172a"/>` } },
                { id: "s1", assetType: "raw_svg", baseX: 400, baseY: 150, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<text x="0" y="0" font-family="monospace" font-size="24" font-weight="bold" fill="#cbd5e1" text-anchor="middle">Scale 1: 3X + 2Y = 16</text>` } },
                { id: "s2", assetType: "raw_svg", baseX: 400, baseY: 250, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<text x="0" y="0" font-family="monospace" font-size="24" font-weight="bold" fill="#cbd5e1" text-anchor="middle">Scale 2: 3X - 2Y = 8</text>` } }
            ],
            variables: [ { id: "state", value: 1 }, { id: "_completed", value: false } ],
            tools: [ { id: "btn", type: "BUTTON", label: "Find a Better Way", actionExpr: "state = 2; _completed = true", visibleWhen: "state == 1" } ],
            _developerNotes: text
        };
    } else if (slideIndex === 1) {
        return {
            schemaVersion: 2, playgroundType: "SVG_SCENE", requireCompletion: true, viewBox: "0 0 800 400",
            objects: [
                { id: "bg", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: `<rect width="800" height="400" fill="#0f172a"/>` } },
                { id: "s1_lbl", assetType: "raw_svg", baseX: 400, baseY: 150, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<text x="0" y="0" font-family="monospace" font-size="32" font-weight="bold" fill="#cbd5e1" text-anchor="middle">3X + 2Y = 16</text>` } },
                { id: "s2_lbl", assetType: "raw_svg", baseX: 400, baseY: 250, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<text x="0" y="0" font-family="monospace" font-size="32" font-weight="bold" fill="#cbd5e1" text-anchor="middle">3X - 2Y = 8</text>` }, bindings: [{ property: "y", expression: "(state == 2) * -50" }, { property: "opacity", expression: "1 - (state == 2) * 0.5" }] }
            ],
            variables: [ { id: "state", value: 1 }, { id: "_completed", value: false } ],
            tools: [ { id: "btn", type: "BUTTON", label: "Merge Scales", actionExpr: "state = 2; _completed = true", visibleWhen: "state == 1" } ],
            _developerNotes: text
        };
    } else if (slideIndex === 2) {
        return {
            schemaVersion: 2, playgroundType: "SVG_SCENE", requireCompletion: true, viewBox: "0 0 800 400",
            objects: [
                { id: "bg", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: `<rect width="800" height="400" fill="#0f172a"/>` } },
                { id: "math_step1", assetType: "raw_svg", baseX: 400, baseY: 200, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `
                <g font-family="monospace" font-size="30" font-weight="bold" xml:space="preserve">
                    <text x="0" y="-60" fill="#94a3b8" text-anchor="middle">  3X + 2Y = 16</text>
                    <text x="0" y="-20" fill="#94a3b8" text-anchor="middle">+ 3X - 2Y = 8 </text>
                    <line x1="-160" y1="0" x2="160" y2="0" stroke="#475569" stroke-width="2"/>
                    <text x="0" y="40" fill="#cbd5e1" text-anchor="middle">  6X      = 24</text>
                </g>` }, bindings: [{ property: "opacity", expression: "(state == 1) * 1" }] },
                { id: "math_step2", assetType: "raw_svg", baseX: 400, baseY: 200, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `
                <g font-family="monospace" font-size="30" font-weight="bold" xml:space="preserve">
                    <text x="0" y="-60" fill="#94a3b8" text-anchor="middle">  3X + 2Y = 16</text>
                    <text x="0" y="-20" fill="#94a3b8" text-anchor="middle">+ 3X - 2Y = 8 </text>
                    <line x1="-160" y1="0" x2="160" y2="0" stroke="#475569" stroke-width="2"/>
                    <text x="0" y="40" fill="#cbd5e1" text-anchor="middle">  6X <tspan fill="#ef4444">+ 0</tspan>  = 24</text>
                </g>` }, bindings: [{ property: "opacity", expression: "(state == 2) * 1" }] }
            ],
            variables: [ { id: "state", value: 1 }, { id: "_completed", value: false } ],
            tools: [ { id: "btn", type: "BUTTON", label: "Eliminate Y", actionExpr: "state = 2; _completed = true", visibleWhen: "state == 1" } ],
            _developerNotes: text
        };
    } else if (slideIndex === 3) {
        return {
            schemaVersion: 2, playgroundType: "SVG_SCENE", requireCompletion: true, viewBox: "0 0 800 400",
            objects: [
                { id: "bg", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: `<rect width="800" height="400" fill="#0f172a"/>` } },
                { id: "math", assetType: "raw_svg", baseX: 400, baseY: 200, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `
                <g font-family="monospace" font-size="32" font-weight="bold" xml:space="preserve">
                    <text x="0" y="-60" fill="#94a3b8" text-anchor="middle">6X = 24</text>
                </g>` } },
                { id: "math2", assetType: "raw_svg", baseX: 400, baseY: 200, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `
                <g font-family="monospace" font-size="32" font-weight="bold" xml:space="preserve">
                    <text x="0" y="-20" fill="#ef4444" text-anchor="middle">÷6   ÷6</text>
                    <line x1="-80" y1="0" x2="80" y2="0" stroke="#475569" stroke-width="2"/>
                    <text x="0" y="40" fill="#10B981" text-anchor="middle"> X = 4 </text>
                </g>` }, bindings: [{ property: "opacity", expression: "(state == 2) * 1" }] }
            ],
            variables: [ { id: "state", value: 1 }, { id: "_completed", value: false } ],
            tools: [ { id: "btn", type: "BUTTON", label: "Divide by 6", actionExpr: "state = 2; _completed = true", visibleWhen: "state == 1" } ],
            _developerNotes: text
        };
    } else {
        return {
            schemaVersion: 2, playgroundType: "SVG_SCENE", requireCompletion: true, viewBox: "0 0 800 400",
            objects: [
                { id: "bg", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: `<rect width="800" height="400" fill="#0f172a"/>` } },
                { id: "math", assetType: "raw_svg", baseX: 400, baseY: 150, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `
                <g font-family="monospace" font-size="24" font-weight="bold" xml:space="preserve">
                    <text x="0" y="-90" fill="#94a3b8" text-anchor="middle">3X + 2Y = 16</text>
                </g>` } },
                { id: "s1", assetType: "raw_svg", baseX: 400, baseY: 150, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `
                <g font-family="monospace" font-size="24" font-weight="bold" xml:space="preserve">
                    <text x="-50" y="-60" fill="#ef4444" text-anchor="middle">4</text>
                    <line x1="-120" y1="-45" x2="120" y2="-45" stroke="#475569" stroke-width="2"/>
                    <text x="0" y="-15" fill="#cbd5e1" text-anchor="middle">12 + 2Y = 16</text>
                </g>` }, bindings: [{ property: "opacity", expression: "(state >= 2) * 1" }] },
                { id: "s2", assetType: "raw_svg", baseX: 400, baseY: 150, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `
                <g font-family="monospace" font-size="24" font-weight="bold" xml:space="preserve">
                    <text x="0" y="15" fill="#ef4444" text-anchor="middle">-12       -12</text>
                    <line x1="-120" y1="30" x2="120" y2="30" stroke="#475569" stroke-width="2"/>
                    <text x="0" y="60" fill="#cbd5e1" text-anchor="middle">2Y = 4</text>
                </g>` }, bindings: [{ property: "opacity", expression: "(state >= 3) * 1" }] },
                { id: "s3", assetType: "raw_svg", baseX: 400, baseY: 150, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `
                <g font-family="monospace" font-size="24" font-weight="bold" xml:space="preserve">
                    <text x="0" y="90" fill="#ef4444" text-anchor="middle">÷2   ÷2</text>
                    <line x1="-120" y1="105" x2="120" y2="105" stroke="#475569" stroke-width="2"/>
                    <text x="0" y="135" fill="#10B981" text-anchor="middle"> Y = 2</text>
                </g>` }, bindings: [{ property: "opacity", expression: "(state >= 4) * 1" }] }
            ],
            variables: [ { id: "state", value: 1 }, { id: "_completed", value: false } ],
            tools: [
                { id: "btn1", type: "BUTTON", label: "Substitute X", actionExpr: "state = 2", visibleWhen: "state == 1" },
                { id: "btn2", type: "BUTTON", label: "Subtract 12", actionExpr: "state = 3", visibleWhen: "state == 2" },
                { id: "btn3", type: "BUTTON", label: "Divide by 2", actionExpr: "state = 4; _completed = true", visibleWhen: "state == 3" }
            ],
            _developerNotes: text
        };
    }
}

// ----------------------------------------------------
// Lesson 5: Applications
// ----------------------------------------------------
function getLesson5Config(slideIndex: number, text: string) {
    if (slideIndex === 0) {
        return {
            schemaVersion: 2, playgroundType: "SVG_SCENE", requireCompletion: true, viewBox: "0 0 800 400",
            objects: [
                { id: "bg", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: `<rect width="800" height="400" fill="#0f172a"/>` } },
                { id: "card1", assetType: "raw_svg", baseX: 250, baseY: 200, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<rect x="-150" y="-100" width="300" height="200" rx="10" fill="#1e293b" stroke="#3B82F6" stroke-width="4"/><text x="0" y="-50" font-size="24" fill="white" font-weight="bold" text-anchor="middle">PLAN A</text><text x="0" y="-10" font-size="18" fill="#cbd5e1" text-anchor="middle">₹200 Fixed + ₹10/GB</text>` } },
                { id: "card2", assetType: "raw_svg", baseX: 550, baseY: 200, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<rect x="-150" y="-100" width="300" height="200" rx="10" fill="#1e293b" stroke="#ef4444" stroke-width="4"/><text x="0" y="-50" font-size="24" fill="white" font-weight="bold" text-anchor="middle">PLAN B</text><text x="0" y="-10" font-size="18" fill="#cbd5e1" text-anchor="middle">₹50 Fixed + ₹40/GB</text>` } },
                { id: "total1", assetType: "raw_svg", baseX: 250, baseY: 250, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<text x="0" y="0" font-size="32" fill="#10B981" font-weight="bold" text-anchor="middle">₹200</text>` }, bindings: [{ property: "customProps.svgContent", expression: "'<text x=\"0\" y=\"0\" font-size=\"32\" fill=\"#10B981\" font-weight=\"bold\" text-anchor=\"middle\">₹' + (200 + 10 * gb) + '</text>'" }] },
                { id: "total2", assetType: "raw_svg", baseX: 550, baseY: 250, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<text x="0" y="0" font-size="32" fill="#10B981" font-weight="bold" text-anchor="middle">₹50</text>` }, bindings: [{ property: "customProps.svgContent", expression: "'<text x=\"0\" y=\"0\" font-size=\"32\" fill=\"#10B981\" font-weight=\"bold\" text-anchor=\"middle\">₹' + (50 + 40 * gb) + '</text>'" }] }
            ],
            variables: [ { id: "gb", value: 0 }, { id: "_completed", value: false } ],
            tools: [ { id: "slider", type: "SLIDER", targetVariableId: "gb", label: "Data Usage (GB)", actionExpr: "gb = _val; _completed = (gb > 2) ? true : _completed", min: 0, max: 10, step: 1, defaultValue: 0 } ],
            _developerNotes: text
        };
    } else if (slideIndex === 1) {
        return {
            schemaVersion: 2, playgroundType: "SVG_SCENE", requireCompletion: true, viewBox: "0 0 800 400",
            objects: [
                { id: "bg", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: `<rect width="800" height="400" fill="#0f172a"/>` } },
                { id: "verbal_plans", assetType: "raw_svg", baseX: 400, baseY: 200, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `
                <g font-family="sans-serif" font-size="24" font-weight="bold" xml:space="preserve">
                    <text x="0" y="-30" fill="#3B82F6" text-anchor="middle">Plan A:  ₹200 Fixed + ₹10 per GB</text>
                    <text x="0" y="30" fill="#ef4444" text-anchor="middle">Plan B:  ₹50 Fixed + ₹40 per GB</text>
                </g>` }, bindings: [{ property: "opacity", expression: "(state == 1) * 1" }] },
                { id: "math_equations", assetType: "raw_svg", baseX: 400, baseY: 200, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `
                <g font-family="monospace" font-size="28" font-weight="bold" xml:space="preserve">
                    <text x="0" y="-30" fill="#3B82F6" text-anchor="middle">Cost_A = 200 + 10 · (GB)</text>
                    <text x="0" y="30" fill="#ef4444" text-anchor="middle">Cost_B = 50 + 40 · (GB)</text>
                </g>` }, bindings: [{ property: "opacity", expression: "(state == 2) * 1" }] }
            ],
            variables: [ { id: "state", value: 1 }, { id: "_completed", value: false } ],
            tools: [ { id: "btn", type: "BUTTON", label: "Construct System of Equations", actionExpr: "state = 2; _completed = true", visibleWhen: "state == 1" } ],
            _developerNotes: text
        };
    } else if (slideIndex === 2) {
        return {
            schemaVersion: 2, playgroundType: "SVG_SCENE", requireCompletion: true, viewBox: "0 0 540 540",
            objects: [
                { id: "grid", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: getApplicationGridSVG() } },
                { id: "line1", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#3B82F6", customProps: { svgContent: `<g clip-path="url(#app-grid-clip)"><line x1="60" y1="310" x2="460" y2="230" stroke="#3B82F6" stroke-width="4"/><text x="462" y="225" font-size="12" font-weight="bold" fill="#3B82F6">Plan A</text></g>` } },
                { id: "line2", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#ef4444", customProps: { svgContent: `<g clip-path="url(#app-grid-clip)"><line x1="60" y1="430" x2="460" y2="110" stroke="#ef4444" stroke-width="4"/><text x="462" y="105" font-size="12" font-weight="bold" fill="#ef4444">Plan B</text></g>` } },
                { id: "scan_line", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<line x1="60" y1="30" x2="60" y2="470" stroke="rgba(255,255,255,0.3)" stroke-width="2" stroke-dasharray="4,4"/>` }, bindings: [{ property: "customProps.svgContent", expression: "'<line x1=\"' + (60 + gb * 40) + '\" y1=\"30\" x2=\"' + (60 + gb * 40) + '\" y2=\"470\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"2\" stroke-dasharray=\"4,4\"/>'" }] },
                { id: "planA_pointer", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#3B82F6", customProps: { svgContent: `<circle cx="60" cy="310" r="6" fill="#3B82F6" stroke="#fff" stroke-width="2"/>` }, bindings: [{ property: "customProps.svgContent", expression: "'<g font-family=\"sans-serif\"><circle cx=\"' + (60 + gb * 40) + '\" cy=\"' + (310 - gb * 8) + '\" r=\"6\" fill=\"#3B82F6\" stroke=\"#fff\" stroke-width=\"2\"/><rect x=\"' + (60 + gb * 40 - 35) + '\" y=\"' + (310 - gb * 8 - 25) + '\" width=\"70\" height=\"20\" rx=\"4\" fill=\"#1e293b\" stroke=\"#3B82F6\" stroke-width=\"1.5\"/><text x=\"' + (60 + gb * 40) + '\" y=\"' + (310 - gb * 8 - 11) + '\" font-size=\"11\" font-weight=\"bold\" fill=\"#60A5FA\" text-anchor=\"middle\">₹' + (200 + 10 * gb) + '</text></g>'" }] },
                { id: "planB_pointer", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#ef4444", customProps: { svgContent: `<circle cx="60" cy="430" r="6" fill="#ef4444" stroke="#fff" stroke-width="2"/>` }, bindings: [{ property: "customProps.svgContent", expression: "'<g font-family=\"sans-serif\"><circle cx=\"' + (60 + gb * 40) + '\" cy=\"' + (430 - gb * 32) + '\" r=\"6\" fill=\"#ef4444\" stroke=\"#fff\" stroke-width=\"2\"/><rect x=\"' + (60 + gb * 40 - 35) + '\" y=\"' + (430 - gb * 32 + 8) + '\" width=\"70\" height=\"20\" rx=\"4\" fill=\"#1e293b\" stroke=\"#ef4444\" stroke-width=\"1.5\"/><text x=\"' + (60 + gb * 40) + '\" y=\"' + (430 - gb * 32 + 22) + '\" font-size=\"11\" font-weight=\"bold\" fill=\"#F87171\" text-anchor=\"middle\">₹' + (50 + 40 * gb) + '</text></g>'" }] },
                { id: "intersection", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#10B981", customProps: { svgContent: `
                <g font-family="sans-serif">
                    <line x1="260" y1="270" x2="260" y2="470" stroke="#10B981" stroke-width="2" stroke-dasharray="4,4"/>
                    <line x1="60" y1="270" x2="260" y2="270" stroke="#10B981" stroke-width="2" stroke-dasharray="4,4"/>
                    <circle cx="260" cy="270" r="9" fill="#10B981" stroke="#fff" stroke-width="3"/>
                    <rect x="180" y="195" width="160" height="50" rx="8" fill="#0f172a" stroke="#10B981" stroke-width="2"/>
                    <text x="260" y="217" font-size="13" font-weight="bold" fill="#10B981" text-anchor="middle">Tipping Point</text>
                    <text x="260" y="235" font-size="12" fill="#cbd5e1" text-anchor="middle">(5 GB, ₹250)</text>
                </g>` }, bindings: [{ property: "opacity", expression: "(gb == 5) * 1" }] }
            ],
            variables: [ { id: "gb", value: 0 }, { id: "_completed", value: false } ],
            tools: [ { id: "slider", type: "SLIDER", targetVariableId: "gb", label: "Data Usage (GB)", actionExpr: "gb = _val; _completed = (gb == 5) ? true : _completed", min: 0, max: 10, step: 1, defaultValue: 0 } ],
            _developerNotes: text
        };
    } else {
        return {
            schemaVersion: 2, playgroundType: "SVG_SCENE", requireCompletion: true, viewBox: "0 0 800 400",
            objects: [
                { id: "bg", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: `<rect width="800" height="400" fill="#0f172a"/>` } },
                { id: "badge", assetType: "raw_svg", baseX: 400, baseY: 200, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<circle cx="0" cy="0" r="100" fill="#f59e0b" stroke="#fff" stroke-width="8"/><text x="0" y="10" font-size="40" font-weight="bold" fill="white" text-anchor="middle">Systems</text><text x="0" y="40" font-size="20" fill="white" text-anchor="middle">Mastered!</text>` } }
            ],
            variables: [ { id: "_completed", value: true } ],
            tools: [],
            _developerNotes: text
        };
    }
}

const slideContentsEn = [
    [
        "Imagine you are a detective standing in front of a locked safe.\n\nThe passcode consists of two secret numbers, $X$ and $Y$.\n\nYour first clue tells you:\n$$\nX + Y = 10\n$$\n\nUse the buttons below to change $X$ and $Y$, then click **Try Passcode** to test your combination.",
        "With only one clue, there were infinite valid pairs like $(5,5)$ or $(8,2)$.\n\nNow you discover a **second clue**:\n$$\nX - Y = 2\n$$\n\nUse the arrow buttons to find the exact value of $X$ that satisfies **both equations** at the same time!",
        "Think of each equation as a rule that narrows down the choices:\n\n- The **blue circle** contains pairs that satisfy $X + Y = 10$.\n- The **red circle** contains pairs that satisfy $X - Y = 2$.\n\nClick the buttons to place each pair into the Venn diagram and find where they belong!",
        "Congratulations, detective! You've cracked the safe!\n\nA **system of equations** is simply a collection of two or more equations with the same variables.\n\nThe solution is the single overlapping pair—$(6, 4)$—that satisfies every rule simultaneously."
    ],
    [
        "Visualizing equations on a graph makes finding solutions much easier.\n\nLet's start with our first rule:\n$$\nX + Y = 10\n$$\n\nPlot the points $(0, 10)$, $(5, 5)$, and $(10, 0)$, then click **Connect Points with Line** to draw the blue line.",
        "Now let's add our second rule to the exact same graph:\n$$\nX - Y = 2\n$$\n\nPlot its points $(2, 0)$, $(4, 2)$, and $(6, 4)$, then click **Connect Points with Red Line** to draw Rule 2.",
        "Look closely at the graph above:\n\n- Every point on the **blue line** satisfies $X + Y = 10$.\n- Every point on the **red line** satisfies $X - Y = 2$.\n\nClick the button to locate the exact point where both lines cross!",
        "The point $(6, 4)$ is the **intersection point**.\n\nBecause it lies on both lines at the exact same time, $(6, 4)$ is the **only unique solution** to this system of equations!"
    ],
    [
        "Drawing graphs for every system can be time-consuming. Algebra gives us a faster way called **Substitution**.\n\nImagine two mystery boxes:\n1. $\\text{Box A} + \\text{Box B} = 10$\n2. $\\text{Box A} = \\text{Box B} + 2$\n\nClick the button to examine our two clues.",
        "Notice that Clue 2 tells us Box A is **identical** to $(\\text{Box B} + 2)$.\n\nThat means we can replace Box A in the first equation with $(\\text{Box B} + 2)$!\n\nClick the button to perform the substitution.",
        "Look at the new equation above! We converted a 2-variable problem into a single-variable problem:\n$$\n(\\text{Box B} + 2) + \\text{Box B} = 10\n$$\n$$\n2(\\text{Box B}) + 2 = 10\n$$\n\nClick the button to see the mathematical steps.",
        "Now we solve for Box B step-by-step:\n\n1. Subtract 2 from both sides: $2(\\text{Box B}) = 8$\n2. Divide by 2: $\\text{Box B} = 4$\n\nOnce we know $B = 4$, we plug it into $A = B + 2$ to get $A = 6$!"
    ],
    [
        "When equations have coefficients on both variables, substitution can get messy. That's where **Elimination** shines!\n\nLook at the two balanced scales on the screen:\n$$\n3X + 2Y = 16\n$$\n$$\n3X - 2Y = 8\n$$",
        "Because both equations are equal, we can **add the two equations together**!\n\nWatch what happens when we stack and add them column by column.",
        "Look at the $Y$ terms:\n$$\n+2Y + (-2Y) = 0\n$$\n\nThe $Y$ variable completely vanished! This leaves us with a simple single-variable equation:\n$$\n6X = 24\n$$",
        "Now finishing the solution is easy:\n\n1. Divide by 6: $X = 4$\n2. Substitute $X = 4$ into $3X + 2Y = 16$ to get $12 + 2Y = 16 \\implies 2Y = 4 \\implies Y = 2$\n\nOur final solution is $(4, 2)$!"
    ],
    [
        "Where do systems of equations appear in real life? Everywhere!\n\nImagine choosing between two mobile data plans:\n- **Plan A**: ₹200 fixed monthly charge + ₹10 per GB\n- **Plan B**: ₹50 fixed monthly charge + ₹40 per GB\n\nScrub the slider below to change data usage and see which plan is cheaper!",
        "Let's model both plans mathematically:\n$$\n\\text{Cost}_A = 200 + 10 \\cdot (\\text{GB})\n$$\n$$\n\\text{Cost}_B = 50 + 40 \\cdot (\\text{GB})\n$$\n\nClick the button to construct the system of equations.",
        "Now let's graph both cost lines.\n\nThe point where the lines cross is the **Tipping Point**—the exact data usage where both plans cost the exact same amount!\n\nScrub the slider to find the tipping point.",
        "🎉 **Chapter Mastered!**\n\nYou now have three powerful tools in your toolkit for solving Systems of Equations:\n\n1. **Graphical Method** (Visualizing intersections)\n2. **Substitution** (Replacing variables)\n3. **Elimination** (Cancelling terms)\n\nYou're ready for the next challenge!"
    ]
];

const slideContentsHi = [
    [
        "कल्पना कीजिए आप एक जासूस हैं जो एक लॉक्ड तिजोरी (safe) के सामने खड़े हैं।\n\nपासकोड में दो गुप्त नंबर हैं: $X$ और $Y$।\n\nआपका पहला सुराग कहता है:\n$$\nX + Y = 10\n$$\n\nनीचे दिए गए बटनों से $X$ और $Y$ बदलें, और अपना कॉम्बिनेशन टेस्ट करने के लिए **Try Passcode** पर क्लिक करें।",
        "केवल एक सुराग के साथ अनंत जोड़ियाँ (जैसे $(5,5)$ या $(8,2)$) संभव थीं।\n\nअब आपको **दूसरा सुराग** मिलता है:\n$$\nX - Y = 2\n$$\n\nएरो बटनों (Arrow buttons) का उपयोग करके $X$ का वह सटीक मान खोजें जो **दोनों समीकरणों** को एक साथ संतुष्ट करे!",
        "प्रत्येक समीकरण को एक नियम (rule) समझें जो विकल्पों को सीमित करता है:\n\n- **नीला वृत्त** उन जोड़ियों का है जो $X + Y = 10$ को पूरा करती हैं।\n- **लाल वृत्त** उन जोड़ियों का है जो $X - Y = 2$ को पूरा करती हैं।\n\nप्रत्येक जोड़ी को वेन आरेख (Venn Diagram) में रखने के लिए नीचे दिए गए बटनों पर क्लिक करें!",
        "बधाई हो, जासूस! आपने तिजोरी खोल दी!\n\n**System of equations** (समीकरणों का निकाय) केवल दो या दो से अधिक समीकरणों का एक संग्रह है जिनमें समान वैरिएबल होते हैं।\n\nहल (Solution) वह अकेली ओवरलैपिंग जोड़ी—$(6, 4)$—है जो सभी नियमों को एक साथ पूरा करती है। "
    ],
    [
        "समीकरणों को ग्रिड पर देखना हल खोजना बहुत आसान बना देता है।\n\nआइए अपने पहले नियम से शुरुआत करें:\n$$\nX + Y = 10\n$$\n\nबिंदु $(0, 10)$, $(5, 5)$, और $(10, 0)$ प्लॉट करें, फिर नीली रेखा खींचने के लिए **Connect Points with Line** पर क्लिक करें।",
        "अब उसी ग्रिड पर अपना दूसरा नियम जोड़ते हैं:\n$$\nX - Y = 2\n$$\n\nइसके बिंदु $(2, 0)$, $(4, 2)$, और $(6, 4)$ प्लॉट करें, फिर लाल रेखा खींचने के लिए **Connect Points with Red Line** पर क्लिक करें।",
        "ऊपर दिए गए ग्राफ को ध्यान से देखें:\n\n- **नीली रेखा** का हर बिंदु $X + Y = 10$ को संतुष्ट करता है।\n- **लाल रेखा** का हर बिंदु $X - Y = 2$ को संतुष्ट करता है।\n\nदोनों रेखाएँ कहाँ काटती (cross) हैं, यह देखने के लिए बटन पर क्लिक करें!",
        "बिंदु $(6, 4)$ **प्रतिच्छेदन बिंदु (Intersection Point)** है।\n\nचूँकि यह एक ही समय में दोनों रेखाओं पर स्थित है, इसलिए $(6, 4)$ इस समीकरण निकाय का **एकमात्र अद्वितीय हल (Unique Solution)** है!"
    ],
    [
        "हर निकाय के लिए ग्राफ बनाना धीमा हो सकता है। बीजगणित (Algebra) हमें **प्रतिस्थापन (Substitution)** नाम की एक तेज़ विधि देता है।\n\nदो रहस्यमयी बॉक्स की कल्पना करें:\n1. $\\text{Box A} + \\text{Box B} = 10$\n2. $\\text{Box A} = \\text{Box B} + 2$\n\nहमारे दो सुरागों की समीक्षा करने के लिए बटन पर क्लिक करें।",
        "ध्यान दें कि सुराग 2 बताता है कि Box A बिल्कुल $(\\text{Box B} + 2)$ के बराबर है।\n\nइसका मतलब है कि हम पहले समीकरण में Box A को $(\\text{Box B} + 2)$ से बदल सकते हैं!\n\nप्रतिस्थापन (Substitution) करने के लिए बटन पर क्लिक करें।",
        "ऊपर दिए गए नए समीकरण को देखें! हमने 2-चर वाली समस्या को 1-चर वाली समस्या में बदल दिया है:\n$$\n(\\text{Box B} + 2) + \\text{Box B} = 10\n$$\n$$\n2(\\text{Box B}) + 2 = 10\n$$\n\nगणितीय चरणों को देखने के लिए बटन पर क्लिक करें।",
        "अब हम step-by-step Box B का मान निकालते हैं:\n\n1. दोनों तरफ से 2 घटाएं: $2(\\text{Box B}) = 8$\n2. 2 से भाग दें: $\\text{Box B} = 4$\n\nजैसे ही $B = 4$ मिलता है, इसे $A = B + 2$ में रखकर $A = 6$ प्राप्त करें!"
    ],
    [
        "जब समीकरणों में दोनों वैरिएबल्स के गुणांक (coefficients) होते हैं, तो प्रतिस्थापन कठिन हो सकता है। यहीं **विलोपन (Elimination)** काम आता है!\n\nस्क्रीन पर दो संतुलित तराजू देखें:\n$$\n3X + 2Y = 16\n$$\n$$\n3X - 2Y = 8\n$$",
        "क्योंकि दोनों समीकरण बराबर हैं, हम **दोनों समीकरणों को आपस में जोड़ (Add) सकते हैं**!\n\nदेखें क्या होता है जब हम उन्हें कॉलम-दर-कॉलम जोड़ते हैं।",
        "$Y$ वाले पदों पर ध्यान दें:\n$$\n+2Y + (-2Y) = 0\n$$\n\n$Y$ वैरिएबल पूरी तरह गायब हो गया! अब हमारे पास केवल एक साधारण समीकरण बचा:\n$$\n6X = 24\n$$",
        "अब हल पूरा करना आसान है:\n\n1. 6 से भाग दें: $X = 4$\n2. $X = 4$ को $3X + 2Y = 16$ में रखें: $12 + 2Y = 16 \\implies 2Y = 4 \\implies Y = 2$\n\nहमारा अंतिम हल $(4, 2)$ है!"
    ],
    [
        "वास्तविक दुनिया में समीकरणों की प्रणालियाँ कहाँ दिखाई देती हैं? हर जगह!\n\nदो मोबाइल डेटा प्लान में से चुनने की कल्पना करें:\n- **Plan A**: ₹200 फिक्स्ड मासिक शुल्क + ₹10 प्रति GB\n- **Plan B**: ₹50 फिक्स्ड मासिक शुल्क + ₹40 प्रति GB\n\nडेटा उपयोग बदलने और देखने के लिए नीचे दिए गए स्लाइडर को खिसकाएं कि कौन सा प्लान सस्ता है!",
        "आइए दोनों प्लान्स का गणितीय मॉडल बनाएं:\n$$\n\\text{Cost}_A = 200 + 10 \\cdot (\\text{GB})\n$$\n$$\n\\text{Cost}_B = 50 + 40 \\cdot (\\text{GB})\n$$\n\nसमीकरण निकाय बनाने के लिए बटन पर क्लिक करें।",
        "अब दोनों लागत रेखाओं (Cost lines) का ग्राफ बनाते हैं।\n\nजिस बिंदु पर रेखाएं मिलती हैं वह **Tipping Point** (टिपिंग पॉइंट) है—सटीक डेटा मात्रा जहां दोनों प्लान्स की लागत बिल्कुल समान है!\n\nटिपिंग पॉइंट खोजने के लिए स्लाइडर को खिसकाएं।",
        "🎉 **अध्याय पूरा हुआ! (Chapter Mastered!)**\n\nअब आपके पास समीकरणों की प्रणालियों (Systems of Equations) को हल करने के लिए 3 शक्तिशाली उपकरण हैं:\n\n1. **ग्राफ़िकल विधि (Graphical Method)**\n2. **प्रतिस्थापन (Substitution)**\n3. **विलोपन (Elimination)**\n\nआप अगली चुनौती के लिए तैयार हैं!"
    ]
];

async function seed() {
    console.log("Seeding Chapter 6...");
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
        const chapterTitle = c.isHindi ? "समीकरणों की प्रणालियाँ (Systems of Equations)" : "Systems of Equations";
        let chapter = await prisma.chapter.findFirst({ where: { title: chapterTitle, courseId: c.db.id } });
        if (!chapter) {
            chapter = await prisma.chapter.create({ data: { title: chapterTitle, courseId: c.db.id, order: 6 } });
        }

        const lessons = [
            { title: "Why Systems Exist", hiTitle: "निकाय क्यों मौजूद हैं (Why Systems Exist)", configGen: getLesson1Config },
            { title: "Graphical Solution", hiTitle: "ग्राफ़िकल हल (Graphical Solution)", configGen: getLesson2Config },
            { title: "Substitution", hiTitle: "प्रतिस्थापन (Substitution)", configGen: getLesson3Config },
            { title: "Elimination", hiTitle: "विलोपन (Elimination)", configGen: getLesson4Config },
            { title: "Applications", hiTitle: "अनुप्रयोग (Applications)", configGen: getLesson5Config }
        ];

        for (let i = 0; i < lessons.length; i++) {
            const lData = lessons[i];
            const lTitle = c.isHindi ? lData.hiTitle : lData.title;
            let lesson = await prisma.lesson.findFirst({ where: { title: lTitle, chapterId: chapter.id } });
            if (!lesson) {
                lesson = await prisma.lesson.create({ data: { title: lTitle, chapterId: chapter.id, order: i } });
            }

            for (let s = 0; s < 4; s++) {
                const configStr = JSON.stringify(lData.configGen(s, "Auto-seeded generated config"));
                const slideContent = c.isHindi ? slideContentsHi[i][s] : slideContentsEn[i][s];
                
                let slide = await prisma.slide.findFirst({ where: { lessonId: lesson.id, order: s } });
                if (!slide) {
                    await prisma.slide.create({
                        data: {
                            lessonId: lesson.id,
                            order: s,
                            title: c.isHindi ? `स्लाइड ${s}` : `Slide ${s}`,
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
    console.log("Chapter 6 seeded successfully.");
}

seed().catch(e => {
    console.error(e);
    process.exit(1);
}).finally(async () => {
    await prisma.$disconnect();
});

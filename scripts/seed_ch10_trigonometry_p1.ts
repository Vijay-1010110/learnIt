import { execSync } from 'child_process';

async function main() {
    console.log("Seeding all phases of Chapter 10: Trigonometry Basics...");
    
    try {
        console.log("--- Running Phase 1 ---");
        execSync('npx tsx scripts/seed_ch10_trigonometry_p1.ts', { stdio: 'inherit' });
        
        console.log("--- Running Phase 2 ---");
        execSync('npx tsx scripts/seed_ch10_trigonometry_p2.ts', { stdio: 'inherit' });
        
        console.log("--- Running Phase 3 ---");
        execSync('npx tsx scripts/seed_ch10_trigonometry_p3.ts', { stdio: 'inherit' });
        
        console.log("All phases seeded successfully!");
    } catch (e) {
        console.error("Error during seeding:", e);
        process.exit(1);
    }
}

main();function getL1S1Config() {
    return {
        schemaVersion: 2, playgroundType: "SVG_SCENE", requireCompletion: true, viewBox: "0 0 800 480",
        objects: [
            { id: "bg", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: `<rect width="800" height="400" fill="#0f172a" rx="12"/>` } },
            { id: "status_hdr", assetType: "raw_svg", baseX: 400, baseY: 18, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<text x="0" y="0" font-family="sans-serif" font-size="18" font-weight="bold" fill="#60a5fa" text-anchor="middle">Perspective: Where are you standing?</text>` } },
            { id: "scene", assetType: "raw_svg", baseX: 400, baseY: 220, baseScale: 0.68, baseColor: "#fff", customProps: { svgContent: `<g></g>` }, bindings: [
                { property: "customProps.svgContent", expression: "state == 1 ? '<g font-family=\"sans-serif\"><polygon points=\"-100,100 150,100 150,-150\" fill=\"rgba(30, 41, 59, 0.85)\" stroke=\"#475569\" stroke-width=\"3\"/><line x1=\"-100\" y1=\"100\" x2=\"150\" y2=\"-150\" stroke=\"#cbd5e1\" stroke-width=\"8\" stroke-dasharray=\"10 5\"/><text x=\"0\" y=\"0\" font-size=\"16\" fill=\"#cbd5e1\" text-anchor=\"middle\" transform=\"rotate(-45)\">Ladder</text><line x1=\"-100\" y1=\"100\" x2=\"150\" y2=\"100\" stroke=\"#10b981\" stroke-width=\"5\"/><text x=\"25\" y=\"125\" font-size=\"18\" font-weight=\"bold\" fill=\"#34d399\" text-anchor=\"middle\">Ground (Under Feet)</text><line x1=\"150\" y1=\"100\" x2=\"150\" y2=\"-150\" stroke=\"#f43f5e\" stroke-width=\"5\"/><text x=\"175\" y=\"-25\" font-size=\"18\" font-weight=\"bold\" fill=\"#fca5a5\">Wall (In Front)</text><circle cx=\"-120\" cy=\"80\" r=\"20\" fill=\"#f59e0b\"/><text x=\"-120\" y=\"87\" font-size=\"22\" text-anchor=\"middle\">🧍</text></g>' : '<g font-family=\"sans-serif\"><polygon points=\"-100,100 150,100 150,-150\" fill=\"rgba(30, 41, 59, 0.85)\" stroke=\"#475569\" stroke-width=\"3\"/><line x1=\"-100\" y1=\"100\" x2=\"150\" y2=\"-150\" stroke=\"#cbd5e1\" stroke-width=\"8\" stroke-dasharray=\"10 5\"/><text x=\"0\" y=\"0\" font-size=\"16\" fill=\"#cbd5e1\" text-anchor=\"middle\" transform=\"rotate(-45)\">Ladder</text><line x1=\"-100\" y1=\"100\" x2=\"150\" y2=\"100\" stroke=\"#f43f5e\" stroke-width=\"5\"/><text x=\"25\" y=\"125\" font-size=\"18\" font-weight=\"bold\" fill=\"#fca5a5\" text-anchor=\"middle\">Far Ground (In Front)</text><line x1=\"150\" y1=\"100\" x2=\"150\" y2=\"-150\" stroke=\"#10b981\" stroke-width=\"5\"/><text x=\"175\" y=\"-25\" font-size=\"18\" font-weight=\"bold\" fill=\"#34d399\">Wall (Under Feet)</text><circle cx=\"160\" cy=\"-170\" r=\"20\" fill=\"#f59e0b\"/><text x=\"160\" y=\"-163\" font-size=\"22\" text-anchor=\"middle\">🧍</text></g>'" }
            ] }
        ],
        variables: [ { id: "state", value: 1 }, { id: "_completed", value: false } ],
        tools: [
            { id: "b_climb", type: "BUTTON", label: "Change View (Climb Up) 🧗", actionExpr: "state = 2", visibleWhen: "state == 1" },
            { id: "b_top", type: "BUTTON", label: "Reach the Top 📍", actionExpr: "state = 3; _completed = true", visibleWhen: "state == 2" }
        ]
    };
}

function getL1S2Config() {
    return {
        schemaVersion: 2, playgroundType: "SVG_SCENE", requireCompletion: true, viewBox: "0 0 800 480",
        objects: [
            { id: "bg", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: `<rect width="800" height="400" fill="#0f172a" rx="12"/>` } },
            { id: "status_hdr", assetType: "raw_svg", baseX: 400, baseY: 18, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<text x="0" y="0" font-family="sans-serif" font-size="18" font-weight="bold" fill="#60a5fa" text-anchor="middle">Naming the Sides</text>` } },
            { id: "scene", assetType: "raw_svg", baseX: 400, baseY: 220, baseScale: 0.68, baseColor: "#fff", customProps: { svgContent: `<g></g>` }, bindings: [
                { property: "customProps.svgContent", expression: "state == 1 ? '<g font-family=\"sans-serif\"><polygon points=\"-100,100 150,100 150,-150\" fill=\"rgba(30, 41, 59, 0.85)\" stroke=\"#475569\" stroke-width=\"3\"/><rect x=\"120\" y=\"70\" width=\"30\" height=\"30\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"2\"/><line x1=\"-100\" y1=\"100\" x2=\"150\" y2=\"-150\" stroke=\"#38bdf8\" stroke-width=\"8\"/><rect x=\"-120\" y=\"-60\" width=\"120\" height=\"36\" rx=\"8\" fill=\"#0f172a\" stroke=\"#38bdf8\" stroke-width=\"2\"/><text x=\"-60\" y=\"-37\" font-size=\"16\" font-weight=\"bold\" fill=\"#38bdf8\" text-anchor=\"middle\">Hypotenuse</text><circle cx=\"-120\" cy=\"80\" r=\"20\" fill=\"#f59e0b\"/><text x=\"-120\" y=\"87\" font-size=\"22\" text-anchor=\"middle\">🧍</text></g>' : state == 2 ? '<g font-family=\"sans-serif\"><polygon points=\"-100,100 150,100 150,-150\" fill=\"rgba(30, 41, 59, 0.85)\" stroke=\"#475569\" stroke-width=\"3\"/><line x1=\"-100\" y1=\"100\" x2=\"150\" y2=\"-150\" stroke=\"#38bdf8\" stroke-width=\"8\"/><line x1=\"150\" y1=\"100\" x2=\"150\" y2=\"-150\" stroke=\"#f43f5e\" stroke-width=\"8\"/><rect x=\"170\" y=\"-45\" width=\"120\" height=\"36\" rx=\"8\" fill=\"#0f172a\" stroke=\"#f43f5e\" stroke-width=\"2\"/><text x=\"230\" y=\"-22\" font-size=\"16\" font-weight=\"bold\" fill=\"#fca5a5\" text-anchor=\"middle\">Opposite</text><circle cx=\"-120\" cy=\"80\" r=\"20\" fill=\"#f59e0b\"/><text x=\"-120\" y=\"87\" font-size=\"22\" text-anchor=\"middle\">🧍</text></g>' : '<g font-family=\"sans-serif\"><polygon points=\"-100,100 150,100 150,-150\" fill=\"rgba(30, 41, 59, 0.85)\" stroke=\"#475569\" stroke-width=\"3\"/><line x1=\"-100\" y1=\"100\" x2=\"150\" y2=\"-150\" stroke=\"#38bdf8\" stroke-width=\"8\"/><rect x=\"-120\" y=\"-60\" width=\"120\" height=\"36\" rx=\"8\" fill=\"#0f172a\" stroke=\"#38bdf8\" stroke-width=\"2\"/><text x=\"-60\" y=\"-37\" font-size=\"16\" font-weight=\"bold\" fill=\"#38bdf8\" text-anchor=\"middle\">Hypotenuse</text><circle cx=\"-120\" cy=\"80\" r=\"20\" fill=\"#f59e0b\"/><text x=\"-120\" y=\"87\" font-size=\"22\" text-anchor=\"middle\">🧍</text><line x1=\"150\" y1=\"100\" x2=\"150\" y2=\"-150\" stroke=\"#f43f5e\" stroke-width=\"8\"/><rect x=\"170\" y=\"-45\" width=\"120\" height=\"36\" rx=\"8\" fill=\"#0f172a\" stroke=\"#f43f5e\" stroke-width=\"2\"/><text x=\"230\" y=\"-22\" font-size=\"16\" font-weight=\"bold\" fill=\"#fca5a5\" text-anchor=\"middle\">Opposite</text><line x1=\"-100\" y1=\"100\" x2=\"150\" y2=\"100\" stroke=\"#10b981\" stroke-width=\"8\"/><rect x=\"-35\" y=\"120\" width=\"120\" height=\"36\" rx=\"8\" fill=\"#0f172a\" stroke=\"#10b981\" stroke-width=\"2\"/><text x=\"25\" y=\"143\" font-size=\"16\" font-weight=\"bold\" fill=\"#34d399\" text-anchor=\"middle\">Adjacent</text></g>'" }
            ] }
        ],
        variables: [ { id: "state", value: 1 }, { id: "_completed", value: false } ],
        tools: [
            { id: "b_opp", type: "BUTTON", label: "Highlight Opposite 🧱", actionExpr: "state = 2", visibleWhen: "state == 1" },
            { id: "b_adj", type: "BUTTON", label: "Highlight Adjacent 🛣️", actionExpr: "state = 3; _completed = true", visibleWhen: "state == 2" }
        ]
    };
}

function getL2S1Config() {
    return {
        schemaVersion: 2, playgroundType: "SVG_SCENE", requireCompletion: true, viewBox: "0 0 800 480",
        objects: [
            { id: "bg", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: `<rect width="800" height="400" fill="#0f172a" rx="12"/>` } },
            { id: "status_hdr", assetType: "raw_svg", baseX: 400, baseY: 18, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<text x="0" y="0" font-family="sans-serif" font-size="18" font-weight="bold" fill="#60a5fa" text-anchor="middle">Chandigarh Grid Shortcut</text>` } },
            { id: "scene", assetType: "raw_svg", baseX: 400, baseY: 220, baseScale: 0.68, baseColor: "#fff", customProps: { svgContent: `<g></g>` }, bindings: [
                { property: "customProps.svgContent", expression: "state == 1 ? '<g font-family=\"sans-serif\"><line x1=\"-150\" y1=\"100\" x2=\"0\" y2=\"100\" stroke=\"#cbd5e1\" stroke-width=\"6\" stroke-dasharray=\"10 5\"/><line x1=\"0\" y1=\"100\" x2=\"0\" y2=\"-100\" stroke=\"#cbd5e1\" stroke-width=\"6\" stroke-dasharray=\"10 5\"/><circle cx=\"-150\" cy=\"100\" r=\"8\" fill=\"#38bdf8\"/><text x=\"-150\" y=\"125\" font-size=\"16\" font-weight=\"bold\" fill=\"#38bdf8\" text-anchor=\"middle\">Start</text><circle cx=\"0\" cy=\"-100\" r=\"8\" fill=\"#f43f5e\"/><text x=\"0\" y=\"-115\" font-size=\"16\" font-weight=\"bold\" fill=\"#fca5a5\" text-anchor=\"middle\">Friend&apos;s House</text><text x=\"-75\" y=\"125\" font-size=\"16\" fill=\"#cbd5e1\" text-anchor=\"middle\">3 Blocks East</text><text x=\"15\" y=\"0\" font-size=\"16\" fill=\"#cbd5e1\">4 Blocks North</text></g>' : state == 2 ? '<g font-family=\"sans-serif\"><line x1=\"-150\" y1=\"100\" x2=\"0\" y2=\"100\" stroke=\"#cbd5e1\" stroke-width=\"6\" stroke-dasharray=\"10 5\"/><line x1=\"0\" y1=\"100\" x2=\"0\" y2=\"-100\" stroke=\"#cbd5e1\" stroke-width=\"6\" stroke-dasharray=\"10 5\"/><line x1=\"-150\" y1=\"100\" x2=\"0\" y2=\"-100\" stroke=\"#f59e0b\" stroke-width=\"6\"/><circle cx=\"-150\" cy=\"100\" r=\"8\" fill=\"#38bdf8\"/><text x=\"-150\" y=\"125\" font-size=\"16\" font-weight=\"bold\" fill=\"#38bdf8\" text-anchor=\"middle\">Start</text><circle cx=\"0\" cy=\"-100\" r=\"8\" fill=\"#f43f5e\"/><text x=\"0\" y=\"-115\" font-size=\"16\" font-weight=\"bold\" fill=\"#fca5a5\" text-anchor=\"middle\">Friend&apos;s House</text><text x=\"-90\" y=\"-10\" font-size=\"18\" font-weight=\"bold\" fill=\"#f59e0b\" text-anchor=\"middle\" transform=\"rotate(-53, -90, -10)\">Direct Shortcut</text></g>' : '<g font-family=\"sans-serif\"><line x1=\"-150\" y1=\"100\" x2=\"0\" y2=\"100\" stroke=\"#10b981\" stroke-width=\"6\"/><line x1=\"0\" y1=\"100\" x2=\"0\" y2=\"-100\" stroke=\"#f43f5e\" stroke-width=\"6\"/><line x1=\"-150\" y1=\"100\" x2=\"0\" y2=\"-100\" stroke=\"#f59e0b\" stroke-width=\"6\"/><circle cx=\"-150\" cy=\"100\" r=\"8\" fill=\"#38bdf8\"/><circle cx=\"0\" cy=\"-100\" r=\"8\" fill=\"#f43f5e\"/><g transform=\"translate(-150, 110)\"><rect x=\"0\" y=\"0\" width=\"150\" height=\"150\" fill=\"rgba(16, 185, 129, 0.2)\" stroke=\"#10b981\" stroke-width=\"2\"/><line x1=\"50\" y1=\"0\" x2=\"50\" y2=\"150\" stroke=\"#10b981\" stroke-width=\"1\"/><line x1=\"100\" y1=\"0\" x2=\"100\" y2=\"150\" stroke=\"#10b981\" stroke-width=\"1\"/><line x1=\"0\" y1=\"50\" x2=\"150\" y2=\"50\" stroke=\"#10b981\" stroke-width=\"1\"/><line x1=\"0\" y1=\"100\" x2=\"150\" y2=\"100\" stroke=\"#10b981\" stroke-width=\"1\"/></g><g transform=\"translate(10, -100)\"><rect x=\"0\" y=\"0\" width=\"200\" height=\"200\" fill=\"rgba(244, 63, 94, 0.2)\" stroke=\"#f43f5e\" stroke-width=\"2\"/><line x1=\"50\" y1=\"0\" x2=\"50\" y2=\"200\" stroke=\"#f43f5e\" stroke-width=\"1\"/><line x1=\"100\" y1=\"0\" x2=\"100\" y2=\"200\" stroke=\"#f43f5e\" stroke-width=\"1\"/><line x1=\"150\" y1=\"0\" x2=\"150\" y2=\"200\" stroke=\"#f43f5e\" stroke-width=\"1\"/><line x1=\"0\" y1=\"50\" x2=\"200\" y2=\"50\" stroke=\"#f43f5e\" stroke-width=\"1\"/><line x1=\"0\" y1=\"100\" x2=\"200\" y2=\"100\" stroke=\"#f43f5e\" stroke-width=\"1\"/><line x1=\"0\" y1=\"150\" x2=\"200\" y2=\"150\" stroke=\"#f43f5e\" stroke-width=\"1\"/></g><g transform=\"translate(-150, 100) rotate(-53)\"><rect x=\"0\" y=\"-250\" width=\"250\" height=\"250\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"3\" stroke-dasharray=\"6 4\"/></g></g>'" }
            ] }
        ],
        variables: [ { id: "state", value: 1 }, { id: "_completed", value: false } ],
        tools: [
            { id: "b_diag", type: "BUTTON", label: "Take Diagonal Shortcut 🦅", actionExpr: "state = 2", visibleWhen: "state == 1" },
            { id: "b_sq", type: "BUTTON", label: "Build Squares 🟩", actionExpr: "state = 3; _completed = true", visibleWhen: "state == 2" }
        ]
    };
}

function getL2S2Config() {
    return {
        schemaVersion: 2, playgroundType: "SVG_SCENE", requireCompletion: true, viewBox: "0 0 800 480",
        objects: [
            { id: "bg", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: `<rect width="800" height="400" fill="#0f172a" rx="12"/>` } },
            { id: "status_hdr", assetType: "raw_svg", baseX: 400, baseY: 18, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<text x="0" y="0" font-family="sans-serif" font-size="18" font-weight="bold" fill="#60a5fa" text-anchor="middle">Physical Tile Packing Proof</text>` } },
            { id: "scene", assetType: "raw_svg", baseX: 400, baseY: 220, baseScale: 0.68, baseColor: "#fff", customProps: { svgContent: `<g></g>` }, bindings: [
                { property: "customProps.svgContent", expression: "state == 1 ? '<g font-family=\"sans-serif\"><line x1=\"-150\" y1=\"100\" x2=\"0\" y2=\"100\" stroke=\"#10b981\" stroke-width=\"6\"/><line x1=\"0\" y1=\"100\" x2=\"0\" y2=\"-100\" stroke=\"#f43f5e\" stroke-width=\"6\"/><line x1=\"-150\" y1=\"100\" x2=\"0\" y2=\"-100\" stroke=\"#f59e0b\" stroke-width=\"6\"/><g transform=\"translate(-150, 110)\"><rect x=\"0\" y=\"0\" width=\"150\" height=\"150\" fill=\"rgba(16, 185, 129, 0.4)\" stroke=\"#10b981\" stroke-width=\"2\"/><line x1=\"50\" y1=\"0\" x2=\"50\" y2=\"150\" stroke=\"#10b981\" stroke-width=\"1\"/><line x1=\"100\" y1=\"0\" x2=\"100\" y2=\"150\" stroke=\"#10b981\" stroke-width=\"1\"/><line x1=\"0\" y1=\"50\" x2=\"150\" y2=\"50\" stroke=\"#10b981\" stroke-width=\"1\"/><line x1=\"0\" y1=\"100\" x2=\"150\" y2=\"100\" stroke=\"#10b981\" stroke-width=\"1\"/></g><g transform=\"translate(10, -100)\"><rect x=\"0\" y=\"0\" width=\"200\" height=\"200\" fill=\"rgba(244, 63, 94, 0.4)\" stroke=\"#f43f5e\" stroke-width=\"2\"/><line x1=\"50\" y1=\"0\" x2=\"50\" y2=\"200\" stroke=\"#f43f5e\" stroke-width=\"1\"/><line x1=\"100\" y1=\"0\" x2=\"100\" y2=\"200\" stroke=\"#f43f5e\" stroke-width=\"1\"/><line x1=\"150\" y1=\"0\" x2=\"150\" y2=\"200\" stroke=\"#f43f5e\" stroke-width=\"1\"/><line x1=\"0\" y1=\"50\" x2=\"200\" y2=\"50\" stroke=\"#f43f5e\" stroke-width=\"1\"/><line x1=\"0\" y1=\"100\" x2=\"200\" y2=\"100\" stroke=\"#f43f5e\" stroke-width=\"1\"/><line x1=\"0\" y1=\"150\" x2=\"200\" y2=\"150\" stroke=\"#f43f5e\" stroke-width=\"1\"/></g><g transform=\"translate(-150, 100) rotate(-53)\"><rect x=\"0\" y=\"-250\" width=\"250\" height=\"250\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"3\" stroke-dasharray=\"6 4\"/></g></g>' : state == 2 ? '<g font-family=\"sans-serif\"><line x1=\"-150\" y1=\"100\" x2=\"0\" y2=\"100\" stroke=\"#10b981\" stroke-width=\"6\"/> <line x1=\"0\" y1=\"100\" x2=\"0\" y2=\"-100\" stroke=\"#f43f5e\" stroke-width=\"6\"/> <line x1=\"-150\" y1=\"100\" x2=\"0\" y2=\"-100\" stroke=\"#f59e0b\" stroke-width=\"6\"/> <g transform=\"translate(-150, 100) rotate(-53)\"><rect x=\"0\" y=\"-250\" width=\"250\" height=\"250\" fill=\"rgba(245, 158, 11, 0.4)\" stroke=\"#f59e0b\" stroke-width=\"2\"/><line x1=\"50\" y1=\"0\" x2=\"50\" y2=\"-250\" stroke=\"#f59e0b\" stroke-width=\"1\"/><line x1=\"100\" y1=\"0\" x2=\"100\" y2=\"-250\" stroke=\"#f59e0b\" stroke-width=\"1\"/><line x1=\"150\" y1=\"0\" x2=\"150\" y2=\"-250\" stroke=\"#f59e0b\" stroke-width=\"1\"/><line x1=\"200\" y1=\"0\" x2=\"200\" y2=\"-250\" stroke=\"#f59e0b\" stroke-width=\"1\"/><line x1=\"0\" y1=\"-50\" x2=\"250\" y2=\"-50\" stroke=\"#f59e0b\" stroke-width=\"1\"/><line x1=\"0\" y1=\"-100\" x2=\"250\" y2=\"-100\" stroke=\"#f59e0b\" stroke-width=\"1\"/><line x1=\"0\" y1=\"-150\" x2=\"250\" y2=\"-150\" stroke=\"#f59e0b\" stroke-width=\"1\"/><line x1=\"0\" y1=\"-200\" x2=\"250\" y2=\"-200\" stroke=\"#f59e0b\" stroke-width=\"1\"/></g></g>' : state == 3 ? '<g font-family=\"sans-serif\"><line x1=\"-150\" y1=\"100\" x2=\"0\" y2=\"100\" stroke=\"#10b981\" stroke-width=\"6\"/><text x=\"-75\" y=\"125\" font-size=\"24\" font-weight=\"bold\" fill=\"#34d399\" text-anchor=\"middle\">a</text><line x1=\"0\" y1=\"100\" x2=\"0\" y2=\"-100\" stroke=\"#f43f5e\" stroke-width=\"6\"/><text x=\"20\" y=\"0\" font-size=\"24\" font-weight=\"bold\" fill=\"#fca5a5\" text-anchor=\"middle\">b</text><line x1=\"-150\" y1=\"100\" x2=\"0\" y2=\"-100\" stroke=\"#f59e0b\" stroke-width=\"6\"/><text x=\"-85\" y=\"-10\" font-size=\"24\" font-weight=\"bold\" fill=\"#fcd34d\" text-anchor=\"middle\" transform=\"rotate(-53, -85, -10)\">c</text></g>' : '<g font-family=\"sans-serif\"><line x1=\"-150\" y1=\"100\" x2=\"0\" y2=\"100\" stroke=\"#10b981\" stroke-width=\"6\"/><text x=\"-75\" y=\"125\" font-size=\"24\" font-weight=\"bold\" fill=\"#34d399\" text-anchor=\"middle\">a</text><line x1=\"0\" y1=\"100\" x2=\"0\" y2=\"-100\" stroke=\"#f43f5e\" stroke-width=\"6\"/><text x=\"20\" y=\"0\" font-size=\"24\" font-weight=\"bold\" fill=\"#fca5a5\" text-anchor=\"middle\">b</text><line x1=\"-150\" y1=\"100\" x2=\"0\" y2=\"-100\" stroke=\"#f59e0b\" stroke-width=\"6\"/><text x=\"-85\" y=\"-10\" font-size=\"24\" font-weight=\"bold\" fill=\"#fcd34d\" text-anchor=\"middle\" transform=\"rotate(-53, -85, -10)\">c</text><rect x=\"-170\" y=\"140\" width=\"200\" height=\"50\" rx=\"8\" fill=\"#1e293b\" stroke=\"#f59e0b\" stroke-width=\"2\"/><text x=\"-70\" y=\"172\" font-size=\"24\" font-weight=\"bold\" text-anchor=\"middle\"><tspan fill=\"#34d399\">a²</tspan><tspan fill=\"#cbd5e1\"> + </tspan><tspan fill=\"#fca5a5\">b²</tspan><tspan fill=\"#cbd5e1\"> = </tspan><tspan fill=\"#fcd34d\">c²</tspan></text></g>'" }
            ] }
        ],
        variables: [ { id: "state", value: 1 }, { id: "_completed", value: false } ],
        tools: [
            { id: "b_mov", type: "BUTTON", label: "Move Tiles 🧩", actionExpr: "state = 2", visibleWhen: "state == 1" },
            { id: "b_name", type: "BUTTON", label: "Name Sides a, b, c 📝", actionExpr: "state = 3", visibleWhen: "state == 2" },
            { id: "b_eq", type: "BUTTON", label: "Reveal Formula 🏆", actionExpr: "state = 4; _completed = true", visibleWhen: "state == 3" }
        ]
    };
}

function getL3S1Config() {
    return {
        schemaVersion: 2, playgroundType: "SVG_SCENE", requireCompletion: true, viewBox: "0 0 800 480",
        objects: [
            { id: "bg", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: `<rect width="800" height="400" fill="#0f172a" rx="12"/>` } },
            { id: "status_hdr", assetType: "raw_svg", baseX: 400, baseY: 18, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<text x="0" y="0" font-family="sans-serif" font-size="18" font-weight="bold" fill="#60a5fa" text-anchor="middle">Delhi Metro Ramp: The Locked Ratio</text>` } },
            { id: "scene", assetType: "raw_svg", baseX: 400, baseY: 240, baseScale: 0.68, baseColor: "#fff", customProps: { svgContent: `<g></g>` }, bindings: [
                { property: "customProps.svgContent", expression: "state == 1 ? '<g font-family=\"sans-serif\"><line x1=\"-200\" y1=\"0\" x2=\"200\" y2=\"0\" stroke=\"#cbd5e1\" stroke-width=\"4\"/><polygon points=\"-100,0 73.2,0 73.2,-100\" fill=\"rgba(56, 189, 248, 0.2)\" stroke=\"#38bdf8\" stroke-width=\"3\"/><line x1=\"73.2\" y1=\"0\" x2=\"73.2\" y2=\"-100\" stroke=\"#f43f5e\" stroke-width=\"5\"/><text x=\"100\" y=\"-45\" font-size=\"18\" font-weight=\"bold\" fill=\"#fca5a5\">Height = 1m</text><line x1=\"-100\" y1=\"0\" x2=\"73.2\" y2=\"-100\" stroke=\"#f59e0b\" stroke-width=\"5\"/><text x=\"-50\" y=\"-60\" font-size=\"18\" font-weight=\"bold\" fill=\"#f59e0b\">Ramp = 2m</text><text x=\"-115\" y=\"-5\" font-size=\"24\" text-anchor=\"middle\">🧑‍🦽</text></g>' : state == 2 ? '<g font-family=\"sans-serif\"><line x1=\"-200\" y1=\"0\" x2=\"200\" y2=\"0\" stroke=\"#cbd5e1\" stroke-width=\"4\"/><polygon points=\"-100,0 73.2,0 73.2,-100\" fill=\"rgba(56, 189, 248, 0.1)\" stroke=\"#38bdf8\" stroke-width=\"3\" stroke-dasharray=\"4 4\"/><polygon points=\"-100,0 246.4,0 246.4,-200\" fill=\"rgba(56, 189, 248, 0.3)\" stroke=\"#38bdf8\" stroke-width=\"3\"/><line x1=\"246.4\" y1=\"0\" x2=\"246.4\" y2=\"-200\" stroke=\"#f43f5e\" stroke-width=\"5\"/><text x=\"260\" y=\"-95\" font-size=\"18\" font-weight=\"bold\" fill=\"#fca5a5\">Height = ?</text><line x1=\"-100\" y1=\"0\" x2=\"246.4\" y2=\"-200\" stroke=\"#f59e0b\" stroke-width=\"5\"/><text x=\"20\" y=\"-110\" font-size=\"18\" font-weight=\"bold\" fill=\"#f59e0b\">Ramp = ?</text><text x=\"-115\" y=\"-5\" font-size=\"24\" text-anchor=\"middle\">🧑‍🦽</text></g>' : '<g font-family=\"sans-serif\"><line x1=\"-200\" y1=\"0\" x2=\"300\" y2=\"0\" stroke=\"#cbd5e1\" stroke-width=\"4\"/><polygon points=\"-100,0 246.4,0 246.4,-200\" fill=\"rgba(56, 189, 248, 0.3)\" stroke=\"#38bdf8\" stroke-width=\"3\"/><line x1=\"246.4\" y1=\"0\" x2=\"246.4\" y2=\"-200\" stroke=\"#f43f5e\" stroke-width=\"5\"/><text x=\"260\" y=\"-95\" font-size=\"18\" font-weight=\"bold\" fill=\"#fca5a5\">Height = 2m</text><line x1=\"-100\" y1=\"0\" x2=\"246.4\" y2=\"-200\" stroke=\"#f59e0b\" stroke-width=\"5\"/><text x=\"20\" y=\"-110\" font-size=\"18\" font-weight=\"bold\" fill=\"#f59e0b\">Ramp = 4m</text><text x=\"-115\" y=\"-5\" font-size=\"24\" text-anchor=\"middle\">🧑‍🦽</text><rect x=\"-80\" y=\"-180\" width=\"200\" height=\"50\" rx=\"8\" fill=\"#1e293b\" stroke=\"#38bdf8\" stroke-width=\"2\"/><text x=\"20\" y=\"-148\" font-size=\"20\" font-weight=\"bold\" text-anchor=\"middle\"><tspan fill=\"#cbd5e1\">Ratio: </tspan><tspan fill=\"#fca5a5\">2</tspan><tspan fill=\"#cbd5e1\"> / </tspan><tspan fill=\"#f59e0b\">4</tspan><tspan fill=\"#cbd5e1\"> = </tspan><tspan fill=\"#38bdf8\">1/2</tspan></text></g>'" }
            ] }
        ],
        variables: [ { id: "state", value: 1 }, { id: "_completed", value: false } ],
        tools: [
            { id: "b_ext", type: "BUTTON", label: "Extend Ramp 📈", actionExpr: "state = 2", visibleWhen: "state == 1" },
            { id: "b_rev", type: "BUTTON", label: "Reveal New Measurements 📏", actionExpr: "state = 3; _completed = true", visibleWhen: "state == 2" }
        ]
    };
}

function getL3S2Config() {
    return {
        schemaVersion: 2, playgroundType: "SVG_SCENE", requireCompletion: true, viewBox: "0 0 800 480",
        objects: [
            { id: "bg", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: `<rect width="800" height="400" fill="#0f172a" rx="12"/>` } },
            { id: "status_hdr", assetType: "raw_svg", baseX: 400, baseY: 18, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<text x="0" y="0" font-family="sans-serif" font-size="18" font-weight="bold" fill="#60a5fa" text-anchor="middle">The Sine Ratio is Locked by the Angle</text>` } },
            { id: "scene", assetType: "raw_svg", baseX: 400, baseY: 280, baseScale: 1, baseColor: "#fff", customProps: { svgContent: `<g></g>` }, bindings: [
                { property: "customProps.svgContent", expression: "state == 1 ? '<g font-family=\"sans-serif\"><line x1=\"-250\" y1=\"0\" x2=\"200\" y2=\"0\" stroke=\"#cbd5e1\" stroke-width=\"4\"/><polygon points=\"-200,0 -113.4,0 -113.4,-50\" fill=\"rgba(56, 189, 248, 0.2)\" stroke=\"#38bdf8\" stroke-width=\"2\"/><polygon points=\"-200,0 -26.8,0 -26.8,-100\" fill=\"rgba(56, 189, 248, 0.15)\" stroke=\"#38bdf8\" stroke-width=\"2\"/><polygon points=\"-200,0 59.8,0 59.8,-150\" fill=\"rgba(56, 189, 248, 0.1)\" stroke=\"#38bdf8\" stroke-width=\"2\"/><line x1=\"-200\" y1=\"0\" x2=\"59.8\" y2=\"-150\" stroke=\"#f59e0b\" stroke-width=\"3\"/></g>' : state == 2 ? '<g font-family=\"sans-serif\"><line x1=\"-250\" y1=\"0\" x2=\"200\" y2=\"0\" stroke=\"#cbd5e1\" stroke-width=\"4\"/><polygon points=\"-200,0 -113.4,0 -113.4,-50\" fill=\"rgba(56, 189, 248, 0.2)\" stroke=\"#38bdf8\" stroke-width=\"2\"/><polygon points=\"-200,0 -26.8,0 -26.8,-100\" fill=\"rgba(56, 189, 248, 0.15)\" stroke=\"#38bdf8\" stroke-width=\"2\"/><polygon points=\"-200,0 59.8,0 59.8,-150\" fill=\"rgba(56, 189, 248, 0.1)\" stroke=\"#38bdf8\" stroke-width=\"2\"/><line x1=\"-200\" y1=\"0\" x2=\"59.8\" y2=\"-150\" stroke=\"#f59e0b\" stroke-width=\"5\"/><text x=\"-80\" y=\"-90\" font-size=\"18\" font-weight=\"bold\" fill=\"#f59e0b\" transform=\"rotate(-30, -80, -90)\">Hypotenuse</text><line x1=\"59.8\" y1=\"0\" x2=\"59.8\" y2=\"-150\" stroke=\"#f43f5e\" stroke-width=\"5\"/><text x=\"75\" y=\"-65\" font-size=\"18\" font-weight=\"bold\" fill=\"#fca5a5\">Opposite</text></g>' : '<g font-family=\"sans-serif\"><line x1=\"-250\" y1=\"0\" x2=\"200\" y2=\"0\" stroke=\"#cbd5e1\" stroke-width=\"4\"/><polygon points=\"-200,0 -113.4,0 -113.4,-50\" fill=\"rgba(56, 189, 248, 0.2)\" stroke=\"#38bdf8\" stroke-width=\"2\"/><line x1=\"-113.4\" y1=\"0\" x2=\"-113.4\" y2=\"-50\" stroke=\"#f43f5e\" stroke-width=\"2\"/><text x=\"-100\" y=\"-20\" font-size=\"14\" fill=\"#fca5a5\">1</text><polygon points=\"-200,0 -26.8,0 -26.8,-100\" fill=\"rgba(56, 189, 248, 0.15)\" stroke=\"#38bdf8\" stroke-width=\"2\"/><line x1=\"-26.8\" y1=\"0\" x2=\"-26.8\" y2=\"-100\" stroke=\"#f43f5e\" stroke-width=\"3\"/><text x=\"-10\" y=\"-45\" font-size=\"14\" fill=\"#fca5a5\">2</text><polygon points=\"-200,0 59.8,0 59.8,-150\" fill=\"rgba(56, 189, 248, 0.1)\" stroke=\"#38bdf8\" stroke-width=\"2\"/><line x1=\"59.8\" y1=\"0\" x2=\"59.8\" y2=\"-150\" stroke=\"#f43f5e\" stroke-width=\"4\"/><text x=\"70\" y=\"-70\" font-size=\"14\" fill=\"#fca5a5\">3</text><line x1=\"-200\" y1=\"0\" x2=\"59.8\" y2=\"-150\" stroke=\"#f59e0b\" stroke-width=\"3\"/><rect x=\"-180\" y=\"-250\" width=\"280\" height=\"80\" rx=\"8\" fill=\"#1e293b\" stroke=\"#38bdf8\" stroke-width=\"2\"/><text x=\"-40\" y=\"-220\" font-size=\"20\" font-weight=\"bold\" text-anchor=\"middle\"><tspan fill=\"#38bdf8\">Sine = </tspan><tspan fill=\"#fca5a5\">Opposite</tspan><tspan fill=\"#cbd5e1\"> / </tspan><tspan fill=\"#f59e0b\">Hypotenuse</tspan></text><text x=\"-40\" y=\"-185\" font-size=\"20\" font-weight=\"bold\" text-anchor=\"middle\"><tspan fill=\"#cbd5e1\">1/2 | 2/4 = 1/2 | 3/6 = 1/2</tspan></text></g>'" }
            ] }
        ],
        variables: [ { id: "state", value: 1 }, { id: "_completed", value: false } ],
        tools: [
            { id: "b_lbl", type: "BUTTON", label: "Label Sides 🏷️", actionExpr: "state = 2", visibleWhen: "state == 1" },
            { id: "b_frac", type: "BUTTON", label: "Calculate Sine Ratios 🧮", actionExpr: "state = 3; _completed = true", visibleWhen: "state == 2" }
        ]
    };
}


const slideContentsEn = [
    // Lesson 1
    [
        "Have you ever looked at a ladder leaning against a wall? Imagine standing on the ground, getting ready to climb. The wall is right in front of you.\n\nBut what happens if you climb the ladder and stand at the top? Click the **'Change View'** button to climb up.\n\nThe ladder hasn't moved, but your perspective has! The wall that was right in front of you is now beneath your feet.\n\nIn a right-angled triangle, the names of the sides change based entirely on where you are standing.",
        "Let us define our terms carefully. The ladder itself is the longest side of our triangle. It never changes, no matter where you stand. We call this fixed side the **Hypotenuse**.\n\nIf you are standing at the bottom corner, the wall far away from you is called the **Opposite side**. Click **'Highlight Opposite'** to see it.\n\nThe ground that you are standing directly on, right next to your feet, is called the **Adjacent side**. \"Adjacent\" simply means \"next to\"."
    ],
    // Lesson 2
    [
        "Imagine you are walking through the grid-like streets of Chandigarh. You need to walk 3 blocks East and 4 blocks North to reach your friend's house.\n\nWhat if you could fly like a bird? You could take a direct diagonal shortcut. How long would that shortcut be?\n\nTo solve this, let us build physical square tiles on each path. Click **'Build Squares'** to see the areas.",
        "If we take the tiles from the East path and the tiles from the North path, will they fit into the shortcut's square? Click **'Move Tiles'** to find out.\n\nThey fit perfectly! The total number of tiles on the two straight paths equals the number of tiles on the diagonal path.\n\nLet us name our paths. Let the East distance be the variable 'a'. Let the North distance be 'b'. Let the diagonal shortcut be 'c'.\n\nSince the area of a square is the side multiplied by itself, the square on path 'a' is 'a' squared. The square on path 'b' is 'b' squared. This gives us the famous rule of Pythagoras!\n\n$$\na^2 + b^2 = c^2\n$$"
    ],
    // Lesson 3
    [
        "Have you noticed the wheelchair access ramps at Delhi Metro stations? They all have a specific, gentle tilt.\n\nIf a ramp needs to reach a height of 1 meter, it might need to be 2 meters long. But what if it needs to reach a height of 2 meters? Click **'Extend Ramp'** to see.\n\nTo keep the exact same steepness, the ramp must grow to 4 meters long! Notice a pattern? For this specific tilt, the height is always exactly half the length of the ramp.",
        "This relationship is not a coincidence. Whenever you lock the angle of a triangle, the ratio between its sides is permanently locked, no matter how huge the triangle grows!\n\nIn mathematics, we call the height the Opposite side, and the ramp itself the Hypotenuse.\n\nThe ratio of the Opposite side divided by the Hypotenuse has a special name. We call it **Sine**. For our gentle metro ramp, the Sine is always 0.5!"
    ]
];

const slideContentsHi = [
    // Lesson 1
    [
        "क्या आपने कभी दीवार के सहारे रखी सीढ़ी को देखा है? कल्पना करें कि आप ज़मीन पर खड़े हैं, चढ़ने के लिए तैयार हैं। दीवार ठीक आपके सामने है।\n\nलेकिन क्या होगा यदि आप सीढ़ी पर चढ़ें और सबसे ऊपर खड़े हो जाएँ? ऊपर चढ़ने के लिए **'Change View'** बटन पर क्लिक करें।\n\nसीढ़ी अपनी जगह से नहीं हिली है, लेकिन आपका नज़रिया (perspective) बदल गया है! जो दीवार ठीक आपके सामने थी, वह अब आपके पैरों के नीचे है।\n\nएक समकोण त्रिभुज (Right-angled triangle) में, भुजाओं के नाम पूरी तरह से इस बात पर निर्भर करते हैं कि आप कहाँ खड़े हैं।",
        "आइए अपने शब्दों को ध्यान से समझें। सीढ़ी हमारे त्रिभुज की सबसे लंबी भुजा है। यह कभी नहीं बदलती, चाहे आप कहीं भी खड़े हों। हम इस निश्चित भुजा को **कर्ण (Hypotenuse)** कहते हैं।\n\nयदि आप नीचे के कोने पर खड़े हैं, तो आपसे दूर वाली दीवार को **सम्मुख भुजा (Opposite side)** कहा जाता है। इसे देखने के लिए **'Highlight Opposite'** पर क्लिक करें।\n\nवह ज़मीन जिस पर आप सीधे खड़े हैं, ठीक आपके पैरों के पास, उसे **संलग्न भुजा (Adjacent side)** कहा जाता है। \"Adjacent\" का मतलब बस \"बगल में\" होता है।"
    ],
    // Lesson 2
    [
        "कल्पना करें कि आप चंडीगढ़ की ग्रिड जैसी सड़कों पर चल रहे हैं। अपने दोस्त के घर पहुँचने के लिए आपको 3 ब्लॉक पूर्व (East) और 4 ब्लॉक उत्तर (North) चलना होगा।\n\nक्या हो अगर आप एक पक्षी की तरह उड़ सकें? आप एक सीधा तिरछा (diagonal) शॉर्टकट ले सकते हैं। वह शॉर्टकट कितना लंबा होगा?\n\nइसे हल करने के लिए, आइए हर रास्ते पर असली वर्गाकार टाइलें (square tiles) लगाएं। क्षेत्रफल देखने के लिए **'Build Squares'** पर क्लिक करें।",
        "यदि हम पूर्व वाले रास्ते और उत्तर वाले रास्ते से टाइलें लें, तो क्या वे शॉर्टकट के वर्ग (square) में फिट होंगी? पता लगाने के लिए **'Move Tiles'** पर क्लिक करें।\n\nवे बिल्कुल फिट होती हैं! दो सीधे रास्तों पर टाइलों की कुल संख्या, तिरछे रास्ते पर टाइलों की संख्या के बराबर है।\n\nआइए अपने रास्तों का नामकरण करें। मान लें कि पूर्व की दूरी 'a' है। उत्तर की दूरी 'b' है। तिरछे शॉर्टकट को 'c' मान लें।\n\nचूंकि किसी वर्ग का क्षेत्रफल उसकी भुजा को उसी से गुणा करने पर मिलता है, रास्ते 'a' का वर्ग 'a' स्क्वायर्ड है। रास्ते 'b' का वर्ग 'b' स्क्वायर्ड है। यह हमें पाइथागोरस (Pythagoras) का मशहूर नियम देता है!\n\n$$\na^2 + b^2 = c^2\n$$"
    ],
    // Lesson 3
    [
        "क्या आपने कभी दिल्ली मेट्रो स्टेशनों पर व्हीलचेयर रैंप देखे हैं? उन सभी का एक खास, हल्का ढलान (tilt) होता है।\n\nअगर किसी रैंप को 1 मीटर की ऊंचाई तक पहुंचना है, तो उसे 2 मीटर लंबा होना पड़ सकता है। लेकिन क्या होगा अगर उसे 2 मीटर की ऊंचाई तक पहुंचना हो? देखने के लिए **'Extend Ramp'** पर क्लिक करें।\n\nठीक वही ढलान बनाए रखने के लिए, रैंप को 4 मीटर लंबा होना ही चाहिए! कोई पैटर्न दिखा? इस खास ढलान के लिए, ऊंचाई हमेशा रैंप की लंबाई की ठीक आधी होती है।",
        "यह कोई संयोग (coincidence) नहीं है। जब भी आप किसी त्रिभुज का कोण लॉक कर देते हैं, तो उसकी भुजाओं का अनुपात (ratio) हमेशा के लिए लॉक हो जाता है, चाहे त्रिभुज कितना भी बड़ा क्यों न हो जाए!\n\nगणित में, हम ऊंचाई को सम्मुख भुजा (Opposite) और खुद रैंप को कर्ण (Hypotenuse) कहते हैं।\n\nOpposite भुजा को Hypotenuse से भाग देने पर मिलने वाले अनुपात का एक खास नाम है। हम इसे **साइन (Sine)** कहते हैं। हमारे हल्के मेट्रो रैंप के लिए, Sine हमेशा 0.5 होता है!"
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

    const lessonsData = [
        { title: "Perspective & Naming of Triangles", hiTitle: "दृष्टिकोण और त्रिभुजों का नामकरण", configs: [getL1S1Config, getL1S2Config] },
        { title: "Physical Proof of Pythagoras", hiTitle: "पाइथागोरस का भौतिक प्रमाण", configs: [getL2S1Config, getL2S2Config] },
        { title: "The Secret Constant — The Sine Ratio", hiTitle: "रहस्यमयी स्थिरांक — साइन अनुपात", configs: [getL3S1Config, getL3S2Config] }
    ];

    for (const { db, isHindi } of courses) {
        let ch = await prisma.chapter.findFirst({ where: { courseId: db.id, order: 10 } });
        if (!ch) {
            ch = await prisma.chapter.create({
                data: {
                    courseId: db.id,
                    title: isHindi ? "अध्याय 10: त्रिकोणमिति मूल बातें" : "Chapter 10: Trigonometry Basics",
                    description: isHindi ? "त्रिभुजों और तरंगों का अध्ययन" : "The study of triangles and waves",
                    order: 10
                }
            });
        }

        const slideContents = isHindi ? slideContentsHi : slideContentsEn;

        for (let i = 0; i < lessonsData.length; i++) {
            const lessonData = lessonsData[i];
            let lesson = await prisma.lesson.findFirst({ where: { chapterId: ch.id, order: i + 1 } });
            if (!lesson) {
                lesson = await prisma.lesson.create({
                    data: {
                        chapterId: ch.id,
                        title: isHindi ? lessonData.hiTitle : lessonData.title,
                        order: i + 1
                    }
                });
            } else {
                await prisma.lesson.update({
                    where: { id: lesson.id },
                    data: { title: isHindi ? lessonData.hiTitle : lessonData.title }
                });
            }

            for (let j = 0; j < lessonData.configs.length; j++) {
                const configStr = JSON.stringify(lessonData.configs[j]());
                const markdown = slideContents[i][j];

                let slide = await prisma.slide.findFirst({ where: { lessonId: lesson.id, order: j + 1 } });
                if (!slide) {
                    await prisma.slide.create({
                        data: {
                            lessonId: lesson.id,
                            order: j + 1,
                            title: j === 0 ? (isHindi ? lessonData.hiTitle : lessonData.title) : `${isHindi ? lessonData.hiTitle : lessonData.title} (Part ${j + 1})`,
                            content: markdown,
                            sandboxConfigJson: configStr
                        }
                    });
                } else {
                    await prisma.slide.update({
                        where: { id: slide.id },
                        data: {
                            title: j === 0 ? (isHindi ? lessonData.hiTitle : lessonData.title) : `${isHindi ? lessonData.hiTitle : lessonData.title} (Part ${j + 1})`,
                            content: markdown,
                            sandboxConfigJson: configStr
                        }
                    });
                }
            }
            
            // Delete extra slides if any
            await prisma.slide.deleteMany({
                where: { lessonId: lesson.id, order: { gt: lessonData.configs.length } }
            });
        }
        
        // Delete extra lessons if any
        await prisma.lesson.deleteMany({
            where: { chapterId: ch.id, order: { gt: lessonsData.length } }
        });
    }

    console.log("Chapter 10: Trigonometry Basics Phase 1 seeded successfully.");
}

seed().catch(console.error).finally(() => prisma.$disconnect());

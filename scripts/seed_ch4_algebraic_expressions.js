"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
var client_1 = require("@prisma/client");
var fs = require("fs");
var prisma = new client_1.PrismaClient();
function parseContent(content) {
    var lessons = [];
    var lessonBlocks = content.split('## Lesson ').slice(1);
    for (var _i = 0, lessonBlocks_1 = lessonBlocks; _i < lessonBlocks_1.length; _i++) {
        var block = lessonBlocks_1[_i];
        var lines = block.split('\n');
        var titleMatch = lines[0].match(/^\d+:\s*(.+)/);
        var title = titleMatch ? titleMatch[1].trim() : lines[0].trim();
        var slides = [];
        var slideBlocks = block.split('### Slide ').slice(1);
        for (var _a = 0, slideBlocks_1 = slideBlocks; _a < slideBlocks_1.length; _a++) {
            var slideBlock = slideBlocks_1[_a];
            var slideLines = slideBlock.split('\n');
            var slideTitle = slideLines[0].trim().replace(/^\d+:\s*/, '');
            var visualMatch = slideBlock.match(/> 🎬 \*\*VISUAL DIRECTION:\*\*\n> ([\s\S]*?)\n\n/) || slideBlock.match(/> 🎬 \*\*VISUAL DIRECTION:\*\*\n> ([\s\S]*?)$/);
            var visualText = visualMatch ? visualMatch[1].trim() : '';
            var hiStart = slideBlock.indexOf('*(HI:');
            var hiEnd = slideBlock.indexOf(')*\n**');
            var contentEn = slideBlock;
            var contentHi = "";
            if (hiStart !== -1) {
                var hiStartEndLine = slideBlock.indexOf('\n', hiStart);
                var firstVisual = slideBlock.indexOf('> 🎬');
                if (firstVisual > hiStart)
                    firstVisual = -1;
                contentEn = slideBlock.substring(slideLines[0].length, firstVisual !== -1 ? firstVisual : hiStart).trim();
                var secondVisual = slideBlock.indexOf('> 🎬', hiStart);
                var endIdx = secondVisual !== -1 ? secondVisual : slideBlock.length;
                contentHi = slideBlock.substring(hiStartEndLine + 1, endIdx).trim();
            }
            else {
                var firstVisual = slideBlock.indexOf('> 🎬');
                contentEn = slideBlock.substring(slideLines[0].length, firstVisual !== -1 ? firstVisual : undefined).trim();
            }
            // DO NOT append HTML comments anymore, they render as text in React Markdown.
            // We will save visualText in the JSON sandboxConfig.
            slides.push({
                title: slideTitle,
                content: contentEn,
                contentHi: contentHi,
                visual: visualText
            });
        }
        lessons.push({ title: title, slides: slides });
    }
    return lessons;
}
function formatText(text) {
    return text
        .split('\n')
        .map(function (line) { return line.trim(); })
        .filter(function (line) { return line.length > 0; })
        .join('\n\n');
}
function getPlaceholderConfig(text, visualText) {
    return {
        schemaVersion: 3,
        playgroundType: "BAKED_ANIMATION",
        layout: { width: "100%", height: "400px" },
        assetUrl: "/assets/images/placeholder.svg",
        assetType: "svg",
        _developerNotes: visualText
    };
}
function getStaticSvgConfig(svgPath, visualText) {
    return {
        schemaVersion: 2,
        playgroundType: "SVG_SCENE",
        layout: { width: "100%", height: "400px" },
        viewBox: "0 0 800 400",
        objects: [
            {
                id: "static_svg_".concat(Date.now()),
                assetType: "custom_svg",
                assetUrl: svgPath,
                baseScale: 1,
                baseX: 0,
                baseY: 0,
            }
        ],
        _developerNotes: visualText
    };
}
function getLesson1Config(slideIndex, visualText) {
    if (slideIndex === 0) {
        // Intro to expression: x box + 3 units
        return {
            schemaVersion: 2,
            playgroundType: "SVG_SCENE",
            viewBox: "0 0 800 400",
            objects: [
                {
                    id: "x_box", assetType: "raw_svg", baseX: 300, baseY: 150, baseScale: 1, baseColor: "#3B82F6",
                    customProps: { svgContent: "<rect width=\"100\" height=\"100\" rx=\"10\" fill=\"rgba(59, 130, 246, 0.2)\" stroke=\"#3B82F6\" stroke-width=\"4\"/><text x=\"50\" y=\"60\" font-family=\"monospace\" font-size=\"32\" font-weight=\"bold\" fill=\"#3B82F6\" text-anchor=\"middle\">x</text>" }
                },
                {
                    id: "unit_1", assetType: "raw_svg", baseX: 450, baseY: 180, baseScale: 1, baseColor: "#10B981",
                    customProps: { svgContent: "<rect width=\"40\" height=\"40\" rx=\"5\" fill=\"rgba(16, 185, 129, 0.2)\" stroke=\"#10B981\" stroke-width=\"3\"/>" }
                },
                {
                    id: "unit_2", assetType: "raw_svg", baseX: 510, baseY: 180, baseScale: 1, baseColor: "#10B981",
                    customProps: { svgContent: "<rect width=\"40\" height=\"40\" rx=\"5\" fill=\"rgba(16, 185, 129, 0.2)\" stroke=\"#10B981\" stroke-width=\"3\"/>" }
                },
                {
                    id: "unit_3", assetType: "raw_svg", baseX: 570, baseY: 180, baseScale: 1, baseColor: "#10B981",
                    customProps: { svgContent: "<rect width=\"40\" height=\"40\" rx=\"5\" fill=\"rgba(16, 185, 129, 0.2)\" stroke=\"#10B981\" stroke-width=\"3\"/>" }
                },
                {
                    id: "equation", assetType: "raw_svg", baseX: 400, baseY: 320, baseScale: 1, baseColor: "#ffffff",
                    customProps: { svgContent: "<text x=\"0\" y=\"0\" font-family=\"monospace\" font-size=\"40\" font-weight=\"bold\" fill=\"#ffffff\" text-anchor=\"middle\">x + 3</text>" }
                }
            ],
            _developerNotes: visualText
        };
    }
    if (slideIndex === 1 || slideIndex === 2) {
        // 2x + 3x = 5x (Scrubbable Animation)
        return {
            schemaVersion: 2,
            playgroundType: "SVG_SCENE",
            viewBox: "0 0 800 400",
            objects: [
                // Left Group (2x)
                {
                    id: "left_group", assetType: "raw_svg", baseX: 200, baseY: 150, baseScale: 1, baseColor: "#EF4444",
                    customProps: { svgContent: "\n                      <rect x=\"0\" y=\"0\" width=\"60\" height=\"100\" rx=\"5\" fill=\"rgba(239, 68, 68, 0.2)\" stroke=\"#EF4444\" stroke-width=\"3\"/>\n                      <rect x=\"80\" y=\"0\" width=\"60\" height=\"100\" rx=\"5\" fill=\"rgba(239, 68, 68, 0.2)\" stroke=\"#EF4444\" stroke-width=\"3\"/>\n                  " },
                    bindings: [{ property: "x", expression: "(t * 100)" }]
                },
                // Right Group (3x)
                {
                    id: "right_group", assetType: "raw_svg", baseX: 450, baseY: 150, baseScale: 1, baseColor: "#EF4444",
                    customProps: { svgContent: "\n                      <rect x=\"0\" y=\"0\" width=\"60\" height=\"100\" rx=\"5\" fill=\"rgba(239, 68, 68, 0.2)\" stroke=\"#EF4444\" stroke-width=\"3\"/>\n                      <rect x=\"80\" y=\"0\" width=\"60\" height=\"100\" rx=\"5\" fill=\"rgba(239, 68, 68, 0.2)\" stroke=\"#EF4444\" stroke-width=\"3\"/>\n                      <rect x=\"160\" y=\"0\" width=\"60\" height=\"100\" rx=\"5\" fill=\"rgba(239, 68, 68, 0.2)\" stroke=\"#EF4444\" stroke-width=\"3\"/>\n                  " },
                    bindings: [{ property: "x", expression: "-(t * 90)" }]
                },
                // Equations
                {
                    id: "eq_split", assetType: "raw_svg", baseX: 400, baseY: 320, baseScale: 1, baseColor: "#ffffff",
                    customProps: { svgContent: "<text x=\"0\" y=\"0\" font-family=\"monospace\" font-size=\"40\" font-weight=\"bold\" fill=\"#E2E8F0\" text-anchor=\"middle\">2x + 3x</text>" },
                    bindings: [{ property: "opacity", expression: "1 - t" }]
                },
                {
                    id: "eq_combined", assetType: "raw_svg", baseX: 400, baseY: 320, baseScale: 1, baseColor: "#ffffff",
                    customProps: { svgContent: "<text x=\"0\" y=\"0\" font-family=\"monospace\" font-size=\"40\" font-weight=\"bold\" fill=\"#10B981\" text-anchor=\"middle\">5x</text>" },
                    bindings: [{ property: "opacity", expression: "t" }]
                }
            ],
            variables: [{ id: "t", value: 0, min: 0, max: 1 }],
            tools: [{ id: "scrubber", type: "SLIDER", label: "Combine Like Terms", targetVariableId: "t" }],
            _developerNotes: visualText
        };
    }
    if (slideIndex === 3) {
        // 3x + 2y (Non-like terms)
        return {
            schemaVersion: 2,
            playgroundType: "SVG_SCENE",
            viewBox: "0 0 800 400",
            objects: [
                // Left Group (3x - Red Rectangles)
                {
                    id: "left_group", assetType: "raw_svg", baseX: 150, baseY: 150, baseScale: 1, baseColor: "#EF4444",
                    customProps: { svgContent: "\n                      <rect x=\"0\" y=\"0\" width=\"60\" height=\"100\" rx=\"5\" fill=\"rgba(239, 68, 68, 0.2)\" stroke=\"#EF4444\" stroke-width=\"3\"/>\n                      <rect x=\"80\" y=\"0\" width=\"60\" height=\"100\" rx=\"5\" fill=\"rgba(239, 68, 68, 0.2)\" stroke=\"#EF4444\" stroke-width=\"3\"/>\n                      <rect x=\"160\" y=\"0\" width=\"60\" height=\"100\" rx=\"5\" fill=\"rgba(239, 68, 68, 0.2)\" stroke=\"#EF4444\" stroke-width=\"3\"/>\n                  " },
                    bindings: [{ property: "x", expression: "t * 80" }]
                },
                // Right Group (2y - Blue Squares)
                {
                    id: "right_group", assetType: "raw_svg", baseX: 500, baseY: 150, baseScale: 1, baseColor: "#3B82F6",
                    customProps: { svgContent: "\n                      <rect x=\"0\" y=\"20\" width=\"60\" height=\"60\" rx=\"5\" fill=\"rgba(59, 130, 246, 0.2)\" stroke=\"#3B82F6\" stroke-width=\"3\"/>\n                      <rect x=\"80\" y=\"20\" width=\"60\" height=\"60\" rx=\"5\" fill=\"rgba(59, 130, 246, 0.2)\" stroke=\"#3B82F6\" stroke-width=\"3\"/>\n                  " },
                    bindings: [{ property: "x", expression: "-(t * 80)" }]
                },
                // Warning Icon on Collision
                {
                    id: "warning", assetType: "raw_svg", baseX: 410, baseY: 200, baseScale: 1, baseColor: "#FBBF24",
                    customProps: { svgContent: "<text x=\"0\" y=\"0\" font-size=\"40\" text-anchor=\"middle\">\u274C</text>" },
                    bindings: [{ property: "opacity", expression: "(t > 0.9) * 1 + (t <= 0.9) * 0" }, { property: "scale", expression: "(t > 0.9) * 1.5 + (t <= 0.9) * 0" }]
                },
                {
                    id: "eq", assetType: "raw_svg", baseX: 400, baseY: 320, baseScale: 1, baseColor: "#ffffff",
                    customProps: { svgContent: "<text x=\"0\" y=\"0\" font-family=\"monospace\" font-size=\"40\" font-weight=\"bold\" fill=\"#E2E8F0\" text-anchor=\"middle\">3x + 2y</text>" }
                }
            ],
            variables: [{ id: "t", value: 0, min: 0, max: 1 }],
            tools: [{ id: "scrubber", type: "SLIDER", label: "Attempt to Combine", targetVariableId: "t" }],
            _developerNotes: visualText
        };
    }
    return getPlaceholderConfig("", visualText);
}
function getLesson2Config(slideIndex, visualText) {
    // Lesson 2: 3(r + 4) -> 3r + 12
    // 3 groups, each with 1 red rect and 4 green squares.
    var groups = [0, 1, 2].map(function (i) {
        var baseY = 50 + (i * 100);
        return "\n      <g transform=\"translate(0, ".concat(baseY, ")\">\n          <rect x=\"0\" y=\"0\" width=\"300\" height=\"80\" rx=\"10\" fill=\"none\" stroke=\"#475569\" stroke-width=\"2\" stroke-dasharray=\"5,5\" class=\"box\" />\n          <rect x=\"20\" y=\"10\" width=\"60\" height=\"60\" rx=\"5\" fill=\"rgba(239, 68, 68, 0.2)\" stroke=\"#EF4444\" stroke-width=\"3\" class=\"rect_r\" />\n          <rect x=\"120\" y=\"20\" width=\"40\" height=\"40\" rx=\"5\" fill=\"rgba(16, 185, 129, 0.2)\" stroke=\"#10B981\" stroke-width=\"3\" class=\"rect_u\" />\n          <rect x=\"170\" y=\"20\" width=\"40\" height=\"40\" rx=\"5\" fill=\"rgba(16, 185, 129, 0.2)\" stroke=\"#10B981\" stroke-width=\"3\" class=\"rect_u\" />\n          <rect x=\"220\" y=\"20\" width=\"40\" height=\"40\" rx=\"5\" fill=\"rgba(16, 185, 129, 0.2)\" stroke=\"#10B981\" stroke-width=\"3\" class=\"rect_u\" />\n          <rect x=\"270\" y=\"20\" width=\"40\" height=\"40\" rx=\"5\" fill=\"rgba(16, 185, 129, 0.2)\" stroke=\"#10B981\" stroke-width=\"3\" class=\"rect_u\" />\n      </g>");
    }).join('');
    return {
        schemaVersion: 2,
        playgroundType: "SVG_SCENE",
        viewBox: "0 0 800 400",
        objects: [
            {
                id: "grouped_view", assetType: "raw_svg", baseX: 250, baseY: 0, baseScale: 1, baseColor: "#ffffff",
                customProps: { svgContent: groups },
                bindings: [{ property: "opacity", expression: "1 - t" }]
            },
            {
                id: "expanded_view", assetType: "raw_svg", baseX: 150, baseY: 100, baseScale: 1, baseColor: "#ffffff",
                customProps: { svgContent: "\n                  <rect x=\"0\" y=\"0\" width=\"60\" height=\"60\" rx=\"5\" fill=\"rgba(239, 68, 68, 0.2)\" stroke=\"#EF4444\" stroke-width=\"3\" />\n                  <rect x=\"70\" y=\"0\" width=\"60\" height=\"60\" rx=\"5\" fill=\"rgba(239, 68, 68, 0.2)\" stroke=\"#EF4444\" stroke-width=\"3\" />\n                  <rect x=\"140\" y=\"0\" width=\"60\" height=\"60\" rx=\"5\" fill=\"rgba(239, 68, 68, 0.2)\" stroke=\"#EF4444\" stroke-width=\"3\" />\n                  \n                  <g transform=\"translate(250, 0)\">\n                      ".concat(Array.from({ length: 12 }).map(function (_, i) { return "<rect x=\"".concat((i % 4) * 50, "\" y=\"").concat(Math.floor(i / 4) * 50, "\" width=\"40\" height=\"40\" rx=\"5\" fill=\"rgba(16, 185, 129, 0.2)\" stroke=\"#10B981\" stroke-width=\"3\" />"); }).join(''), "\n                  </g>\n              ") },
                bindings: [{ property: "opacity", expression: "t" }]
            },
            {
                id: "equation", assetType: "raw_svg", baseX: 400, baseY: 350, baseScale: 1, baseColor: "#ffffff",
                customProps: { svgContent: "\n                  <text x=\"0\" y=\"0\" font-family=\"monospace\" font-size=\"40\" font-weight=\"bold\" text-anchor=\"middle\">\n                      <tspan fill=\"#E2E8F0\">3(r + 4)</tspan>\n                      <tspan fill=\"#475569\"> = </tspan>\n                      <tspan fill=\"#10B981\">3r + 12</tspan>\n                  </text>\n              " }
            }
        ],
        variables: [{ id: "t", value: slideIndex === 2 ? 1 : 0, min: 0, max: 1 }],
        tools: slideIndex > 0 ? [{ id: "scrubber", type: "SLIDER", label: "Expand Expression", targetVariableId: "t" }] : [],
        _developerNotes: visualText
    };
}
function getLesson3Config(slideIndex, visualText) {
    // Lesson 3: Factoring 6x + 12 -> 6(x + 2)
    var expandedPile = "\n      <g transform=\"translate(150, 100)\">\n          ".concat(Array.from({ length: 6 }).map(function (_, i) { return "<polygon points=\"".concat((i % 3) * 60 + 30, ",0 ").concat((i % 3) * 60, ",50 ").concat((i % 3) * 60 + 60, ",50\" fill=\"rgba(245, 158, 11, 0.2)\" stroke=\"#F59E0B\" stroke-width=\"3\" transform=\"translate(0, ").concat(Math.floor(i / 3) * 60, ")\" />"); }).join(''), "\n          ").concat(Array.from({ length: 12 }).map(function (_, i) { return "<rect x=\"".concat((i % 4) * 50 + 220, "\" y=\"").concat(Math.floor(i / 4) * 50, "\" width=\"40\" height=\"40\" rx=\"5\" fill=\"rgba(16, 185, 129, 0.2)\" stroke=\"#10B981\" stroke-width=\"3\" />"); }).join(''), "\n      </g>");
    var factoredGroups = Array.from({ length: 6 }).map(function (_, i) { return "\n      <g transform=\"translate(".concat(100 + (i % 3) * 200, ", ").concat(100 + Math.floor(i / 3) * 100, ")\">\n          <rect x=\"-10\" y=\"-10\" width=\"160\" height=\"70\" rx=\"10\" fill=\"none\" stroke=\"#475569\" stroke-width=\"2\" stroke-dasharray=\"5,5\" />\n          <polygon points=\"25,0 0,40 50,40\" fill=\"rgba(245, 158, 11, 0.2)\" stroke=\"#F59E0B\" stroke-width=\"3\" />\n          <rect x=\"70\" y=\"0\" width=\"30\" height=\"30\" rx=\"5\" fill=\"rgba(16, 185, 129, 0.2)\" stroke=\"#10B981\" stroke-width=\"3\" />\n          <rect x=\"110\" y=\"0\" width=\"30\" height=\"30\" rx=\"5\" fill=\"rgba(16, 185, 129, 0.2)\" stroke=\"#10B981\" stroke-width=\"3\" />\n      </g>\n  "); }).join('');
    return {
        schemaVersion: 2,
        playgroundType: "SVG_SCENE",
        viewBox: "0 0 800 400",
        objects: [
            {
                id: "expanded_pile", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#ffffff",
                customProps: { svgContent: expandedPile },
                bindings: [{ property: "opacity", expression: "1 - t" }]
            },
            {
                id: "factored_groups", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#ffffff",
                customProps: { svgContent: factoredGroups },
                bindings: [{ property: "opacity", expression: "t" }]
            },
            {
                id: "equation", assetType: "raw_svg", baseX: 400, baseY: 350, baseScale: 1, baseColor: "#ffffff",
                customProps: { svgContent: "\n                  <text x=\"0\" y=\"0\" font-family=\"monospace\" font-size=\"40\" font-weight=\"bold\" text-anchor=\"middle\">\n                      <tspan fill=\"#E2E8F0\">6x + 12</tspan>\n                      <tspan fill=\"#475569\"> = </tspan>\n                      <tspan fill=\"#F59E0B\">6</tspan>\n                      <tspan fill=\"#E2E8F0\">(x + 2)</tspan>\n                  </text>\n              " }
            }
        ],
        variables: [{ id: "t", value: slideIndex === 2 ? 1 : 0, min: 0, max: 1 }],
        tools: slideIndex > 0 ? [{ id: "scrubber", type: "SLIDER", label: "Factor out GCF", targetVariableId: "t" }] : [],
        _developerNotes: visualText
    };
}
function getLesson4Config(slideIndex, visualText) {
    if (slideIndex === 0) {
        // Intro to Blocks
        return {
            schemaVersion: 2,
            playgroundType: "SVG_SCENE",
            viewBox: "0 0 800 400",
            objects: [
                { id: "x2", assetType: "raw_svg", baseX: 200, baseY: 150, baseScale: 1, baseColor: "#3B82F6", customProps: { svgContent: "<rect width=\"120\" height=\"120\" fill=\"rgba(59,130,246,0.2)\" stroke=\"#3B82F6\" stroke-width=\"4\"/><text x=\"60\" y=\"70\" font-family=\"monospace\" font-size=\"32\" fill=\"#3B82F6\" text-anchor=\"middle\">x\u00B2</text>" } },
                { id: "x", assetType: "raw_svg", baseX: 400, baseY: 150, baseScale: 1, baseColor: "#10B981", customProps: { svgContent: "<rect width=\"40\" height=\"120\" fill=\"rgba(16,185,129,0.2)\" stroke=\"#10B981\" stroke-width=\"4\"/><text x=\"20\" y=\"70\" font-family=\"monospace\" font-size=\"28\" fill=\"#10B981\" text-anchor=\"middle\">x</text>" } },
                { id: "1", assetType: "raw_svg", baseX: 550, baseY: 230, baseScale: 1, baseColor: "#FBBF24", customProps: { svgContent: "<rect width=\"40\" height=\"40\" fill=\"rgba(251,191,36,0.2)\" stroke=\"#FBBF24\" stroke-width=\"4\"/><text x=\"20\" y=\"28\" font-family=\"monospace\" font-size=\"24\" fill=\"#FBBF24\" text-anchor=\"middle\">1</text>" } }
            ],
            _developerNotes: visualText
        };
    }
    if (slideIndex === 1) {
        // Adding: (x^2 + 2x) + (2x^2 + x) = 3x^2 + 3x
        return {
            schemaVersion: 2,
            playgroundType: "SVG_SCENE",
            viewBox: "0 0 800 400",
            objects: [
                { id: "group1", assetType: "raw_svg", baseX: 100, baseY: 150, baseScale: 1, baseColor: "#ffffff", customProps: { svgContent: "\n                  <rect x=\"0\" y=\"0\" width=\"100\" height=\"100\" fill=\"rgba(59,130,246,0.2)\" stroke=\"#3B82F6\" stroke-width=\"3\"/>\n                  <rect x=\"110\" y=\"0\" width=\"30\" height=\"100\" fill=\"rgba(16,185,129,0.2)\" stroke=\"#10B981\" stroke-width=\"3\"/>\n                  <rect x=\"150\" y=\"0\" width=\"30\" height=\"100\" fill=\"rgba(16,185,129,0.2)\" stroke=\"#10B981\" stroke-width=\"3\"/>\n              " }, bindings: [{ property: "x", expression: "t * 50" }] },
                { id: "group2", assetType: "raw_svg", baseX: 450, baseY: 150, baseScale: 1, baseColor: "#ffffff", customProps: { svgContent: "\n                  <rect x=\"0\" y=\"0\" width=\"100\" height=\"100\" fill=\"rgba(59,130,246,0.2)\" stroke=\"#3B82F6\" stroke-width=\"3\"/>\n                  <rect x=\"110\" y=\"0\" width=\"100\" height=\"100\" fill=\"rgba(59,130,246,0.2)\" stroke=\"#3B82F6\" stroke-width=\"3\"/>\n                  <rect x=\"220\" y=\"0\" width=\"30\" height=\"100\" fill=\"rgba(16,185,129,0.2)\" stroke=\"#10B981\" stroke-width=\"3\"/>\n              " }, bindings: [{ property: "x", expression: "-(t * 150)" }] },
                { id: "eq1", assetType: "raw_svg", baseX: 400, baseY: 320, baseScale: 1, baseColor: "#ffffff", customProps: { svgContent: "<text x=\"0\" y=\"0\" font-family=\"monospace\" font-size=\"32\" fill=\"#E2E8F0\" text-anchor=\"middle\">(x\u00B2 + 2x) + (2x\u00B2 + x)</text>" }, bindings: [{ property: "opacity", expression: "1 - t" }] },
                { id: "eq2", assetType: "raw_svg", baseX: 400, baseY: 320, baseScale: 1, baseColor: "#ffffff", customProps: { svgContent: "<text x=\"0\" y=\"0\" font-family=\"monospace\" font-size=\"32\" font-weight=\"bold\" fill=\"#10B981\" text-anchor=\"middle\">3x\u00B2 + 3x</text>" }, bindings: [{ property: "opacity", expression: "t" }] }
            ],
            variables: [{ id: "t", value: 0, min: 0, max: 1 }],
            tools: [{ id: "scrubber", type: "SLIDER", label: "Add Polynomials", targetVariableId: "t" }],
            _developerNotes: visualText
        };
    }
    if (slideIndex === 2) {
        // Subtracting (Annihilation): (3x^2 + 2x) - (x^2 + x) = 2x^2 + x
        return {
            schemaVersion: 2,
            playgroundType: "SVG_SCENE",
            viewBox: "0 0 800 400",
            objects: [
                // Positive Blocks (Left)
                { id: "pos_blocks", assetType: "raw_svg", baseX: 100, baseY: 150, baseScale: 1, baseColor: "#ffffff", customProps: { svgContent: "\n                  <rect x=\"0\" y=\"0\" width=\"100\" height=\"100\" fill=\"rgba(59,130,246,0.2)\" stroke=\"#3B82F6\" stroke-width=\"3\"/>\n                  <rect x=\"110\" y=\"0\" width=\"100\" height=\"100\" fill=\"rgba(59,130,246,0.2)\" stroke=\"#3B82F6\" stroke-width=\"3\"/>\n                  <rect x=\"220\" y=\"0\" width=\"100\" height=\"100\" fill=\"rgba(59,130,246,0.2)\" stroke=\"#3B82F6\" stroke-width=\"3\"/>\n                  <rect x=\"330\" y=\"0\" width=\"30\" height=\"100\" fill=\"rgba(16,185,129,0.2)\" stroke=\"#10B981\" stroke-width=\"3\"/>\n                  <rect x=\"370\" y=\"0\" width=\"30\" height=\"100\" fill=\"rgba(16,185,129,0.2)\" stroke=\"#10B981\" stroke-width=\"3\"/>\n              " } },
                // Negative Blocks (Right) - Slide left and annihilate (opacity drops)
                { id: "neg_blocks", assetType: "raw_svg", baseX: 500, baseY: 150, baseScale: 1, baseColor: "#ffffff", customProps: { svgContent: "\n                  <rect x=\"0\" y=\"0\" width=\"100\" height=\"100\" fill=\"rgba(239,68,68,0.2)\" stroke=\"#EF4444\" stroke-width=\"3\" stroke-dasharray=\"4,4\"/>\n                  <rect x=\"110\" y=\"0\" width=\"30\" height=\"100\" fill=\"rgba(239,68,68,0.2)\" stroke=\"#EF4444\" stroke-width=\"3\" stroke-dasharray=\"4,4\"/>\n              " }, bindings: [{ property: "x", expression: "-(t * 170)" }, { property: "opacity", expression: "1 - (t > 0.8 ? (t-0.8)*5 : 0)" }] },
                // The positive blocks that get annihilated
                { id: "annihilated_pos", assetType: "raw_svg", baseX: 320, baseY: 150, baseScale: 1, baseColor: "#ffffff", customProps: { svgContent: "\n                  <rect x=\"0\" y=\"0\" width=\"100\" height=\"100\" fill=\"rgba(59,130,246,0.5)\" stroke=\"#3B82F6\" stroke-width=\"0\"/>\n                  <rect x=\"110\" y=\"0\" width=\"30\" height=\"100\" fill=\"rgba(16,185,129,0.5)\" stroke=\"#10B981\" stroke-width=\"0\"/>\n              " }, bindings: [{ property: "opacity", expression: "1 - (t > 0.8 ? (t-0.8)*5 : 0)" }] },
                { id: "eq1", assetType: "raw_svg", baseX: 400, baseY: 320, baseScale: 1, baseColor: "#ffffff", customProps: { svgContent: "<text x=\"0\" y=\"0\" font-family=\"monospace\" font-size=\"32\" fill=\"#E2E8F0\" text-anchor=\"middle\">(3x\u00B2 + 2x) - (x\u00B2 + x)</text>" }, bindings: [{ property: "opacity", expression: "1 - t" }] },
                { id: "eq2", assetType: "raw_svg", baseX: 400, baseY: 320, baseScale: 1, baseColor: "#ffffff", customProps: { svgContent: "<text x=\"0\" y=\"0\" font-family=\"monospace\" font-size=\"32\" font-weight=\"bold\" fill=\"#10B981\" text-anchor=\"middle\">2x\u00B2 + x</text>" }, bindings: [{ property: "opacity", expression: "t" }] }
            ],
            variables: [{ id: "t", value: 0, min: 0, max: 1 }],
            tools: [{ id: "scrubber", type: "SLIDER", label: "Annihilate (Subtract)", targetVariableId: "t" }],
            _developerNotes: visualText
        };
    }
    if (slideIndex === 3) {
        // Intro to FOIL Area Model
        return {
            schemaVersion: 2,
            playgroundType: "SVG_SCENE",
            viewBox: "0 0 800 400",
            objects: [
                { id: "grid_bg", assetType: "custom_svg", assetUrl: "/assets/images/ch4_algebra/ch4_l4_s4_area_model.svg", baseScale: 1, baseX: 0, baseY: 0 }
            ],
            _developerNotes: visualText
        };
    }
    if (slideIndex === 4) {
        // Interactive FOIL Grid
        return {
            schemaVersion: 2,
            playgroundType: "SVG_SCENE",
            requireCompletion: true,
            layout: { width: "100%", height: "400px" },
            viewBox: "0 0 800 400",
            variables: [
                { id: "v1", value: "" },
                { id: "v2", value: "" },
                { id: "v3", value: "" },
                { id: "v4", value: "" },
                { id: "submit_v", value: 0 }
            ],
            tools: [
                { id: "btn_check", type: "BUTTON", label: "Check Answer", actionExpr: "submit_v = 1" }
            ],
            objects: [
                {
                    id: "grid_bg",
                    assetType: "custom_svg",
                    assetUrl: "/assets/images/ch4_algebra/ch4_l4_s4_area_model.svg",
                    baseScale: 1, baseX: 0, baseY: 0, baseColor: "#ffffff", bindings: []
                },
                {
                    id: "x2_quad",
                    assetType: "custom_svg",
                    baseX: 250, baseY: 100, baseScale: 1, baseColor: "#3B82F6",
                    customProps: { svgPath: "M 0 0 H 180 V 120 H 0 Z" },
                    bindings: [{ property: "opacity", expression: "v1 == 1 ? 1 : 0" }]
                },
                {
                    id: "x_quad1",
                    assetType: "custom_svg",
                    baseX: 430, baseY: 100, baseScale: 1, baseColor: "#10B981",
                    customProps: { svgPath: "M 0 0 H 120 V 120 H 0 Z" },
                    bindings: [{ property: "opacity", expression: "v2 == 1 ? 1 : 0" }]
                },
                {
                    id: "x_quad2",
                    assetType: "custom_svg",
                    baseX: 250, baseY: 220, baseScale: 1, baseColor: "#10B981",
                    customProps: { svgPath: "M 0 0 H 180 V 120 H 0 Z" },
                    bindings: [{ property: "opacity", expression: "v3 == 2 ? 1 : 0" }]
                },
                {
                    id: "num_quad",
                    assetType: "custom_svg",
                    baseX: 430, baseY: 220, baseScale: 1, baseColor: "#FBBF24",
                    customProps: { svgPath: "M 0 0 H 120 V 120 H 0 Z" },
                    bindings: [{ property: "opacity", expression: "v4 == 2 ? 1 : 0" }]
                },
                {
                    id: "input_v1",
                    assetType: "text_input",
                    baseX: 310, baseY: 140, baseScale: 1,
                    customProps: { targetVariableId: "v1", submitVariableId: "submit_v", correctValue: 1, width: 60, height: 40, fontSize: 24, isNumeric: true }
                },
                {
                    id: "input_v2",
                    assetType: "text_input",
                    baseX: 460, baseY: 140, baseScale: 1,
                    customProps: { targetVariableId: "v2", submitVariableId: "submit_v", correctValue: 1, width: 60, height: 40, fontSize: 24, isNumeric: true }
                },
                {
                    id: "input_v3",
                    assetType: "text_input",
                    baseX: 310, baseY: 260, baseScale: 1,
                    customProps: { targetVariableId: "v3", submitVariableId: "submit_v", correctValue: 2, width: 60, height: 40, fontSize: 24, isNumeric: true }
                },
                {
                    id: "input_v4",
                    assetType: "text_input",
                    baseX: 460, baseY: 260, baseScale: 1,
                    customProps: { targetVariableId: "v4", submitVariableId: "submit_v", correctValue: 2, width: 60, height: 40, fontSize: 24, isNumeric: true }
                }
            ],
            _developerNotes: visualText
        };
    }
    return getPlaceholderConfig("", visualText);
}
function getLesson5Config(slideIndex, visualText) {
    if (slideIndex === 0)
        return getStaticSvgConfig('/assets/images/ch4_algebra/ch4_l5_s1_rational_expr.svg', visualText);
    if (slideIndex === 1) {
        // Interactive Danger Zone 2D_MATH
        // The user explicitly requested a visual that matches the text.
        // Text: "If we look at the expression 10 / (x - 2)... If x is 2, the bottom becomes 2 - 2 = 0... x is absolutely restricted from being 2."
        // Visual Direction: "Show the expression 10 / (x - 2). The denominator x - 2 turns red and a warning symbol appears. A thought bubble shows x - 2 = 0, revealing that x != 2."
        var balls = Array.from({ length: 10 }).map(function (_, i) {
            var dExpr = "(round(x_val) - 2)";
            var safeD = "((".concat(dExpr, " == 0) * 1 + (").concat(dExpr, " != 0) * ").concat(dExpr, ")");
            var localIdx = "floor(".concat(i, " / ").concat(safeD, ")");
            var groupId = "(".concat(i, " % ").concat(safeD, ")");
            var safeX = "(".concat(localIdx, " * 35) - ((10 / ").concat(safeD, " - 1) * 35 / 2)");
            var safeY = "(".concat(groupId, " * 50) - ((").concat(safeD, " - 1) * 50 / 2) + 60");
            return {
                id: "ball_".concat(i),
                assetType: "ball",
                baseX: 0,
                baseY: 20,
                baseScale: 1.5,
                baseColor: "#EF4444",
                bindings: [
                    { property: "x", expression: safeX },
                    { property: "y", expression: safeY },
                    { property: "opacity", expression: "(x_val == 2) * 0 + (x_val != 2) * 1" }
                ]
            };
        });
        return {
            schemaVersion: 2,
            playgroundType: "SVG_SCENE",
            viewBox: "-200 -150 400 300",
            objects: __spreadArray([
                {
                    id: "expression_text",
                    assetType: "raw_svg",
                    baseX: 0, baseY: -100, baseScale: 1, baseColor: "#ffffff",
                    customProps: {
                        svgContent: "\n                          <text x=\"0\" y=\"-20\" font-family=\"monospace\" font-size=\"32\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#ffffff\">10 (Objects)</text>\n                          <line x1=\"-120\" y1=\"0\" x2=\"120\" y2=\"0\" stroke=\"#ffffff\" stroke-width=\"3\" stroke-linecap=\"round\" />\n                          <text x=\"0\" y=\"30\" font-family=\"monospace\" font-size=\"32\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#ffffff\">x - 2 (Groups)</text>\n                      "
                    },
                    bindings: [{ property: "opacity", expression: "(x_val == 2) * 0 + (x_val != 2) * 1" }]
                },
                {
                    id: "expression_text_red",
                    assetType: "raw_svg",
                    baseX: 0, baseY: -100, baseScale: 1, baseColor: "#ffffff",
                    customProps: {
                        svgContent: "\n                          <text x=\"0\" y=\"-20\" font-family=\"monospace\" font-size=\"32\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#EF4444\">10 (Objects)</text>\n                          <line x1=\"-120\" y1=\"0\" x2=\"120\" y2=\"0\" stroke=\"#EF4444\" stroke-width=\"3\" stroke-linecap=\"round\" />\n                          <text x=\"0\" y=\"30\" font-family=\"monospace\" font-size=\"32\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#EF4444\">0 (Groups!)</text>\n                      "
                    },
                    bindings: [{ property: "opacity", expression: "(x_val == 2) * 1 + (x_val != 2) * 0" }]
                },
                {
                    id: "question_mark",
                    assetType: "raw_svg",
                    baseX: 0, baseY: 120, baseScale: 1, baseColor: "#FBBF24",
                    customProps: {
                        svgContent: "<text x=\"0\" y=\"0\" font-size=\"80\" font-weight=\"bold\" font-family=\"sans-serif\" text-anchor=\"middle\" fill=\"#FBBF24\">?</text>"
                    },
                    bindings: [{ property: "opacity", expression: "(x_val == 2) * 1 + (x_val != 2) * 0" }]
                }
            ], balls, true),
            variables: [
                { id: "x_val", value: 4, min: 2, max: 7 }
            ],
            tools: [
                { id: "tool_safe1", type: "BUTTON", label: "Set x = 4 (2 Groups)", actionExpr: "x_val = 4" },
                { id: "tool_safe2", type: "BUTTON", label: "Set x = 3 (1 Group)", actionExpr: "x_val = 3" },
                { id: "tool_danger", type: "BUTTON", label: "Set x = 2 (Danger!)", actionExpr: "x_val = 2" }
            ],
            _developerNotes: visualText
        };
    }
    return getPlaceholderConfig("", visualText);
}
function getLesson6Config(slideIndex, visualText) {
    if (slideIndex === 0) {
        return {
            schemaVersion: 2,
            playgroundType: "SVG_SCENE",
            requireCompletion: true,
            viewBox: "0 0 800 400",
            objects: [
                { id: "bg", assetType: "raw_svg", baseX: 0, baseY: 0, baseScale: 1, baseColor: "#0f172a", customProps: { svgContent: "<rect width=\"800\" height=\"400\" fill=\"#0f172a\"/>" } },
                // Fraction Line
                { id: "fraction_line", assetType: "raw_svg", baseX: 250, baseY: 200, baseScale: 1, baseColor: "#ffffff", customProps: { svgContent: "<line x1=\"0\" y1=\"0\" x2=\"220\" y2=\"0\" stroke=\"#475569\" stroke-width=\"5\" stroke-linecap=\"round\"/>" } },
                // Base Numbers (3 and 1)
                { id: "eq_top_num", assetType: "raw_svg", baseX: 280, baseY: 175, baseScale: 1, baseColor: "#3B82F6", customProps: { svgContent: "<text x=\"0\" y=\"0\" font-family=\"monospace\" font-size=\"48\" font-weight=\"bold\" fill=\"#3B82F6\">3</text>" } },
                { id: "eq_bot_num", assetType: "raw_svg", baseX: 280, baseY: 260, baseScale: 1, baseColor: "#10B981", customProps: { svgContent: "<text x=\"0\" y=\"0\" font-family=\"monospace\" font-size=\"48\" font-weight=\"bold\" fill=\"#10B981\">1</text>" } },
                // Highlight Boxes (Step 1+)
                { id: "hi_top", assetType: "raw_svg", baseX: 310, baseY: 175, baseScale: 1, baseColor: "#eab308", customProps: { svgContent: "<rect x=\"0\" y=\"-42\" width=\"150\" height=\"55\" rx=\"8\" fill=\"rgba(234,179,8,0.2)\" stroke=\"#eab308\" stroke-width=\"3\" stroke-dasharray=\"6,6\"/>" }, bindings: [{ property: "opacity", expression: "(step >= 1) * (step < 3)" }] },
                { id: "hi_bot", assetType: "raw_svg", baseX: 310, baseY: 260, baseScale: 1, baseColor: "#eab308", customProps: { svgContent: "<rect x=\"0\" y=\"-42\" width=\"150\" height=\"55\" rx=\"8\" fill=\"rgba(234,179,8,0.2)\" stroke=\"#eab308\" stroke-width=\"3\" stroke-dasharray=\"6,6\"/>" }, bindings: [{ property: "opacity", expression: "(step >= 1) * (step < 3)" }] },
                // Algebraic Factors (x+1)
                { id: "eq_top_fac", assetType: "raw_svg", baseX: 320, baseY: 175, baseScale: 1, baseColor: "#3B82F6", customProps: { svgContent: "<text x=\"0\" y=\"0\" font-family=\"monospace\" font-size=\"48\" font-weight=\"bold\" fill=\"#3B82F6\">(x+1)</text>" }, bindings: [{ property: "opacity", expression: "(step < 3) * 1" }] },
                { id: "eq_bot_fac", assetType: "raw_svg", baseX: 320, baseY: 260, baseScale: 1, baseColor: "#10B981", customProps: { svgContent: "<text x=\"0\" y=\"0\" font-family=\"monospace\" font-size=\"48\" font-weight=\"bold\" fill=\"#10B981\">(x+1)</text>" }, bindings: [{ property: "opacity", expression: "(step < 3) * 1" }] },
                // Red Slashes (Step 2+)
                { id: "slash_top", assetType: "raw_svg", baseX: 310, baseY: 175, baseScale: 1, baseColor: "#ef4444", customProps: { svgContent: "<line x1=\"0\" y1=\"10\" x2=\"150\" y2=\"-40\" stroke=\"#ef4444\" stroke-width=\"6\" stroke-linecap=\"round\"/>" }, bindings: [{ property: "opacity", expression: "(step >= 2) * (step < 3)" }] },
                { id: "slash_bot", assetType: "raw_svg", baseX: 310, baseY: 260, baseScale: 1, baseColor: "#ef4444", customProps: { svgContent: "<line x1=\"0\" y1=\"10\" x2=\"150\" y2=\"-40\" stroke=\"#ef4444\" stroke-width=\"6\" stroke-linecap=\"round\"/>" }, bindings: [{ property: "opacity", expression: "(step >= 2) * (step < 3)" }] },
                // Final Result
                { id: "eq_result", assetType: "raw_svg", baseX: 510, baseY: 215, baseScale: 1, baseColor: "#ffffff", customProps: { svgContent: "<text x=\"0\" y=\"0\" font-family=\"monospace\" font-size=\"64\" font-weight=\"bold\" fill=\"#ffffff\">= 3</text>" }, bindings: [{ property: "opacity", expression: "(step == 3) * 1" }] }
            ],
            variables: [
                { id: "step", value: 0, min: 0, max: 3 },
                { id: "_completed", value: false }
            ],
            tools: [
                { id: "prev_step", type: "BUTTON", label: "⬅ Previous Step", actionExpr: "step = max(0, step - 1)" },
                { id: "next_step", type: "BUTTON", label: "Next Step ➡", actionExpr: "step = min(3, step + 1); _completed = (step == 3)" }
            ],
            _developerNotes: visualText
        };
    }
    return getPlaceholderConfig("", visualText);
}
function getQuizConfig(quizId) {
    if (quizId === "QUIZ_L1") {
        return {
            schemaVersion: 2,
            playgroundType: "QUIZ",
            quizzes: [
                {
                    type: "MULTIPLE_CHOICE",
                    question: "Simplify the expression: $4x + 2y + 3x$",
                    options: [
                        { id: "o1", text: "$7x + 2y$", isCorrect: true, explanation: "Correct! We combine the like terms $4x$ and $3x$ to get $7x$." },
                        { id: "o2", text: "$9xy$", isCorrect: false, explanation: "We can only combine like terms. $x$ and $y$ are different types of blocks!" },
                        { id: "o3", text: "$4x + 5xy$", isCorrect: false, explanation: "Look closely at which terms are being added. You cannot multiply terms here." }
                    ]
                }
            ]
        };
    }
    if (quizId === "QUIZ_L3") {
        return {
            schemaVersion: 2,
            playgroundType: "QUIZ",
            quizzes: [
                {
                    type: "MULTIPLE_CHOICE",
                    question: "What is the Greatest Common Factor (GCF) of $12x + 8$?",
                    options: [
                        { id: "o1", text: "$4$", isCorrect: true, explanation: "Correct! Both 12 and 8 are divisible by 4, making the factored form $4(3x + 2)$." },
                        { id: "o2", text: "$2$", isCorrect: false, explanation: "While 2 is a common factor, it's not the *greatest* one." },
                        { id: "o3", text: "$4x$", isCorrect: false, explanation: "The second term (8) doesn't have an $x$, so we can't pull an $x$ out of both terms." }
                    ]
                }
            ]
        };
    }
    if (quizId === "QUIZ_L6") {
        return {
            schemaVersion: 2,
            playgroundType: "QUIZ",
            quizzes: [
                {
                    type: "CHECKBOXES",
                    question: "Which of the following expressions can be legally simplified by canceling?",
                    options: [
                        { id: "o1", text: "$\\frac{3(x+1)}{x+1}$", isCorrect: true, explanation: "Correct! The $(x+1)$ is grouped and multiplied, so it can be cleanly canceled." },
                        { id: "o2", text: "$\\frac{x^2 \\cdot y}{x}$", isCorrect: true, explanation: "Correct! Since everything is multiplied, we can cancel one $x$." },
                        { id: "o3", text: "$\\frac{x + 2}{x}$", isCorrect: false, explanation: "Danger Zone! You cannot cancel parts of a sum. The $x$ is trapped by the $+2$." }
                    ]
                }
            ]
        };
    }
    return { schemaVersion: 2, playgroundType: "QUIZ", quizzes: [] };
}
function main() {
    return __awaiter(this, void 0, void 0, function () {
        var contentPath, content, enCourse, hiCourse, enChapter, hiChapter, parsedLessons, c, isHindi, course, chapter, existingLessons, _i, existingLessons_1, l, i, lesson, lessonTitle, dbLesson, j, slide, slideContent;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    contentPath = 'C:\\\\Users\\\\Vijay\\\\Downloads\\\\Chapter-Chapter_4__Algebraic_Expressions.md';
                    if (!fs.existsSync(contentPath)) {
                        console.error("Markdown file not found at", contentPath);
                        return [2 /*return*/];
                    }
                    content = fs.readFileSync(contentPath, 'utf8');
                    return [4 /*yield*/, prisma.course.findFirst({ where: { title: "Mathematical Foundations" } })];
                case 1:
                    enCourse = _a.sent();
                    return [4 /*yield*/, prisma.course.findFirst({ where: { title: "गणितीय नींव (Mathematical Foundations)" } })];
                case 2:
                    hiCourse = _a.sent();
                    if (!enCourse || !hiCourse) {
                        console.error("Courses not found. Run previous seeds first.");
                        return [2 /*return*/];
                    }
                    return [4 /*yield*/, prisma.chapter.findFirst({ where: { courseId: enCourse.id, order: 4 } })];
                case 3:
                    enChapter = _a.sent();
                    if (!!enChapter) return [3 /*break*/, 5];
                    return [4 /*yield*/, prisma.chapter.create({
                            data: { courseId: enCourse.id, title: "Algebraic Expressions", order: 4 }
                        })];
                case 4:
                    enChapter = _a.sent();
                    _a.label = 5;
                case 5: return [4 /*yield*/, prisma.chapter.findFirst({ where: { courseId: hiCourse.id, order: 4 } })];
                case 6:
                    hiChapter = _a.sent();
                    if (!!hiChapter) return [3 /*break*/, 8];
                    return [4 /*yield*/, prisma.chapter.create({
                            data: { courseId: hiCourse.id, title: "बीजीय व्यंजक (Algebraic Expressions)", order: 4 }
                        })];
                case 7:
                    hiChapter = _a.sent();
                    _a.label = 8;
                case 8:
                    parsedLessons = parseContent(content);
                    // Inject Quizzes
                    parsedLessons[0].slides.push({
                        title: "Knowledge Check",
                        content: "Test your understanding! Simplify the expression to ensure you've mastered combining like terms.",
                        contentHi: "अपनी समझ का परीक्षण करें! समान पदों (like terms) को जोड़ने में महारत हासिल करने के लिए व्यंजक को सरल करें।",
                        visual: "QUIZ_L1"
                    });
                    parsedLessons[2].slides.push({
                        title: "Knowledge Check",
                        content: "Let's see if you can pull out the Greatest Common Factor.",
                        contentHi: "आइए देखें कि क्या आप महत्तम समापवर्तक (GCF) निकाल सकते हैं।",
                        visual: "QUIZ_L3"
                    });
                    // OVERRIDE LESSON 5 SLIDE 2 PEDAGOGY
                    parsedLessons[4].slides[1].content = "There is a fundamental rule in mathematics: you cannot divide by zero. But why?\n\nLook at the expression $\\frac{10}{x - 2}$. Imagine the 10 represents ten objects. The denominator $(x - 2)$ represents how many groups we want to divide them into.\n\nUse the buttons to change $x$. If $x = 4$, we form $2$ groups. If $x = 3$, we form $1$ group. \n\nBut what happens if $x = 2$? The denominator becomes $2 - 2 = 0$. You cannot divide 10 objects into 0 groups. The objects exist, they have to go somewhere! Because $x = 2$ creates a physical impossibility, it is absolutely restricted. This is called a **domain restriction**.";
                    parsedLessons[4].slides[1].contentHi = "गणित में एक मौलिक नियम है: आप शून्य से भाग नहीं दे सकते। लेकिन क्यों?\n\nव्यंजक $\\frac{10}{x - 2}$ को देखें। कल्पना करें कि 10 दस वस्तुओं का प्रतिनिधित्व करता है। हर (denominator) $(x - 2)$ यह दर्शाता है कि हम उन्हें कितने समूहों (groups) में विभाजित करना चाहते हैं।\n\n$x$ बदलने के लिए बटन का उपयोग करें। यदि $x = 4$ है, तो हम $2$ समूह बनाते हैं। यदि $x = 3$ है, तो हम $1$ समूह बनाते हैं। \n\nलेकिन क्या होगा यदि $x = 2$ हो? हर $2 - 2 = 0$ हो जाता है। आप 10 वस्तुओं को 0 समूहों में विभाजित नहीं कर सकते। वस्तुएं मौजूद हैं, उन्हें कहीं तो जाना होगा! क्योंकि $x = 2$ एक भौतिक असंभवता पैदा करता है, यह पूरी तरह से प्रतिबंधित है। इसे **डोमेन प्रतिबंध (domain restriction)** कहा जाता है।";
                    parsedLessons[4].slides.push({
                        title: "Knowledge Check",
                        content: "Let's review the Danger Zone. Which fractions are safe to cancel?",
                        contentHi: "आइए डेंजर ज़ोन की समीक्षा करें। कौन से अंश रद्द करने के लिए सुरक्षित हैं?",
                        visual: "QUIZ_L6"
                    });
                    c = 0;
                    _a.label = 9;
                case 9:
                    if (!(c < 2)) return [3 /*break*/, 24];
                    isHindi = c === 1;
                    course = isHindi ? hiCourse : enCourse;
                    chapter = isHindi ? hiChapter : enChapter;
                    console.log('Processing course ' + (isHindi ? 'hi' : 'en') + '...');
                    return [4 /*yield*/, prisma.lesson.findMany({ where: { chapterId: chapter.id } })];
                case 10:
                    existingLessons = _a.sent();
                    _i = 0, existingLessons_1 = existingLessons;
                    _a.label = 11;
                case 11:
                    if (!(_i < existingLessons_1.length)) return [3 /*break*/, 15];
                    l = existingLessons_1[_i];
                    return [4 /*yield*/, prisma.slide.deleteMany({ where: { lessonId: l.id } })];
                case 12:
                    _a.sent();
                    return [4 /*yield*/, prisma.lesson.delete({ where: { id: l.id } })];
                case 13:
                    _a.sent();
                    _a.label = 14;
                case 14:
                    _i++;
                    return [3 /*break*/, 11];
                case 15:
                    i = 0;
                    _a.label = 16;
                case 16:
                    if (!(i < parsedLessons.length)) return [3 /*break*/, 23];
                    lesson = parsedLessons[i];
                    lessonTitle = lesson.title;
                    // Hindi Fallback translations if they are missing in the Markdown title
                    if (isHindi) {
                        if (i === 0)
                            lessonTitle = "सरलीकरण (Simplification)";
                        else if (i === 1)
                            lessonTitle = "व्यंजकों का विस्तार (Expanding Expressions)";
                        else if (i === 2)
                            lessonTitle = "व्यंजकों के गुणनखंड (Factoring Expressions)";
                        else if (i === 3)
                            lessonTitle = "बहुपद संक्रियाएँ (Polynomial Operations)";
                        else if (i === 4)
                            lessonTitle = "डोमेन प्रतिबंध (Domain Restrictions)";
                        else if (i === 5)
                            lessonTitle = "परिमेय व्यंजकों को सरल बनाना (Simplifying Rational Expressions)";
                    }
                    return [4 /*yield*/, prisma.lesson.create({
                            data: {
                                chapterId: chapter.id,
                                title: lessonTitle,
                                order: i + 1,
                            }
                        })];
                case 17:
                    dbLesson = _a.sent();
                    j = 0;
                    _a.label = 18;
                case 18:
                    if (!(j < lesson.slides.length)) return [3 /*break*/, 21];
                    slide = lesson.slides[j];
                    slideContent = isHindi ? slide.contentHi : slide.content;
                    // Fallback if Hindi parsing failed or was empty
                    if (isHindi && (!slideContent || slideContent.trim() === '')) {
                        slideContent = slide.content;
                    }
                    return [4 /*yield*/, prisma.slide.create({
                            data: {
                                lessonId: dbLesson.id,
                                order: j + 1,
                                title: slide.title,
                                content: formatText(slideContent),
                                sandboxConfigJson: JSON.stringify(slide.visual.startsWith("QUIZ_") ? getQuizConfig(slide.visual) :
                                    i === 0 ? getLesson1Config(j, slide.visual) :
                                        i === 1 ? getLesson2Config(j, slide.visual) :
                                            i === 2 ? getLesson3Config(j, slide.visual) :
                                                i === 3 ? getLesson4Config(j, slide.visual) :
                                                    i === 4 ? getLesson5Config(j, slide.visual) :
                                                        i === 5 ? getLesson6Config(j, slide.visual) :
                                                            getPlaceholderConfig("", slide.visual)),
                                isPreview: true,
                            }
                        })];
                case 19:
                    _a.sent();
                    _a.label = 20;
                case 20:
                    j++;
                    return [3 /*break*/, 18];
                case 21:
                    console.log('Created Lesson: ' + lessonTitle + ' with ' + lesson.slides.length + ' slides.');
                    _a.label = 22;
                case 22:
                    i++;
                    return [3 /*break*/, 16];
                case 23:
                    c++;
                    return [3 /*break*/, 9];
                case 24: return [2 /*return*/];
            }
        });
    });
}
main().catch(console.error);

// Auto-generated seed file for Chapter 10 Phase 3
import { PrismaClient } from '@prisma/client';
import { SandboxConfigLatest } from '@/types/sandbox';

const prisma = new PrismaClient();

function getL7S1Config(step) {
    return {
        type: 'math-graph-2d',
        expression: '',
        bounds: { xMin: -1.5, xMax: 1.5, yMin: -1.5, yMax: 1.5 },
        grid: { show: true, step: 0.5 },
        axes: { show: true, labels: { x: 'x', y: 'y' } },
        functions: [
            { expr: 'sqrt(1 - x^2)', color: '#4b5563', thickness: 2, range: [-1, 1] },
            { expr: '-sqrt(1 - x^2)', color: '#4b5563', thickness: 2, range: [-1, 1] }
        ],
        points: [
            { id: 'origin', x: 0, y: 0, color: '#000000', label: 'Center (0,0)', size: 4 },
            { id: 'p', x: step === 0 ? 1 : Math.cos(Math.PI/3), y: step === 0 ? 0 : Math.sin(Math.PI/3), color: '#3b82f6', label: step === 0 ? '(1, 0)' : 'Point', size: 6, interactable: step > 0 }
        ],
        segments: [
            { startId: 'origin', endId: 'p', color: '#64748b', thickness: 2, label: 'Radius = 1' }
        ],
        tools: [
            { id: 'start_ride', type: 'button', label: 'Start Ride', position: 'bottom-right', action: { type: 'set-step', step: 1 }, visibleWhen: "step == 0" }
        ],
        svgGroup: []
    };
}

function getL7S2Config(step) {
    return {
        type: 'math-graph-2d',
        expression: '',
        bounds: { xMin: -1.5, xMax: 1.5, yMin: -1.5, yMax: 1.5 },
        grid: { show: true, step: 0.5 },
        axes: { show: true, labels: { x: 'x', y: 'y' } },
        functions: [
            { expr: 'sqrt(1 - x^2)', color: '#4b5563', thickness: 2, range: [-1, 1] },
            { expr: '-sqrt(1 - x^2)', color: '#4b5563', thickness: 2, range: [-1, 1] }
        ],
        points: [
            { id: 'origin', x: 0, y: 0, color: '#000000', size: 4 },
            { id: 'px', x: Math.cos(Math.PI/3), y: 0, color: '#ef4444', size: 0 },
            { id: 'p', x: Math.cos(Math.PI/3), y: Math.sin(Math.PI/3), color: '#3b82f6', size: 6, interactable: true }
        ],
        segments: [
            { startId: 'origin', endId: 'p', color: '#64748b', thickness: 2 },
            { startId: 'px', endId: 'p', color: '#ef4444', thickness: 3, label: 'Sine (y)' }
        ],
        tools: [],
        svgGroup: []
    };
}

function getL7S3Config(step) {
    return {
        type: 'math-graph-2d',
        expression: '',
        bounds: { xMin: -1.5, xMax: 1.5, yMin: -1.5, yMax: 1.5 },
        grid: { show: true, step: 0.5 },
        axes: { show: true, labels: { x: 'x', y: 'y' } },
        functions: [
            { expr: 'sqrt(1 - x^2)', color: '#4b5563', thickness: 2, range: [-1, 1] },
            { expr: '-sqrt(1 - x^2)', color: '#4b5563', thickness: 2, range: [-1, 1] }
        ],
        points: [
            { id: 'origin', x: 0, y: 0, color: '#000000', size: 4 },
            { id: 'px', x: Math.cos(Math.PI/3), y: 0, color: '#000000', size: 0 },
            { id: 'p', x: Math.cos(Math.PI/3), y: Math.sin(Math.PI/3), color: '#3b82f6', size: 6, interactable: true }
        ],
        segments: [
            { startId: 'origin', endId: 'p', color: '#64748b', thickness: 2 },
            { startId: 'px', endId: 'p', color: '#ef4444', thickness: 3, label: step > 0 ? 'y' : 'Sine' },
            { startId: 'origin', endId: 'px', color: '#22c55e', thickness: 3, label: step > 0 ? 'x' : 'Cosine' }
        ],
        tools: [
            { id: 'show_coords', type: 'button', label: 'Show Coordinates', position: 'bottom-right', action: { type: 'set-step', step: 1 }, visibleWhen: "step == 0" }
        ],
        svgGroup: step > 0 ? [
            '<rect x="150" y="30" width="200" height="40" rx="8" fill="#1e293b" />',
            '<text x="250" y="55" fill="white" font-size="18px" font-family="sans-serif" text-anchor="middle" font-weight="bold">Point = (Cos, Sin)</text>'
        ] : []
    };
}

function getL8S1Config(step) {
    return {
        type: 'math-graph-2d',
        expression: '',
        bounds: { xMin: -2, xMax: 5, yMin: -1, yMax: 4 },
        grid: { show: false },
        axes: { show: false },
        functions: [],
        points: [],
        segments: [],
        tools: [
            { id: 'flip_fraction', type: 'button', label: 'Flip Fraction', position: 'bottom-right', action: { type: 'set-step', step: 1 }, visibleWhen: "step == 0" }
        ],
        svgGroup: [
            // Triangle
            '<polygon points="100,250 100,100 300,250" fill="#e2e8f0" stroke="#64748b" stroke-width="2" />',
            '<text x="80" y="180" fill="#ef4444" font-size="18px" font-family="sans-serif">O (3)</text>',
            '<text x="200" y="280" fill="#22c55e" font-size="18px" font-family="sans-serif">A (4)</text>',
            '<text x="210" y="160" fill="#3b82f6" font-size="18px" font-family="sans-serif">H (5)</text>',
            // Fraction Math Box
            '<rect x="350" y="80" width="160" height="180" rx="12" fill="#1e293b" />',
            // Sine
            '<text x="430" y="120" fill="white" font-size="20px" font-family="sans-serif" text-anchor="middle" font-weight="bold">Sine</text>',
            '<text x="430" y="150" fill="#ef4444" font-size="24px" font-family="sans-serif" text-anchor="middle">O</text>',
            '<line x1="400" y1="160" x2="460" y2="160" stroke="white" stroke-width="2" />',
            '<text x="430" y="185" fill="#3b82f6" font-size="24px" font-family="sans-serif" text-anchor="middle">H</text>',
            // Arrow (Step 1)
            ...(step === 1 ? [
                '<path d="M 430,200 Q 430,220 430,240" fill="none" stroke="#f59e0b" stroke-width="3" marker-end="url(#arrowhead)" />',
                '<text x="430" y="240" fill="#f59e0b" font-size="20px" font-family="sans-serif" text-anchor="middle" font-weight="bold">Cosecant (csc)</text>',
                '<text x="430" y="270" fill="#3b82f6" font-size="24px" font-family="sans-serif" text-anchor="middle">H</text>',
                '<line x1="400" y1="280" x2="460" y2="280" stroke="white" stroke-width="2" />',
                '<text x="430" y="305" fill="#ef4444" font-size="24px" font-family="sans-serif" text-anchor="middle">O</text>'
            ] : [])
        ]
    };
}

function getL8S2Config(step) {
    return {
        type: 'math-graph-2d',
        expression: '',
        bounds: { xMin: 0, xMax: 10, yMin: 0, yMax: 5 },
        grid: { show: false },
        axes: { show: false },
        functions: [],
        points: [],
        segments: [],
        tools: [
            { id: 'show_partners', type: 'button', label: 'Show Partners', position: 'bottom-right', action: { type: 'set-step', step: 1 }, visibleWhen: "step == 0" }
        ],
        svgGroup: [
            // Headers
            '<text x="150" y="80" fill="#64748b" font-size="24px" font-family="sans-serif" text-anchor="middle" font-weight="bold">Original</text>',
            '<text x="350" y="80" fill="#64748b" font-size="24px" font-family="sans-serif" text-anchor="middle" font-weight="bold">Reciprocal</text>',
            
            // Pair 1
            '<text x="150" y="140" fill="#0f172a" font-size="20px" font-family="sans-serif" text-anchor="middle">Sine (O/H)</text>',
            ...(step === 1 ? [
                '<line x1="220" y1="135" x2="270" y2="135" stroke="#f59e0b" stroke-width="3" marker-end="url(#arrowhead)" />',
                '<text x="350" y="140" fill="#0f172a" font-size="20px" font-family="sans-serif" text-anchor="middle" font-weight="bold">Cosecant (H/O)</text>'
            ] : []),

            // Pair 2
            '<text x="150" y="200" fill="#0f172a" font-size="20px" font-family="sans-serif" text-anchor="middle">Cosine (A/H)</text>',
            ...(step === 1 ? [
                '<line x1="220" y1="195" x2="270" y2="195" stroke="#f59e0b" stroke-width="3" marker-end="url(#arrowhead)" />',
                '<text x="350" y="200" fill="#0f172a" font-size="20px" font-family="sans-serif" text-anchor="middle" font-weight="bold">Secant (H/A)</text>'
            ] : []),

            // Pair 3
            '<text x="150" y="260" fill="#0f172a" font-size="20px" font-family="sans-serif" text-anchor="middle">Tangent (O/A)</text>',
            ...(step === 1 ? [
                '<line x1="220" y1="255" x2="270" y2="255" stroke="#f59e0b" stroke-width="3" marker-end="url(#arrowhead)" />',
                '<text x="350" y="260" fill="#0f172a" font-size="20px" font-family="sans-serif" text-anchor="middle" font-weight="bold">Cotangent (A/O)</text>'
            ] : [])
        ]
    };
}

function getL9S1Config(step) {
    return {
        type: 'math-graph-2d',
        expression: '',
        bounds: { xMin: -1, xMax: 7, yMin: -2, yMax: 2 },
        grid: { show: true, step: 1 },
        axes: { show: true, labels: { x: 'Angle', y: 'Height' } },
        functions: [
            { expr: 'sin(x)', color: '#3b82f6', thickness: 3, range: [0, 6.28] }
        ],
        points: [],
        segments: [],
        tools: [],
        svgGroup: [
            '<rect x="150" y="30" width="220" height="40" rx="8" fill="#1e293b" />',
            '<text x="260" y="55" fill="white" font-size="18px" font-family="sans-serif" text-anchor="middle" font-weight="bold">The Sine Wave: y = sin(x)</text>'
        ]
    };
}

function getL9S2Config(step) {
    return {
        type: 'math-graph-2d',
        expression: '',
        bounds: { xMin: -1, xMax: 7, yMin: -2, yMax: 2 },
        grid: { show: true, step: 1 },
        axes: { show: true, labels: { x: 'Angle', y: 'Value' } },
        functions: [
            { expr: 'sin(x)', color: '#3b82f6', thickness: 3, range: [0, 6.28] },
            ...(step === 1 ? [{ expr: 'cos(x)', color: '#ef4444', thickness: 3, range: [0, 6.28] }] : [])
        ],
        points: [],
        segments: [],
        tools: [
            { id: 'show_cosine', type: 'button', label: 'Show Cosine', position: 'bottom-right', action: { type: 'set-step', step: 1 }, visibleWhen: "step == 0" }
        ],
        svgGroup: step === 1 ? [
            '<rect x="150" y="30" width="260" height="40" rx="8" fill="#1e293b" />',
            '<text x="280" y="55" fill="white" font-size="18px" font-family="sans-serif" text-anchor="middle" font-weight="bold">Sine (Blue) vs Cosine (Red)</text>'
        ] : []
    };
}

function getL10S1Config(step) {
    return {
        type: 'math-graph-2d',
        expression: '',
        bounds: { xMin: -1.5, xMax: 1.5, yMin: -1.5, yMax: 1.5 },
        grid: { show: true, step: 0.5 },
        axes: { show: true, labels: { x: 'x', y: 'y' } },
        functions: [
            { expr: 'sqrt(1 - x^2)', color: '#4b5563', thickness: 2, range: [-1, 1] },
            { expr: '-sqrt(1 - x^2)', color: '#4b5563', thickness: 2, range: [-1, 1] }
        ],
        points: [
            { id: 'origin', x: 0, y: 0, color: '#000000', size: 4 },
            { id: 'px', x: Math.cos(Math.PI/4), y: 0, color: '#000000', size: 0 },
            { id: 'p', x: Math.cos(Math.PI/4), y: Math.sin(Math.PI/4), color: '#3b82f6', size: 6, interactable: true }
        ],
        segments: [
            { startId: 'origin', endId: 'p', color: '#64748b', thickness: 2, label: 'Radius = 1' },
            { startId: 'px', endId: 'p', color: '#ef4444', thickness: 3, label: 'Sine' },
            { startId: 'origin', endId: 'px', color: '#22c55e', thickness: 3, label: 'Cosine' }
        ],
        tools: [],
        svgGroup: []
    };
}

function getL10S2Config(step) {
    return {
        type: 'math-graph-2d',
        expression: '',
        bounds: { xMin: -1.5, xMax: 1.5, yMin: -1.5, yMax: 1.5 },
        grid: { show: true, step: 0.5 },
        axes: { show: true, labels: { x: 'x', y: 'y' } },
        functions: [
            { expr: 'sqrt(1 - x^2)', color: '#4b5563', thickness: 2, range: [-1, 1] },
            { expr: '-sqrt(1 - x^2)', color: '#4b5563', thickness: 2, range: [-1, 1] }
        ],
        points: [
            { id: 'origin', x: 0, y: 0, color: '#000000', size: 4 },
            { id: 'px', x: Math.cos(Math.PI/4), y: 0, color: '#000000', size: 0 },
            { id: 'p', x: Math.cos(Math.PI/4), y: Math.sin(Math.PI/4), color: '#3b82f6', size: 6, interactable: true }
        ],
        segments: [
            { startId: 'origin', endId: 'p', color: '#64748b', thickness: 2 },
            { startId: 'px', endId: 'p', color: '#ef4444', thickness: 3 },
            { startId: 'origin', endId: 'px', color: '#22c55e', thickness: 3 }
        ],
        tools: [
            { id: 'test_identity', type: 'button', label: 'Test Identity', position: 'bottom-right', action: { type: 'set-step', step: 1 }, visibleWhen: "step == 0" }
        ],
        svgGroup: [
            // Graphic proof Math Box
            '<rect x="250" y="20" width="220" height="80" rx="8" fill="#1e293b" />',
            '<text x="360" y="45" fill="white" font-size="16px" font-family="sans-serif" text-anchor="middle">Pythagorean Identity</text>',
            '<text x="360" y="80" fill="#f59e0b" font-size="22px" font-family="sans-serif" text-anchor="middle" font-weight="bold">sin²θ + cos²θ = 1</text>'
        ]
    };
}

async function seed() {
    console.log("Seeding Chapter 10: Phase 3...");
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

    const configFunctions = [getL7S1Config, getL7S2Config, getL7S3Config, getL8S1Config, getL8S2Config, getL9S1Config, getL9S2Config, getL10S1Config, getL10S2Config].map(f => f.toString());
    const lessonsData = [
        { title: "The Full Unit Circle", hiTitle: "पूर्ण इकाई वृत्त", configs: [0, 1, 2] },
        { title: "The Reciprocal Family", hiTitle: "व्युत्क्रम परिवार", configs: [3, 4] },
        { title: "Graphs of Sine and Cosine", hiTitle: "साइन और कोसाइन के ग्राफ़", configs: [5, 6] },
        { title: "The Master Identity", hiTitle: "मास्टर आइडेंटिटी", configs: [7, 8] }
    ];

    const slideContentsEnStr = [["Imagine you are riding a giant Ferris wheel. When the ride starts, you are at the far right. As the wheel turns, you go up and left, then down, then back right. We can track your position using a circle graph with a radius of 1.\\n\\nClick the **'Start Ride'** button.","As the wheel turns, your height from the center changes. Notice how this vertical height forms a triangle?\\n\\nThe Opposite side (Sine) is simply your y-coordinate on the graph!","At the same time, your horizontal distance from the center forms the Adjacent side (Cosine).\\n\\nYour exact position (x, y) on the wheel is simply (Cosine, Sine). Click **'Show Coordinates'**."],["What happens if we flip a fraction upside down? If Sine is Opposite / Hypotenuse, what is Hypotenuse / Opposite?\\n\\nThis flipped version is called **Cosecant (csc)**. Click **'Flip Fraction'** to see it happen.","Every major function has a reciprocal (flipped) partner. Cosine (A/H) flips to become **Secant (sec)**. Tangent (O/A) flips to become **Cotangent (cot)**.\\n\\nClick **'Show Partners'** to see how they pair up. Remember: sine pairs with cosecant, cosine pairs with secant, and tangent pairs with cotangent."],["What do sound, light, and a swinging pendulum have in common? They all travel in waves!\\n\\nIf we track the height of our Ferris wheel over time and stretch it out horizontally, it forms a perfect wave. This repeating pattern is the **Sine Wave**.","Let us look at the Cosine Wave. Cosine tracks the horizontal distance on the wheel.\\n\\nIt is exactly the same shape as the Sine wave, just shifted slightly. Click **'Show Cosine'** to see how they overlap."],["We are now ready for the most famous rule in trigonometry. In our unit circle, the horizontal side is Cosine, the vertical side is Sine, and the Hypotenuse (the radius) is exactly 1.","Let us plug these names back into the Pythagoras theorem.\\n\\n$$$ \\n a^2 + b^2 = c^2 \\n $$$\\n\\nReplace 'a' with Sine, 'b' with Cosine, and 'c' with 1. We get the Master Identity:\\n\\n$$$ \\n \\\\sin^2(\\\\theta) + \\\\cos^2(\\\\theta) = 1 \\n $$$\\n\\nThis powerful identity connects Sine and Cosine forever. If you know one, you can always find the other! Click **'Test Identity'** to reveal the rule."]];
    const slideContentsHiStr = [["कल्पना करें कि आप एक विशाल फेरिस व्हील (Ferris wheel) की सवारी कर रहे हैं। जब सवारी शुरू होती है, तो आप सबसे दाईं ओर होते हैं। जैसे-जैसे पहिया घूमता है, आप ऊपर और बाएँ, फिर नीचे, फिर वापस दाईं ओर जाते हैं। हम 1 की त्रिज्या वाले वृत्त का उपयोग करके आपकी स्थिति को ट्रैक कर सकते हैं।\\n\\n**'Start Ride'** बटन पर क्लिक करें।","जैसे-जैसे पहिया घूमता है, केंद्र से आपकी ऊंचाई बदलती है। ध्यान दें कि यह लंबवत ऊंचाई (vertical height) कैसे एक त्रिभुज बनाती है?\\n\\nसम्मुख भुजा (Opposite) या साइन (Sine) ग्राफ पर आपका y-निर्देशांक (y-coordinate) है!","उसी समय, केंद्र से आपकी क्षैतिज दूरी (horizontal distance) संलग्न भुजा (Cosine) बनाती है।\\n\\nपहिये पर आपकी सटीक स्थिति (x, y) केवल (Cosine, Sine) है। **'Show Coordinates'** पर क्लिक करें।"],["क्या होता है यदि हम किसी भिन्न (fraction) को उल्टा कर दें? यदि Sine सम्मुख / कर्ण है, तो कर्ण / सम्मुख क्या है?\\n\\nइस उल्टे संस्करण को **Cosecant (csc)** कहा जाता है। इसे देखने के लिए **'Flip Fraction'** पर क्लिक करें।","हर प्रमुख फलन (function) का एक व्युत्क्रम (reciprocal) भागीदार होता है। Cosine (A/H) पलट कर **Secant (sec)** बन जाता है। Tangent (O/A) पलट कर **Cotangent (cot)** बन जाता है।\\n\\n**'Show Partners'** पर क्लिक करें। याद रखें: साइन कोसेकेंट के साथ, कोसाइन सीकेंट के साथ, और टेंजेंट कोटेंजेंट के साथ जुड़ता है।"],["ध्वनि, प्रकाश और झूलते पेंडुलम में क्या समानता है? वे सभी लहरों (waves) में यात्रा करते हैं!\\n\\nयदि हम समय के साथ अपने फेरिस व्हील की ऊंचाई को ट्रैक करें और इसे क्षैतिज रूप से फैलाएं, तो यह एक उत्तम लहर बनाता है। यह दोहराने वाला पैटर्न **साइन वेव (Sine Wave)** है।","आइए कोसाइन वेव (Cosine Wave) को देखें। कोसाइन पहिये पर क्षैतिज दूरी को ट्रैक करता है।\\n\\nयह बिल्कुल साइन वेव के समान आकार का है, बस थोड़ा सा खिसका हुआ है। यह देखने के लिए **'Show Cosine'** पर क्लिक करें कि वे कैसे ओवरलैप करते हैं।"],["अब हम त्रिकोणमिति के सबसे प्रसिद्ध नियम के लिए तैयार हैं। हमारे इकाई वृत्त (unit circle) में, क्षैतिज भुजा Cosine है, लंबवत भुजा Sine है, और कर्ण (त्रिज्या) बिल्कुल 1 है।","आइए इन नामों को वापस पाइथागोरस प्रमेय में रखें।\\n\\n$$$ \\n a^2 + b^2 = c^2 \\n $$$\\n\\n'a' को Sine से, 'b' को Cosine से, और 'c' को 1 से बदलें। हमें मास्टर आइडेंटिटी (Master Identity) मिलती है:\\n\\n$$$ \\n \\\\sin^2(\\\\theta) + \\\\cos^2(\\\\theta) = 1 \\n $$$\\n\\nयह शक्तिशाली नियम Sine और Cosine को हमेशा के लिए जोड़ता है। यदि आप एक को जानते हैं, तो आप हमेशा दूसरे को पा सकते हैं! नियम को प्रकट करने के लिए **'Test Identity'** पर क्लिक करें।"]];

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

        let configIndex = 0;
        for (let i = 0; i < lessonsData.length; i++) {
            const lessonIndex = i + 6; // Lesson 7 to 10
            let lesson = await prisma.lesson.findFirst({
                where: { chapterId: ch.id, order: lessonIndex + 1 }
            });

            if (!lesson) {
                 lesson = await prisma.lesson.create({
                     data: {
                         title: isHindi ? lessonsData[i].hiTitle : lessonsData[i].title,
                         order: lessonIndex + 1,
                         chapterId: ch.id
                     }
                 });
            }

            const slideIndices = lessonsData[i].configs;
            for (let j = 0; j < slideIndices.length; j++) {
                const configCode = configFunctions[configIndex];
                const contentEn = slideContentsEnStr[i][j];
                const contentHi = slideContentsHiStr[i][j];
                const activeContent = isHindi ? contentHi : contentEn;
                const wrappedConfig = `(${configCode})(0)`; 
                
                const slide = await prisma.slide.findFirst({
                    where: { lessonId: lesson.id, order: j + 1 }
                });

                if (slide) {
                    await prisma.slide.update({
                        where: { id: slide.id },
                        data: {
                            sandboxConfigJson: wrappedConfig,
                            title: activeContent.substring(0, 30),
                            content: activeContent,
                        }
                    });
                } else {
                    await prisma.slide.create({
                        data: {
                            lessonId: lesson.id,
                            order: j + 1,
                            sandboxConfigJson: wrappedConfig,
                            title: activeContent.substring(0, 30),
                            content: activeContent,
                        }
                    });
                }
                configIndex++;
            }
        }
    }
    console.log("Chapter 10 Phase 3 seeded successfully.");
}

seed()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });

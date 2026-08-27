# LearnIt Sandbox Engine Catalog

This document is the **centralized source of truth** for all visual engines, interactive playgrounds, SVG components, and static visual assets currently supported by the LearnIt platform. 

> **Agent Instruction:** Whenever you add a new Sandbox Engine, an SVG object type, or upload a new interactive asset to `/public/assets`, you **MUST** update this file to reflect the new capability.

---

## 1. Playground Engines
These are the core React components that handle rendering and user interaction based on the `playgroundType` defined in the `sandboxConfigJson` database schema.

| Engine | Schema Version | Description | Key Features |
| :--- | :--- | :--- | :--- |
| **`2D_MATH`** | v1 / v2 | 2D Graphing Engine | Renders functions (`f(x)=sin(x)`), points, labels, and adjustable slider variables. |
| **`3D_PHYSICS`** | v2 | 3D Physics Engine | Uses Three.js to render 3D scenes (e.g., vectors, particles). Supports `responsiveLayout`. |
| **`SVG_SCENE`** | v2 | Direct Touch/Mouse Dragging Vector Engine | Direct canvas drag interaction on vectors & points. Magnetic angle snapping to $0^\circ, 30^\circ, 45^\circ, 60^\circ, 90^\circ, 180^\circ$ with crisp 10ms haptics. Animates SVG elements via mathematical bindings, `strokeDashoffset`, and `cx`/`cy` pivoting. |
| **`EXPRESSION`** | v1 / v2 | Mathematical Expression Sandbox | Allows users to write and evaluate complex mathematical expressions dynamically. |
| **`QUIZ`** | v2 | Interactive Quizzes | Overrides graphing tools to present multiple-choice or input-based questions. Supports pagination via a `config.quizzes` array, triggering confetti upon full completion. |
| **`BAKED_ANIMATION`**| v3 | Media Player & Interactive Zones | Renders WebM, MP4, GIF, or SVG files. Supports **Interactive Click Zones** for "Observation Challenges" with win states and toast feedback. |
| **`DRAG_AND_DROP`**| v3 | Virtual Measuring Tools | Renders a central video/image (`mediaUrl`) and provides a tray of draggable tools (e.g., Ruler, Scale). Dropping tools reveals quantitative properties. |
| **`CLASSIFICATION`**| v3 | Category Sorting Activity | Renders a tray of draggable items and a grid of drop zones. Automatically validates drops based on `targetCategory` and fires success/failure toasts. |
| **`FUNCTION_MACHINE`**| v4 | Interactive Function Visualization | Renders a flexible visual machine (Input -> Rule -> Output). Supports `BASIC`, `GROWING_CIRCLE`, `DRAG_DROP`, and `REVERSIBLE` modes. |
| **`TRIG_WAVE_UNROLLER`**| v5 | Generalized Wave Function Engine | Abstract 30 FPS synchronized engine connecting unit circle rotations to unrolling wave graphs (Sine, Cosine, Harmonic Motion). |


---

## 2. SVG Assets (`SVG_SCENE`)
When using the `SVG_SCENE` engine, you can spawn any of the following pre-built React SVG components by specifying the `assetType` property in the object array.

- **`gear`**: A mechanical gear that can be scaled and rotated (`rotation` bindings).
- **`cannon`**: A cannon graphic used for projectile physics simulations.
- **`ball`**: A simple sphere/ball for physics and kinematics (`x`/`y` position bindings).
- **`rocket`**: A spaceship graphic for acceleration/thrust visualizations.
- **`fraction`**: A reusable stacked fraction that accepts `numerator` and `denominator` props.
- **`raw_svg` / `custom`**: A fallback component that attempts to render arbitrary SVG strings.
- **`custom_svg`**: Advanced modular SVG asset. Supports passing a raw `<path d="...">` directly via `customProps.svgPath`. Also supports custom rotation origins (`customProps.cx` and `customProps.cy`) and moving line animations via `strokeDashoffset` bindings.

---

## 3. Public Media Assets (`BAKED_ANIMATION`)
The following static media files are available in `public/assets/interactives/` for use in the `BAKED_ANIMATION` engine (or any future engines). 

*When uploading new assets, prefer **WebM** for video (for transparency & performance) and **SVG** for graphics.*

- `/assets/interactives/candle_melting.gif` - Used for observation challenges (entropy, time, physical change).
- `/assets/interactives/observation_challenge.svg` - A fallback vector file for basic interaction testing.

## 4. Course Visual Assets (`public/assets/images`)
The following highly illustrative static SVGs are used as visual centerpieces for specific course slides. They are designed to be reusable for general mathematical concepts.

**Chapter 1: Mathematical Foundations**
- `/assets/images/questions_world.svg` - Abstract visualization of physics concepts (distance, speed).
- `/assets/images/physical_objects.svg` - Shows physical apples vs abstract concepts.
- `/assets/images/math_language.svg` - Equation parsing breakdown.
- `/assets/images/growing_math.svg` - A math tree growing from arithmetic to calculus.
- `/assets/images/measurable_properties.svg` - Properties of an apple (mass, temperature, speed).
- `/assets/images/static_bicycle.svg` - A stationary bicycle blueprint.

**Chapter 2: What is a number?**
- `/assets/images/ch2/ch2_l1_s1_shepherd.svg` - 1-to-1 physical matching concept.
- `/assets/images/ch2/ch2_l1_s2_abstraction.svg` - Transition from physical to abstract symbols.
- `/assets/images/ch2/ch2_l1_s3_concept.svg` - Mental models vs physical reality (hand grasping apples vs glowing 3).
- `/assets/images/ch2/ch2_l1_s4_logic.svg` - Math as a predictive tool (3+2=5 in a thought bubble).
- `/assets/images/ch2/ch2_l1_s5_everywhere.svg` - Montage of numbers in reality (price tag, clock, code).
- `/assets/images/ch2/ch2_l1_s6_limits.svg` - Thermometer dropping below zero (limits of counting).
- `/assets/images/ch2/ch2_l2_s1_debt.svg` - Empty physical basket vs ghost apples (debt).
- `/assets/images/ch2/ch2_l2_s2_coins.svg` - Positive/negative numbers as two sides of a coin.
- `/assets/images/ch2/ch2_l2_s3_numberline.svg` - Number line with directional walking paths.
- `/assets/images/ch2/ch2_l2_s4_opposites.svg` - Positive and negative blocks merging to zero.
- `/assets/images/ch2/ch2_l2_s5_belowzero.svg` - Real world negatives (thermometer, submarine, bank app).
- `/assets/images/ch2/ch2_l2_s6_slice.svg` - Apple being sliced (teaser for fractions).
- `/assets/images/ch2/ch2_l3_s1_between.svg` - Apple half placed precisely on a number line.
- `/assets/images/ch2/ch2_l3_s2_ratio.svg` - Anatomy of the fraction 1/2.
- `/assets/images/ch2/ch2_l3_s3_zooming.svg` - Infinitely zooming number line.
- `/assets/images/ch2/ch2_l3_s4_precision.svg` - Fractions in the real world (measuring cup, stock, ruler).
- `/assets/images/ch2/ch2_l3_s5_square.svg` - 1x1 square with glowing diagonal (teaser for irrationals).
- `/assets/images/ch2/ch2_l4_s1_diagonal.svg` - 1x1 square diagonal failing to be a fraction.
- `/assets/images/ch2/ch2_l4_s5_venn.svg` - Nested Venn Diagram showing Rational and Irrational division inside the Master Collection.
- `/assets/images/ch2/ch2_l5_s1_sorting.svg` - Visualizes chaotic raw numbers being sorted into structured systemic shelves.
- `/assets/images/ch2/ch2_l5_s2_nested.svg` - Top-down isometric 2D trays demonstrating the nested property of Counting, Integers, and Rationals.
- `/assets/images/ch2/ch2_l5_s3_halves.svg` - The full Venn diagram wrapped in a glowing gold "Real Numbers" ring.
- `/assets/images/ch2/ch2_l5_s4_slider.svg` - A glowing, continuous solid number line with a digital slider mapped to points.
- `/assets/images/ch2/ch2_l5_s5_arrows.svg` - Opposite facing arrows on the number line bridged by a "Size = 100" magnitude bracket.
- `/assets/images/ch2/ch2_l6_s1_gas.svg` - Two wireframe cars moving in opposite directions, reading the exact same fuel used on a gas gauge.
- `/assets/images/ch2/ch2_l6_s2_operator.svg` - Large glowing typography illustrating the absolute value operator stripping a negative sign to reveal pure magnitude.
- `/assets/images/ch2/ch2_l6_s3_laser.svg` - An industrial laser scanning a metal rod to calculate absolute error tolerance limits.
- `/assets/images/ch2/ch2_l6_s4_rocket.svg` - A rocket flying past exponentially growing numbers towards infinity.
- `/assets/images/ch2/ch2_l7_s1_plus_one.svg` - A massive 999,999,999,999 with a +1 dropping in to show that you can always keep counting.
- `/assets/images/ch2/ch2_l7_s2_figure_eight.svg` - An glowing infinity track with a traveling dot, representing direction instead of a destination.
- `/assets/images/ch2/ch2_l7_s3_two_panels.svg` - A split-screen showing both positive and negative number lines zooming to infinity.
- `/assets/images/ch2/ch2_l7_s4_orbit.svg` - A rocket on an orbital trajectory curve, introducing calculus and continuous change.
- `/assets/images/ch2/ch2_l7_s5_morph_x.svg` - The culmination of Chapter 2, where the real number line morphs into a glowing letter 'x'.

### Chapter 3: Variables
- `/assets/images/ch3/ch3_l1_s1_box.svg` - Contrasts known apples with an unknown quantity in a closed cardboard box.
- `/assets/images/ch3/ch3_l1_s2_placeholder.svg` - A glowing 'x' floating above the mysterious cardboard box.
- `/assets/images/ch3/ch3_l1_s3_metaphor.svg` - Glowing orbs dropping into and out of an 'apples' box, demonstrating changing variables.
- `/assets/images/ch3/ch3_l1_s4_next.svg` - A variable box interacting with a constant number block via a glowing plus sign.
- `/assets/images/ch3/ch3_l2_s1_mix.svg` - A thought bubble visualizing the combination of known apples and an unknown box.
- `/assets/images/ch3/ch3_l2_s2_expression.svg` - A diagram labeling the known and unknown parts of the expression `x + 5`.
- `/assets/images/ch3/ch3_l2_s3_multiply.svg` - The expression `x + x` visually morphing into the multiplication `2 × x`.
- `/assets/images/ch3/ch3_l2_s4_next.svg` - Two variable boxes connected by a pulsing line to tease relationships.
- `/assets/images/ch3/ch3_l3_s1_affect.svg` - A stack of boxes driving two glowing axes upwards to show dependent change.
- `/assets/images/ch3/ch3_l3_s2_formula.svg` - The formula `t = b × 5` with arrows showing that an input increase forces an output increase.
- `/assets/images/ch3/ch3_l3_s3_conclusion.svg` - The relationship equation shatters into a scatter plot, teasing the upcoming Functions chapter.
- `/assets/images/ch2/ch2_l4_s2_compare.svg` - Side-by-side comparison of rational vs irrational decimals.
- `/assets/images/ch2/ch2_l4_s3_gaps.svg` - Missing puzzle pieces (pi, root 2) dropping into gaps.
- `/assets/images/ch2/ch2_l4_s4_universe.svg` - Physical examples of irrational numbers in nature and geometry.
- `/assets/images/ch2/ch2_l4_s5_buckets.svg` - Number buckets pouring into a unified river.

### Chapter 4: Algebraic Expressions
- `/assets/images/ch4_algebra/ch4_l1_s1_box_blocks.svg` - Variable box and 3 constant blocks
- `/assets/images/ch4_algebra/ch4_l1_s2_like_terms.svg` - Like terms representation ($2x$ and $3x$)
- `/assets/images/ch4_algebra/ch4_l1_s3_combine_terms.svg` - Motion graphic combining like terms to $5x$
- `/assets/images/ch4_algebra/ch4_l1_s4_non_like_terms.svg` - Incompatible terms bouncing off each other
- `/assets/images/ch4_algebra/ch4_l2_s1_groups.svg` - 3 identical grouped sets of blocks
- `/assets/images/ch4_algebra/ch4_l2_s2_distribute_arcs.svg` - Distribution multiplication arcs
- `/assets/images/ch4_algebra/ch4_l2_s3_distribute_result.svg` - Blocks cleanly organized after distribution
- `/assets/images/ch4_algebra/ch4_l3_s1_messy_pile.svg` - Messy unorganized pile of blocks
- `/assets/images/ch4_algebra/ch4_l3_s2_gcf.svg` - Emphasizing the Greatest Common Factor
- `/assets/images/ch4_algebra/ch4_l3_s3_factored.svg` - Blocks perfectly packed into identical boxes
- `/assets/images/ch4_algebra/ch4_l4_s1_polynomial_blocks.svg` - Legend for polynomial blocks ($x^2$, $x$, $1$)
- `/assets/images/ch4_algebra/ch4_l4_s2_add_polynomials.svg` - Combining polynomial groups visually
- `/assets/images/ch4_algebra/ch4_l4_s3_subtract_annihilate.svg` - Positive and negative blocks annihilating each other
- `/assets/images/ch4_algebra/ch4_l4_s4_area_model.svg` - Empty geometric FOIL grid
- `/assets/images/ch4_algebra/ch4_l5_s1_rational_expr.svg` - Visual highlighting of polynomial numerators and denominators

### Chapter 5: Functions
- `/assets/images/ch4/ch4_l1_s1_pairs.svg` - Two pairs (Time $\rightarrow$ Distance, Fuel $\rightarrow$ Weight).
- `/assets/images/ch4/ch4_l1_s2_car.svg` - A moving car tracking position vs. time.
- `/assets/images/ch4/ch4_l1_s3_rule.svg` - A clean Input $\rightarrow$ Rule $\rightarrow$ Output diagram.
- `/assets/images/ch4/ch4_l1_s4_mystery.svg` - The "Rule" box glowing with a question mark.
- `/assets/images/ch4/ch4_l2_s1_vending.svg` - A vending machine highlighting inputs (buttons) and outputs (drinks).
- `/assets/images/ch4/ch4_l2_s3_earnings.svg` - Hours Worked $\rightarrow$ Wage $\rightarrow$ Earnings diagram.
- `/assets/images/ch4/ch4_l2_s4_indep.svg` - Highlighting the independent variable (Hours Worked).
- `/assets/images/ch4/ch4_l2_s5_dep.svg` - Highlighting the dependent output (Earnings) calculating.
- `/assets/images/ch4/ch4_l2_s6_shorthand.svg` - A long sentence crossed out, replaced by a glowing math symbol.
- `/assets/images/ch4/ch4_l3_s1_whiteboard.svg` - A person exhaustedly writing a long paragraph on a whiteboard.
- `/assets/images/ch4/ch4_l3_s2_fx.svg` - The formal $f(x)$ notation visualized as a machine.

### Chapter 8 & 9: Graphing & The Coordinate Plane
- `getL1S1Config`: City Map visual with Town Square star and animated vector path (3 East, 2 North).
- `getL1S2Config`: Origin $(0, 0)$ reference badge overlaid on Cartesian grid lines.
- `getL1S3Config`: High-contrast Blue X-Axis and Green Y-Axis meeting at Origin.
- `getL2S1Config`: Step-by-step ordered pair walking path $(3, 4)$ leading to treasure chest.
- `getL2S2Config`: 4-quadrant coordinate plane with interactive marker sliders to find hidden key at $(-2, -3)$.
- `getL3S1Config`: Graphing line rule $Y = X$ with sequential point plotting buttons.
- `getL3S2Config`: Interactive train runner gliding along line $Y = X$ with real-time coordinate badge.
- `getL4S1Config`: Rise over Run stair-step building animation with slope $= 2$.
- `getL4S2Config`: Slope steepness slider ($0$ to $4$) with dynamic hiker posture (flat 🚶, normal 🏃, climb 🧗) and Right Triangle highlight.
- `getL5S1Config`: Parallel lines race track with CSS cubic-bezier animated runners on $Y = X + 3$ and $Y = X$.
- `getL5S2Config`: Vertical translation slider shifting Red line Y-intercept up and down.

### Chapter 9: Inequalities (Rules and Boundaries)
- `getL1S1Config`: Interactive Height Requirement Gate ($H \ge 4$) with rider height slider, limit line, and allowed/denied status pill.
- `getL1S2Config`: 4-Symbol Inequality Card grid ($<, >, \le, \ge$) highlighting strict vs inclusive bounds.
- `getL2S1Config`: Dynamic Number Line toggling between hollow circle ($x > 3$) and solid circle ($x \ge 3$).
- `getL2S2Config`: Compound Inequality Bounded Zone slider ($2 < x \le 7$) highlighting range segment.
- `getL3S1Config`: Equation shifting balance card for isolating variable ($x + 3 > 7 \implies x > 4$).
- `getL3S2Config`: Negative Flip Rule machine (`-2x > 6` $\implies$ `x < -3`) with dynamic sign flipper.
- `getL4S1Config`: 2D Boundary Line toggle switching between Solid Line ($y \le x + 1$) and Dashed Line ($y < x + 1$).
- `getL4S2Config`: Half-Plane solution region shading animator for 2D inequalities.

### Chapter 10: Trigonometry Basics
- `getL1S1Config`: Interactive Right-Angled Triangle side identifier highlighting Hypotenuse, Opposite, and Adjacent.
- `getL2S1Config`: Pythagoras Theorem Area Combiner ($a^2 + b^2 = c^2$) joining 3² and 4² squares into 5² hypotenuse square.
- `getL3S1Config`: Sine Ratio locking animator ($\sin 30^\circ = 0.5$) with 2x triangle scaling.
- `getL4S1Config`: Three Fundamental Ratios visualizer switching between Sine (SOH), Cosine (CAH), and Tangent (TOA).
- `getL5S1Config`: SOH CAH TOA solver isolating missing side ($\tan 40^\circ = \text{Opp}/10 \implies \text{Opp} \approx 8.39$).
- `getL6S1Config`: Inverse Trigonometry angle lookup calculator ($\sin^{-1} 0.6 \approx 36.9^\circ$).
- `getL7S1Config`: Pythagorean Identity substitution step-by-step solver ($\sin^2\theta + \cos^2\theta = 1$).

---

## Maintenance Rules
1. If you add a new file to `src/components/sandbox/playgrounds`, update the **Playground Engines** table.
2. If you add a new file to `src/components/sandbox/assets`, map it in `SVGSandbox2D.tsx` and update the **SVG Assets** list here.
3. If you place a new media file into `public/assets/interactives` or `public/assets/images`, log its path and purpose in the appropriate list.

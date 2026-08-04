# LearnIt Centralized Learning Curve & Terminology Progression Matrix

## 1. Overview & Purpose

LearnIt is built on a fundamental principle: **Understand, Don't Memorize**. 

To deliver a consistent, user-friendly, and progressive learning experience, every course, chapter, lesson, and slide must adhere to a strict **Learning Curve & Terminology Progression Matrix**.

This matrix dictates:
1. **Target Knowledge Level**: What background knowledge is assumed for each course.
2. **Approved Everyday Metaphors**: Physical, real-world examples that ground abstract mathematical concepts.
3. **Allowed vs Forbidden Terminology**: Exactly which terms are permitted at each learning level, preventing jargon overload (e.g., using "Encryption Ciphers" or "Bijective Mappings" in beginner function lessons).
4. **Progressive Ramp-Up**: The exact sequence from **Curiosity $\to$ Reality Metaphor $\to$ Visual Mental Model $\to$ Mathematical Shorthand $\to$ Formal Definition**.

---

## 2. Universal Learning Curve Principles

```text
Level 1: Everyday Reality (Intuition & Metaphors)
       ↓
Level 2: Visual Mental Model (Interactive SVG / Sandboxes)
       ↓
Level 3: Mathematical Shorthand (Notation & Equations)
       ↓
Level 4: Formal Definitions & Problem Solving
       ↓
Level 5: Multi-Variable Systems & Real-World Applications
```

### Core Rules for Content Authors & AI Agents

1. **The "No Jargon Leakage" Rule**:
   - Never introduce advanced computer science, engineering, or university-level terminology into foundational courses.
   - Example: In introductory functions, **DO NOT** use *Encryption/Decryption Ciphers*, *Set-Theoretic Mappings*, or *Bijection*. Use **Vending Machines** and **Gift Wrapping/Unwrapping**.

2. **The "Introduce-Once" Localization Rule**:
   - In non-English courses (e.g., Hindi/Hinglish), introduce complex technical terms with their English counterpart in parentheses **exactly once per chapter**.
   - Example: `प्रांत (Domain)`, `परिसर (Range)`, `अवकलन (Derivative)`.
   - After the first introduction, use modern conversational terms naturally.

3. **The "Scannability & Math Formatting" Rule**:
   - Never throw dense walls of text at the learner. Use short 1–2 sentence blocks with clean line breaks (`\n\n`).
   - **No Inline Math for Equations**: Always break equations into centered block math lines (`$$\n...\n$$`).
   - **No Horizontal Scrollbars**: Keep math blocks concise and multi-lined so they fit comfortably on mobile screens.

4. **The "Interactive State Button" Rule**:
   - Function machine buttons must include processing delays (`delayMs: 1200`) and animated machine states (`⚙️ Processing...`) to allow learners time to think before seeing results.

---

## 3. Course Learning Curve & Terminology Progression Matrix

### Course 1: Mathematical Foundations (गणितीय नींव)

#### Level: Beginner to Intermediate (Grades 8–12 & Lifelong Learners)

---

### Chapter 1: Rates of Change & Motion (गति और परिवर्तन की दर)

- **Target Audience Level**: Level 1 (Pure Beginner)
- **Core Educational Objective**: Understand rate of change and slope as real-world physical measurements before introducing formal graphing or algebra.
- **Approved Everyday Metaphors**:
  - 🚲 **Bicycle Hill Climb**: Steeper hill = higher effort / greater slope.
  - 🕯️ **Melting Candle**: Shrinking height over time = negative rate of change.
  - ⏰ **Clock Hands**: Continuous rotation over time = steady speed.
- **Allowed Terminology**:
  - Speed, steepness, slope, rate of change, input (time), output (distance/height), change ($\Delta$).
- **Forbidden Terminology**:
  - Instantaneous limit, Tangent vector, Derivative ($\frac{dy}{dx}$), Infinitesimal, Differential geometry.
- **Progression Sequence**:
  1. *Lesson 1*: Bicycle hill climb $\to$ "How steep is this path?"
  2. *Lesson 2*: Melting candle $\to$ "How fast is height shrinking per minute?"
  3. *Lesson 3*: Plotting points $\to$ "Connecting dots into a slope line".
  4. *Lesson 4*: Shorthand slope formula $\to$ $\text{Slope} = \frac{\Delta y}{\Delta x}$.

---

### Chapter 2: Linear Equations & Systems (रैखिक समीकरण और प्रणाली)

- **Target Audience Level**: Level 1 (Beginner)
- **Core Educational Objective**: Understand algebra as maintaining physical balance on a scale rather than memorizing rules like "move to the other side and flip the sign".
- **Approved Everyday Metaphors**:
  - ⚖️ **Balance Scale**: Mystery box + weights on left scale must balance weights on right scale.
  - 🛒 **Grocery Store Bill**: Total price = item count $\times$ unit cost.
- **Allowed Terminology**:
  - Balance, unknown variable ($x$), equal sign ($=$), both sides, slope-intercept form ($y = mx + c$).
- **Forbidden Terminology**:
  - Matrix elimination, Determinants, Gaussian reduction, Row echelon form, Vector space spans.
- **Progression Sequence**:
  1. *Lesson 1*: Physical balance scale with weights $\to$ "What must be inside the mystery box?"
  2. *Lesson 2*: Subtracting equal weight from both sides.
  3. *Lesson 3*: Graphing $y = mx + c$ as a straight line road.
  4. *Lesson 4*: Finding the intersection point of two intersecting lines.

---

### Chapter 7: Functions & Relations (फलन और संबंध)

- **Target Audience Level**: Level 2 (Beginner to Early Intermediate)
- **Core Educational Objective**: Understand functions as predictable processing machines with inputs, outputs, domain rules, ranges, composite chains, and inverse operations.
- **Approved Everyday Metaphors**:
  - 🍫 **Lesson 1 (What is a Function?)**: Vending Machine (Pressing `A1` predictably yields Chocolate).
  - 🪴 **Lesson 2 (Inputs & Outputs)**: Plant Growth (Water added $\to$ Height gained).
  - 📝 **Lesson 3 (Notation)**: Shorthand evolution from wordy descriptions $\to$ $f(x) = x + 3$.
  - 🍞 **Lesson 4 (The Domain)**: Toaster (Bread is allowed input; Rock is invalid and breaks machine).
  - 🎯 **Lesson 5 (The Range)**: Catapult (Spring tension launches rocks $0\text{--}50\text{ m}$; $>50\text{ m}$ is out of range).
  - 🪑 **Lesson 6 (Composite Functions)**: Factory Assembly Line (Machine $f$ shapes wood $\to$ Machine $g$ paints red chair).
  - 🎁 **Lesson 7 (Inverse Functions)**: Gift Wrapper & Unwrapper (Machine $f$ wraps toy into present $\to$ Inverse Machine $f^{-1}$ unwraps present to return toy).
  - 🍦 **Lesson 8 (Master Key)**: Ice Cream Stand Chain (Temperature $\to$ Customers $\to$ Profit).
- **Allowed Terminology**:
  - Function $f(x)$, Machine, Input ($x$), Output ($y$), Domain (Allowed Inputs), Range (Possible Outputs), Composite Function $g(f(x))$, Inverse Function $f^{-1}(x)$.
- **Forbidden Terminology**:
  - Bijective, Injection, Surjection, Codomain (in initial lessons), Encryption/Decryption Ciphers, Homomorphisms.
- **Progression Sequence**:
  1. Predictability idea (Vending machine).
  2. Cause & Effect (Plant growth).
  3. Concise Notation ($f(x)$).
  4. Boundaries of Inputs (Domain) & Outputs (Range).
  5. Chaining Machines (Composite $g(f(x))$).
  6. Undoing Actions (Inverse $f^{-1}(x)$).
  7. Full Real-World System (Ice cream stand).

---

### Chapter 8: Exponential & Logarithmic Functions (घातांक और लघुगणक)

- **Target Audience Level**: Level 3 (Intermediate)
- **Core Educational Objective**: Understand compounding rapid growth and its inverse operation (logarithms) through physical scaling.
- **Approved Everyday Metaphors**:
  - 🧫 **Bacteria Doubling**: 1 cell becomes 2, then 4, 8, 16...
  - 📄 **Paper Folding**: Folding paper doubles its thickness every fold.
  - 🌋 **Earthquake Richter Scale**: Each point on the scale is 10 times stronger (Logarithmic scale).
- **Allowed Terminology**:
  - Exponent, power, base, growth rate, doubling time, Logarithm ($\log_b x$), natural base ($e$).
- **Forbidden Terminology**:
  - Complex exponents ($e^{i\theta}$), Analytic continuation, Transcendental field theory.

---

### Chapter 9: Calculus Fundamentals — Derivatives & Integrals (अवकलन और समाकलन)

- **Target Audience Level**: Level 4 (Intermediate to Advanced)
- **Core Educational Objective**: Transition from average rates of change to instantaneous rates (derivatives) and accumulated totals (integrals).
- **Approved Everyday Metaphors**:
  - 🚗 **Car Speedometer**: Instantaneous speed at an exact moment (Derivative).
  - 🪣 **Filling Water Bucket / Accumulating Slices**: Adding up thin slices to find total area/volume (Integral).
- **Allowed Terminology**:
  - Instantaneous speed, tangent line slope, derivative ($\frac{df}{dx}$), area under curve, integral ($\int f(x) dx$).
- **Forbidden Terminology**:
  - Lebesgue measure theory, Epsilon-Delta ($\varepsilon\text{--}\delta$) formal metric space proofs in introductory lessons, Differential forms on manifolds.

---

## 4. Author & AI Agent Audit Checklist

Whenever creating a new course, chapter, or lesson, run this 5-point audit:

- [ ] **1. Metaphor Verification**: Is the concept introduced using an approved physical everyday metaphor before introducing notation?
- [ ] **2. Jargon Audit**: Are there any forbidden terms for the lesson's target level?
- [ ] **3. Math Formatting Audit**: Are all equations separated into clean block math (`$$\n...\n$$`) with double line breaks? Are math blocks free of horizontal scrollbars?
- [ ] **4. Interactive UX Audit**: Do action buttons hide with `visibleWhen` upon state change? Do function machine actions include processing delays and animated machine indicators?
- [ ] **5. Localization Audit**: Is the English equivalent included in parentheses for key terms once per chapter in Hindi slides (e.g. `प्रांत (Domain)`)?

---

*Maintainer Note: Update this document whenever a new course, chapter, or major visual engine is added to the LearnIt catalog.*

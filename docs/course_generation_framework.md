# LearnIt Chapter Generation Framework v1

## Chapter Metadata
- **chapter_number:** 
- **chapter_title:** 
- **course:** 
- **difficulty:** 
- **estimated_time:** 
- **prerequisites:** 
- **learning_objectives:** 
- **keywords:** 

---

## 1. Chapter Goal
**Purpose:** Explain why this chapter exists.
**Answer:**
- Why is this topic important?
- What problem does it solve?
- Why should the student care?
*(Maximum: 300 words)*

## 2. Big Question
Every chapter begins with one intriguing question.
*Examples:*
- Why do numbers exist?
- What is a function?
- Can something change infinitely slowly?
- Why is zero factorial equal to one?
*(This question should remain in the student's mind throughout the chapter.)*

## 3. Motivation
Start from reality. **Never from definitions.**
Use: everyday life, science, games, engineering, history.
Show where this concept naturally appears.

## 4. Mental Model
Before introducing any notation, **build intuition.**
*Examples:*
- Variables → Empty boxes
- Functions → Machines
- Derivatives → Speedometer
- Integrals → Accumulation
- Vectors → Arrows
- Limits → Zooming

*(The AI should always introduce at least one strong mental model.)*

## 5. Concept Breakdown
Break the chapter into atomic sections.
Each section should teach only **ONE** idea. Never mix multiple concepts.

### Section Template
- **Learning Goal:** One sentence.
- **Guiding Question:** A question students should answer by the end.
- **Explanation:** Simple, concise, intuition first, formalism later.
- **Visual Requirements:** Specify every visual needed (Visual Type, Description). Describe visuals, do not generate images.
- **Interactive Requirements (If beneficial):** Describe the Interaction Type, Goal, and Feedback (Pseudo-specification, not code).
- **Examples:** At least 3 examples ordered (Easy → Medium → Real World).
- **Counter Example:** Show where the idea fails (e.g., A relation that is NOT a function).
- **Key Insight:** One memorable sentence (e.g., "Mathematics studies relationships, not isolated numbers.")
- **Reflection Question:** Open-ended conceptual question.
- **Quick Check:** 2–5 conceptual questions. Avoid calculation unless necessary.

## 6. Checkpoint
After several sections, generate:
- Summary
- Mini challenge
- Knowledge check
- Connection to previous sections

## 7. Common Misconceptions
List misconceptions. For each:
- Misconception
- Why students think this
- Correct explanation

## 8. Real World Applications
Show: Problem → How this concept helps → Where it is used.
Prefer: Physics, Biology, Economics, Computer Science, Games, Engineering, Architecture, Daily life.

## 9. Historical Perspective
*(Optional)* Only if it improves understanding. Never include history just for trivia.

## 10. Chapter Summary
Should summarize ideas, not definitions.

## 11. Concept Map
Connect this chapter to previous knowledge.
*(Example: Numbers → Variables → Functions → Graphs → Limits)*

## 12. Looking Ahead
Generate curiosity. Never simply announce the next chapter. Lead into it with a question.

---

## AI Writing Rules (CRITICAL)

1. **Rule 1:** Never begin with definitions.
2. **Rule 2:** Always begin with curiosity.
3. **Rule 3:** Notation comes after intuition.
4. **Rule 4:** Every abstract idea must have an analogy, visual, or real example.
5. **Rule 5:** Never ask students to memorize. Instead, help them discover.
6. **Rule 6:** Every section should answer exactly one question.
7. **Rule 7:** Every important concept should include: visual, interaction (if beneficial), example, counterexample, reflection.
8. **Rule 8:** Avoid unnecessary mathematics. Only introduce symbols when they genuinely simplify communication.
9. **Rule 9:** Keep explanations conversational but technically precise. Avoid textbook language.
10. **Rule 10:** Every chapter should leave students curious about the next chapter.
11. **Rule 11 (Visual Limitations):** Whenever you hit a visual or interactive limitation that exceeds the current sandbox schema, DO NOT try to generate it directly. Instead, generate a clear **Request Prompt** (a pseudo-specification detailing the required UI/UX, logic, and physics) for the user to review. The user will modify it if needed and have the Main Developer Agent build the required engine upgrade before proceeding.

---

## Teaching DNA
Attached to every concept. Every generated section must answer these questions before moving on:

**Purpose:**
Why does this concept exist?

**Problem:**
What limitation or question does it solve?

**Mental Model:**
What intuition should the student build?

**Visualization:**
How should the learner see it?

**Interaction:**
Should the learner manipulate anything?

**Examples:**
Easy → Medium → Real World

**Counterexample:**
Where does this idea fail?

**Misconceptions:**
What do students commonly misunderstand?

**Connections:**
- What prior knowledge does it rely on?
- What future concepts does it enable?

**Takeaway:**
One sentence the learner should remember.

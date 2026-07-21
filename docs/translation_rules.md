# LearnIt Translation & Localization Rules

When creating courses, translating content, or writing scripts for the LearnIt platform, you MUST follow these strict guidelines to ensure maximum comprehension and natural conversational tone for international audiences (specifically Hindi).

## 1. Simultaneous Translation
- **Rule:** Whenever a new course, chapter, or lesson is created in English, a translated version (e.g., Hindi) MUST be created simultaneously and linked using the `translationGroupId` metadata property.

## 2. Natural Vocabulary (Hinglish/Modern Vernacular)
- **Rule:** Do NOT use overly archaic, formal, or pure translated words for modern technology concepts.
- **Implementation:** Words like "Interactive", "Mobile", "Internet", "App", "Online", "Computer", etc., should be transliterated or used directly as they are in spoken language.
- **Example:**
  - ❌ *"यह एक संवादात्मक पाठ्यक्रम है।"* (Too formal)
  - ✅ *"यह एक interactive कोर्स है।"* (Natural)

## 3. Complex Terminology Clarification
- **Rule:** When introducing a complex mathematical, scientific, or technical term in the localized language, you MUST provide the English equivalent in parentheses immediately following the translated term.
- **Implementation:** This ensures students learn the localized term without losing the global context.
- **Example:**
  - ✅ *"इस प्रक्रिया को अवकलन (Derivative) कहा जाता है।"*
  - ✅ *"हम गुरुत्वाकर्षण (Gravity) के प्रभाव का अध्ययन करेंगे।"*

## 4. Single-Definition Rule (Per Chapter)
- **Rule:** The English parenthesis clarification (Rule 3) should only happen **ONCE per chapter**.
- **Implementation:** If you use "अवकलन (Derivative)" in a lesson, any subsequent mentions throughout the entire chapter (in current or future lessons) should just be "अवकलन" or "derivative" depending on flow, but do NOT keep repeating the parenthesis definition. You may re-introduce the parenthesis once when starting a brand new chapter.
  - ❌ *"अवकलन (Derivative) महत्वपूर्ण है क्योंकि अवकलन (Derivative) हमें..."* 
  - ✅ *"अवकलन (Derivative) महत्वपूर्ण है क्योंकि अवकलन हमें..."*

## 5. Scripting & Narration
- **Rule:** When generating text-to-speech narration scripts or lesson dialogs in Hindi, apply all the rules above. The script must sound like a modern, bilingual educator (conversational Hinglish) rather than a rigid textbook.

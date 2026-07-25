import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const englishChapterId = 'e25d5153-da2d-41f6-82a3-de9bd3f8396b';
const hindiChapterId = 'd5a76732-b075-4efe-9aa6-af3256e32520';

const lesson2En = {
  title: 'Objects and Quantities',
  order: 2,
  chapterId: englishChapterId,
  slides: [
    {
      title: 'Objects and Quantities',
      order: 1,
      isPreview: true,
      sandboxConfigJson: '{"playgroundType": "SVG_SCENE", "variables": [], "objects": [], "message": "Pending DIAGRAM_REVEAL engine upgrade (See request_prompt_CH1_L2.md)"}',
      content: `Look around you.

You might see a chair, a phone, a bottle, a tree, or a book.

These are **objects**.

An object simply exists.

But mathematics usually isn't interested in the object itself.

Instead, it asks questions like:

- How tall is it?
- How heavy is it?
- How fast is it moving?
- How hot is it?
- How far away is it?

These questions aren't about the object—they're about its **properties**.

A property is a characteristic of an object.

For example, a car has a speed. A tree has a height. A book has a number of pages. A bottle has a volume.

However, saying "this tree has height" is still incomplete. We need to know **how much**.

That's where **quantities** come in.

A quantity gives a measurable value to a property.

For example:
- Height: 12 meters
- Speed: 80 km/h
- Temperature: 25°C
- Mass: 6 kilograms

Notice what happened.

The object never changed. We simply described one of its properties using a quantity.

This is what mathematics does every day. It helps us describe the world precisely.`
    },
    {
      title: 'Examples in Reality',
      order: 2,
      isPreview: true,
      sandboxConfigJson: JSON.stringify({
        playgroundType: "BAKED_ANIMATION",
        mediaUrl: "/assets/interactives/real_world_examples.jpg",
        playbackOptions: { loop: false, showControls: false }
      }),
      content: `### Example 1 — Easy
A pencil.
- **Property:** Length
- **Quantity:** 15 cm

### Example 2 — Medium
A cup of water.
- **Property:** Temperature
- **Quantity:** 18°C

### Example 3 — Real World
A car.
- **Property:** Speed
- **Quantity:** 80 km/h

Discuss why simply saying "the car is fast" is less useful than giving a measurable quantity.`
    },
    {
      title: 'Counter Example: Numbers Are Not Enough',
      order: 3,
      isPreview: true,
      sandboxConfigJson: '{}',
      content: `Imagine someone says:

> "The answer is 25."

Is that enough information?

No.

25 what?

25 apples? 25 kilograms? 25 years? 25 kilometers?

Without knowing what is being measured, the number has no clear meaning.

**Numbers by themselves are incomplete.**`
    },
    {
      title: 'The Key Insight',
      order: 4,
      isPreview: true,
      sandboxConfigJson: '{}',
      content: `> **Objects exist. Properties describe objects. Quantities measure those properties. Mathematics works with quantities to understand the world.**

### Reflection Question
Pick any object near you.

How many different measurable properties can you identify?
Which property do you think is the most useful, and why?`
    },
    {
      title: 'Quick Check',
      order: 5,
      isPreview: true,
      sandboxConfigJson: JSON.stringify({
        playgroundType: "QUIZ",
        quizzes: [
          {
            id: "q1",
            type: "MULTIPLE_CHOICE",
            question: "Which of the following is an **object**?",
            options: [
              { id: "o1", text: "Speed", isCorrect: false, explanation: "Speed is a property, not a physical object." },
              { id: "o2", text: "Bicycle", isCorrect: true, explanation: "Correct! A bicycle is a physical object that exists." },
              { id: "o3", text: "30 km/h", isCorrect: false, explanation: "30 km/h is a quantity describing speed." },
              { id: "o4", text: "Height", isCorrect: false, explanation: "Height is a property you measure, not the object itself." }
            ]
          },
          {
            id: "q2",
            type: "MULTIPLE_CHOICE",
            question: "Which of the following is a **property**?",
            options: [
              { id: "o1", text: "5 kg", isCorrect: false, explanation: "This is a quantity (a number and a unit)." },
              { id: "o2", text: "Temperature", isCorrect: true, explanation: "Correct! Temperature is a measurable characteristic of an object." },
              { id: "o3", text: "Tree", isCorrect: false, explanation: "A tree is a physical object." },
              { id: "o4", text: "15 m", isCorrect: false, explanation: "This is a quantity (a number and a unit)." }
            ]
          },
          {
            id: "q3",
            type: "MULTIPLE_CHOICE",
            question: "Which of the following is a **quantity**?",
            options: [
              { id: "o1", text: "Distance", isCorrect: false, explanation: "Distance is a property, not a specific amount." },
              { id: "o2", text: "Apple", isCorrect: false, explanation: "An apple is an object." },
              { id: "o3", text: "250 m", isCorrect: true, explanation: "Correct! 250 m gives a specific measurable value." },
              { id: "o4", text: "Bottle", isCorrect: false, explanation: "A bottle is an object." }
            ]
          },
          {
            id: "q4",
            type: "MULTIPLE_CHOICE",
            question: "Complete the sequence: `Object ➔ ________ ➔ Quantity`",
            options: [
              { id: "o1", text: "Property", isCorrect: true, explanation: "Correct! We measure a property of an object to get a quantity." },
              { id: "o2", text: "Concept", isCorrect: false, explanation: "We need a measurable characteristic." },
              { id: "o3", text: "Measurement", isCorrect: false, explanation: "Measurement is the action, Property is the characteristic." }
            ]
          },
          {
            id: "q5",
            type: "MULTIPLE_CHOICE",
            question: "True or False: A number always has physical meaning, even without describing a property of an object.",
            options: [
              { id: "o1", text: "True", isCorrect: false, explanation: "A naked number (like '5') doesn't mean anything in physics until you attach it to a property (like '5 meters')." },
              { id: "o2", text: "False", isCorrect: true, explanation: "Correct! In the real world, a quantity only makes sense when attached to a property of an object." }
            ]
          }
        ]
      }),
      content: `Answer the questions on the interactive panel to check your understanding.`
    },
    {
      title: 'The Takeaway',
      order: 6,
      isPreview: false,
      sandboxConfigJson: '{}',
      content: `Before mathematics can measure or predict anything, it must first answer three simple questions:

1. What is the object?
2. Which property are we interested in?
3. What quantity describes that property?

This simple chain becomes the foundation for everything that follows in mathematics. 

Variables, equations, graphs, functions, and even calculus are all ways of working with these **measurable quantities** rather than the objects themselves.`
    },
    {
      title: 'Interactive Activity',
      order: 7,
      isPreview: false,
      sandboxConfigJson: JSON.stringify({
        playgroundType: "CLASSIFICATION",
        categories: ["Object", "Property", "Quantity"],
        items: [
          { id: "c1", text: "Apple", targetCategory: "Object" },
          { id: "c2", text: "Temperature", targetCategory: "Property" },
          { id: "c3", text: "25°C", targetCategory: "Quantity" },
          { id: "c4", text: "Car", targetCategory: "Object" },
          { id: "c5", text: "Speed", targetCategory: "Property" },
          { id: "c6", text: "80 km/h", targetCategory: "Quantity" },
          { id: "c7", text: "Book", targetCategory: "Object" },
          { id: "c8", text: "Mass", targetCategory: "Property" },
          { id: "c9", text: "500 g", targetCategory: "Quantity" },
          { id: "c10", text: "Tree", targetCategory: "Object" },
          { id: "c11", text: "Height", targetCategory: "Property" },
          { id: "c12", text: "12 m", targetCategory: "Quantity" }
        ]
      }),
      content: `*A drag-and-drop interactive activity will appear here once the core sandbox engine is upgraded.*

**Categories:**
- Object
- Property
- Quantity

**Cards to Sort:**
- Apple
- Temperature
- 25°C
- Car
- Speed
- 80 km/h
- Book
- Mass
- 500 g
- Tree
- Height
- 12 m`
    }
  ]
};

const lesson2Hi = {
  title: 'वस्तुएं और मात्राएं (Objects and Quantities)',
  order: 2,
  chapterId: hindiChapterId,
  slides: [
    {
      title: 'वस्तुएं और मात्राएं (Objects and Quantities)',
      order: 1,
      isPreview: true,
      sandboxConfigJson: '{"playgroundType": "SVG_SCENE", "variables": [], "objects": [], "message": "Pending DIAGRAM_REVEAL engine upgrade (See request_prompt_CH1_L2.md)"}',
      content: `अपने चारों ओर देखें।

आप एक कुर्सी, एक फोन, एक बोतल, एक पेड़ या एक किताब देख सकते हैं।

ये **वस्तुएं (objects)** हैं।

एक वस्तु बस मौजूद होती है।

लेकिन गणित को आमतौर पर वस्तु में कोई दिलचस्पी नहीं होती।

इसके बजाय, यह ऐसे सवाल पूछता है:

- इसकी ऊंचाई (height) कितनी है?
- इसका वजन कितना है?
- यह कितनी तेजी से आगे बढ़ रहा है?
- यह कितना गर्म है?
- यह कितनी दूर है?

ये सवाल वस्तु के बारे में नहीं हैं—ये उसके **गुण (properties)** के बारे में हैं।

एक गुण किसी वस्तु की विशेषता है।

उदाहरण के लिए, एक कार की एक गति (speed) होती है। एक पेड़ की एक ऊंचाई होती है। एक किताब में पन्नों की एक संख्या होती है। एक बोतल का एक आयतन (volume) होता है।

हालांकि, यह कहना कि "इस पेड़ की ऊंचाई है" अभी भी अधूरा है। हमें यह जानना होगा कि **कितनी** है।

यहीं पर **मात्राएं (quantities)** काम आती हैं।

एक मात्रा किसी गुण को एक मापने योग्य (measurable) मान देती है।

उदाहरण के लिए:
- ऊंचाई: 12 मीटर
- गति: 80 km/h
- तापमान: 25°C
- द्रव्यमान (mass): 6 किलोग्राम

ध्यान दें कि क्या हुआ।

वस्तु कभी नहीं बदली। हमने बस एक मात्रा का उपयोग करके इसके एक गुण का वर्णन किया।

गणित हर दिन यही करता है। यह हमें दुनिया का सटीक वर्णन करने में मदद करता है।`
    },
    {
      title: 'उदाहरण (Examples)',
      order: 2,
      isPreview: true,
      sandboxConfigJson: JSON.stringify({
        playgroundType: "BAKED_ANIMATION",
        mediaUrl: "/assets/interactives/real_world_examples.jpg",
        playbackOptions: { loop: false, showControls: false }
      }),
      content: `### आसान उदाहरण (Easy)
एक पेंसिल।
- **गुण:** लंबाई
- **मात्रा:** 15 cm

### मध्यम उदाहरण (Medium)
पानी का एक कप।
- **गुण:** तापमान
- **मात्रा:** 18°C

### वास्तविक दुनिया (Real World)
एक कार।
- **गुण:** गति
- **मात्रा:** 80 km/h

सोचें कि यह कहना "कार तेज है" एक मापने योग्य मात्रा देने की तुलना में कम उपयोगी क्यों है।`
    },
    {
      title: 'विपरीत उदाहरण (Counter Example)',
      order: 3,
      isPreview: true,
      sandboxConfigJson: '{}',
      content: `कल्पना करें कि कोई कहता है:

> "जवाब 25 है।"

क्या यह पर्याप्त जानकारी है?

नहीं।

25 क्या?

25 सेब? 25 किलोग्राम? 25 वर्ष? 25 किलोमीटर?

यह जाने बिना कि क्या मापा जा रहा है, नंबर का कोई स्पष्ट अर्थ नहीं है।

**नंबर अपने आप में अधूरे हैं।**`
    },
    {
      title: 'मुख्य अंतर्दृष्टि (Key Insight)',
      order: 4,
      isPreview: true,
      sandboxConfigJson: '{}',
      content: `> **वस्तुएं मौजूद हैं। गुण वस्तुओं का वर्णन करते हैं। मात्राएं उन गुणों को मापती हैं। दुनिया को समझने के लिए गणित मात्राओं के साथ काम करता है।**

### प्रतिबिंब (Reflection)
अपने आस-पास कोई भी वस्तु चुनें।

आप कितने अलग-अलग मापने योग्य गुणों की पहचान कर सकते हैं?
आपको कौन सा गुण सबसे उपयोगी लगता है, और क्यों?`
    },
    {
      title: 'ज्ञान की जांच (Quick Check)',
      order: 5,
      isPreview: true,
      sandboxConfigJson: JSON.stringify({
        playgroundType: "QUIZ",
        quizzes: [
          {
            id: "q1",
            type: "MULTIPLE_CHOICE",
            question: "निम्नलिखित में से कौन एक **वस्तु (object)** है?",
            options: [
              { id: "o1", text: "गति", isCorrect: false, explanation: "गति एक गुण है, कोई भौतिक वस्तु नहीं।" },
              { id: "o2", text: "साइकिल", isCorrect: true, explanation: "बिल्कुल सही! साइकिल एक भौतिक वस्तु है।" },
              { id: "o3", text: "30 km/h", isCorrect: false, explanation: "यह गति को दर्शाने वाली एक मात्रा है।" },
              { id: "o4", text: "ऊंचाई", isCorrect: false, explanation: "ऊंचाई एक गुण है जिसे आप मापते हैं।" }
            ]
          },
          {
            id: "q2",
            type: "MULTIPLE_CHOICE",
            question: "निम्नलिखित में से कौन सा एक **गुण (property)** है?",
            options: [
              { id: "o1", text: "5 kg", isCorrect: false, explanation: "यह एक मात्रा है (एक संख्या और एक इकाई)।" },
              { id: "o2", text: "तापमान", isCorrect: true, explanation: "बिल्कुल सही! तापमान किसी वस्तु का एक मापने योग्य गुण है।" },
              { id: "o3", text: "पेड़", isCorrect: false, explanation: "पेड़ एक भौतिक वस्तु है।" },
              { id: "o4", text: "15 m", isCorrect: false, explanation: "यह एक मात्रा है (एक संख्या और एक इकाई)।" }
            ]
          },
          {
            id: "q3",
            type: "MULTIPLE_CHOICE",
            question: "निम्नलिखित में से कौन एक **मात्रा (quantity)** है?",
            options: [
              { id: "o1", text: "दूरी", isCorrect: false, explanation: "दूरी एक गुण है, कोई विशिष्ट मात्रा नहीं।" },
              { id: "o2", text: "सेब", isCorrect: false, explanation: "सेब एक वस्तु है।" },
              { id: "o3", text: "250 m", isCorrect: true, explanation: "बिल्कुल सही! 250 m एक विशिष्ट मापने योग्य मूल्य देता है।" },
              { id: "o4", text: "बोतल", isCorrect: false, explanation: "बोतल एक वस्तु है।" }
            ]
          },
          {
            id: "q4",
            type: "MULTIPLE_CHOICE",
            question: "क्रम को पूरा करें: `वस्तु ➔ ________ ➔ मात्रा`",
            options: [
              { id: "o1", text: "गुण (Property)", isCorrect: true, explanation: "बिल्कुल सही! हम मात्रा प्राप्त करने के लिए किसी वस्तु के गुण को मापते हैं।" },
              { id: "o2", text: "विचार (Concept)", isCorrect: false, explanation: "हमें एक मापने योग्य विशेषता की आवश्यकता है।" },
              { id: "o3", text: "मापन (Measurement)", isCorrect: false, explanation: "मापन क्रिया है, गुण विशेषता है।" }
            ]
          },
          {
            id: "q5",
            type: "MULTIPLE_CHOICE",
            question: "सही या गलत: किसी चीज़ का वर्णन किए बिना भी नंबर का हमेशा एक भौतिक अर्थ होता है।",
            options: [
              { id: "o1", text: "सही (True)", isCorrect: false, explanation: "एक अकेला नंबर (जैसे '5') का भौतिक विज्ञान में तब तक कोई मतलब नहीं है जब तक कि आप इसे किसी गुण (जैसे '5 मीटर') से नहीं जोड़ते।" },
              { id: "o2", text: "गलत (False)", isCorrect: true, explanation: "बिल्कुल सही! वास्तविक दुनिया में, एक मात्रा का अर्थ तभी होता है जब वह किसी वस्तु के गुण से जुड़ी हो।" }
            ]
          }
        ]
      }),
      content: `अपनी समझ जांचने के लिए इंटरेक्टिव पैनल पर दिए गए प्रश्नों के उत्तर दें।`
    },
    {
      title: 'निष्कर्ष (Takeaway)',
      order: 6,
      isPreview: false,
      sandboxConfigJson: '{}',
      content: `इससे पहले कि गणित कुछ भी माप सके या भविष्यवाणी कर सके, उसे पहले तीन सरल सवालों का जवाब देना होगा:

1. वस्तु क्या है?
2. हम किस गुण में रुचि रखते हैं?
3. उस गुण का वर्णन करने वाली मात्रा क्या है?

यह सरल श्रृंखला गणित में आने वाली हर चीज की नींव बन जाती है। 

वेरिएबल्स, समीकरण, ग्राफ, फलन और यहां तक कि कैलकुलस भी वस्तुओं के बजाय इन **मापने योग्य मात्राओं** के साथ काम करने के तरीके हैं।`
    },
    {
      title: 'इंटरैक्टिव गतिविधि (Interactive Activity)',
      order: 7,
      isPreview: false,
      sandboxConfigJson: JSON.stringify({
        playgroundType: "CLASSIFICATION",
        categories: ["वस्तु (Object)", "गुण (Property)", "मात्रा (Quantity)"],
        items: [
          { id: "c1", text: "सेब (Apple)", targetCategory: "वस्तु (Object)" },
          { id: "c2", text: "तापमान (Temperature)", targetCategory: "गुण (Property)" },
          { id: "c3", text: "25°C", targetCategory: "मात्रा (Quantity)" },
          { id: "c4", text: "कार (Car)", targetCategory: "वस्तु (Object)" },
          { id: "c5", text: "गति (Speed)", targetCategory: "गुण (Property)" },
          { id: "c6", text: "80 km/h", targetCategory: "मात्रा (Quantity)" },
          { id: "c7", text: "किताब (Book)", targetCategory: "वस्तु (Object)" },
          { id: "c8", text: "द्रव्यमान (Mass)", targetCategory: "गुण (Property)" },
          { id: "c9", text: "500 g", targetCategory: "मात्रा (Quantity)" },
          { id: "c10", text: "पेड़ (Tree)", targetCategory: "वस्तु (Object)" },
          { id: "c11", text: "ऊंचाई (Height)", targetCategory: "गुण (Property)" },
          { id: "c12", text: "12 m", targetCategory: "मात्रा (Quantity)" }
        ]
      }),
      content: `*जब कोर सैंडबॉक्स इंजन अपग्रेड हो जाएगा तो यहां एक ड्रैग-एंड-ड्रॉप इंटरैक्टिव गतिविधि दिखाई देगी।*

**श्रेणियां (Categories):**
- वस्तु (Object)
- गुण (Property)
- मात्रा (Quantity)

**छांटने के लिए कार्ड (Cards to Sort):**
- सेब (Apple)
- तापमान (Temperature)
- 25°C
- कार (Car)
- गति (Speed)
- 80 km/h
- किताब (Book)
- द्रव्यमान (Mass)
- 500 g
- पेड़ (Tree)
- ऊंचाई (Height)
- 12 m`
    }
  ]
};

async function createLesson(lessonData: any) {
  const { slides, ...lessonInput } = lessonData;
  const lesson = await prisma.lesson.create({
    data: {
      ...lessonInput,
      slides: {
        create: slides
      }
    }
  });
  console.log(`Created lesson: ${lesson.title}`);
}

async function main() {
  await prisma.lesson.deleteMany({
    where: {
      title: { contains: 'Objects and Quantities' }
    }
  });
  await prisma.lesson.deleteMany({
    where: {
      title: { contains: 'वस्तुएं और मात्राएं' }
    }
  });

  await createLesson(lesson2En);
  await createLesson(lesson2Hi);

  // Update total lessons count
  await prisma.course.updateMany({
    where: {
      chapters: { some: { id: englishChapterId } }
    },
    data: { totalLessons: 2 }
  });
  
  await prisma.course.updateMany({
    where: {
      chapters: { some: { id: hindiChapterId } }
    },
    data: { totalLessons: 2 }
  });
}

main().catch(console.error).finally(() => prisma.$disconnect());

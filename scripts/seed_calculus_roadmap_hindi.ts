import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const curriculumData = [
  {
    title: "गणितीय नींव (Mathematical Foundations)",
    description: "कैलकुलस (calculus) सीखने के लिए ज़रूरी गणितीय भाषा। यह कोर्स आपको एडवांस गणित के लिए मज़बूत आधार (foundation) बनाने में मदद करेगा।",
    modules: [
      {
        title: "गणित क्यों मौजूद है? (Why Mathematics Exists)",
        lessons: [
          "गणित क्यों मौजूद है? (Why Mathematics Exists)",
          "गणित किसका अध्ययन करता है? (What Does Mathematics Actually Study?)",
          "गणित कभी बढ़ना बंद नहीं करता (Why Mathematics Keeps Growing)"
        ]
      },
      {
        title: "संख्या और मात्रा (Numbers and Quantities)",
        lessons: [
          "एक संख्या क्या है? (What is a number?)", 
          "गिनती की संख्याएं (Counting Numbers)", 
          "पूर्णांक (Integers)", 
          "भिन्न (Fractions)", 
          "परिमेय संख्याएं (Rational Numbers)", 
          "अपरिमेय संख्याएं (Irrational Numbers)", 
          "वास्तविक संख्याएं (Real Numbers)", 
          "अनंत (Infinity)", 
          "संख्या रेखा (Number Line)", 
          "परिमाण (Magnitude)", 
          "निरपेक्ष मान (Absolute Value)", 
          "संख्याओं की तुलना (Comparing Numbers)"
        ]
      },
      {
        title: "चर (Variables)",
        lessons: [
          "अज्ञात (Unknowns)", 
          "चर (Variables)", 
          "स्थिरांक (Constants)", 
          "व्यंजक (Expressions)", 
          "समीकरण (Equations)", 
          "सर्वसमिका बनाम समीकरण (Identity vs Equation)", 
          "पैरामीटर (Parameters)", 
          "प्रतिस्थापन (Substitution)"
        ]
      },
      {
        title: "बीजगणित (Algebra)",
        lessons: [
          "सरलीकरण (Simplification)", 
          "गुणनखंड (Factoring)", 
          "विस्तार (Expanding)", 
          "बहुपद संक्रियाएं (Polynomial Operations)", 
          "बीजगणितीय भिन्न (Fractions)", 
          "परिमेय व्यंजक (Rational Expressions)", 
          "रैखिक समीकरण हल करना (Solving Linear Equations)", 
          "द्विघात समीकरण (Quadratic Equations)", 
          "समीकरणों की प्रणाली (Systems of Equations)"
        ]
      },
      {
        title: "फलन (Functions)",
        lessons: [
          "फलन क्यों मौजूद हैं? (Why Functions Exist)", 
          "इनपुट और आउटपुट (Inputs and Outputs)", 
          "प्रांत (Domain)", 
          "परिसर (Range)", 
          "फलन संकेतन (Function Notation)", 
          "फलन का मूल्यांकन (Evaluating Functions)", 
          "प्रतिलोम फलन (Inverse Functions)", 
          "संयोजित फलन (Composite Functions)"
        ]
      },
      {
        title: "निर्देशांक ज्यामिति (Coordinate Geometry)",
        lessons: [
          "कार्तीय तल (Cartesian Plane)", 
          "निर्देशांक (Coordinates)", 
          "दूरी सूत्र (Distance Formula)", 
          "मध्यबिंदु सूत्र (Midpoint Formula)", 
          "रेखाएं (Lines)", 
          "ढलान (Slope)", 
          "अंतःखंड (Intercepts)", 
          "रेखाओं के समीकरण (Equations of Lines)"
        ]
      },
      {
        title: "फलनों के ग्राफ (Graphs of Functions)",
        lessons: [
          "फलनों की कल्पना करना (Visualizing Functions)", 
          "रैखिक फलन (Linear Functions)", 
          "द्विघात फलन (Quadratic Functions)", 
          "बहुपद फलन (Polynomial Functions)", 
          "परिमेय फलन (Rational Functions)", 
          "रूपांतरण (Transformations)"
        ]
      },
      {
        title: "त्रिकोणमिति मूल बातें (Trigonometry Basics)",
        lessons: [
          "कोण (Angles)", 
          "रेडियन बनाम डिग्री (Radians vs Degrees)", 
          "समकोण त्रिभुज (Right Triangles)", 
          "साइन, कोसाइन, टेंजेंट (Sine, Cosine, Tangent)", 
          "इकाई वृत्त (Unit Circle)", 
          "त्रिकोणमितीय ग्राफ (Trigonometric Graphs)", 
          "त्रिकोणमितीय सर्वसमिकाएं (Trigonometric Identities)"
        ]
      },
      {
        title: "घातांक और लघुगणक (Exponentials and Logarithms)",
        lessons: [
          "घातांकीय वृद्धि (Exponential Growth)", 
          "संख्या e (The Number e)", 
          "लघुगणक (Logarithms)", 
          "प्राकृतिक लघुगणक (Natural Logarithms)", 
          "लघुगणक के गुण (Properties of Logarithms)", 
          "घातांकीय समीकरण हल करना (Solving Exponential Equations)"
        ]
      }
    ]
  },
  {
    title: "सीमाएं: कैलकुलस का जन्म (Limits: The Birth of Calculus)",
    description: "उस मौलिक अवधारणा को समझें जो कैलकुलस को बीजगणित से अलग करती है।",
    modules: [
      { title: "बीजगणित के साथ समस्या (The Problem with Algebra)", lessons: ["बीजगणित के साथ समस्या (The Problem with Algebra)"] },
      { title: "ज़ेनो के विरोधाभास (Zeno's Paradoxes)", lessons: ["ज़ेनो के विरोधाभास (Zeno's Paradoxes)"] },
      { title: "तात्कालिक वेग (Instantaneous Velocity)", lessons: ["तात्कालिक वेग (Instantaneous Velocity)"] },
      { title: "सीमा क्या है? (What is a Limit?)", lessons: ["सीमा क्या है? (What is a Limit?)"] },
      { title: "अनंत प्रक्रियाएं (Infinite Processes)", lessons: ["अनंत प्रक्रियाएं (Infinite Processes)"] },
      { title: "प्रसिद्ध सीमाएं (Famous Limits)", lessons: ["प्रसिद्ध सीमाएं (Famous Limits)"] },
      { title: "सीमा तकनीकें (Limit Techniques)", lessons: ["सीमा तकनीकें (Limit Techniques)"] },
      { title: "एकतरफा सीमाएं (One-sided Limits)", lessons: ["एकतरफा सीमाएं (One-sided Limits)"] },
      { title: "अनंत सीमाएं (Infinite Limits)", lessons: ["अनंत सीमाएं (Infinite Limits)"] },
      { title: "सीमाओं के अनुप्रयोग (Applications of Limits)", lessons: ["सीमाओं के अनुप्रयोग (Applications of Limits)"] }
    ]
  },
  {
    title: "अवकलन कैलकुलस (Differential Calculus)",
    description: "परिवर्तन की दरों का विश्लेषण करें और अनुकूलन (optimization) और गति (motion) की समस्याओं को हल करें।",
    modules: [
      { title: "अवकलज (The Derivative)", lessons: ["अवकलज (The Derivative)"] },
      { title: "प्रथम सिद्धांतों से अवकलज (Derivative from First Principles)", lessons: ["प्रथम सिद्धांतों से अवकलज (Derivative from First Principles)"] },
      { title: "अवकलज नियम (Derivative Rules)", lessons: ["स्थिरांक नियम (Constant Rule)", "घात नियम (Power Rule)", "योग नियम (Sum Rule)", "गुणनफल नियम (Product Rule)", "भागफल नियम (Quotient Rule)", "श्रृंखला नियम (Chain Rule)"] },
      { title: "सामान्य फलनों के अवकलज (Derivatives of Common Functions)", lessons: ["बहुपद (Polynomial)", "घातांकीय (Exponential)", "लघुगणकीय (Logarithmic)", "त्रिकोणमितीय (Trigonometric)", "प्रतिलोम त्रिकोणमितीय (Inverse Trigonometric)"] },
      { title: "अस्पष्ट अवकलन (Implicit Differentiation)", lessons: ["अस्पष्ट अवकलन (Implicit Differentiation)"] },
      { title: "उच्च कोटि के अवकलज (Higher Derivatives)", lessons: ["उच्च कोटि के अवकलज (Higher Derivatives)"] },
      { title: "संबंधित दरें (Related Rates)", lessons: ["संबंधित दरें (Related Rates)"] },
      { title: "अनुकूलन (Optimization)", lessons: ["अनुकूलन (Optimization)"] },
      { title: "वक्र आरेखन (Curve Sketching)", lessons: ["वक्र आरेखन (Curve Sketching)"] },
      { title: "न्यूटन की विधि (Newton's Method)", lessons: ["न्यूटन की विधि (Newton's Method)"] }
    ]
  },
  {
    title: "समाकलन कैलकुलस (Integral Calculus)",
    description: "संचय (accumulation), क्षेत्रफल, आयतन और अन्य निरंतर मात्राओं को मापें।",
    modules: [
      { title: "समाकलन क्यों मौजूद है? (Why Integration Exists)", lessons: ["समाकलन क्यों मौजूद है? (Why Integration Exists)"] },
      { title: "वक्रों के नीचे का क्षेत्रफल (Area Under Curves)", lessons: ["वक्रों के नीचे का क्षेत्रफल (Area Under Curves)"] },
      { title: "रीमैन योग (Riemann Sums)", lessons: ["रीमैन योग (Riemann Sums)"] },
      { title: "निश्चित समाकलन (Definite Integrals)", lessons: ["निश्चित समाकलन (Definite Integrals)"] },
      { title: "कैलकुलस का मौलिक प्रमेय (Fundamental Theorem of Calculus)", lessons: ["कैलकुलस का मौलिक प्रमेय (Fundamental Theorem of Calculus)"] },
      { title: "अनिश्चित समाकलन (Indefinite Integrals)", lessons: ["अनिश्चित समाकलन (Indefinite Integrals)"] },
      { title: "प्रतिस्थापन (Substitution)", lessons: ["प्रतिस्थापन (Substitution)"] },
      { title: "खंडशः समाकलन (Integration by Parts)", lessons: ["खंडशः समाकलन (Integration by Parts)"] },
      { title: "आंशिक भिन्न (Partial Fractions)", lessons: ["आंशिक भिन्न (Partial Fractions)"] },
      { title: "त्रिकोणमितीय समाकलन (Trigonometric Integrals)", lessons: ["त्रिकोणमितीय समाकलन (Trigonometric Integrals)"] },
      { title: "अनुचित समाकलन (Improper Integrals)", lessons: ["अनुचित समाकलन (Improper Integrals)"] },
      { title: "संख्यात्मक समाकलन (Numerical Integration)", lessons: ["संख्यात्मक समाकलन (Numerical Integration)"] },
      { title: "समाकलन के अनुप्रयोग (Applications of Integration)", lessons: ["क्षेत्रफल (Area)", "आयतन (Volume)", "चाप की लंबाई (Arc Length)", "सतह का क्षेत्रफल (Surface Area)", "कार्य (Work)", "द्रव दबाव (Fluid Pressure)", "द्रव्यमान का केंद्र (Center of Mass)"] }
    ]
  },
  {
    title: "अनुक्रम और श्रेणियां (Sequences and Series)",
    description: "अनंत प्रक्रियाओं और फलन सन्निकटन (function approximations) के साथ काम करें।",
    modules: [
      { title: "अनुक्रम (Sequences)", lessons: ["अनुक्रम (Sequences)"] },
      { title: "अनंत श्रेणियां (Infinite Series)", lessons: ["अनंत श्रेणियां (Infinite Series)"] },
      { title: "अभिसरण (Convergence)", lessons: ["अभिसरण (Convergence)"] },
      { title: "अभिसरण परीक्षण (Convergence Tests)", lessons: ["अभिसरण परीक्षण (Convergence Tests)"] },
      { title: "घात श्रेणियां (Power Series)", lessons: ["घात श्रेणियां (Power Series)"] },
      { title: "टेलर श्रेणियां (Taylor Series)", lessons: ["टेलर श्रेणियां (Taylor Series)"] },
      { title: "मैकलॉरिन श्रेणियां (Maclaurin Series)", lessons: ["मैकलॉरिन श्रेणियां (Maclaurin Series)"] },
      { title: "अनुप्रयोग (Applications)", lessons: ["अनुप्रयोग (Applications)"] }
    ]
  },
  {
    title: "बहुचर कैलकुलस (Multivariable Calculus)",
    description: "कैलकुलस का उच्च आयामों (higher dimensions) और सदिश क्षेत्रों (vector fields) में विस्तार करें।",
    modules: [
      { title: "सदिश (Vectors)", lessons: ["सदिश (Vectors)"] },
      { title: "3D निर्देशांक ज्यामिति (3D Coordinate Geometry)", lessons: ["3D निर्देशांक ज्यामिति (3D Coordinate Geometry)"] },
      { title: "कई चरों के फलन (Functions of Several Variables)", lessons: ["कई चरों के फलन (Functions of Several Variables)"] },
      { title: "आंशिक अवकलज (Partial Derivatives)", lessons: ["आंशिक अवकलज (Partial Derivatives)"] },
      { title: "प्रवणता (Gradient)", lessons: ["प्रवणता (Gradient)"] },
      { title: "दिशिक अवकलज (Directional Derivatives)", lessons: ["दिशिक अवकलज (Directional Derivatives)"] },
      { title: "बहु समाकलन (Multiple Integrals)", lessons: ["बहु समाकलन (Multiple Integrals)"] },
      { title: "रेखा समाकलन (Line Integrals)", lessons: ["रेखा समाकलन (Line Integrals)"] },
      { title: "पृष्ठ समाकलन (Surface Integrals)", lessons: ["पृष्ठ समाकलन (Surface Integrals)"] },
      { title: "सदिश कैलकुलस (Vector Calculus)", lessons: ["अपसरण (Divergence)", "कर्ल (Curl)", "प्रवणता प्रमेय (Gradient Theorem)", "ग्रीन का प्रमेय (Green's Theorem)", "स्टोक्स का प्रमेय (Stokes' Theorem)", "अपसरण प्रमेय (Divergence Theorem)"] }
    ]
  },
  {
    title: "अवकल समीकरण (Differential Equations)",
    description: "मॉडल करें कि समय के साथ भौतिक और प्राकृतिक प्रणालियाँ कैसे विकसित होती हैं।",
    modules: [
      { title: "अवकल समीकरण क्या है? (What is a Differential Equation?)", lessons: ["अवकल समीकरण क्या है? (What is a Differential Equation?)"] },
      { title: "प्रथम-कोटि के समीकरण (First-Order Equations)", lessons: ["प्रथम-कोटि के समीकरण (First-Order Equations)"] },
      { title: "पृथक्करणीय समीकरण (Separable Equations)", lessons: ["पृथक्करणीय समीकरण (Separable Equations)"] },
      { title: "रैखिक अवकल समीकरण (Linear Differential Equations)", lessons: ["रैखिक अवकल समीकरण (Linear Differential Equations)"] },
      { title: "द्वितीय-कोटि के अवकल समीकरण (Second-Order Differential Equations)", lessons: ["द्वितीय-कोटि के अवकल समीकरण (Second-Order Differential Equations)"] },
      { title: "दोलन (Oscillations)", lessons: ["दोलन (Oscillations)"] },
      { title: "घातांकीय वृद्धि और क्षय (Exponential Growth and Decay)", lessons: ["घातांकीय वृद्धि और क्षय (Exponential Growth and Decay)"] },
      { title: "अवकल समीकरणों की प्रणालियाँ (Systems of Differential Equations)", lessons: ["अवकल समीकरणों की प्रणालियाँ (Systems of Differential Equations)"] },
      { title: "संख्यात्मक विधियाँ (Numerical Methods)", lessons: ["संख्यात्मक विधियाँ (Numerical Methods)"] }
    ]
  },
  {
    title: "कैलकुलस के अनुप्रयोग (Calculus Applications)",
    description: "विज्ञान, इंजीनियरिंग, अर्थशास्त्र, ग्राफिक्स, AI और क्वांटम यांत्रिकी में कैलकुलस लागू करें।",
    modules: [
      { title: "यांत्रिकी (Mechanics)", lessons: ["यांत्रिकी (Mechanics)"] },
      { title: "विद्युत और चुंबकत्व (Electricity and Magnetism)", lessons: ["विद्युत और चुंबकत्व (Electricity and Magnetism)"] },
      { title: "ऊष्मागतिकी (Thermodynamics)", lessons: ["ऊष्मागतिकी (Thermodynamics)"] },
      { title: "द्रव यांत्रिकी (Fluid Mechanics)", lessons: ["द्रव यांत्रिकी (Fluid Mechanics)"] },
      { title: "अर्थशास्त्र (Economics)", lessons: ["अर्थशास्त्र (Economics)"] },
      { title: "मशीन लर्निंग (Machine Learning)", lessons: ["मशीन लर्निंग (Machine Learning)"] },
      { title: "कंप्यूटर ग्राफिक्स (Computer Graphics)", lessons: ["कंप्यूटर ग्राफिक्स (Computer Graphics)"] },
      { title: "गेम भौतिकी (Game Physics)", lessons: ["गेम भौतिकी (Game Physics)"] },
      { title: "सिग्नल प्रोसेसिंग (Signal Processing)", lessons: ["सिग्नल प्रोसेसिंग (Signal Processing)"] },
      { title: "क्वांटम यांत्रिकी (Quantum Mechanics)", lessons: ["क्वांटम यांत्रिकी (Quantum Mechanics)"] }
    ]
  },
  {
    title: "गणितीय परिपक्वता (Mathematical Maturity)",
    description: "उन्नत गणित (advanced mathematics) के लिए आवश्यक कठोरता (rigor) और प्रमाण (proof) तकनीक विकसित करें।",
    modules: [
      { title: "तर्क और प्रमाण तकनीक (Logic and Proof Techniques)", lessons: ["तर्क और प्रमाण तकनीक (Logic and Proof Techniques)"] },
      { title: "समुच्चय सिद्धांत (Set Theory)", lessons: ["समुच्चय सिद्धांत (Set Theory)"] },
      { title: "फलन का पुनरीक्षण (Functions Revisited)", lessons: ["फलन का पुनरीक्षण (Functions Revisited)"] },
      { title: "कठोर सीमाएं (Rigorous Limits)", lessons: ["कठोर सीमाएं (Rigorous Limits (ε–δ Definition))"] },
      { title: "कठोर सांतत्य (Rigorous Continuity)", lessons: ["कठोर सांतत्य (Rigorous Continuity)"] },
      { title: "कठोर अवकलनीयता (Rigorous Differentiability)", lessons: ["कठोर अवकलनीयता (Rigorous Differentiability)"] },
      { title: "कठोर समाकलन (Rigorous Integration)", lessons: ["कठोर समाकलन (Rigorous Integration)"] },
      { title: "वास्तविक विश्लेषण पूर्वावलोकन (Real Analysis Preview)", lessons: ["वास्तविक विश्लेषण पूर्वावलोकन (Real Analysis Preview)"] }
    ]
  }
];

async function main() {
  console.log("Starting HINDI DB seed process...");
  
  const instructor = await prisma.instructor.findFirst();
  if (!instructor) {
    throw new Error("No instructor found in the database. Run basic seed first.");
  }

  // Find the exact English Roadmap ID that was just created
  const englishRoadmap = await prisma.roadmap.findFirst({
    where: { title: "Calculus From Scratch" },
    orderBy: { createdAt: 'desc' }
  });

  // Create Hindi Roadmap
  const roadmap = await prisma.roadmap.create({
    data: {
      title: "शून्य से कैलकुलस (Calculus From Scratch)",
      description: "एक संपूर्ण पाठ्यक्रम जो एक शिक्षार्थी को बिना किसी पूर्व गणितीय ज्ञान के उन्नत विषयों जैसे वास्तविक विश्लेषण (real analysis), मशीन लर्निंग (machine learning) और क्वांटम यांत्रिकी (quantum mechanics) तक ले जाता है।",
      order: 2,
      language: "hi",
      translationGroupId: "calc-roadmap"
    }
  });

  console.log(`Created Hindi Roadmap: ${roadmap.title}`);

  // Create RoadmapLevels
  const levels = [
    await prisma.roadmapLevel.create({ data: { title: "चरण 1: नींव (Phase 1: Foundations)", order: 1, roadmapId: roadmap.id, language: "hi", translationGroupId: "calc-roadmap-level-0" } }),
    await prisma.roadmapLevel.create({ data: { title: "चरण 2: मुख्य कैलकुलस (Phase 2: Core Calculus)", order: 2, roadmapId: roadmap.id, language: "hi", translationGroupId: "calc-roadmap-level-1" } }),
    await prisma.roadmapLevel.create({ data: { title: "चरण 3: उन्नत कैलकुलस (Phase 3: Advanced Calculus)", order: 3, roadmapId: roadmap.id, language: "hi", translationGroupId: "calc-roadmap-level-2" } }),
    await prisma.roadmapLevel.create({ data: { title: "चरण 4: महारत और अनुप्रयोग (Phase 4: Mastery & Applications)", order: 4, roadmapId: roadmap.id, language: "hi", translationGroupId: "calc-roadmap-level-3" } })
  ];

  for (let c = 0; c < curriculumData.length; c++) {
    const courseData = curriculumData[c];
    
    let totalLessons = 0;
    courseData.modules.forEach(m => totalLessons += m.lessons.length);

    // Link translations if English equivalent exists
    const translationGroupId = `calc-roadmap-course-${c}`; // Consistent determinist group id

    const course = await prisma.course.create({
      data: {
        title: courseData.title,
        description: courseData.description,
        language: "hi",
        status: c === 0 ? "PUBLISHED" : "DRAFT",
        pricingType: "FREE",
        order: c,
        authorId: instructor.id,
        totalChapters: courseData.modules.length,
        totalLessons: totalLessons,
        metadata: JSON.stringify({ translationGroupId }),
        translationGroupId: translationGroupId,
        isSkippable: false,
        difficultyLevel: 1
      }
    });

    // Assign to a level
    let levelId = levels[0].id;
    if (c >= 1 && c <= 3) levelId = levels[1].id;
    if (c >= 4 && c <= 5) levelId = levels[2].id;
    if (c >= 6) levelId = levels[3].id;

    await prisma.roadmapCourse.create({
      data: {
        levelId: levelId,
        courseId: course.id,
        order: c + 1
      }
    });

    console.log(`  - Created Hindi Course: ${course.title}`);

    for (let ch = 0; ch < courseData.modules.length; ch++) {
      const moduleData = courseData.modules[ch];

      const chapter = await prisma.chapter.create({
        data: {
          title: moduleData.title,
          order: ch + 1,
          courseId: course.id,
          isSkippable: false,
          difficultyLevel: 1,
          translationGroupId: `calc-course-${c}-chap-${ch}`
        }
      });

      for (let l = 0; l < moduleData.lessons.length; l++) {
        const lessonTitle = moduleData.lessons[l];
        
        await prisma.lesson.create({
          data: {
            title: lessonTitle,
            order: l + 1,
            chapterId: chapter.id,
            isSkippable: false,
            difficultyLevel: 1,
            translationGroupId: `calc-course-${c}-chap-${ch}-less-${l}`
          }
        });
      }
    }
  }

  console.log("Hindi Roadmap seeding complete!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

import { PrismaClient } from '@prisma/client';
import { v4 as uuidv4 } from 'uuid';

const prisma = new PrismaClient();

async function main() {
  const TRANSLATION_GROUP_ID = 'group-math-1';

  // Find the original English course
  const englishCourse = await prisma.course.findFirst({
    where: { title: 'The Language of Mathematics', language: 'en' },
    include: {
      chapters: {
        include: {
          lessons: {
            include: {
              slides: true
            }
          }
        }
      }
    }
  });

  if (!englishCourse) {
    console.error('Original course not found!');
    return;
  }

  // 1. Update English course with translationGroupId
  const engMetadata = JSON.parse(englishCourse.metadata || '{}');
  engMetadata.translationGroupId = TRANSLATION_GROUP_ID;
  
  await prisma.course.update({
    where: { id: englishCourse.id },
    data: { metadata: JSON.stringify(engMetadata) }
  });

  // 2. Check if Hindi course already exists
  const existingHindi = await prisma.course.findFirst({
    where: { title: 'गणित की भाषा', language: 'hi' }
  });

  if (existingHindi) {
    console.log('Hindi course already exists!');
    return;
  }

  // 3. Create Hindi Course
  const hindiMetadata = {
    translationGroupId: TRANSLATION_GROUP_ID
  };

  const newCourse = await prisma.course.create({
    data: {
      title: 'गणित की भाषा (The Language of Mathematics)',
      description: 'जानें कि इंसान ने दुनिया को समझना कैसे सीखा। यह interactive कोर्स आपको बुनियादी गिनती से लेकर एडवांस ज्यामिति (geometry) तक ले जाता है।',
      language: 'hi',
      order: englishCourse.order,
      roadmapId: englishCourse.roadmapId,
      status: 'PUBLISHED',
      authorId: englishCourse.authorId,
      pricingType: englishCourse.pricingType,
      price: englishCourse.price,
      metadata: JSON.stringify(hindiMetadata)
    }
  });

  console.log(`Created Course: ${newCourse.title}`);

  // Create Chapters
  for (const engChapter of englishCourse.chapters) {
    const chapterTitle = engChapter.title === "The Observer's Eye" 
      ? 'पर्यवेक्षक की नज़र (The Observer\'s Eye)' 
      : (engChapter.title === 'Why Mathematics Exists' ? 'गणित का अस्तित्व क्यों है (Why Mathematics Exists)' : engChapter.title);

    const newChapter = await prisma.chapter.create({
      data: {
        title: chapterTitle,
        order: engChapter.order,
        courseId: newCourse.id
      }
    });

    // Create Lessons
    for (const engLesson of engChapter.lessons) {
      const lessonTitle = engLesson.title === 'Before Numbers Existed'
        ? 'संख्याओं के अस्तित्व से पहले (Before Numbers Existed)'
        : (engLesson.title === 'Observation Comes First' ? 'अवलोकन पहले आता है (Observation Comes First)' : engLesson.title);

      const newLesson = await prisma.lesson.create({
        data: {
          title: lessonTitle,
          order: engLesson.order,
          chapterId: newChapter.id
        }
      });

      // Create Slides
      for (const engSlide of engLesson.slides) {
        let slideTitle = engSlide.title;
        let slideContent = engSlide.content;

        if (engSlide.title === 'Observation Comes First') {
          slideTitle = 'अवलोकन पहले आता है';
          slideContent = `संख्याओं का आविष्कार होने से बहुत पहले, लोगों ने दुनिया को देखा। सूरज उगा। बारिश हुई। जानवर चले। अवलोकन हमेशा पहले आया।\n\nगणित वास्तविकता का निर्माण नहीं करता है। यह उसका वर्णन करता है जो हम देखते हैं।`;
        } else if (engSlide.title === 'Patterns in the Chaos') {
          slideTitle = 'अराजकता में पैटर्न';
          slideContent = `जैसे-जैसे दिन सालों में बदले, प्रारंभिक मनुष्यों ने पैटर्न देखे। मौसम दोहराए गए। चंद्रमा के चरण पूर्वानुमानित थे।\n\nजीवित रहने के लिए, उन्हें इन घटनाओं की भविष्यवाणी करने का एक तरीका चाहिए था। उन्हें तर्क की भाषा की आवश्यकता थी।`;
        } else if (engSlide.title === 'The First Tool: Counting') {
          slideTitle = 'पहला उपकरण: गिनती';
          slideContent = `सबसे सरल पैटर्न पुनरावृत्ति है। यदि आपके पास भेड़ों का झुंड है, तो आप गिनती के बिना कैसे जान सकते हैं कि कोई गायब नहीं है?\n\nआप उनका मिलान करते हैं। प्रत्येक एक भेड़ के लिए हड्डी पर एक निशान। यह मिलान है—गणित का जन्म।`;
        }

        await prisma.slide.create({
          data: {
            title: slideTitle,
            content: slideContent,
            order: engSlide.order,
            isPreview: engSlide.isPreview,
            sandboxConfigJson: engSlide.sandboxConfigJson, // Copy sandbox exactly
            lessonId: newLesson.id
          }
        });
      }
    }
  }

  console.log('Successfully created translated Hindi course!');
}

main().catch(console.error);

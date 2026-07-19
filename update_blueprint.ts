import * as fs from 'fs';

const data = JSON.parse(fs.readFileSync('language_of_math.json', 'utf8'));
const slide = data.course.chapters[0].lessons[0].slides.find((s: any) => s.title === 'Observation Comes First');

const newConfig = {
  schemaVersion: 3,
  playgroundType: 'BAKED_ANIMATION',
  assetUrl: '/assets/videos/candle_melting.webm',
  assetType: 'webm',
  playbackOptions: { loop: true, showControls: false },
  clickZones: [
    { id: 'zone-candle', x: 45, y: 60, width: 10, height: 20, isCorrect: true, feedbackText: 'Correct! The candle melts over time, proving change.' },
    { id: 'zone-clock', x: 80, y: 10, width: 15, height: 15, isCorrect: true, feedbackText: 'Exactly. The clock hands are moving.' },
    { id: 'zone-table', x: 10, y: 80, width: 80, height: 20, isCorrect: false, feedbackText: "The table isn't changing. Look for movement!" }
  ],
  challengeLogic: { requiredCorrectClicks: 2, completionMessage: "Excellent observation! You've identified the variables that change over time in this environment." },
  layout: { width: '100%', float: 'none' }
};

slide.content = slide.content.replace('Waiting for INTERACTIVE_SCENE engine to load CH1_VIS001 (Observation Challenge)...', '');
slide.sandboxConfigJson = newConfig;

fs.writeFileSync('language_of_math.json', JSON.stringify(data, null, 2));
console.log('Blueprint updated successfully!');

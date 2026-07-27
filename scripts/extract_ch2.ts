import * as fs from 'fs';
import * as path from 'path';
import * as readline from 'readline';

const transcriptPath = 'C:\\Users\\Vijay\\.gemini\\antigravity\\brain\\b6f2d563-0482-4327-a569-6243b744e63e\\.system_generated\\logs\\transcript_full.jsonl';
const outPath = 'd:\\Antigravity projects\\LearnIt\\scripts\\ch2_content.txt';

async function main() {
  const fileStream = fs.createReadStream(transcriptPath);
  const rl = readline.createInterface({ input: fileStream, crlfDelay: Infinity });

  for await (const line of rl) {
    if (line.includes('here the full chapter 2') && line.includes('USER_INPUT')) {
      const data = JSON.parse(line);
      fs.writeFileSync(outPath, data.content);
      console.log('Successfully extracted chapter 2 text to ch2_content.txt');
      break;
    }
  }
}

main().catch(console.error);

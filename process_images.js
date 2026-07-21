const { Jimp } = require('jimp');

async function removeGreen(inputPath, outputPath) {
  try {
    const image = await Jimp.read(inputPath);
    const { width, height } = image.bitmap;

    image.scan(0, 0, width, height, function (x, y, idx) {
      const r = this.bitmap.data[idx + 0];
      const g = this.bitmap.data[idx + 1];
      const b = this.bitmap.data[idx + 2];
      
      // Strict green screen check
      if (g > 150 && r < 100 && b < 100) {
        this.bitmap.data[idx + 3] = 0; // Transparent
      } else if (g > r * 1.3 && g > b * 1.3 && g > 80) {
        // Edge feathering / slight green tint removal
        this.bitmap.data[idx + 3] = 0; // Also transparent to prevent green halos
      } else {
        // Despill: if it's slightly green but belongs to the object
        if (g > r && g > b) {
          this.bitmap.data[idx + 1] = (r + b) / 2;
        }
      }
    });

    await image.write(outputPath);
    console.log(`Processed ${inputPath} -> ${outputPath}`);
  } catch (error) {
    console.error(`Error processing ${inputPath}:`, error);
  }
}

async function main() {
  const dir = 'public/assets/svg_animation';
  
  await removeGreen(`${dir}/candle_states.jpg`, `${dir}/candle_states.png`);
  await removeGreen(`${dir}/clock_face.jpg`, `${dir}/clock_face.png`);
  await removeGreen(`${dir}/clock_hand.jpg`, `${dir}/clock_hand.png`);
}

main();

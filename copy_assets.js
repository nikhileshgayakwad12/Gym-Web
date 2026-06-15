const fs = require('fs');
const path = require('path');

const sourceDir = 'C:\\Users\\gagan gayakwad\\.gemini\g\\antigravity-ide\\brain\\88334cc1-8053-4647-a167-b53ec0a92e2b';
// Note: Handled backslash escapes and paths
const sourceDirCorrected = 'C:\\Users\\gagan gayakwad\\.gemini\\antigravity-ide\\brain\\88334cc1-8053-4647-a167-b53ec0a92e2b';
const destDir = 'd:\\WebDesign\\Gym\\public\\images';

// Create destination folder if not exists
if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}

const filesToCopy = {
  'hero_bg_1781500618067.png': 'hero_bg.png',
  'about_fitness_1781500648935.png': 'about_fitness.png',
  'trainer_rahul_1781500742856.png': 'trainer_rahul.png',
  'trainer_priya_1781500759733.png': 'trainer_priya.png',
  'trainer_aman_1781500775201.png': 'trainer_aman.png',
  'transformation_result_1781500709871.png': 'transformation_result.png',
  'gallery_dumbbells_1781500811765.png': 'gallery_1.png',
  'gallery_turf_1781500841402.png': 'gallery_2.png',
  'gallery_rack_1781500865413.png': 'gallery_3.png',
  'gallery_cardio_1781500890922.png': 'gallery_4.png'
};

console.log('Starting asset copy to public/images via Node...');
let successCount = 0;

for (const [srcName, destName] of Object.entries(filesToCopy)) {
  const srcPath = path.join(sourceDirCorrected, srcName);
  const destPath = path.join(destDir, destName);
  
  if (fs.existsSync(srcPath)) {
    try {
      fs.copyFileSync(srcPath, destPath);
      console.log(`Copied: ${srcName} -> ${destName}`);
      successCount++;
    } catch (err) {
      console.error(`Error copying ${srcName}:`, err);
    }
  } else {
    console.warn(`Source file not found: ${srcPath}`);
  }
}

console.log(`Copy complete. Successfully copied ${successCount}/${Object.keys(filesToCopy).length} files.`);

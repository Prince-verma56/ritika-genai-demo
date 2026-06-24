const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'public', 'earth-globe', 'source', 'earth');

async function resizeImage(filename) {
    const filePath = path.join(dir, filename);
    const tempPath = path.join(dir, 'temp_' + filename);
    
    try {
        console.log(`Resizing ${filename}...`);
        await sharp(filePath, { limitInputPixels: false })
            .resize(2048)
            .toFile(tempPath);
        
        fs.renameSync(tempPath, filePath);
        console.log(`Finished ${filename}`);
    } catch (err) {
        console.error(`Error processing ${filename}:`, err);
    }
}

async function main() {
    await resizeImage('G-earth-screensHD_u1_v1.jpg');
    await resizeImage('G-earth-screensHD_u1_v2.jpg');
    await resizeImage('G-earth-screensHD_u2_v1.jpg');
}

main();

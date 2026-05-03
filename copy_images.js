const fs = require('fs');
const src = 'c:\\Users\\Irfan\\OneDrive\\Desktop\\chicken tadka\\public\\images\\restaurant-interior.png';
const targetDir = 'c:\\Users\\Irfan\\OneDrive\\Desktop\\chicken tadka\\public\\images';
for(let i=1; i<=22; i++) {
    fs.copyFileSync(src, `${targetDir}\\gallery-${i}.png`);
}
console.log('Successfully created 22 gallery images');

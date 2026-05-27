const fs = require('fs');

const path = './src/app/core/constants/mock-data.ts';
let content = fs.readFileSync(path, 'utf8');

// Replace Bikes (1001-1020)
content = content.replace(/(id:\s*(10\d\d)[\s\S]*?)image:\s*'([^']+)'([\s\S]*?)gallery:\s*\[\s*'([^']+)'\s*\]/g, (match, p1, id, oldImg, p2, oldGal) => {
    const newUrl = `https://loremflickr.com/800/600/motorcycle?lock=${id}`;
    return `${p1}image: '${newUrl}'${p2}gallery: ['${newUrl}']`;
});

// Replace Cars (1101-1120)
content = content.replace(/(id:\s*(11\d\d)[\s\S]*?)image:\s*'([^']+)'([\s\S]*?)gallery:\s*\[\s*'([^']+)'\s*\]/g, (match, p1, id, oldImg, p2, oldGal) => {
    const newUrl = `https://loremflickr.com/800/600/car,auto?lock=${id}`;
    return `${p1}image: '${newUrl}'${p2}gallery: ['${newUrl}']`;
});

// Replace Gears (2001-2030)
content = content.replace(/(id:\s*(20\d\d)[\s\S]*?)image:\s*'([^']+)'/g, (match, p1, id, oldImg) => {
    let typeVar = 'motorcycle,gear';
    if (match.includes("Helmet")) typeVar = 'motorcycle,helmet';
    else if (match.includes("Jacket")) typeVar = 'motorcycle,jacket';
    else if (match.includes("Boots")) typeVar = 'motorcycle,boots';
    else if (match.includes("Gloves")) typeVar = 'motorcycle,gloves';
    
    const newUrl = `https://loremflickr.com/800/600/${typeVar}?lock=${id}`;
    return `${p1}image: '${newUrl}'`;
});

fs.writeFileSync(path, content);
console.log('Successfully updated 70 unique images!');

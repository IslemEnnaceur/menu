import fs from 'fs';

const html = fs.readFileSync('docs/original.html', 'utf8');
const menuItemsMatch = html.match(/<script id="menu-items-data" type="application\/json">([\s\S]*?)<\/script>/);
const categoriesMatch = html.match(/<script id="categories-data" type="application\/json">([\s\S]*?)<\/script>/);

if (menuItemsMatch && categoriesMatch) {
    let menuItems = menuItemsMatch[1].trim();
    let categories = categoriesMatch[1].trim();
    
    const tsCode = `export const menuItems = ${menuItems};\n\nexport const categories = ${categories};\n`;
    fs.writeFileSync('app/data.ts', tsCode);
    console.log('Extraction successful!');
} else {
    console.log('Extraction failed.');
}

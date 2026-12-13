const fs = require('fs');
const path = require('path');

const dirs = [path.join(__dirname, 'src', 'controllers'), path.join(__dirname, 'src', 'services')];

function fixImports(file) {
    let content = fs.readFileSync(file, 'utf8');
    content = content.replace(/\.dtos\.js/g, '.dto.js');
    content = content.replace(/\.dtos/g, '.dto');
    fs.writeFileSync(file, content);
}

dirs.forEach(dir => {
    fs.readdirSync(dir).forEach(file => {
        if (file.endsWith('.ts')) {
            fixImports(path.join(dir, file));
        }
    });
});
console.log('Fixed .dtos to .dto imports');

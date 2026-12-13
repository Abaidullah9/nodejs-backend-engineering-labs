const fs = require('fs');
const path = require('path');

const controllersDir = path.join(__dirname, 'src', 'controllers');

function fixController(file) {
    let content = fs.readFileSync(file, 'utf8');
    // Replace (req.params.id) or (req.params.id, with (req.params.id as string) or (req.params.id as string,
    content = content.replace(/req\.params\.id(?! as string)/g, 'req.params.id as string');
    fs.writeFileSync(file, content);
}

fs.readdirSync(controllersDir).forEach(file => {
    if (file.endsWith('.ts')) {
        fixController(path.join(controllersDir, file));
    }
});
console.log('Fixed req.params.id in controllers');

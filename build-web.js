
const fs = require('fs');
const path = require('path');

const out = path.join(__dirname, 'www');

fs.rmSync(out, {
    recursive: true,
    force: true
});

fs.mkdirSync(out, {
    recursive: true
});

const files = [
    'index.html',
    'config.js',
    'auth.js',
    'manifest.webmanifest',
    'sw.js',
    'robots.txt',
    'icon-192.png',
    'icon-512.png',
    'icon-maskable-512.png',
    'social-studio.js',
    'social-studio-launcher.js',
    'upload-manager.js'
];

for (const file of files) {
    const source = path.join(__dirname, file);

    if (fs.existsSync(source)) {
        fs.copyFileSync(source, path.join(out, file));
    } else {
        console.warn('Missing file:', file);
    }
}

const indexPath = path.join(out, 'index.html');
let html = fs.readFileSync(indexPath, 'utf8');

// Firebase authentication uses ES modules.
const moduleScripts = [
    'auth.js'
];

let tags = '';

for (const file of moduleScripts) {
    if (
        fs.existsSync(path.join(out, file)) &&
        !html.includes(`src="${file}"`)
    ) {
        tags += `<script type="module" src="${file}"></script>\n`;
    }
}

const scripts = [
    'social-studio.js',
    'upload-manager.js',
    'social-studio-launcher.js'
];

for (const file of scripts) {
    if (
        fs.existsSync(path.join(out, file)) &&
        !html.includes(`src="${file}"`)
    ) {
        tags += `<script src="${file}"></script>\n`;
    }
}

if (/<\/body>/i.test(html)) {
    html = html.replace(/<\/body>/i, tags + '</body>');
} else {
    html += '\n' + tags;
}

fs.writeFileSync(indexPath, html, 'utf8');

console.log('ZUNORO TV: www ready');

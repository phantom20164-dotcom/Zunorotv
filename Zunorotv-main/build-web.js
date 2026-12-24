const fs = require("fs");
const path = require("path");

const out = "www";

fs.rmSync(out, {
  recursive: true,
  force: true
});

fs.mkdirSync(out, {
  recursive: true
});

const files = [

  "index.html",

  "config.js",

  "auth.js",

  "social-studio.js",

  "social-studio-launcher.js",

  "manifest.webmanifest",

  "sw.js",

  "robots.txt",

  "icon-192.png",

  "icon-512.png",

  "icon-maskable-512.png"

];

for (const file of files) {

  if (!fs.existsSync(file)) {

    throw new Error(
      "Missing required file: " + file
    );

  }

  fs.copyFileSync(
    file,
    path.join(out, file)
  );

}

const indexPath = path.join(
  out,
  "index.html"
);

let html = fs.readFileSync(
  indexPath,
  "utf8"
);

const scripts = `
<script src="./social-studio.js"></script>
<script src="./social-studio-launcher.js"></script>
`;

if (html.includes("</body>")) {

  html = html.replace(
    "</body>",
    scripts + "\n</body>"
  );

} else {

  html += "\n" + scripts;

}

fs.writeFileSync(
  indexPath,
  html,
  "utf8"
);

console.log("ZUNORO Web Build Ready");

console.log("Social Studio Connected");

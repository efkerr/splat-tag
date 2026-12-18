// Tiny static server for local testing: node dev-server.js [port]
const http = require("http"), fs = require("fs"), path = require("path");
const root = __dirname, port = Number(process.argv[2] || 8124);
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".jpg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".json": "application/json" };
http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]);
  if (p.endsWith("/")) p += "index.html";
  // PUBLIC=1 (when shared through a tunnel): serve the game page only, never the test photos or other files
  if (process.env.PUBLIC === "1" && p !== "/index.html") { res.writeHead(404); return res.end("not found"); }
  const file = path.join(root, path.normalize(p));
  if (!file.startsWith(root)) { res.writeHead(403); return res.end(); }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404); return res.end("not found"); }
    res.writeHead(200, { "Content-Type": types[path.extname(file)] || "application/octet-stream" });
    res.end(data);
  });
}).listen(port, () => console.log("serving " + root + " on http://localhost:" + port));

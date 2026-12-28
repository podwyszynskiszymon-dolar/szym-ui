// Serves the static export the way GitHub Pages does, under /szym-ui.
import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize } from "node:path";

const root = join(import.meta.dirname, "..", "out");
const base = "/szym-ui";
const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
};

createServer((request, response) => {
  const path = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
  if (path === "/" || path === base) {
    response.writeHead(302, { location: `${base}/` }).end();
    return;
  }
  let file = join(root, normalize(path.slice(base.length)));
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, "index.html");
  const found = path.startsWith(`${base}/`) && file.startsWith(root) && existsSync(file);
  if (!found) file = join(root, "404.html");
  response.writeHead(found ? 200 : 404, {
    "content-type": types[extname(file)] ?? "application/octet-stream",
  });
  createReadStream(file).pipe(response);
}).listen(4173, "127.0.0.1", () => console.log(`http://localhost:4173${base}/`));

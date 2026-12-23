import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, isAbsolute, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const appDirectory = fileURLToPath(new URL(".", import.meta.url));
const origin = "http://127.0.0.1:4173";
const contentTypes = new Map([
  [".html", "text/html; charset=utf-8"],
  [".css", "text/css; charset=utf-8"],
  [".js", "text/javascript; charset=utf-8"],
  [".svg", "image/svg+xml"],
]);

createServer(async (request, response) => {
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { Allow: "GET, HEAD" }).end();
    return;
  }

  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url, origin).pathname);
  } catch {
    response.writeHead(400).end();
    return;
  }

  const file = resolve(appDirectory, pathname === "/" ? "index.html" : `.${pathname}`);
  const relativePath = relative(appDirectory, file);
  const contentType = contentTypes.get(extname(file));

  if (!contentType || relativePath === ".." || relativePath.startsWith(`..${sep}`) || isAbsolute(relativePath)) {
    response.writeHead(404).end();
    return;
  }

  try {
    const body = await readFile(file);
    response.writeHead(200, {
      "Content-Type": contentType,
      "Content-Length": body.length,
    });
    response.end(body);
  } catch (error) {
    const missingFile = ["ENOENT", "ENOTDIR", "EISDIR"].includes(error.code);
    response.writeHead(missingFile ? 404 : 500).end();
  }
}).listen(4173, "127.0.0.1");

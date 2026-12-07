const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const { handleApiRequest } = require("./lib/api");
const { createLocalStorage } = require("./lib/storage");

const port = Number(process.env.PORT || 4173);
const root = path.join(__dirname, "public");
const storage = createLocalStorage(process.env.LOCAL_QUOTES_FILE || path.join(__dirname, ".local-data", "quotes.json"));
const mime = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8"
};
const maxBodyBytes = 5 * 1024 * 1024;

function sendJson(res, status, data, headers = {}) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8", ...headers });
  res.end(JSON.stringify(data));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on("data", chunk => {
      size += chunk.length;
      if (size > maxBodyBytes) {
        reject(new Error("Payload too large"));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => {
      try {
        resolve(size ? JSON.parse(Buffer.concat(chunks).toString("utf8")) : {});
      } catch {
        reject(new Error("Invalid JSON"));
      }
    });
    req.on("error", reject);
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
  if (url.pathname.startsWith("/api/")) {
    let body;
    try {
      body = ["POST", "PUT", "PATCH"].includes(req.method) ? await readBody(req) : {};
    } catch (error) {
      return sendJson(res, error.message === "Payload too large" ? 413 : 400, { error: error.message });
    }

    try {
      const result = await handleApiRequest({
        method: req.method,
        path: url.pathname,
        query: url.searchParams,
        headers: req.headers,
        body,
        storage,
        env: process.env,
        secureCookies: req.headers["x-forwarded-proto"] === "https"
      });
      return sendJson(res, result.status, result.body, result.headers);
    } catch (error) {
      console.error("API request failed:", error.message);
      return sendJson(res, 500, { error: "Erro interno do servidor" });
    }
  }

  const requested = url.pathname === "/" ? "index.html" : decodeURIComponent(url.pathname).replace(/^[/\\]+/, "");
  const filePath = path.resolve(root, requested);
  if (!filePath.startsWith(`${root}${path.sep}`) && filePath !== root) {
    res.writeHead(403);
    return res.end("Forbidden");
  }

  fs.readFile(filePath, (error, data) => {
    if (error) {
      res.writeHead(404);
      res.end("Not found");
      return;
    }
    res.writeHead(200, { "Content-Type": mime[path.extname(filePath)] || "application/octet-stream" });
    res.end(data);
  });
});

server.listen(port, "0.0.0.0", () => {
  console.log(`OrçaLinkAparelhosInteligentes disponível em http://localhost:${port}`);
});

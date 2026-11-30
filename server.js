const http = require("http");
const fs = require("fs");
const path = require("path");

const port = 5500;
const root = __dirname;
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".ico": "image/x-icon"
};

const server = http.createServer((request, response) => {
  const pathname = decodeURIComponent(request.url.split("?")[0]);
  const requestedPath = pathname === "/" ? "/index.html" : pathname;
  const filePath = path.resolve(root, "." + requestedPath);

  if (!filePath.startsWith(root + path.sep)) {
    response.writeHead(403);
    response.end("Forbidden");
    return;
  }

  fs.readFile(filePath, (error, content) => {
    if (error) {
      response.writeHead(error.code === "ENOENT" ? 404 : 500);
      response.end(error.code === "ENOENT" ? "Not found" : "Server error");
      return;
    }

    response.writeHead(200, {
      "Content-Type": types[path.extname(filePath).toLowerCase()] || "application/octet-stream",
      "Cache-Control": "no-cache"
    });
    response.end(content);
  });
});

server.listen(port, "127.0.0.1", () => {
  console.log(`INFINITY EVENTS server running at http://localhost:${port}`);
});

server.on("error", error => {
  if (error.code !== "EADDRINUSE") {
    console.error(error);
    process.exitCode = 1;
    return;
  }

  const request = http.get(`http://127.0.0.1:${port}/`, response => {
    response.resume();
    if (response.statusCode === 200) {
      console.log(`INFINITY EVENTS server running at http://localhost:${port}`);
    } else {
      console.error(`Port ${port} is already in use by another service.`);
      process.exitCode = 1;
    }
  });
  request.setTimeout(2000, () => {
    request.destroy(new Error(`Unable to verify the server on port ${port}.`));
  });
  request.on("error", requestError => {
    console.error(requestError.message);
    process.exitCode = 1;
  });
});

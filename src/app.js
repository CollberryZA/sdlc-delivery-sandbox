import http from "node:http";

export function createHealthPayload(env = process.env.APP_ENV || "sandbox") {
  return {
    status: "ok",
    environment: env,
    service: "sdlc-delivery-sandbox"
  };
}

export function startServer(port = 3000) {
  const server = http.createServer((req, res) => {
    if (req.url === "/health") {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify(createHealthPayload()));
      return;
    }
    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "Not found" }));
  });
  server.listen(port);
  return server;
}

if (process.argv[1] && process.argv[1].endsWith("app.js")) {
  const port = Number(process.env.PORT || 3000);
  startServer(port);
}

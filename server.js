import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.join(__dirname, "public");
const PORT = Number(process.env.PORT) || 8070;

const mime = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
};

const leadsPath = path.join(__dirname, "data", "leads.json");

function readLeads() {
  try {
    return JSON.parse(fs.readFileSync(leadsPath, "utf8"));
  } catch {
    return { items: [] };
  }
}

function writeLeads(data) {
  fs.mkdirSync(path.dirname(leadsPath), { recursive: true });
  fs.writeFileSync(leadsPath, JSON.stringify(data, null, 2), "utf8");
}

function sendJson(res, status, body) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(body));
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || "/", `http://${req.headers.host}`);

  if (url.pathname === "/api/health") {
    return sendJson(res, 200, { ok: true, service: "overseas-ms1001", port: PORT });
  }

  if (url.pathname === "/api/leads" && req.method === "GET") {
    return sendJson(res, 200, readLeads());
  }

  if (url.pathname === "/api/leads" && req.method === "POST") {
    let raw = "";
    for await (const chunk of req) raw += chunk;
    try {
      const payload = JSON.parse(raw || "{}");
      const store = readLeads();
      store.items.unshift({
        id: `lead_${Date.now()}`,
        at: new Date().toISOString(),
        name: String(payload.name || "").trim(),
        email: String(payload.email || "").trim(),
        market: String(payload.market || "").trim(),
        product: String(payload.product || "").trim(),
        note: String(payload.note || "").trim(),
      });
      store.items = store.items.slice(0, 500);
      writeLeads(store);
      return sendJson(res, 201, { ok: true });
    } catch {
      return sendJson(res, 400, { error: "invalid json" });
    }
  }

  let filePath = path.join(publicDir, url.pathname === "/" ? "index.html" : url.pathname);
  if (!filePath.startsWith(publicDir)) {
    res.writeHead(403);
    return res.end("Forbidden");
  }
  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, "index.html");
  }
  if (!fs.existsSync(filePath)) {
    filePath = path.join(publicDir, "index.html");
  }
  const ext = path.extname(filePath);
  res.writeHead(200, { "Content-Type": mime[ext] || "application/octet-stream" });
  fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`[overseas] http://0.0.0.0:${PORT}/`);
});

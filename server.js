const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const port = Number(process.env.PORT || 4173);
const root = __dirname;
const dataFile = path.join(root, "quotes.json");

function readQuotes() {
  try { return JSON.parse(fs.readFileSync(dataFile, "utf8")); }
  catch { return null; }
}

function writeQuotes(quotes) {
  fs.writeFileSync(dataFile, JSON.stringify(quotes, null, 2), "utf8");
}

let quotes = readQuotes();
if (!quotes) writeQuotes([]);

function sendJson(res, status, data, extraHeaders = {}) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8", ...extraHeaders });
  res.end(JSON.stringify(data));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", chunk => {
      body += chunk;
      if (body.length > 12 * 1024 * 1024) reject(new Error("Payload too large"));
    });
    req.on("end", () => {
      try { resolve(body ? JSON.parse(body) : {}); }
      catch { reject(new Error("Invalid JSON")); }
    });
  });
}

function cookies(req) {
  const result = {};
  for (const pair of (req.headers.cookie || "").split(";")) {
    const [key, ...rest] = pair.trim().split("=");
    if (key) result[key] = decodeURIComponent(rest.join("="));
  }
  return result;
}

function isPreviewRequest(req) {
  const ua = String(req.headers["user-agent"] || "").toLowerCase();
  return /bot|crawler|spider|preview|facebookexternalhit|whatsapp|telegram/i.test(ua);
}

function dateTimeNow() {
  return new Date().toLocaleString("pt-BR", {
    day: "2-digit", month: "2-digit", year: "numeric",
    hour: "2-digit", minute: "2-digit"
  });
}

function onlyDigits(value) {
  return String(value || "").replace(/\D/g, "");
}

function validCpf(cpf) {
  cpf = onlyDigits(cpf);
  if (!/^\d{11}$/.test(cpf) || /^(\d)\1+$/.test(cpf)) return false;
  let sum = 0;
  for (let i = 0; i < 9; i++) sum += Number(cpf[i]) * (10 - i);
  let digit = (sum * 10) % 11;
  if (digit === 10) digit = 0;
  if (digit !== Number(cpf[9])) return false;
  sum = 0;
  for (let i = 0; i < 10; i++) sum += Number(cpf[i]) * (11 - i);
  digit = (sum * 10) % 11;
  if (digit === 10) digit = 0;
  return digit === Number(cpf[10]);
}

function maskedCpf(cpf) {
  cpf = onlyDigits(cpf);
  return cpf.length === 11 ? `***.${cpf.slice(3, 6)}.${cpf.slice(6, 9)}-${cpf.slice(9)}` : "";
}

function validCnpj(cnpj) {
  cnpj = onlyDigits(cnpj);
  if (!/^\d{14}$/.test(cnpj) || /^(\d)\1+$/.test(cnpj)) return false;
  const weightsA = [5,4,3,2,9,8,7,6,5,4,3,2];
  const weightsB = [6,5,4,3,2,9,8,7,6,5,4,3,2];
  const calculate = (digits, weights) => {
    const sum = digits.reduce((total, digit, index) => total + Number(digit) * weights[index], 0);
    const remainder = sum % 11;
    return remainder < 2 ? 0 : 11 - remainder;
  };
  if (calculate(cnpj.slice(0,12).split(""), weightsA) !== Number(cnpj[12])) return false;
  return calculate(cnpj.slice(0,13).split(""), weightsB) === Number(cnpj[13]);
}

function maskedCnpj(cnpj) {
  cnpj = onlyDigits(cnpj);
  return cnpj.length === 14 ? `${cnpj.slice(0,2)}.${cnpj.slice(2,5)}.${cnpj.slice(5,8)}/***-${cnpj.slice(12)}` : "";
}

const mime = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8"
};

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  if (url.pathname === "/api/quotes" && req.method === "GET") {
    return sendJson(res, 200, quotes);
  }

  if (url.pathname === "/api/quotes/bulk" && req.method === "POST") {
    try {
      const body = await readBody(req);
      if (Array.isArray(body)) {
        quotes = body;
        writeQuotes(quotes);
        return sendJson(res, 200, { ok: true });
      }
      return sendJson(res, 400, { error: "Expected an array" });
    } catch (error) {
      return sendJson(res, 400, { error: error.message });
    }
  }

  if (url.pathname === "/api/quotes" && req.method === "PUT") {
    try {
      const quote = await readBody(req);
      if (!quote.id) return sendJson(res, 400, { error: "Missing id" });
      const index = quotes.findIndex(item => Number(item.id) === Number(quote.id));
      if (index === -1) quotes.unshift(quote);
      else quotes[index] = quote;
      writeQuotes(quotes);
      const publicQuote = { ...quote };
      delete publicQuote.leads;
      delete publicQuote.views;
      return sendJson(res, 200, publicQuote);
    } catch (error) {
      return sendJson(res, 400, { error: error.message });
    }
  }

  if (/^\/api\/quotes\/[^/]+$/.test(url.pathname) && req.method === "DELETE") {
    const id = Number(url.pathname.split("/").pop());
    quotes = quotes.filter(item => Number(item.id) !== id);
    writeQuotes(quotes);
    return sendJson(res, 200, { ok: true });
  }

  const identifyMatch = url.pathname.match(/^\/api\/public\/(\d+)\/identify$/);
  if (identifyMatch && req.method === "POST") {
    try {
      const id = Number(identifyMatch[1]);
      const token = url.searchParams.get("t");
      const quote = quotes.find(item => Number(item.id) === id);
      if (!quote || quote.token !== token) return sendJson(res, 404, { error: "Link inválido" });
      if (!quote.ativo) return sendJson(res, 410, { error: "Este orçamento não está disponível" });
      if (quote.validade && new Date(`${quote.validade}T23:59:59`) < new Date()) {
        return sendJson(res, 410, { error: "Este orçamento expirou. Entre em contato" });
      }

      const body = await readBody(req);
      const nome = String(body.nome || "").replace(/\s+/g, " ").trim();
      const tipoDocumento = body.tipoDocumento === "cnpj" ? "cnpj" : "cpf";
      const documento = onlyDigits(body.documento || body.cpf);
      if (nome.length < 5) return sendJson(res, 400, { error: tipoDocumento === "cnpj" ? "Informe o nome da empresa" : "Informe seu nome completo" });
      if (tipoDocumento === "cpf" && !validCpf(documento)) return sendJson(res, 400, { error: "Informe um CPF válido" });
      if (tipoDocumento === "cnpj" && !validCnpj(documento)) return sendJson(res, 400, { error: "Informe um CNPJ válido" });
      if (body.consentimento !== true) return sendJson(res, 400, { error: "É necessário autorizar o registro do acesso" });

      let sessionId = cookies(req)[`ol_access_${id}`];
      if (!sessionId) sessionId = crypto.randomBytes(16).toString("hex");
      const documentoHash = crypto.createHash("sha256").update(documento).digest("hex");
      const documentoMascarado = tipoDocumento === "cpf" ? maskedCpf(documento) : maskedCnpj(documento);

      quote.leads = Array.isArray(quote.leads) ? quote.leads : [];
      const existingLead = quote.leads.find(lead => lead.sessionId === sessionId);
      if (existingLead) {
        existingLead.nome = nome;
        existingLead.tipoDocumento = tipoDocumento;
        existingLead.documentoMascarado = documentoMascarado;
        existingLead.cpfMascarado = tipoDocumento === "cpf" ? documentoMascarado : existingLead.cpfMascarado;
        existingLead.documentoHash = documentoHash;
        existingLead.cpfHash = tipoDocumento === "cpf" ? documentoHash : existingLead.cpfHash;
      } else {
        quote.leads.push({
          sessionId,
          nome,
          tipoDocumento,
          documentoMascarado,
          documentoHash,
          cpfMascarado: tipoDocumento === "cpf" ? documentoMascarado : "",
          cpfHash: tipoDocumento === "cpf" ? documentoHash : "",
          identificadoEm: dateTimeNow(),
          timestamp: Date.now()
        });
      }
      writeQuotes(quotes);

      res.setHeader("Set-Cookie", `ol_access_${id}=${sessionId}; Path=/; HttpOnly; SameSite=Lax; Max-Age=31536000`);
      return sendJson(res, 200, { ok: true });
    } catch (error) {
      return sendJson(res, 400, { error: error.message });
    }
  }

  const publicMatch = url.pathname.match(/^\/api\/public\/(\d+)$/);
  if (publicMatch && req.method === "GET") {
    const id = Number(publicMatch[1]);
    const token = url.searchParams.get("t");
    const quote = quotes.find(item => Number(item.id) === id);

    if (!quote || quote.token !== token) return sendJson(res, 404, { error: "Link inválido" });
    if (!quote.ativo) return sendJson(res, 410, { error: "Este orçamento não está disponível" });
    if (quote.validade && new Date(`${quote.validade}T23:59:59`) < new Date()) {
      return sendJson(res, 410, { error: "Este orçamento expirou. Entre em contato" });
    }

    const sessionId = cookies(req)[`ol_access_${id}`];
    const lead = (quote.leads || []).find(item => item.sessionId === sessionId);
    if (!sessionId || !lead) {
      return sendJson(res, 401, { needsIdentification: true });
    }

    if (!isPreviewRequest(req)) {
      const now = Date.now();
      const views = quote.views || [];
      const lastView = [...views].reverse().find(view => view.sessao === sessionId);
      const lastTime = lastView ? Number(lastView.timestamp || 0) : 0;

      if (!lastTime || now - lastTime > 30 * 60 * 1000) {
        const ua = String(req.headers["user-agent"] || "");
        views.push({
          quando: dateTimeNow(),
          timestamp: now,
          dispositivo: /Android|iPhone|iPad/i.test(ua) ? "Celular" : "Desktop",
          sessao: sessionId,
          nome: lead.nome,
          tipoDocumento: lead.tipoDocumento || "cpf",
          documentoMascarado: lead.documentoMascarado || lead.cpfMascarado,
          cpfMascarado: lead.documentoMascarado || lead.cpfMascarado
        });
        quote.views = views;
        writeQuotes(quotes);
      }
    }

    return sendJson(res, 200, quote);
  }

  let requested = url.pathname === "/" ? "/index.html" : url.pathname;
  requested = path.normalize(requested).replace(/^([/\\])+/, "");
  const filePath = path.join(root, requested);

  if (!filePath.startsWith(root)) {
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

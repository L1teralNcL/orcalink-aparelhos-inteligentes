const crypto = require("node:crypto");

const ADMIN_COOKIE = "ol_admin";
const ACCESS_COOKIE_PREFIX = "ol_access_";
const MAX_QUOTE_BYTES = 5 * 1024 * 1024;
const SESSION_TTL_SECONDS = 12 * 60 * 60;

function json(status, body, headers = {}) {
  return { status, body, headers: { "Cache-Control": "no-store", ...headers } };
}

function parseCookies(header = "") {
  const result = {};
  for (const part of String(header).split(";")) {
    const separator = part.indexOf("=");
    if (separator < 0) continue;
    const key = part.slice(0, separator).trim();
    try {
      result[key] = decodeURIComponent(part.slice(separator + 1).trim());
    } catch {
      continue;
    }
  }
  return result;
}

function secureEqual(left, right) {
  const leftBuffer = Buffer.from(String(left));
  const rightBuffer = Buffer.from(String(right));
  return leftBuffer.length === rightBuffer.length && crypto.timingSafeEqual(leftBuffer, rightBuffer);
}

function configurationError(env) {
  if (!env.ADMIN_PASSWORD || env.ADMIN_PASSWORD.length < 12) {
    return "Configure ADMIN_PASSWORD com pelo menos 12 caracteres";
  }
  if (!env.ADMIN_SESSION_SECRET || env.ADMIN_SESSION_SECRET.length < 32) {
    return "Configure ADMIN_SESSION_SECRET com pelo menos 32 caracteres";
  }
  return null;
}

function createSessionToken(env, expiresAt) {
  const payload = String(expiresAt);
  const signature = crypto.createHmac("sha256", env.ADMIN_SESSION_SECRET).update(payload).digest("hex");
  return `${payload}.${signature}`;
}

function hasAdminSession(headers, env) {
  const cookies = parseCookies(headers.cookie);
  const token = cookies[ADMIN_COOKIE] || "";
  const [expiresAt, signature, extra] = token.split(".");
  if (!expiresAt || !signature || extra || !/^\d+$/.test(expiresAt) || Number(expiresAt) <= Math.floor(Date.now() / 1000)) return false;
  const expected = createSessionToken(env, Number(expiresAt)).split(".")[1];
  return secureEqual(signature, expected);
}

function sessionCookie(value, secure, maxAge) {
  return `${ADMIN_COOKIE}=${value}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${secure ? "; Secure" : ""}`;
}

function onlyDigits(value) {
  return String(value || "").replace(/\D/g, "");
}

function validCpf(value) {
  const cpf = onlyDigits(value);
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

function validCnpj(value) {
  const cnpj = onlyDigits(value);
  if (!/^\d{14}$/.test(cnpj) || /^(\d)\1+$/.test(cnpj)) return false;
  const weightsA = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
  const weightsB = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
  const calculate = (digits, weights) => {
    const sum = digits.reduce((total, digit, index) => total + Number(digit) * weights[index], 0);
    const remainder = sum % 11;
    return remainder < 2 ? 0 : 11 - remainder;
  };
  return calculate(cnpj.slice(0, 12).split(""), weightsA) === Number(cnpj[12]) &&
    calculate(cnpj.slice(0, 13).split(""), weightsB) === Number(cnpj[13]);
}

function maskDocument(value, type) {
  const document = onlyDigits(value);
  if (type === "cpf" && document.length === 11) return `***.${document.slice(3, 6)}.${document.slice(6, 9)}-${document.slice(9)}`;
  if (type === "cnpj" && document.length === 14) return `${document.slice(0, 2)}.${document.slice(2, 5)}.${document.slice(5, 8)}/***-${document.slice(12)}`;
  return "";
}

function isPreviewRequest(headers) {
  return /bot|crawler|spider|preview|facebookexternalhit|whatsapp|telegram/i.test(String(headers["user-agent"] || "").toLowerCase());
}

function quoteIsAvailable(quote) {
  if (!quote || !quote.ativo) return { status: 410, error: "Este orçamento não está disponível" };
  if (quote.validade && new Date(`${quote.validade}T23:59:59`) < new Date()) {
    return { status: 410, error: "Este orçamento expirou. Entre em contato" };
  }
  return null;
}

function publicQuote(quote) {
  const { leads, views, ...safeQuote } = quote;
  return safeQuote;
}

function stripDocumentHashes(quotes) {
  let changed = false;
  for (const quote of quotes) {
    for (const record of [...(quote.leads || []), ...(quote.views || [])]) {
      for (const key of ["documentoHash", "cpfHash"]) {
        if (Object.hasOwn(record, key)) {
          delete record[key];
          changed = true;
        }
      }
    }
  }
  return changed;
}

async function handleApiRequest({ method, path, query, headers = {}, body = {}, storage, env = process.env, secureCookies = false }) {
  if (!body || typeof body !== "object") body = {};

  if (path === "/api/admin/session" && method === "POST") {
    const configProblem = configurationError(env);
    if (configProblem) return json(503, { error: configProblem });
    const submittedPassword = crypto.createHash("sha256").update(String(body.password || "")).digest();
    const configuredPassword = crypto.createHash("sha256").update(env.ADMIN_PASSWORD).digest();
    if (!crypto.timingSafeEqual(submittedPassword, configuredPassword)) {
      return json(401, { error: "Senha incorreta" });
    }
    const expiresAt = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
    return json(200, { ok: true }, {
      "Set-Cookie": sessionCookie(createSessionToken(env, expiresAt), secureCookies, SESSION_TTL_SECONDS)
    });
  }

  if (path === "/api/admin/session" && method === "GET") {
    const configProblem = configurationError(env);
    if (configProblem) return json(503, { error: configProblem });
    return hasAdminSession(headers, env) ? json(200, { authenticated: true }) : json(401, { authenticated: false });
  }

  if (path === "/api/admin/session" && method === "DELETE") {
    return json(200, { ok: true }, { "Set-Cookie": sessionCookie("", secureCookies, 0) });
  }

  const adminRoute = path === "/api/quotes" || path === "/api/quotes/bulk" ||
    /^\/api\/quotes\/[^/]+$/.test(path);
  if (adminRoute) {
    const configProblem = configurationError(env);
    if (configProblem) return json(503, { error: configProblem });
    if (!hasAdminSession(headers, env)) return json(401, { error: "Autenticação necessária" });
  }

  const quotes = await storage.read();
  if (stripDocumentHashes(quotes)) await storage.write(quotes);

  if (path === "/api/quotes" && method === "GET") return json(200, quotes);

  if (path === "/api/quotes/bulk" && method === "POST") {
    if (!Array.isArray(body)) return json(400, { error: "Expected an array" });
    if (Buffer.byteLength(JSON.stringify(body)) > MAX_QUOTE_BYTES) return json(413, { error: "Payload too large" });
    await storage.write(body);
    return json(200, { ok: true });
  }

  if (path === "/api/quotes" && method === "PUT") {
    if (!body.id) return json(400, { error: "Missing id" });
    if (Buffer.byteLength(JSON.stringify(body)) > MAX_QUOTE_BYTES) return json(413, { error: "Payload too large" });
    const index = quotes.findIndex(item => Number(item.id) === Number(body.id));
    if (index === -1) quotes.unshift(body);
    else quotes[index] = body;
    await storage.write(quotes);
    return json(200, body);
  }

  if (/^\/api\/quotes\/[^/]+$/.test(path) && method === "DELETE") {
    const id = Number(path.split("/").pop());
    await storage.write(quotes.filter(item => Number(item.id) !== id));
    return json(200, { ok: true });
  }

  const identifyMatch = path.match(/^\/api\/public\/(\d+)\/identify$/);
  if (identifyMatch && method === "POST") {
    const id = Number(identifyMatch[1]);
    const quote = quotes.find(item => Number(item.id) === id);
    if (!quote || quote.token !== query.get("t")) return json(404, { error: "Link inválido" });
    const unavailable = quoteIsAvailable(quote);
    if (unavailable) return json(unavailable.status, { error: unavailable.error });

    const nome = String(body.nome || "").replace(/\s+/g, " ").trim();
    const tipoDocumento = body.tipoDocumento === "cnpj" ? "cnpj" : "cpf";
    const documento = onlyDigits(body.documento || body.cpf);
    if (nome.length < 5) return json(400, { error: tipoDocumento === "cnpj" ? "Informe o nome da empresa" : "Informe seu nome completo" });
    if (tipoDocumento === "cpf" && !validCpf(documento)) return json(400, { error: "Informe um CPF válido" });
    if (tipoDocumento === "cnpj" && !validCnpj(documento)) return json(400, { error: "Informe um CNPJ válido" });
    if (body.consentimento !== true) return json(400, { error: "É necessário autorizar o registro do acesso" });

    const sessionId = parseCookies(headers.cookie)[`${ACCESS_COOKIE_PREFIX}${id}`] || crypto.randomBytes(16).toString("hex");
    const documentoMascarado = maskDocument(documento, tipoDocumento);
    quote.leads = Array.isArray(quote.leads) ? quote.leads : [];
    const existingLead = quote.leads.find(lead => lead.sessionId === sessionId);
    const lead = {
      sessionId,
      nome,
      tipoDocumento,
      documentoMascarado,
      cpfMascarado: tipoDocumento === "cpf" ? documentoMascarado : "",
      identificadoEm: new Date().toLocaleString("pt-BR", {
        day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit"
      }),
      timestamp: Date.now()
    };
    if (existingLead) Object.assign(existingLead, lead);
    else quote.leads.push(lead);
    await storage.write(quotes);
    return json(200, { ok: true }, {
      "Set-Cookie": `${ACCESS_COOKIE_PREFIX}${id}=${sessionId}; Path=/; HttpOnly; SameSite=Lax; Max-Age=31536000${secureCookies ? "; Secure" : ""}`
    });
  }

  const publicMatch = path.match(/^\/api\/public\/(\d+)$/);
  if (publicMatch && method === "GET") {
    const id = Number(publicMatch[1]);
    const quote = quotes.find(item => Number(item.id) === id);
    if (!quote || quote.token !== query.get("t")) return json(404, { error: "Link inválido" });
    const unavailable = quoteIsAvailable(quote);
    if (unavailable) return json(unavailable.status, { error: unavailable.error });

    const sessionId = parseCookies(headers.cookie)[`${ACCESS_COOKIE_PREFIX}${id}`];
    const lead = (quote.leads || []).find(item => item.sessionId === sessionId);
    if (!sessionId || !lead) return json(401, { needsIdentification: true });

    if (!isPreviewRequest(headers)) {
      const now = Date.now();
      const views = Array.isArray(quote.views) ? quote.views : [];
      const lastView = [...views].reverse().find(view => view.sessao === sessionId);
      if (!lastView || now - Number(lastView.timestamp || 0) > 30 * 60 * 1000) {
        const userAgent = String(headers["user-agent"] || "");
        views.push({
          quando: new Date().toLocaleString("pt-BR", {
            day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit"
          }),
          timestamp: now,
          dispositivo: /Android|iPhone|iPad/i.test(userAgent) ? "Celular" : "Desktop",
          sessao: sessionId,
          nome: lead.nome,
          tipoDocumento: lead.tipoDocumento || "cpf",
          documentoMascarado: lead.documentoMascarado || lead.cpfMascarado,
          cpfMascarado: lead.documentoMascarado || lead.cpfMascarado
        });
        quote.views = views;
        await storage.write(quotes);
      }
    }
    return json(200, publicQuote(quote));
  }

  return json(404, { error: "Not found" });
}

module.exports = {
  handleApiRequest,
  hasAdminSession,
  maskDocument,
  publicQuote,
  validCnpj,
  validCpf
};

const test = require("node:test");
const assert = require("node:assert/strict");
const { handleApiRequest, validCnpj, validCpf } = require("../lib/api");
const { handler: netlifyHandler } = require("../netlify/functions/api");

const env = {
  ADMIN_PASSWORD: "a-strong-administrator-password",
  ADMIN_SESSION_SECRET: "a-session-secret-with-more-than-thirty-two-characters"
};

function createStorage(initialQuotes = []) {
  return {
    quotes: structuredClone(initialQuotes),
    reads: 0,
    writes: 0,
    async read() {
      this.reads++;
      return structuredClone(this.quotes);
    },
    async write(quotes) {
      this.writes++;
      this.quotes = structuredClone(quotes);
    }
  };
}

function request(storage, overrides = {}) {
  return handleApiRequest({
    method: "GET",
    path: "/api/quotes",
    query: new URLSearchParams(),
    headers: {},
    body: {},
    storage,
    env,
    ...overrides
  });
}

function getCookie(response) {
  return response.headers["Set-Cookie"].split(";")[0];
}

test("admin quotes and mutations require an authenticated session", async () => {
  const storage = createStorage();
  const denied = await request(storage);
  assert.equal(denied.status, 401);
  const deniedWrite = await request(storage, {
    method: "POST",
    path: "/api/quotes/bulk",
    body: []
  });
  assert.equal(deniedWrite.status, 401);
  assert.equal(storage.reads, 0);

  const login = await request(storage, {
    method: "POST",
    path: "/api/admin/session",
    body: { password: env.ADMIN_PASSWORD },
    secureCookies: true
  });
  assert.equal(login.status, 200);
  assert.match(login.headers["Set-Cookie"], /HttpOnly; SameSite=Lax; Max-Age=43200; Secure/);
  const authorized = await request(storage, {
    method: "GET",
    path: "/api/quotes",
    headers: { cookie: getCookie(login) }
  });
  assert.equal(authorized.status, 200);
  const write = await request(storage, {
    method: "POST",
    path: "/api/quotes/bulk",
    headers: { cookie: getCookie(login) },
    body: [{ id: 1, titulo: "Orçamento" }]
  });
  assert.equal(write.status, 200);
  assert.equal(storage.quotes[0].titulo, "Orçamento");
});

test("administrative access is disabled until both secrets are configured", async () => {
  const response = await request(createStorage(), {
    method: "POST",
    path: "/api/admin/session",
    body: { password: "anything" },
    env: {}
  });
  assert.equal(response.status, 503);
});

test("public quote response never includes lead or view records", async () => {
  const storage = createStorage([{
    id: 8,
    token: "public-token",
    titulo: "Proposta",
    ativo: true,
    validade: "2099-12-31",
    leads: [{ sessionId: "visitor-session", nome: "Pessoa Cliente", documentoHash: "private-hash" }],
    views: [{ nome: "Pessoa Cliente", documentoMascarado: "***.982.247-25" }]
  }]);
  const response = await request(storage, {
    path: "/api/public/8",
    query: new URLSearchParams("t=public-token"),
    headers: { cookie: "ol_access_8=visitor-session", "user-agent": "WhatsApp" }
  });
  assert.equal(response.status, 200);
  assert.equal(Object.hasOwn(response.body, "leads"), false);
  assert.equal(Object.hasOwn(response.body, "views"), false);
  assert.equal(storage.quotes[0].leads[0].documentoHash, undefined);
});

test("identification stores only a masked CPF and requires consent", async () => {
  const storage = createStorage([{
    id: 9,
    token: "identify-token",
    ativo: true,
    validade: "2099-12-31"
  }]);
  const denied = await request(storage, {
    method: "POST",
    path: "/api/public/9/identify",
    query: new URLSearchParams("t=identify-token"),
    body: { nome: "Pessoa Cliente", documento: "529.982.247-25", consentimento: false }
  });
  assert.equal(denied.status, 400);

  const response = await request(storage, {
    method: "POST",
    path: "/api/public/9/identify",
    query: new URLSearchParams("t=identify-token"),
    body: {
      nome: "Pessoa Cliente",
      tipoDocumento: "cpf",
      documento: "529.982.247-25",
      consentimento: true
    }
  });
  assert.equal(response.status, 200);
  const lead = storage.quotes[0].leads[0];
  assert.equal(lead.documentoMascarado, "***.982.247-25");
  assert.equal(Object.hasOwn(lead, "documentoHash"), false);
  assert.equal(Object.hasOwn(lead, "cpfHash"), false);
});

test("CPF and CNPJ validation rejects invalid numbers", () => {
  assert.equal(validCpf("529.982.247-25"), true);
  assert.equal(validCpf("111.111.111-11"), false);
  assert.equal(validCnpj("04.252.011/0001-10"), true);
  assert.equal(validCnpj("11.111.111/1111-11"), false);
});

test("Netlify Function maps rewritten paths and requires admin authentication", async () => {
  const previousPassword = process.env.ADMIN_PASSWORD;
  const previousSecret = process.env.ADMIN_SESSION_SECRET;
  process.env.ADMIN_PASSWORD = "netlify-test-password-long";
  process.env.ADMIN_SESSION_SECRET = "netlify-test-secret-with-more-than-thirty-two-characters";
  try {
    const login = await netlifyHandler({
      httpMethod: "POST",
      path: "/.netlify/functions/api/admin/session",
      rawUrl: "https://orcalink.netlify.app/.netlify/functions/api/admin/session",
      rawQuery: "",
      headers: {},
      body: JSON.stringify({ password: process.env.ADMIN_PASSWORD })
    });
    assert.equal(login.statusCode, 200);
    assert.match(login.headers["Set-Cookie"], /; Secure/);
    const denied = await netlifyHandler({
      httpMethod: "GET",
      path: "/.netlify/functions/api/quotes",
      rawUrl: "https://orcalink.netlify.app/.netlify/functions/api/quotes",
      rawQuery: "",
      headers: {},
      body: null
    });
    assert.equal(denied.statusCode, 401);
  } finally {
    if (previousPassword === undefined) delete process.env.ADMIN_PASSWORD;
    else process.env.ADMIN_PASSWORD = previousPassword;
    if (previousSecret === undefined) delete process.env.ADMIN_SESSION_SECRET;
    else process.env.ADMIN_SESSION_SECRET = previousSecret;
  }
});

const { handleApiRequest } = require("../../lib/api");
const { createRuntimeStorage } = require("../../lib/storage");

const storage = createRuntimeStorage(process.env);

function normalizedPath(pathname) {
  const functionPrefix = "/.netlify/functions/api";
  if (pathname.startsWith(functionPrefix)) {
    const suffix = pathname.slice(functionPrefix.length);
    return suffix ? `/api${suffix}` : "/api";
  }
  return pathname;
}

exports.handler = async event => {
  let body = {};
  if (event.body) {
    try {
      const rawBody = event.isBase64Encoded
        ? Buffer.from(event.body, "base64").toString("utf8")
        : event.body;
      body = JSON.parse(rawBody);
    } catch {
      return {
        statusCode: 400,
        headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
        body: JSON.stringify({ error: "Invalid JSON" })
      };
    }
  }

  try {
    const requestUrl = new URL(event.rawUrl || `https://netlify.local${event.path}`);
    const result = await handleApiRequest({
      method: event.httpMethod,
      path: normalizedPath(requestUrl.pathname),
      query: new URLSearchParams(event.rawQuery || requestUrl.search),
      headers: event.headers || {},
      body,
      storage,
      env: process.env,
      secureCookies: true
    });
    return {
      statusCode: result.status,
      headers: { "Content-Type": "application/json; charset=utf-8", ...result.headers },
      body: JSON.stringify(result.body)
    };
  } catch (error) {
    console.error("API request failed:", error.message);
    return {
      statusCode: 500,
      headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
      body: JSON.stringify({ error: "Erro interno do servidor" })
    };
  }
};

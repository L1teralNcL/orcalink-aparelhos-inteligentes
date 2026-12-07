const fs = require("node:fs");
const path = require("node:path");
const { randomUUID } = require("node:crypto");

function createLocalStorage(dataFile) {
  return {
    async read() {
      try {
        const content = await fs.promises.readFile(dataFile, "utf8");
        const quotes = JSON.parse(content);
        if (!Array.isArray(quotes)) throw new Error("Stored quotes must be an array");
        return quotes;
      } catch (error) {
        if (error.code !== "ENOENT") throw error;
        await this.write([]);
        return [];
      }
    },
    async write(quotes) {
      const temporaryFile = `${dataFile}.${process.pid}.${randomUUID()}.tmp`;
      await fs.promises.mkdir(path.dirname(dataFile), { recursive: true });
      await fs.promises.writeFile(temporaryFile, JSON.stringify(quotes, null, 2), "utf8");
      await fs.promises.rename(temporaryFile, dataFile);
    }
  };
}

function createNetlifyStorage() {
  let storePromise;
  async function getStore() {
    if (!storePromise) {
      storePromise = import("@netlify/blobs").then(({ getStore }) => getStore("orcalink-quotes"));
    }
    return storePromise;
  }
  return {
    async read() {
      const store = await getStore();
      const quotes = await store.get("quotes", { type: "json" });
      if (quotes === null) return [];
      if (!Array.isArray(quotes)) throw new Error("Stored quotes must be an array");
      return quotes;
    },
    async write(quotes) {
      const store = await getStore();
      await store.setJSON("quotes", quotes);
    }
  };
}

function createRuntimeStorage(env = process.env) {
  if (env.NETLIFY === "true" || env.CONTEXT) return createNetlifyStorage();
  return createLocalStorage(path.join(__dirname, "..", ".local-data", "quotes.json"));
}

module.exports = { createLocalStorage, createNetlifyStorage, createRuntimeStorage };

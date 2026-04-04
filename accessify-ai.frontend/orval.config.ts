module.exports = {
  "accessify-api": {
    input: "https://127.0.0.1:7500/openapi/v1.json",
    output: {
      target: "./lib/api/generated/api-client.ts",
      schemas: "./lib/api/generated/models",
      client: "fetch",
      baseUrl: "/api",
    },
  },
}

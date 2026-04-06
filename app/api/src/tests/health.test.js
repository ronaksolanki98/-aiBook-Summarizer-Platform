const request = require("supertest");
const createApp = require("../app");

test("GET /health returns healthy status", async () => {
  const app = createApp();
  const response = await request(app).get("/health").expect(200);
  expect(response.body.status).toBe("ok");
});

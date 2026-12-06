import test from "node:test";
import assert from "node:assert/strict";
import { createHealthPayload } from "./app.js";

test("createHealthPayload returns ok status and service name", () => {
  const payload = createHealthPayload("ci");
  assert.equal(payload.status, "ok");
  assert.equal(payload.environment, "ci");
  assert.equal(payload.service, "sdlc-delivery-sandbox");
});

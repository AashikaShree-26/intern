const test = require("node:test");
const assert = require("node:assert/strict");
const {
  canSubmitApplication,
  canUpdateStatus,
  isValidTransition,
  updateApplicationStatus
} = require("../src/workflow");
const { validateApplication } = require("../src/validate");

test("candidate can submit; viewer cannot submit", () => {
  assert.equal(canSubmitApplication("candidate"), true);
  assert.equal(canSubmitApplication("viewer"), false);
});

test("only recruiter can update status", () => {
  assert.equal(canUpdateStatus("recruiter"), true);
  assert.equal(canUpdateStatus("viewer"), false);
  assert.equal(canUpdateStatus("candidate"), false);
});

test("permitted transitions work", () => {
  assert.equal(isValidTransition("pending", "open"), true);
  assert.equal(isValidTransition("pending", "closed"), true);
  assert.equal(isValidTransition("open", "closed"), true);
});

test("closed application cannot be reopened", () => {
  assert.equal(isValidTransition("closed", "open"), false);
});

test("viewer status update is denied", () => {
  const app = { application_id: "TEST-1", status: "pending" };
  const result = updateApplicationStatus(app, "viewer", "closed");
  assert.equal(result.success, false);
  assert.match(result.message, /Access denied/);
  assert.equal(app.status, "pending");
});

test("valid assignment record passes validation", () => {
  const record = {
    application_id: "APPLICATION-TEST",
    role: "owner",
    status: "pending",
    submitted_date: "Submitted Date 1",
    reviewer_role: "recruiter"
  };
  assert.equal(validateApplication(record).valid, true);
});

test("missing application ID fails validation", () => {
  const record = {
    application_id: "",
    role: "owner",
    status: "pending",
    submitted_date: "Submitted Date 1",
    reviewer_role: "recruiter"
  };
  const result = validateApplication(record);
  assert.equal(result.valid, false);
  assert.ok(result.errors.includes("application_id is required"));
});

test("unknown status fails validation", () => {
  const record = {
    application_id: "APPLICATION-TEST",
    role: "owner",
    status: "rejected",
    submitted_date: "Submitted Date 1",
    reviewer_role: "recruiter"
  };
  assert.equal(validateApplication(record).valid, false);
});

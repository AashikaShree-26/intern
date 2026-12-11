const path = require("node:path");
const { loadApplications } = require("./csv");
const {
  canViewApplications,
  canSubmitApplication,
  updateApplicationStatus
} = require("./workflow");

const dataPath = path.join(__dirname, "..", "data", "practice-data.csv");
const rows = loadApplications(dataPath);

console.log("=== Candidate Workflow Demo ===");
console.log(`Loaded ${rows.length} application records.`);

const validCount = rows.filter(row => row.validation.valid).length;
const invalidCount = rows.length - validCount;
console.log(`Valid records: ${validCount}`);
console.log(`Invalid records: ${invalidCount}`);

console.log("\nPermission examples:");
console.log("Candidate can submit:", canSubmitApplication("candidate"));
console.log("Recruiter can view:", canViewApplications("recruiter"));
console.log("Viewer can view:", canViewApplications("viewer"));

const example = { ...rows[0].record };
console.log("\nRecruiter status update example:");
console.log(updateApplicationStatus(example, "recruiter", "open"));

const viewerExample = { ...rows[1].record };
console.log("\nViewer status update example:");
console.log(updateApplicationStatus(viewerExample, "viewer", "closed"));

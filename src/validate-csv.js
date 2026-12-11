const path = require("node:path");
const { loadApplications } = require("./csv");

const dataPath = path.join(__dirname, "..", "data", "practice-data.csv");
const rows = loadApplications(dataPath);

console.log("CSV validation summary");
console.log("----------------------");
console.log(`Total records: ${rows.length}`);

for (const row of rows) {
  const result = row.validation.valid ? "VALID" : "INVALID";
  console.log(`Row ${row.rowNumber}: ${result}`);
  if (!row.validation.valid) {
    console.log("  " + row.validation.errors.join("; "));
  }
}

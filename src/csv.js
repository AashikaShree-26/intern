const fs = require("node:fs");
const path = require("node:path");
const { validateApplication } = require("./validate");

function parseSimpleCsvLine(line) {
  // The supplied practice data uses simple comma-separated fields without quoted commas.
  return line.split(",").map(value => value.trim());
}

function loadApplications(csvPath) {
  const absolutePath = path.resolve(csvPath);
  const content = fs.readFileSync(absolutePath, "utf8").trim();
  const lines = content.split(/\r?\n/);
  const headers = parseSimpleCsvLine(lines[0]);

  return lines.slice(1).filter(Boolean).map((line, index) => {
    const values = parseSimpleCsvLine(line);
    const record = {};
    headers.forEach((header, i) => {
      record[header] = values[i] ?? "";
    });
    return { rowNumber: index + 2, record, validation: validateApplication(record) };
  });
}

module.exports = { loadApplications };

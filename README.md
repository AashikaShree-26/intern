# Recruitment Candidate Workflow

A beginner-friendly Node.js implementation of the assignment's workflow, role permissions, CSV validation, schema and tests.

## Requirements

- Node.js 18 or later
- VS Code (recommended)

No third-party npm packages are required.

## Run the project

1. Extract the ZIP file.
2. Open the `candidate-workflow-complete` folder in VS Code.
3. Open Terminal → New Terminal.
4. Run:

```bash
npm start
```

## Run tests

```bash
npm test
```

## Validate the sample CSV

```bash
npm run validate-data
```

## Folder structure

- `src/workflow.js`: role permissions and status transitions.
- `src/validate.js`: validates application fields and allowed values.
- `src/csv.js`: reads the practice CSV.
- `src/index.js`: runs a small workflow demonstration.
- `src/validate-csv.js`: validates all CSV rows.
- `test/workflow.test.js`: automated test cases.
- `schema.json`: JSON Schema for the five assignment fields.
- `data/practice-data.csv`: reconstructed sample data.
- `docs/`: workflow and validation documentation.

## Assignment assumptions and limitations

1. The transition rules are proposed design assumptions because the task brief does not define every permitted transition.
2. The meanings of `pending`, `open` and `closed` should be confirmed with the assignment owner.
3. `submitted_date` is preserved as a string because the examples are placeholders (for example, `Submitted Date 1`), not actual dates.
4. `owner`, `agent`, and `requester` are values in the dataset's `role` field. They are not system login roles.
5. The sample CSV is reconstructed from the 24 records previously shared in the conversation. Compare it with the original assignment file and replace it with the exact original if needed.
6. This is a runnable assignment-focused Node.js project, not a deployed MERN website. The brief asks for workflow, schema, validation evidence and documentation; a full React/MongoDB application is an optional extension unless separately required.

## Evidence

Run `npm test` and save terminal screenshots/output for submission. Update `docs/validation-report.md` with the actual execution date and observed results.

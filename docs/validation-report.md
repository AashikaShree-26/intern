# Validation Report

Tests are implemented in `test/workflow.test.js` and can be executed with `npm test`.

| Test ID | Scenario | Expected result | Observed result |
|---|---|---|---|
| TC01 | Valid application record | Valid | See executed test output |
| TC02 | Missing application ID | Invalid | See executed test output |
| TC03 | Invalid status value | Invalid | See executed test output |
| TC04 | Viewer tries to update status | Access denied | See executed test output |
| TC05 | Closed → Open transition | Rejected | See executed test output |

Do not submit this report as execution evidence until you run `npm test` on your machine and capture the terminal output. Add date, environment and screenshots after execution.

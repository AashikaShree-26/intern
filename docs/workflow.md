# Candidate Workflow

## Actors

- Candidate: submits an application and views their own application.
- Recruiter: reviews applications and updates application status.
- Viewer: read-only user. This design assumes viewer can view the application list; confirm the exact scope against the assignment.

## Application states

- `pending`: initial/waiting state in this proposed design.
- `open`: application remains active for further processing.
- `closed`: application process is closed.

The assignment data includes these status values, but does not define their business meanings. The descriptions above are documented design assumptions.

## Transition rules

| From | To | Allowed |
|---|---|---|
| pending | open | Yes |
| pending | closed | Yes |
| open | closed | Yes |
| closed | open | No |

Only a Recruiter can perform a status update.

## Role distinction

The system actors Candidate, Recruiter and Viewer are not the same as the dataset's `role` values (`owner`, `agent`, `requester`). The `reviewer_role` column contains dataset values `recruiter` and `viewer`.

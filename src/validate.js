const VALID_DATA_ROLES = ["owner", "agent", "requester"];
const VALID_STATUSES = ["pending", "open", "closed"];
const VALID_REVIEWER_ROLES = ["recruiter", "viewer"];

function validateApplication(application) {
  const errors = [];

  if (!application || typeof application !== "object") {
    return { valid: false, errors: ["Application must be an object"] };
  }

  if (typeof application.application_id !== "string" || !application.application_id.trim()) {
    errors.push("application_id is required");
  }

  if (!VALID_DATA_ROLES.includes(application.role)) {
    errors.push(`role must be one of: ${VALID_DATA_ROLES.join(", ")}`);
  }

  if (!VALID_STATUSES.includes(application.status)) {
    errors.push(`status must be one of: ${VALID_STATUSES.join(", ")}`);
  }

  if (typeof application.submitted_date !== "string" || !application.submitted_date.trim()) {
    errors.push("submitted_date is required and must be a non-empty string");
  }

  if (!VALID_REVIEWER_ROLES.includes(application.reviewer_role)) {
    errors.push(`reviewer_role must be one of: ${VALID_REVIEWER_ROLES.join(", ")}`);
  }

  return { valid: errors.length === 0, errors };
}

module.exports = {
  VALID_DATA_ROLES,
  VALID_STATUSES,
  VALID_REVIEWER_ROLES,
  validateApplication
};

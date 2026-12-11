const ALLOWED_TRANSITIONS = {
  pending: ["open", "closed"],
  open: ["closed"],
  closed: []
};

const SYSTEM_ROLES = ["candidate", "recruiter", "viewer"];

function canViewApplications(userRole) {
  return SYSTEM_ROLES.includes(userRole);
}

function canSubmitApplication(userRole) {
  return userRole === "candidate";
}

function canUpdateStatus(userRole) {
  return userRole === "recruiter";
}

function isValidTransition(currentStatus, newStatus) {
  return Boolean(
    ALLOWED_TRANSITIONS[currentStatus] &&
    ALLOWED_TRANSITIONS[currentStatus].includes(newStatus)
  );
}

function updateApplicationStatus(application, userRole, newStatus) {
  if (!application) {
    return { success: false, message: "Application not found" };
  }

  if (!canUpdateStatus(userRole)) {
    return { success: false, message: "Access denied: only recruiters can update status" };
  }

  if (!isValidTransition(application.status, newStatus)) {
    return { success: false, message: `Invalid status transition: ${application.status} -> ${newStatus}` };
  }

  application.status = newStatus;
  return { success: true, message: "Status updated successfully", application };
}

module.exports = {
  ALLOWED_TRANSITIONS,
  canViewApplications,
  canSubmitApplication,
  canUpdateStatus,
  isValidTransition,
  updateApplicationStatus
};

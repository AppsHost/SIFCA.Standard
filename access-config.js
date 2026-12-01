/*
  5S ACCESS MATRIX — DEMONSTRATION CONFIGURATION
  Replace sample credentials and zone assignments before testing.
  Each row is one account with its own zone scope and permission set.
  Permissions: create-zone, audit, send-audit, action-plan, zone-edit, all.

  SECURITY WARNING: this is a browser-only prototype. Anyone who can load
  the JavaScript can inspect these credentials. UI gating is not secure
  authentication. Do not deploy real passwords or sensitive records this way.
*/
window.ACCESS_MATRIX = {
  admin: { password: "CHANGE-ADMIN-PASSWORD", role: "Admin", zones: ["*"], permissions: ["all"] },
  users: [
    { username: "SS-COORD-01", password: "CHANGE-COORD-PASSWORD", role: "SS Coordinator", zones: ["*"], permissions: ["create-zone"] },
    { username: "SS-AUD-100", password: "CHANGE-AUDITOR-100", role: "SS Auditor", zones: ["100"], permissions: ["audit", "send-audit"] },
    { username: "SS-RESP-100", password: "CHANGE-RESP-100", role: "SS Responsible", zones: ["100"], permissions: ["action-plan"] },
    { username: "SS-AUD-101", password: "CHANGE-AUDITOR-101", role: "SS Auditor", zones: ["101"], permissions: ["audit", "send-audit"] },
    { username: "SS-RESP-101", password: "CHANGE-RESP-101", role: "SS Responsible", zones: ["101"], permissions: ["action-plan"] }
  ]
};

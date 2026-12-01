/*
  DEMONSTRATION ACCESS MATRIX.
  Replace the sample passwords and zone assignments before controlled testing.
  IMPORTANT: credentials in a browser-only app are visible to anyone who can
  inspect/download its JavaScript. This is a workflow gate, NOT secure
  authentication. Production access control must be enforced by a server.
*/
window.ACCESS_MATRIX = {
  admin: { password: "CHANGE-ADMIN-PASSWORD", role: "Admin", zones: ["*"], permissions: ["all"] },
  users: [
    // Example records — replace with your authorised users.
    { username: "SS-COORD-01", password: "CHANGE-COORD-PASSWORD", role: "SS Coordinator", zones: ["*"], permissions: ["create-zone"] },
    { username: "SS-AUD-100", password: "CHANGE-AUDITOR-PASSWORD", role: "SS Auditor", zones: ["100"], permissions: ["audit","send-audit"] },
    { username: "SS-RESP-100", password: "CHANGE-RESPONSIBLE-PASSWORD", role: "SS Responsible", zones: ["100"], permissions: ["action-plan"] }
  ]
};
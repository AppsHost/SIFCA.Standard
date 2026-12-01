# 5S Zone Management — upgraded offline-first prototype

## Included
- Public read-only access to zone profiles, audit results and performance.
- Zone QR generated once at creation and downloadable as JPEG. QR encodes a permanent zone identifier, not the editable zone name; renaming a zone does not change its QR.
- Role/zone permission matrix in `access-config.js`.
- Action-plan entry by assigned SS Responsible; audit entry and audit-email request by assigned SS Auditor; zone creation by SS Coordinator; deletion reserved for Admin.
- Audit photos up to 15 per audit.
- Historical CSV and JSON import. CSV import creates missing zones from the `zoneCode`, `site`, `department`, and `zoneName` columns.
- IndexedDB local storage, service-worker app shell, offline capture and JSON export/import.
- Email request queue and prepared email draft workflow.

## Important production limitations — read before operational deployment
This is a browser-only prototype. It cannot provide secure authentication, protected hardcoded credentials, reliable multi-device synchronization, automatic scheduled email, or authenticated HTML email with inline embedded photos. A user can inspect JavaScript and read client-side passwords. IndexedDB data is local to the browser/device. Email drafts can be opened in the user's mail client, but the app cannot silently send them. The browser cannot run scheduled reminders while closed/offline.

For production, implement:
1. Server-side identity (Microsoft Entra ID or another approved identity provider) and server-enforced role/zone permissions.
2. Central database/API with an offline outbox, retry, unique record IDs, conflict rules, and audit trail.
3. A server-side email service/Power Automate flow to send responsive HTML messages, inline CID images or secure image links, reminders, CC managers, and record delivery status.
4. Scheduled reminder job (e.g. Power Automate recurrence) for action-plan completion and due-date alerts.
5. Admin-only access to user/permission configuration and deletion endpoints.

## QR code dependency
The QR generator is loaded from the QRCode.js CDN and cached by the service worker after its first successful online load. Open the app online once before relying on QR generation offline. The QR stores a permanent zone token; this prototype resolves the token when opened in the same local app data store. A central deployment should encode the canonical HTTPS zone URL.

## Deploy
Upload the extracted files to the root of an HTTPS static host. Do not upload operational data or real passwords to a public repository. For offline use, open the app online once and install it. Back up and transfer records using JSON export/import until a central sync service is implemented.

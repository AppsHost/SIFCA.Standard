# 5S Zone Management — upgraded offline-first prototype

## What is included

- Public, password-free viewing of registered workshops/zones, audit results and performance.
- A unique permanent QR token for each zone. The QR points to that zone's permanent token; changing the workshop name or contact details does not change the QR. Download is JPEG.
- A hardcoded access matrix in `access-config.js`, with credentials, role, zone scope and permissions. Password authorisation is requested only when a restricted action is attempted.
- SS Coordinator: create zones. SS Responsible: enter/update monthly action plans only for assigned zones. SS Auditor: enter audit results and queue the audit-result email request only for assigned zones. Admin: all functions, including zone editing, access matrix viewing and deletion.
- Zone-level email recipients: SS Responsible and optional Zone Responsible in To; Zone Manager in CC for audit-result and action-plan/reminder messages.
- Audit photographs: up to 15 per audit, resized to retain good viewing quality and stored with the audit record.
- Historical CSV/JSON import. CSV imports create missing zones and generate their permanent QR token. JSON import normalises older zone records missing a QR token.
- Local IndexedDB storage, offline capture, installable app shell, JSON export/import for later manual transfer, and an offline email request queue.
- Reminder queue generation for missing monthly action plans and action-plan deadlines approaching within 14 days. Duplicate reminder requests are suppressed.
- Email HTML export for audit results, with the stored photographs included as data images in a formatted HTML file.
- Direct links in reminder/email records to the relevant zone/month or audit record.

## Access matrix setup

Edit `access-config.js` and replace every sample password and account. Each user record has `username`, `password`, `role`, `zones`, and `permissions`. `zones` accepts zone codes (for example `100`) or `*`. A user can only perform a permission for an assigned zone. Do not give `all` to ordinary users. The Admin password grants all permissions.

The access matrix screen is gated to Admin in the app. However, because this is a browser-only prototype, the JavaScript file and hardcoded credentials can be inspected by anyone with access to the hosted app. This is not secure authentication or a secure way to protect business records. Do not use real passwords in a public or uncontrolled deployment.

## Important operating limitations

This prototype stores data in the browser's IndexedDB on each device. Offline capture works on that device. **It does not provide automatic central or multi-device synchronisation.** Use Export JSON on one device and Import JSON on another as a manual transfer process. A central database/API with an offline outbox, record IDs, retry handling, conflict resolution and audit trail is required for true synchronisation.

Email requests are queued locally. The app can open a mail-client draft and export a formatted HTML email file with photographs represented as embedded data images. **It cannot automatically send email, run scheduled reminders while closed, or guarantee that mail clients will display data-URL images.** Reliable scheduled sending and true inline/CID photographs require a server-side mail service (for example, an approved Power Automate flow or application service). The reminder check must currently be run while the app is open; it adds requests to the local queue.

The QR generator is loaded from the QRCode.js CDN and cached by the service worker after the first successful online load. Open the app online once before relying on QR generation offline.

## Recommended production architecture

1. Microsoft Entra ID or another approved identity provider, with server-enforced zone permissions.
2. Central database/API and offline outbox synchronisation with conflict handling.
3. Scheduled server-side reminder job for monthly action-plan completion and approaching deadlines.
4. Server-side HTML email service with manager CC, inline CID photographs, delivery tracking and retry handling.
5. Admin-only configuration and deletion endpoints, with audit logging.

## Deploy

Host the extracted files on an HTTPS static host. Open online once to cache the app shell and QR generator, then install it for offline use. Keep operational backups and do not commit real credentials or operational records to a public repository.

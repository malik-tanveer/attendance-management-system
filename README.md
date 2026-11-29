# Sofotonic School Portal

Next.js and Firebase school portal for Classes 1–12. Public pages are available at `/`, `/about`, `/features`, `/contact`, `/help`, `/faq`, `/privacy`, `/terms`, `/login`, `/register`, and `/forgot-password`. Role portals use `/principal/*`, `/admin/*`, `/coordinator/*`, `/teacher/*`, and `/student/*`.

## Local development

1. Use Node.js 20.9 or newer and run `npm install`.
2. Copy `.env.example` to `.env.local` and add the Firebase Web App values.
3. In Firebase Console, enable Email/Password Authentication and create Cloud Firestore.
4. Publish `firestore.rules` to your Firebase project.
5. Add Firebase Admin service account values to `.env.local` for protected invitation and timetable APIs. Keep those values server-only.
6. Run `npm run dev` and open `http://localhost:3000`.

## First Principal setup

Create the first user with Firebase Authentication (or register a student account and promote it), then find that account's Firebase Auth UID. The first Principal must be provisioned by a trusted project owner in Firestore at `users/{uid}` with `role: "principal"`, `schoolId: "default-school"`, and the matching `id`, `email`, and `name`. Do not expose a public endpoint for creating Principals. The Principal then signs in at `/school-login` and can invite staff, configure classes, subjects, slots and assignments.

## Vercel deployment

1. Push the project to GitHub and import the repository in Vercel. Keep the standard Next.js framework preset and build command `npm run build`; do not configure static export or Firebase Hosting output.
2. Add all `NEXT_PUBLIC_FIREBASE_*` web config variables from `.env.example` in the Vercel project settings for each required environment.
3. Add `FIREBASE_ADMIN_PROJECT_ID`, `FIREBASE_ADMIN_CLIENT_EMAIL`, and `FIREBASE_ADMIN_PRIVATE_KEY` as encrypted Vercel environment variables. Paste the private key with its newlines; the server normalizes escaped `\\n` too. Never prefix these secrets with `NEXT_PUBLIC_`.
4. Redeploy after setting variables. Add the Vercel domain to Firebase Authentication's authorized domains.
5. Deploy Firestore rules with Firebase CLI when rules change: `npx firebase-tools deploy --only firestore:rules --project YOUR_PROJECT_ID`.

Vercel hosts the Next.js site and API routes. Firebase provides Authentication and Firestore. Firebase Hosting is not required for this deployment.

## Security and workflows

- Invitation links are generated with cryptographically secure single-use tokens, stored as hashes, expire after seven days, and are bound to a verified invited email. The Principal can copy and manually share each link.
- Staff role activation and timetable assignment APIs use Firebase Admin on the server. Firestore client rules scope student, attendance, profile, schedule and school-settings access.
- Student self-registration does not assign a class or roll number. Students request profile corrections through the portal; school staff maintain academic fields.
- The first Principal is a trusted bootstrap operation. Never turn open student registration into Principal or staff role assignment.

## Design

Sofotonic palette: `#B8E3E9`, `#93B1B5`, `#4F7C82`, `#0B2E33`. The sidebar uses the supplied `public/IMG-20251206-WA0016.jpg` brand mark.

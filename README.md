# AttendHub · School Attendance Management

Next.js + Firebase app for school attendance across Classes 1–12. Teacher and Student sign-in are on `/login`. Principal, Admin and Coordinator sign in separately at `/school-login`; the Principal assigns staff roles and class access.

## Run locally

1. Install Node.js 20.9 or later.
2. Install project packages with `npm install` (or `pnpm install` if pnpm is available).
3. Copy `.env.example` to `.env.local` and fill in the Firebase web app values from Firebase Console → Project settings → Your apps.
4. In Firebase Console, enable Authentication → Email/Password and create a Cloud Firestore database.
5. Publish the rules in `firestore.rules` to that database.
6. Run `npm run dev` and open `http://localhost:3000`.

## Deploy to Firebase Hosting

This version uses client-side Firebase Auth/Firestore and statically generated Next.js pages. `next.config.mjs` exports the site to `out/`, and `firebase.json` points Hosting there. Next.js static export produces the `out/` directory during `next build`.

1. In Firebase Console, create a project, enable Authentication → Email/Password, and create Firestore.
2. Copy `.env.example` to `.env.local` and fill in the web app config values. These `NEXT_PUBLIC_*` values are embedded in the browser build, so set them before building.
3. From the project folder, sign in to Firebase and deploy the site plus Firestore rules:

   ```bash
   npx firebase-tools login
   npx firebase-tools projects:list
   npm run build
   npx firebase-tools deploy --only hosting,firestore:rules --project YOUR_PROJECT_ID
   ```

4. If prompted to create a Hosting site, accept. Firebase prints the live `web.app` URL after deployment. If sign-in is blocked on that URL, add the domain in Authentication → Settings → Authorized domains.

The `firebase.json` file already connects Hosting to `out/` and Firestore to `firestore.rules`, so you don't need to run `firebase init hosting`. Firebase CLI deploys the configured resources; see the [Firebase CLI deploy guide](https://firebase.google.com/docs/cli) for details.

If you later add server routes, Server Actions, or other Node-only Next.js features, move to Firebase App Hosting instead; those features aren't supported by a static export. [App Hosting setup](https://firebase.google.com/docs/app-hosting/get-started).

The Firebase web configuration is safe to expose to the browser; Firestore security rules protect the data. Do not put Firebase Admin service account secrets in `NEXT_PUBLIC_*` variables.

## First Principal account

Create the first account from `/register` as a student. In Firebase Console → Firestore → `users/{uid}`, change that account's `role` to `principal` (use the Auth UID as the document ID). Set `schoolId` to `default-school`, then sign in at `/school-login`. From then on, the Principal can add staff invitations, set their role, grade, subjects and time slots, and configure classes and schedules. Invited staff register with the same email from `/register`; their saved invitation assigns their role.

## Features

- Role based experiences for Principal, Admin, Coordinator, Teacher and Student.
- Teacher and Student login choices on `/login`; school team has a separate portal.
- Firebase Authentication and Firestore backed profiles, student roster/cards, attendance, classes, staff invitations and schedules.
- Attendance summaries and Statistics page use saved attendance records.
- Class setup supports Grades 1–12; student cards and roster CSV export.
- School identity palette: `#B8E3E9`, `#93B1B5`, `#4F7C82`, `#0B2E33`, plus the supplied logo image.

When Firebase keys are not filled, the app can be previewed with these demo accounts:

- Student: `student@example.com` / `student123`
- Teacher: `teacher@example.com` / `teacher123`
- Principal: `principal@example.com` / `principal123` (use `/school-login`)

Demo mode stores only the signed-in demo profile locally. Firebase data operations require configuration and deployed Firestore rules.

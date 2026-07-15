# LearnIt Roles & Profiles Manual

## 1. User (Student)
The `User` is the consumer of the platform.
- **Login Portal:** `/login`
- **Dashboard:** `/dashboard`
- **Profile Data (`UserProfile`):** Contains `avatarUrl`, `bio`, `globalLearningScore` (gamification), and `streakDays`. 
- **Enrollments (`Enrollment`):** Links a User to a Course. If a course is Premium, they must have an `Enrollment` to access slides where `isPreview = false`.
- **Blocked State:** SuperAdmins can flip `isBlocked = true`, immediately revoking access.

## 2. Admin Node (Instructor)
The `Instructor` is the content creator and curriculum architect.
- **Login Portal:** `/admin/login`
- **Dashboard:** `/admin/courses`
- **Profile Data (`InstructorProfile`):** Contains `expertiseArea`, `localRepoAccessPoint` (where their drafts are stored), and `permissionsJson`.
- **Workflow:** 
  1. Instructor creates a Course in `DRAFT` status.
  2. Instructor edits lessons in the Sandbox (auto-saves every 2 seconds).
  3. Instructor submits a `PublishRequest`.
  4. SuperAdmin reviews and approves it (changing status to `PUBLISHED`).

## 3. Super Admin (Citadel OS)
The `SuperAdmin` operates the Citadel OS, the core operational engine of the platform.
- **Login Portal:** Unknown to the public (Blackhole routed).
- **Dashboard:** `/super-admin`
- **Capabilities:**
  - **Review Publish Requests:** `/admin/requests` (currently shared with standard admin UI, but strictly gated).
  - **User DB:** `/super-admin/users` (Block/Unblock anyone instantly).
  - **Ledger System:** `/super-admin/financials` (View platform revenue, track affiliate commissions).
  - **Audit Logs:** `/super-admin/audit` (View historical security events).

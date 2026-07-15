# LearnIt Database Schema Overview

The database is built using Prisma and SQLite (development). Below are the core clusters of models:

## 1. Identity & Auth Cluster
- **`User` / `UserProfile`**: Standard students. The profile holds gamification state.
- **`Instructor` / `InstructorProfile`**: Content creators. The profile holds repository paths and metadata.
- **`SuperAdmin`**: System operators (Citadel OS). Isolated to prevent privilege escalation.

## 2. Curriculum Cluster
- **`Roadmap`**: A collection of courses (e.g., "Computer Science Degree").
- **`Course`**: The primary container. Holds `pricingType`, `status` (DRAFT/PUBLISHED).
- **`Chapter`**: Sections of a Course.
- **`Lesson`**: Modules inside a Chapter.
- **`Slide`**: The core learning primitive. Contains `content` (Markdown), `isPreview` (Paywall), and `sandboxConfigJson` (Game Engine properties).

## 3. Financial & Ledger Cluster
- **`Transaction`**: Raw incoming payments from Users.
- **`Affiliate`**: Promotional partners with referral codes.
- **`Ledger`**: Line-item splits (Platform, Instructor, Affiliate cuts).
- **`Enrollment`**: Granted to a User after a successful Transaction (or for free courses). Tracks `lastAccessedLessonId`.

## 4. Admin Workflow & Security Cluster
- **`PublishRequest`**: Instructors create this to move a Course from DRAFT to PUBLISHED. SuperAdmin approves.
- **`CourseLog`**: Tracks edit history and versioning for a course.
- **`SecurityAuditLog`**: (Critical) Immutable log of all SuperAdmin actions (blocking users, modifying payouts).

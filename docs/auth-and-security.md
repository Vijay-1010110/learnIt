# LearnIt Auth & Security Architecture

## 1. Authentication Strategy
LearnIt uses a decoupled authentication strategy. We do **not** use a single `User` table with a `role` string. Instead, we use three distinct tables for strict separation of concerns:
- `User`: Standard students.
- `Instructor`: Course creators (internally referred to as Admin Nodes).
- `SuperAdmin`: High-level system operators (Citadel OS).

Authentication is handled via JWT (JSON Web Tokens) verified at the Edge using Next.js Middleware. 

## 2. Security Layers by Role

### 2.1 Standard User Security
- **Access Level:** Can only access public courses and `/dashboard`.
- **Plot Holes / Vulnerabilities Mitigated:** 
  - *Privilege Escalation:* Since they are in the `User` table, a malicious student cannot alter a `role` field in a payload to become an Instructor. 
  - *Data Access:* Student data is isolated from Admin metadata.

### 2.2 Instructor (Admin Node) Security
- **Access Level:** Can access `/admin/*` to create courses and request publishing.
- **Plot Holes / Vulnerabilities Mitigated:**
  - *Direct Publishing:* Instructors cannot publish courses directly to the live site. They can only create a `PublishRequest`, which a SuperAdmin must approve. This prevents rogue instructors from pushing malicious content.
  - *Route Protection:* The `middleware.ts` intercepts `/admin/*` routes and verifies the JWT contains `role === 'INSTRUCTOR'`.

### 2.3 Super Admin (Citadel OS) Security
- **Access Level:** Can access `/super-admin/*` (Citadel OS). Full control over users, instructors, and financials.
- **Plot Holes / Vulnerabilities Mitigated:**
  - *Scanner Probing:* The `/super-admin` route uses **Blackhole Routing**. If an unauthorized user attempts to hit the URL, the Edge Middleware returns a `404 Not Found` instead of `401 Unauthorized`. This hides the existence of the panel from automated cyber-attack scanners.
  - *Insider Threat:* Every action (blocking, unblocking) taken by a SuperAdmin is permanently written to the `SecurityAuditLog` table. This creates an immutable trail of accountability.
  - *Action-Level Zero Trust:* Server actions (e.g., `toggleUserBlock`) do not trust the UI; they independently re-verify `isSuperAdmin()` on every execution.

## 3. Known Plot Holes (Accepted Risks)
- **Shared JWT Secret:** All three roles currently share the same JWT secret. In an enterprise scenario, SuperAdmin JWTs should be signed with a completely different cryptographic key.
- **2FA/MFA:** Super Admins currently rely only on password complexity. Implementing TOTP (Time-Based One-Time Password) is recommended for production.

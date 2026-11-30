# 🔎 Change Investigation Report

**Target**: `src/components/Footer.jsx:168-178`  
**Investigation Date**: 2026-11-30  
**Repository**: job-portal-ui  
**Branch**: skill

---

## 📋 Investigation Summary

| Detail                  | Value                                        |
| ----------------------- | -------------------------------------------- |
| File(s) Analyzed        | `src/components/Footer.jsx`                  |
| Lines Investigated      | 168–178 (Contact Us link + tooltip)          |
| Total Commits on File   | 5                                            |
| Unique Authors          | 1 (Carlton Noronha, two git identities)      |
| File Age (First Commit) | 2026-11-28                                   |
| Last Modified           | 2026-11-28 by carlton-noronha (via PR #10)   |

---

## 👥 Author Breakdown

| # | Author           | Email                                              | Commits | Lines Owned | First Contribution | Last Contribution |
|---|------------------|----------------------------------------------------|---------|-------------|--------------------|-------------------|
| 1 | Carlton Noronha  | carltonnoronha@outlook.com                         | 1       | 179 (92%)   | 2026-11-28         | 2026-11-28        |
| 2 | carlton-noronha  | 46189468+carlton-noronha@users.noreply.github.com  | 4       | 16 (8%)     | 2026-11-28         | 2026-11-28        |

> **Note**: Both identities belong to the same person — `Carlton Noronha` is the local git identity, `carlton-noronha` is the GitHub web identity used when merging PRs.

**Primary Owner**: Carlton Noronha (effectively 100% of current lines)  
**Most Recent Contributor**: carlton-noronha on 2026-11-28 (PR #10)  
**CODEOWNERS**: Not configured

---

## 📅 Change Timeline

### `868d178` — 2026-11-28 21:00:27 +0530

- **Author**: carlton-noronha <46189468+carlton-noronha@users.noreply.github.com>
- **Message**: `fix: add hover tooltip to Contact Us link in footer (#10)`
- **Body**:
  > Adds the missing tooltip div to the Contact Us link, consistent with the existing hover tooltips on Privacy Policy, Terms of Service, and Cookie Policy links.
- **Ticket References**: PR #10
- **Lines Changed**: +4 / -0 (within the investigated range)
- **What Changed**:
  > Added a hover tooltip `<div>` to the Contact Us footer link. The tooltip displays "Have a question or issue? Send us a message" and uses the same CSS-only pattern (absolute positioning, opacity transition, gray-900 background, arrow caret) already applied to the other three footer policy links. This was a parity fix — the Contact Us link had the hover highlight effect but was missing the tooltip that the other links received in earlier PRs (#3, #6, #7).

---

### `96fd7b7` — 2026-11-28 12:48:37 +0530

- **Author**: Carlton Noronha <carltonnoronha@outlook.com>
- **Message**: `Initial commit: React job portal UI`
- **Body**:
  > Full React 19 SPA with Vite 7, Tailwind CSS 4, and React Router 7. Includes mock data layer, auth/job/theme contexts, role-based routing (job seeker, employer, admin), and setup guide PDF.
- **Ticket References**: None
- **Lines Changed**: +7 / -0 (file created, Contact Us link added)
- **What Changed**:
  > The Contact Us `<Link>` block was introduced here as part of the initial project scaffold. It had the hover highlight background div and the `group relative` class structure, but no tooltip — the tooltip pattern had not yet been established at this point.

---

## 🔬 Line-by-Line Blame (Lines 168–178)

| Line | Code (truncated)                                                              | Author          | Date       | Commit Message                                        |
|------|-------------------------------------------------------------------------------|-----------------|------------|-------------------------------------------------------|
| 168  | `<Link`                                                                       | Carlton Noronha | 2026-11-28 | Initial commit: React job portal UI                   |
| 169  | `to="/contact"`                                                               | Carlton Noronha | 2026-11-28 | Initial commit: React job portal UI                   |
| 170  | `className="group relative hover:text-white transition-colors duration-300"` | Carlton Noronha | 2026-11-28 | Initial commit: React job portal UI                   |
| 171  | `>`                                                                           | Carlton Noronha | 2026-11-28 | Initial commit: React job portal UI                   |
| 172  | `<span className="relative z-10">Contact Us</span>`                          | Carlton Noronha | 2026-11-28 | Initial commit: React job portal UI                   |
| 173  | `<div className="absolute inset-0 bg-gradient-to-r from-primary-600...`      | Carlton Noronha | 2026-11-28 | Initial commit: React job portal UI                   |
| 174  | `<div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3...`     | carlton-noronha | 2026-11-28 | fix: add hover tooltip to Contact Us link in footer (#10) |
| 175  | `Have a question or issue? Send us a message`                                 | carlton-noronha | 2026-11-28 | fix: add hover tooltip to Contact Us link in footer (#10) |
| 176  | `<div className="absolute top-full left-1/2 -translate-x-1/2 border-...`     | carlton-noronha | 2026-11-28 | fix: add hover tooltip to Contact Us link in footer (#10) |
| 177  | `</div>`                                                                      | carlton-noronha | 2026-11-28 | fix: add hover tooltip to Contact Us link in footer (#10) |
| 178  | `</Link>`                                                                     | Carlton Noronha | 2026-11-28 | Initial commit: React job portal UI                   |

---

## 🎫 Linked Tickets & References

| Ticket ID | Commit    | Author          | Date       | Commit Subject                                            |
|-----------|-----------|-----------------|------------|-----------------------------------------------------------|
| PR #10    | `868d178` | carlton-noronha | 2026-11-28 | fix: add hover tooltip to Contact Us link in footer (#10) |

**Related PRs (same tooltip pattern applied to other footer links):**

| Ticket ID | Commit    | Commit Subject                                              |
|-----------|-----------|-------------------------------------------------------------|
| PR #3     | `6aff595` | fix: add styled tooltip to Cookie Policy footer link (#3)   |
| PR #6     | `be92f76` | fix: add styled tooltip to Terms of Service footer link (#6)|
| PR #7     | `508725d` | fix: add styled tooltip to Privacy Policy footer link (#5) (#7) |

---

## 💡 Insights

- **Churn Assessment**: Low churn. The file was created on 2026-11-28 and all 5 commits occurred on the same day. The repeated tooltip PRs (#3, #6, #7, #10) suggest the pattern was established incrementally rather than all at once — the Contact Us link was the last to receive the fix.
- **Bus Factor**: The file is entirely owned by one developer (Carlton Noronha). This is expected for a solo project, but worth noting if the team grows.
- **Stale Code Risk**: Not applicable — the file is brand new (2026-11-28).
- **Review Gaps**: The initial commit (`96fd7b7`) has no ticket reference, which is normal for a project bootstrap. All subsequent changes are tied to PRs with clean Conventional Commit messages.
- **Pattern Observation**: The tooltip implementation is repeated four times across the footer's policy/contact links without abstraction. If more links are added, extracting a `FooterLink` component with an optional `tooltip` prop would reduce duplication.

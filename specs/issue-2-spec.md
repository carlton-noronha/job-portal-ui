# Technical Specification — Issue #2

## 1. Issue Overview

| Field       | Value                                                                      |
| ----------- | -------------------------------------------------------------------------- |
| Title       | Inside the footer, when hover onto the "cookie policy" nothing is displayed |
| Description | Hovering over "Cookie Policy" in the footer showed no tooltip text         |
| Labels      | None                                                                       |
| Priority    | Low                                                                        |
| State       | Closed (resolved in commit `6aff595`)                                      |

## 2. Problem Analysis

The footer contained three legal links — Privacy Policy, Terms of Service, and Cookie Policy — alongside a Contact Us link. At the time the issue was filed, Cookie Policy lacked the tooltip `<div>` that the other links already had (or were receiving). The tooltip pattern used by the footer is a CSS-only approach: an absolutely-positioned `<div>` nested inside a `group`-classed `<a>`, made visible on hover via `opacity-0 group-hover:opacity-100`.

Root cause: Cookie Policy's `<a>` block was simply missing the inner tooltip `<div>`, while Privacy Policy, Terms of Service, and Contact Us all had one.

## 3. Proposed Solution

Add the same tooltip `<div>` structure used by the other footer links to the Cookie Policy `<a>` element, with appropriate descriptive text.

No new components, no new state, no architectural change required. Pure JSX addition matching the existing pattern.

## 4. Step-by-Step Implementation

1. **Locate Cookie Policy `<a>` in `Footer.jsx`** — find the element with inner text `Cookie Policy` in the bottom legal links row.
2. **Insert tooltip `<div>`** — add the standard tooltip block after the `<span className="relative z-10">Cookie Policy</span>`:
   ```jsx
   <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 px-4 py-2.5 bg-gray-900/95 border border-gray-700/60 rounded-xl text-xs text-gray-200 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none z-50 shadow-xl">
     How we use cookies to improve your experience
     <div className="absolute top-full left-1/2 -translate-x-1/2 border-[5px] border-transparent border-t-gray-700/60"></div>
   </div>
   ```
3. **Verify** — hover over Cookie Policy in the browser and confirm the tooltip appears, matching the style of Privacy Policy and Terms of Service tooltips.

## 5. Verification Strategy

### Manual Checks

- Hover over "Cookie Policy" → tooltip "How we use cookies to improve your experience" appears above the link
- Hover over "Privacy Policy" → tooltip still displays correctly (no regression)
- Hover over "Terms of Service" → tooltip still displays correctly (no regression)
- Hover over "Contact Us" → tooltip still displays correctly (no regression)
- Mobile viewport (< md breakpoint) → tooltip displays without overflow

## 6. Files to Modify

| File Path                      | Nature of Change                                      |
| ------------------------------ | ----------------------------------------------------- |
| `src/components/Footer.jsx`    | Add tooltip `<div>` inside the Cookie Policy `<a>` block |

## 7. New Files to Create

None.

## 8. Existing Utilities to Leverage

| Utility                                | Benefit                                              |
| -------------------------------------- | ---------------------------------------------------- |
| Existing CSS-only tooltip pattern      | Consistent look with Privacy Policy / Terms of Service tooltips; no JS needed |
| Tailwind `group` / `group-hover` classes | Hover state handled purely via CSS                  |

## 9. Acceptance Criteria

- Hovering "Cookie Policy" displays a styled tooltip with descriptive text
- Tooltip appearance matches Privacy Policy and Terms of Service tooltips
- No regressions on other footer links

## 10. Out of Scope

- Routing Cookie Policy to a dedicated page
- Extracting a reusable `FooterTooltipLink` component
- Adding tooltips to social-media icon links

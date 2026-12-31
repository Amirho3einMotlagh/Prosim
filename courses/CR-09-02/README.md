# CR-09-02 | Pump and System Curves
Candidate v0.1.0 — working standalone draft; BLOCKED for formal platform integration and release. Not scientifically approved.

## Run and reproduce
Open src/index.html locally, or from this directory run:
    python3 build.py
    node tests/model.test.js
    python3 tests/independent_check.py
    python3 tests/browser_test.py
Open preview/CR-09-02.html after build. Browser tests require Python Playwright and Chromium at /usr/bin/chromium. Results are generated in validation/. No application framework or runtime dependencies. Preview SHA-256 of tested build: 3d2d443dd4b69c7bf0b1b06c4e6f050d64bda956bd933748d8a7863f635daff9.

## Ehsan: preliminary scientific review requested
Review model-spec.md, source-register.csv and traceability.csv under docs/, the seven-chapter course, all three test scripts and the reference cases. Please examine synthetic coefficients and bounds, fixed resistance, affinity laws, no-solution handling, illustrative 15%/90% curve-domain flags (not POR/AOR), differential head versus pressure, equal-duty hydraulic-power comparison and practice feedback. No verified efficiency/shaft-power or NPSH model is supplied. No equipment-selection or certification claims.

## Local executed evidence
- 1,149/1,149 model assertions, including 300 random scenarios, unit conversions and boundary checks.
- 11/11 separate Decimal analytic comparisons.
- 111/111 Chromium UI checks at desktop, tablet, mobile widths, using the exact built HTML.
- External examples: HI original duty 200 US gpm and 296 ft (computed exactly); changed tank level 190.6 US gpm expected, 190.617735 calculated (0.1 tolerance); Hydraulics and Water Resources 12.051 cfs / 53.285 ft expected, 12.059410 cfs / 53.268698 ft calculated (0.02 cfs / 0.08 ft tolerances); additional independent system-head examples passed. These validate numerical equations, not empirical performance of the synthetic curve. All detailed test outputs, screenshots and internal governance records are in the separate local delivery package.

## Release blockers
Master MDP and backlog, actual application engine/templates, live catalog and unpublished courses were unavailable. Duplicate/priority status unverified. The standalone schema and theme are provisional. Official G4/A1–A8, full WCAG 2.2 AA, platform regressions, authentication, hosted link checking and protected preview remain unverified. Rev.00 independent review procedure requires a controlled governance amendment before the revised approval workflow is effective. No public catalog publication or merge authorized.

## Decision
Ehsan may record APPROVED / APPROVED WITH REQUIRED CORRECTIONS / RETURN FOR REVISION / REJECTED for the exact reviewed commit and scope. No signature or approval has been recorded. Preliminary scientific confirmation cannot waive integration or final audit.

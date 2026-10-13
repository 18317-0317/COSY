# COSY Development Guide

## Scope and working rules

- COSY is a mobile-first Final Year Project prototype for interior discovery, room planning, furniture visualisation, and gesture-assisted interaction.
- Build and test one milestone at a time. Preserve working behaviour; do not rewrite unrelated screens for a focused change.
- Mark every incomplete, simulated, device-limited, or placeholder feature clearly. Never describe a feature as working until it has been tested.
- No account, authentication, cloud profile, or server is required for the prototype. Save projects locally in the browser.
- The bottom navigation is invariant: **Home | Projects | Explore | Settings**. Do not add, remove, rename, or reorder it.
- Inspect the matching PNG in `Design References` before implementing or changing a referenced screen. Recreate it with responsive components, never by presenting a screenshot as UI.

## Intended implementation shape

- Use React, TypeScript, and Vite with a small component-based structure: `screens`, `components`, `data`, `state`, `services`, `styles`, and `assets`.
- Keep one shared catalogue and one shared project state/store. Both the design-first and furniture-first flows must use those same data sources.
- Use typed, versioned `localStorage` data for projects. Keep persistence logic isolated from UI components and handle missing/corrupt saved data safely.
- Prefer CSS variables and CSS transitions for visual polish. Add a dependency only when it removes meaningful complexity; avoid a motion library until CSS is insufficient.
- Use accessible, consistent outline icons. Do not use emoji as interface icons.

## Feature boundaries

- Prototype recommendations are local, deterministic, and based on room/style choices plus curated data unless a real AI service is deliberately added later. Use honest prototype wording.
- First deliver camera preview and touch placement. This is camera-assisted/simulated placement unless capability-tested genuine AR is available.
- Add MediaPipe gestures incrementally and only in the placement view. Retain touch controls for moving, rotating, resizing, confirming, and removing furniture.
- Genuine AR requires HTTPS, explicit capability detection, compatible hardware/browser, 3D furniture assets, and device testing. Do not promise plane detection, anchoring, occlusion, or true scale before verification.
- Request camera access only from a clear user action; show loading, denied, unavailable, and unsupported states; stop camera tracks when leaving the view.

## Quality and testing

- Use semantic controls, keyboard focus, visible focus indicators, labels, sufficient contrast, and reduced-motion-friendly transitions.
- Validate forms, maximum-two-style selection, project selection, add/remove actions, and destructive clear-project confirmation.
- Test each milestone on desktop and mobile widths before moving on. Test persistence across refresh, empty/error/loading/success states, and navigation/back behaviour.
- For camera/gesture work, test denied permission, no camera, no detected hand, low-confidence input, cleanup, and touch fallback. Record actual tested browser/device capabilities.

## Delivery order

1. Application foundation and shared navigation.
2. Figma-accurate responsive screens.
3. Design creation, catalogue browsing, and product details.
4. Shared projects, local persistence, and complete connected journeys.
5. Interaction states, accessibility, and visual refinement.
6. Camera preview and touch placement.
7. Incremental MediaPipe gestures.
8. Investigate genuine AR on actual demonstration devices.

## Working with project documentation

- Read `AGENTS.md` and `DESIGN.md` before starting a task that affects project structure or UI.
- Inspect existing files and current behaviour before making changes. Do not overwrite working code without understanding its purpose.
- Follow the milestone order and implement only the requested milestone. Do not build future features prematurely.
- Before adding a dependency, explain why it is needed and whether existing CSS or project utilities can achieve the same result.
- After each milestone, run appropriate checks, fix errors, and summarise changed files, working features, limitations, and manual testing still required.
- Ask before making architectural changes that affect previously implemented features or established project constraints.

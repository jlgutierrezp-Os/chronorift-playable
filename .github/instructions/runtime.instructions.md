---
applyTo: "app.js,index.html,*.css,src/**,runtime/**"
---

# Runtime change rules

- Preserve the existing playable runtime as a safe point.
- Before runtime edits, state the target behavior, affected systems, expected regressions, test plan, and rollback point.
- Keep offline operation and local data ownership intact.
- Separate simulation state from presentation, camera, input devices, and UI.
- Use fixed-step simulation where physics correctness requires it; do not assume one global rate without profiling.
- Avoid introducing framework/build tooling until the comparative vertical slice and device constraints justify it.
- No backend, remote bindings, external telemetry, remote code, or user-content execution by default.
- Runtime changes require browser/device evidence appropriate to the target; human playability remains unconfirmed until the user tests.

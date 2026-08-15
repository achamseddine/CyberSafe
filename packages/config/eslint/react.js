const base = require('./base.js');

/**
 * Reserved seam for React/React Native-specific rules (e.g.
 * eslint-plugin-react-hooks) once a milestone needs them. `process.env.*` is
 * intentionally not restricted here: both Next.js (`NEXT_PUBLIC_*`) and Expo
 * (`EXPO_PUBLIC_*`) inline specific `process.env` reads into client bundles by
 * design, and this codebase relies on that (apps/admin/src/lib/env.ts,
 * apps/mobile/src/api/config.ts).
 */
module.exports = [...base];

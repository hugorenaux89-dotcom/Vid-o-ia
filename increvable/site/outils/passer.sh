#!/bin/bash
# Netlify demande : faut-il sauter cette mise en ligne ? 0 = sauter, 1 = la faire.
[ "$CONTEXT" != "production" ] && exit 0                                   # seulement la branche principale
[ -z "$CACHED_COMMIT_REF" ] || [ "$CACHED_COMMIT_REF" = "$COMMIT_REF" ] && exit 1   # première fois, ou relancé à la main
git diff --quiet "$CACHED_COMMIT_REF" "$COMMIT_REF" -- . ../../netlify.toml && exit 0
exit 1

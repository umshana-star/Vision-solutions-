#!/usr/bin/env bash
# Applies the database schema in src/db/schema.ts to the database in DATABASE_URL.
# Safe to run on every build: it creates missing tables, columns and indexes and changes
# nothing when the schema is already current. Retries while a new database is still starting.
set -euo pipefail
cd "$(dirname "$0")/.."

for attempt in 1 2 3 4 5 6; do
  if npx drizzle-kit push --force; then
    exit 0
  fi
  echo "Database not reachable yet (attempt ${attempt} of 6). Retrying in 10 seconds."
  sleep 10
done

echo "Could not apply the database schema. Check that DATABASE_URL is set and the database is running." >&2
exit 1

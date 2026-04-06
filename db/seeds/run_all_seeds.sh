#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PGHOST="${PGHOST:-localhost}"
PGPORT="${PGPORT:-5432}"
PGUSER="${PGUSER:-admin}"
PGPASSWORD="${PGPASSWORD:-${PG_DUMMY_ENV_PASSWORD:-admin}}"
export PGPASSWORD

run_seed() {
  local db_name="$1"
  local file_name="$2"
  echo "==> Seeding ${db_name} with ${file_name}"
  psql -h "${PGHOST}" -p "${PGPORT}" -U "${PGUSER}" -d "${db_name}" -f "${ROOT_DIR}/${file_name}"
}

run_seed "identity_db" "01_identity_seed.sql"
run_seed "catalog_db" "02_catalog_seed.sql"
run_seed "commercial_db" "03_commercial_seed.sql"
run_seed "customer_db" "04_customer_seed.sql"
run_seed "order_db" "05_order_seed.sql"
run_seed "workflow_db" "06_workflow_seed.sql"
run_seed "integration_db" "07_integration_seed.sql"

echo "All seed scripts executed successfully."

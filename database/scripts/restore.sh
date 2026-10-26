#!/usr/bin/env bash
# PostgreSQL Restore Script for SmartSplit (Linux/macOS)
set -euo pipefail

DB_NAME="${DB_NAME:-smartsplit}"
DB_USER="${DB_USER:-postgres}"
DB_HOST="${DB_HOST:-localhost}"
DB_PORT="${DB_PORT:-5432}"

if [ $# -eq 0 ]; then
    echo "Usage: ./restore.sh <backup_file.dump>"
    exit 1
fi

BACKUP_FILE="$1"

echo "[SmartSplit] Restoring database ${DB_NAME} from ${BACKUP_FILE}..."
pg_restore -h "${DB_HOST}" -p "${DB_PORT}" -U "${DB_USER}" -d "${DB_NAME}" --clean --if-exists -v "${BACKUP_FILE}"

echo "[SmartSplit] Restore completed successfully!"

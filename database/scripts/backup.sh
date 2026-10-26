#!/usr/bin/env bash
# PostgreSQL Backup Script for SmartSplit (Linux/macOS)
set -euo pipefail

DB_NAME="${DB_NAME:-smartsplit}"
DB_USER="${DB_USER:-postgres}"
DB_HOST="${DB_HOST:-localhost}"
DB_PORT="${DB_PORT:-5432}"
TIMESTAMP=$(date +"%Y%m%d_%H%M%S")
BACKUP_FILE="smartsplit_backup_${TIMESTAMP}.dump"

echo "[SmartSplit] Starting PostgreSQL backup for ${DB_NAME} to ${BACKUP_FILE}..."
pg_dump -h "${DB_HOST}" -p "${DB_PORT}" -U "${DB_USER}" -F c -b -v -f "${BACKUP_FILE}" "${DB_NAME}"

echo "[SmartSplit] Backup completed successfully: ${BACKUP_FILE}"

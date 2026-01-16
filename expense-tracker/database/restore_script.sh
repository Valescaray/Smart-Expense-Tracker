#!/bin/bash

# Restore Script for Smart Expense Tracker Database
# Version: 1.0.0
# Description: Restore database from backup file

# Configuration
DB_NAME="${DB_NAME:-expense_tracker}"
DB_USER="${DB_USER:-postgres}"
DB_HOST="${DB_HOST:-localhost}"
BACKUP_DIR="${BACKUP_DIR:-./backups}"

# Check if backup file is provided
if [ -z "$1" ]; then
    echo "Usage: $0 <backup_file.sql.gz>"
    echo "Available backups:"
    ls -lh "$BACKUP_DIR"/*.sql.gz 2>/dev/null | tail -10
    exit 1
fi

BACKUP_FILE="$1"

# Check if backup file exists
if [ ! -f "$BACKUP_FILE" ]; then
    echo "Error: Backup file not found: $BACKUP_FILE"
    exit 1
fi

# Confirm restoration
read -p "This will replace all data in database '$DB_NAME'. Continue? (yes/no): " confirm
if [ "$confirm" != "yes" ]; then
    echo "Restore cancelled."
    exit 0
fi

# Decompress if needed
if [[ "$BACKUP_FILE" == *.gz ]]; then
    echo "Decompressing backup file..."
    gunzip -c "$BACKUP_FILE" > "${BACKUP_FILE%.gz}"
    RESTORE_FILE="${BACKUP_FILE%.gz}"
else
    RESTORE_FILE="$BACKUP_FILE"
fi

# Drop and recreate database (CAUTION: This deletes all data)
echo "Dropping existing database (if exists)..."
dropdb -h "$DB_HOST" -U "$DB_USER" "$DB_NAME" 2>/dev/null || true

echo "Creating new database..."
createdb -h "$DB_HOST" -U "$DB_USER" "$DB_NAME"

# Restore from backup
echo "Restoring database from backup..."
psql -h "$DB_HOST" -U "$DB_USER" -d "$DB_NAME" -f "$RESTORE_FILE"

if [ $? -eq 0 ]; then
    echo "Database restored successfully!"
    
    # Clean up temporary file if we decompressed
    if [[ "$BACKUP_FILE" == *.gz ]]; then
        rm "$RESTORE_FILE"
    fi
else
    echo "Restore failed!"
    exit 1
fi

echo "Restore process completed"
echo "Note: You may need to re-run indexes.sql and rls_policies.sql after restore"


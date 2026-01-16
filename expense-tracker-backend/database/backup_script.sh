#!/bin/bash

# Backup Script for Smart Expense Tracker Database
# Version: 1.0.0
# Description: Automated backup script with retention policy

# Configuration
DB_NAME="${DB_NAME:-expense_tracker}"
DB_USER="${DB_USER:-postgres}"
DB_HOST="${DB_HOST:-localhost}"
BACKUP_DIR="${BACKUP_DIR:-./backups}"
RETENTION_DAILY=30
RETENTION_WEEKLY=12
RETENTION_MONTHLY=12

# Create backup directory if it doesn't exist
mkdir -p "$BACKUP_DIR"

# Generate backup filename with timestamp
TIMESTAMP=$(date +"%Y%m%d_%H%M%S")
BACKUP_FILE="$BACKUP_DIR/expense_tracker_backup_$TIMESTAMP.sql"

# Perform backup
echo "Starting backup of database: $DB_NAME"
pg_dump -h "$DB_HOST" -U "$DB_USER" -d "$DB_NAME" -F p > "$BACKUP_FILE"

if [ $? -eq 0 ]; then
    echo "Backup completed successfully: $BACKUP_FILE"
    
    # Compress backup
    gzip "$BACKUP_FILE"
    echo "Backup compressed: ${BACKUP_FILE}.gz"
    
    # Clean up old daily backups (keep last 30 days)
    find "$BACKUP_DIR" -name "expense_tracker_backup_*.sql.gz" -type f -mtime +$RETENTION_DAILY -delete
    echo "Cleaned up backups older than $RETENTION_DAILY days"
    
    # Optional: Upload to cloud storage (uncomment and configure)
    # aws s3 cp "${BACKUP_FILE}.gz" s3://your-backup-bucket/database-backups/
    # echo "Backup uploaded to S3"
    
else
    echo "Backup failed!"
    exit 1
fi

# Weekly full backup (run on Sundays)
if [ $(date +%u) -eq 7 ]; then
    WEEKLY_DIR="$BACKUP_DIR/weekly"
    mkdir -p "$WEEKLY_DIR"
    cp "${BACKUP_FILE}.gz" "$WEEKLY_DIR/"
    
    # Clean up old weekly backups (keep last 12 weeks)
    find "$WEEKLY_DIR" -name "*.gz" -type f -mtime +$((RETENTION_WEEKLY * 7)) -delete
fi

# Monthly full backup (run on the 1st)
if [ $(date +%d) -eq 01 ]; then
    MONTHLY_DIR="$BACKUP_DIR/monthly"
    mkdir -p "$MONTHLY_DIR"
    cp "${BACKUP_FILE}.gz" "$MONTHLY_DIR/"
    
    # Clean up old monthly backups (keep last 12 months)
    find "$MONTHLY_DIR" -name "*.gz" -type f -mtime +$((RETENTION_MONTHLY * 30)) -delete
fi

echo "Backup process completed"


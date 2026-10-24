@echo off
REM PostgreSQL Backup Script for SmartSplit (Windows)
REM Creates a custom-format compressed backup of the smartsplit database
setlocal

set DB_NAME=smartsplit
set DB_USER=postgres
set DB_HOST=localhost
set DB_PORT=5432
set BACKUP_FILE=smartsplit_backup_%date:~-4,4%%date:~-7,2%%date:~-10,2%_%time:~0,2%%time:~3,2%.dump
set BACKUP_FILE=%BACKUP_FILE: =0%

echo [SmartSplit] Starting PostgreSQL backup for %DB_NAME% to %BACKUP_FILE%...
pg_dump -h %DB_HOST% -p %DB_PORT% -U %DB_USER% -F c -b -v -f "%BACKUP_FILE%" %DB_NAME%

if %ERRORLEVEL% equ 0 (
    echo [SmartSplit] Backup completed successfully: %BACKUP_FILE%
) else (
    echo [SmartSplit] Backup failed with exit code %ERRORLEVEL%
)

endlocal

@echo off
REM PostgreSQL Restore Script for SmartSplit (Windows)
REM Restores a custom-format compressed backup into the smartsplit database
setlocal

set DB_NAME=smartsplit
set DB_USER=postgres
set DB_HOST=localhost
set DB_PORT=5432

if "%~1"=="" (
    echo Usage: restore.bat [backup_file.dump]
    exit /b 1
)

set BACKUP_FILE=%~1

echo [SmartSplit] Restoring database %DB_NAME% from %BACKUP_FILE%...
pg_restore -h %DB_HOST% -p %DB_PORT% -U %DB_USER% -d %DB_NAME% --clean --if-exists -v "%BACKUP_FILE%"

if %ERRORLEVEL% equ 0 (
    echo [SmartSplit] Restore completed successfully!
) else (
    echo [SmartSplit] Restore completed with code %ERRORLEVEL%
)

endlocal

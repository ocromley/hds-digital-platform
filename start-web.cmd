@echo off
cd /d C:\Users\Oxana\Desktop\hds-digital-platform
set "PATH=C:\Program Files\nodejs;C:\Users\Oxana\AppData\Roaming\npm;%PATH%"
call pnpm.cmd --filter @hds/web dev
pause

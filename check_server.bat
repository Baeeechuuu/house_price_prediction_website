@echo off
echo ====================================
echo Checking Flask Server
echo ====================================
echo.

netstat -ano | findstr :5000

echo.
echo If you see port 5000 above, the server is running.
echo Open browser and go to: http://localhost:5000
echo.
pause


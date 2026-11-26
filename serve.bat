@echo off
rem Serve this folder locally and open the map page (requires Python 3)
cd /d "%~dp0"
start "" http://localhost:8000/Map.html
python -m http.server 8000

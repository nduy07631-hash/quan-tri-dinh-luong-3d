@echo off
title Truong phai Quan tri Dinh luong - 3D Presentation
echo Dang khoi dong may chu trinh chieu tai http://localhost:4173 ...
start "" "http://localhost:4173"
python -m http.server 4173 --directory "%~dp0"
pause

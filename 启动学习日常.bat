@echo off
title 阿瑶的学习日常
cd /d "%~dp0"

echo 正在启动学习日常...
start /min serve -s dist -l 5173

timeout /t 3 /nobreak >nul

echo 正在打开浏览器...
start "" "http://localhost:5173"

echo 启动完成！

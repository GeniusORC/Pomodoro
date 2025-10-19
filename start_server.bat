@echo off

:: 番茄时间应用本地服务器启动脚本

cls
echo ====================================
echo      番茄时间应用本地服务器
 echo ====================================

echo 正在检查Node.js环境...
node -v > nul 2>&1
if %errorlevel% neq 0 (
    echo 错误: 未找到Node.js。请先安装Node.js，然后重试。
    echo 您可以从 https://nodejs.org/ 下载安装
    pause
    exit /b 1
)

echo Node.js已找到

:: 检查并安装http-server
npm list -g http-server > nul 2>&1
if %errorlevel% neq 0 (
    echo 正在全局安装http-server...
    npm install -g http-server
)

echo 正在启动本地服务器...
echo 应用地址: http://localhost:8080

echo 按 Ctrl+C 停止服务器

http-server -p 8080 .
pause
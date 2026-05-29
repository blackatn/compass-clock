@echo off
chcp 65001 >nul
cd /d "%~dp0"

if not exist node_modules\electron\dist\electron.exe (
  echo 正在安装挂件运行依赖，请稍等...
  set ELECTRON_MIRROR=https://npmmirror.com/mirrors/electron/
  npm install
  if errorlevel 1 (
    echo.
    echo 依赖安装失败，请检查网络后重试。
    pause
    exit /b 1
  )
)

start "" /D "%~dp0" "%~dp0node_modules\electron\dist\electron.exe" "%~dp0"

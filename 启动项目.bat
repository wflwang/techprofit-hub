@echo off
echo ============================================
echo   TechProfitHub 项目启动脚本
echo ============================================
echo.

echo [1] 检查环境...
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ 错误: Node.js未安装
    echo 请访问 https://nodejs.org 下载并安装Node.js 18+
    pause
    exit /b 1
)

npm --version >nul 2>&1
if errorlevel 1 (
    echo ❌ 错误: npm未正常工作
    pause
    exit /b 1
)

echo ✅ 环境检查通过
echo.

echo [2] 配置项目...
echo 正在备份原配置...
if exist "package.json" copy "package.json" "package-backup.json"

echo 正在应用工作配置...
copy "package-work.json" "package.json"
copy "tsconfig.work.json" "tsconfig.json"

echo ✅ 项目配置完成
echo.

echo [3] 安装依赖...
echo 注意: 这可能需要几分钟时间，请耐心等待...
echo.
npm install --legacy-peer-deps

if errorlevel 1 (
    echo ❌ 依赖安装失败
    echo 请尝试以下命令手动安装:
    echo npm cache clean --force
    echo npm install --legacy-peer-deps
    pause
    exit /b 1
)

echo ✅ 依赖安装成功
echo.

echo [4] 启动开发服务器...
echo.
echo ============================================
echo 🎉 启动成功！
echo ============================================
echo 访问: http://localhost:3000
echo 按 Ctrl+C 停止服务器
echo ============================================
echo.
echo 正在启动服务器...

npm run dev
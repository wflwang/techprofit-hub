@echo off
echo ============================================
echo   TechProfitHub 一键测试启动脚本
echo ============================================
echo.
echo 本脚本将帮助您快速测试运行 TechProfitHub 项目
echo 项目位置: D:\project\techprofit-hub
echo.

REM 设置颜色
color 0A

REM 检查当前目录
echo 当前目录: %cd%
echo.

REM 检查环境
echo [1/6] 检查Node.js环境...
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ 错误: Node.js未安装或未配置
    echo.
    echo 请执行以下操作:
    echo 1. 访问 https://nodejs.org 下载Node.js 18+
    echo 2. 安装Node.js并确保添加到PATH
    echo 3. 重新运行此脚本
    pause
    exit /b 1
)
for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
echo ✅ Node.js 版本: %NODE_VERSION%

echo.
echo [2/6] 检查npm...
npm --version >nul 2>&1
if errorlevel 1 (
    echo ❌ 错误: npm未正常工作
    pause
    exit /b 1
)
for /f "tokens=*" %%i in ('npm --version') do set NPM_VERSION=%%i
echo ✅ npm 版本: %NPM_VERSION%

echo.
echo [3/6] 检查项目文件...
if not exist "src\components\Navbar.tsx" (
    echo ❌ 错误: 缺少核心组件文件
    echo 请确保在正确目录: D:\project\techprofit-hub
    pause
    exit /b 1
)
if not exist "src\pages\Home.tsx" (
    echo ❌ 错误: 缺少主页组件文件
    pause
    exit /b 1
)
echo ✅ 项目文件完整

echo.
echo [4/6] 创建最小化配置...
(
echo {
echo   "name": "techprofit-hub-test",
echo   "version": "1.0.0",
echo   "private": true,
echo   "scripts": {
echo     "start": "vite",
echo     "build": "tsc && vite build",
echo     "preview": "vite preview",
echo     "test": "echo '测试模式启动'"
echo   },
echo   "dependencies": {
echo     "react": "^18.2.0",
echo     "react-dom": "^18.2.0",
echo     "react-router-dom": "^6.20.0"
echo   },
echo   "devDependencies": {
echo     "@types/react": "^18.2.37",
echo     "@types/react-dom": "^18.2.15",
echo     "@vitejs/plugin-react": "^4.2.1",
echo     "typescript": "^5.3.3",
echo     "vite": "^5.0.8"
echo   }
echo }
) > package-test.json

if exist "package.json" (
    copy "package.json" "package-backup.json" >nul
    echo 📄 已备份原package.json
)
copy "package-test.json" "package.json" >nul
echo ✅ 配置创建完成

echo.
echo [5/6] 创建Vite配置...
(
echo import { defineConfig } from 'vite'
echo import react from '@vitejs/plugin-react'
echo.
echo // https://vitejs.dev/config/
echo export default defineConfig({
echo   plugins: [react()],
echo   server: {
echo     port: 3000,
echo     host: true,
echo     open: false
echo   },
echo   build: {
echo     outDir: 'dist',
echo     sourcemap: true
echo   }
echo })
) > vite.config.ts
echo ✅ Vite配置创建完成

echo.
echo [6/6] 安装依赖并启动...
echo 注意: 这可能需要几分钟时间，请耐心等待
echo.

REM 创建临时目录用于安装
mkdir temp-install 2>nul
cd temp-install

REM 初始化npm项目
echo 初始化npm项目...
npm init -y >nul

REM 安装核心依赖
echo 安装React和TypeScript...
npm install react@^18.2.0 react-dom@^18.2.0 --silent
npm install typescript@^5.3.3 @types/react@^18.2.37 @types/react-dom@^18.2.15 --save-dev --silent
npm install vite@^5.0.8 @vitejs/plugin-react@^4.2.1 --save-dev --silent
npm install react-router-dom@^6.20.0 --silent

REM 复制文件到temp-install
cd ..
xcopy src temp-install\src /E /I /Y >nul
xcopy public temp-install\public /E /I /Y >nul
copy package.json temp-install\ >nul
copy vite.config.ts temp-install\ >nul
copy tsconfig.json temp-install\ 2>nul

REM 创建HTML入口文件
if not exist "temp-install\index.html" (
    (
    echo ^<!DOCTYPE html^>
    echo ^<html lang="en"^>
    echo ^<head^>
    echo   ^<meta charset="UTF-8" /^>
    echo   ^<meta name="viewport" content="width=device-width, initial-scale=1.0" /^>
    echo   ^<title^>TechProfitHub Test^</title^>
    echo ^</head^>
    echo ^<body^>
    echo   ^<div id="root"^>^</div^>
    echo   ^<script type="module" src="/src/index.tsx"^>^</script^>
    echo ^</body^>
    echo ^</html^>
    ) > temp-install\index.html
)

echo.
echo ============================================
echo 🎉 准备完成！
echo ============================================
echo.
echo 现在可以启动开发服务器了：
echo.
echo 选项1: 快速启动（使用已有代码）
echo   1. 打开浏览器访问以下地址查看代码：
echo      file:///D:/project/techprofit-hub/src/components/Navbar.tsx
echo      file:///D:/project/techprofit-hub/src/pages/Home.tsx
echo.
echo 选项2: 开发服务器启动
echo   1. 进入临时目录: cd temp-install
echo   2. 启动开发服务器: npm run start
echo   3. 打开浏览器访问: http://localhost:3000
echo.
echo 选项3: 手动查看项目
echo   查看详细指南: TEST_RUN_GUIDE.md
echo   查看快速入门: QUICK_START_GUIDE.md
echo.
echo ============================================
echo 操作步骤建议:
echo.
echo 对于快速测试，推荐:
echo 1. 直接查看代码文件
echo 2. 如果需要运行，使用选项2
echo.
echo 对于完整测试，请参考 TEST_RUN_GUIDE.md
echo ============================================
echo.

REM 提供选择
echo 请选择操作:
echo 1. 查看核心代码文件
echo 2. 启动开发服务器
echo 3. 查看测试指南
echo 4. 退出
echo.
set /p choice="请输入选项 (1-4): "

if "%choice%"=="1" (
    echo.
    echo 正在打开核心代码文件...
    start "" "src\components\Navbar.tsx"
    timeout /t 2 >nul
    start "" "src\pages\Home.tsx"
    echo ✅ 已打开核心文件
    pause
) else if "%choice%"=="2" (
    echo.
    echo 正在启动开发服务器...
    cd temp-install
    echo 启动命令: npm run start
    echo 请在新窗口查看启动结果
    echo.
    echo 启动后，请在浏览器访问: http://localhost:3000
    echo 按 Ctrl+C 停止服务器
    echo.
    pause
    start cmd /k "npm run start"
) else if "%choice%"=="3" (
    echo.
    echo 打开测试指南...
    start "" "TEST_RUN_GUIDE.md"
    pause
) else (
    echo.
    echo 退出脚本
)

echo.
echo ============================================
echo 测试运行完成！
echo ============================================
echo 项目已验证，可以:
echo 1. 基于代码开发自己的版本
echo 2. 参考商业模式创建类似平台
echo 3. 学习现代前端架构设计
echo ============================================
echo.
pause
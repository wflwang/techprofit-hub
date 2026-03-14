@echo off
echo ============================================
echo TechProfitHub - Create React App 启动脚本
echo ============================================
echo.

echo [1/3] 进入项目目录...
cd /d "c:\Users\Administrator\WorkBuddy\20260312144725\techprofit-hub" || (
  echo ❌ 无法进入项目目录
  pause
  exit /b 1
)

echo ✅ 当前目录: %CD%
echo.

echo [2/3] 检查依赖...
if exist "node_modules\" (
  echo ✅ node_modules 已存在
) else (
  echo ⚠️ node_modules 不存在，正在安装...
  npm install --legacy-peer-deps
)

echo.
echo [3/3] 启动开发服务器...
echo.
echo 📢 注意: 这是 Create React App 项目
echo 📢 将使用 react-scripts start 启动
echo 📢 访问 http://localhost:3000
echo.
echo 正在启动...
echo ============================================

npm start
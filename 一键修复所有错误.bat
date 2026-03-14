@echo off
echo ========================================
echo TechProfitHub 项目一键修复脚本
echo ========================================
echo.

echo [1/4] 检查项目依赖...
call npm config set legacy-peer-deps true

echo [2/4] 安装依赖包...
call npm install --legacy-peer-deps

echo [3/4] 安装缺少的类型定义...
call npm install --save-dev @types/react-helmet

echo [4/4] 启动开发服务器...
echo.
echo ✅ 所有修复已完成！
echo 🚀 正在启动开发服务器...
echo 📍 访问地址: http://localhost:3000
echo.
call npm start
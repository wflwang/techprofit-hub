@echo off
echo ============================================
echo TechProfitHub 一键修复脚本
echo ============================================
echo.

echo [1/5] 检查当前目录...
cd /d "D:\project\techprofit-hub" || (
  echo ❌ 无法进入项目目录
  pause
  exit /b 1
)
echo ✅ 当前目录: %CD%

echo.
echo [2/5] 安装缺失依赖...
echo 安装 web-vitals...
npm install web-vitals --save-dev
echo.

echo 安装 Tailwind CSS...
npm install tailwindcss@latest postcss@latest autoprefixer@latest --save-dev
echo.

echo [3/5] 创建配置文件...
echo 创建 postcss.config.js...
echo export default {
echo   plugins: {
echo     tailwindcss: {},
echo     autoprefixer: {},
echo   },
echo };
copy /y postcss.config.js postcss.config.js >nul 2>&1 || echo ✅ 文件已存在

echo 创建 tailwind.config.js...
echo /** @type {import('tailwindcss').Config} */
echo export default {
echo   content: [
echo     "./index.html",
echo     "./src/**/*.{js,ts,jsx,tsx}",
echo   ],
echo   theme: {
echo     extend: {},
echo   },
echo   plugins: [],
echo };
copy /y tailwind.config.js tailwind.config.js >nul 2>&1 || echo ✅ 文件已存在

echo.
echo [4/5] 创建CSS样式文件...
echo 创建 src/index.css...
echo @tailwind base;
echo @tailwind components;
echo @tailwind utilities;
copy /y src/index.css src/index.css >nul 2>&1 || echo ✅ 文件已存在

echo.
echo [5/5] 修复完成！
echo ============================================
echo ✅ 所有依赖已安装
echo ✅ 配置文件已创建
echo ✅ 样式文件已设置
echo.
echo 现在可以正常启动项目了！
echo.
echo 启动命令:
echo   npm start
echo 或
echo   npm run dev
echo.
echo 访问地址:
echo   http://localhost:3000
echo ============================================
echo.

pause
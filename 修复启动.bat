@echo off
echo ============================================
echo   TechProfitHub 启动修复脚本
echo ============================================
echo.

echo [1] 停止当前服务器...
echo 如果当前有服务器运行，请按 Ctrl+C 停止
echo 然后按任意键继续...
pause >nul

echo.
echo [2] 安装缺失的Tailwind CSS...
echo.
npm install tailwindcss@latest postcss@latest autoprefixer@latest --save-dev

if errorlevel 1 (
    echo ❌ Tailwind安装失败，尝试简化方案
    echo.
    
    echo [3] 使用简化配置...
    copy package-simple.json package.json
    echo ✅ 已切换到简化配置
    
    echo.
    echo [4] 重新安装依赖...
    npm install --legacy-peer-deps
    
    if errorlevel 1 (
        echo ❌ 依赖安装失败
        echo 请手动清理后重试:
        echo npm cache clean --force
        echo rmdir /s /q node_modules
        echo npm install --legacy-peer-deps
        pause
        exit /b 1
    )
) else (
    echo ✅ Tailwind CSS安装成功
)

echo.
echo [5] 启动开发服务器...
echo.
echo ============================================
echo 🎉 修复完成！
echo ============================================
echo 访问: http://localhost:3000
echo 按 Ctrl+C 停止服务器
echo ============================================
echo.

npm start
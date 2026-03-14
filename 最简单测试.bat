@echo off
echo ============================================
echo    TechProfitHub 最简单测试方法
echo ============================================
echo.

echo [1] 检查核心文件:
echo.

if exist "src\components\Navbar.tsx" (
    echo   ✅ 导航组件 (Navbar.tsx) 存在
) else (
    echo   ❌ 导航组件 (Navbar.tsx) 缺失
)

if exist "src\pages\Home.tsx" (
    echo   ✅ 主页组件 (Home.tsx) 存在
) else (
    echo   ❌ 主页组件 (Home.tsx) 缺失
)

if exist "docs\MONETIZATION_PLAN.md" (
    echo   ✅ 盈利计划 (MONETIZATION_PLAN.md) 存在
) else (
    echo   ❌ 盈利计划 (MONETIZATION_PLAN.md) 缺失
)

echo.
echo [2] 查看文件内容:
echo.
echo 按任意键查看导航组件代码...
pause >nul
echo.
echo === Navbar.tsx 前10行 ===
type "src\components\Navbar.tsx" 2>nul | head -10
if errorlevel 1 (
    echo 无法显示文件内容
)

echo.
echo 按任意键查看盈利计划摘要...
pause >nul
echo.
echo === MONETIZATION_PLAN.md 前10行 ===
type "docs\MONETIZATION_PLAN.md" 2>nul | head -10
if errorlevel 1 (
    echo 无法显示文件内容
)

echo.
echo [3] 项目结构:
echo.
dir src /b

echo.
echo ============================================
echo   测试完成！
echo ============================================
echo.
echo 下一步建议:
echo 1. 直接打开文件查看完整代码
echo 2. 阅读 TEST_RUN_GUIDE.md 获取详细测试方法
echo 3. 如果要运行开发服务器，需要安装Node.js
echo.
pause
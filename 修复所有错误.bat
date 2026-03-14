@echo off
echo ============================================
echo TechProfitHub 代码错误修复脚本
echo ============================================
echo.

echo 请选择项目位置：
echo 1. C盘项目 (c:\...\techprofit-hub)
echo 2. D盘项目 (D:\project\techprofit-hub)
echo.

set /p choice="请输入选择 (1 或 2): "

if "%choice%"=="1" (
  echo.
  echo 切换到C盘项目...
  cd /d "c:\Users\Administrator\WorkBuddy\20260312144725\techprofit-hub"
  set PROJECT_PATH="c:\Users\Administrator\WorkBuddy\20260312144725\techprofit-hub"
) else if "%choice%"=="2" (
  echo.
  echo 切换到D盘项目...
  cd /d "D:\project\techprofit-hub"
  set PROJECT_PATH="D:\project\techprofit-hub"
) else (
  echo 无效选择，退出。
  pause
  exit /b 1
)

echo.
echo ✅ 当前目录: %CD%
echo.

echo [1/5] 检查关键文件...
if exist "src\components\RevenueDashboard.tsx" (
  echo ✅ RevenueDashboard.tsx 存在
) else (
  echo ❌ RevenueDashboard.tsx 不存在
  goto :file_missing
)

if exist "src\components\AffiliateMarketing.tsx" (
  echo ✅ AffiliateMarketing.tsx 存在
) else (
  echo ❌ AffiliateMarketing.tsx 不存在
  goto :file_missing
)

if exist "src\components\ContentShowcase.tsx" (
  echo ✅ ContentShowcase.tsx 存在
) else (
  echo ❌ ContentShowcase.tsx 不存在
  goto :file_missing
)

echo.
echo [2/5] 修复 HeroIcons 错误...
echo 正在修复 RevenueDashboard.tsx...
rem 这里可以添加自动替换代码，暂时显示手动步骤
echo.
echo 请手动编辑文件：
echo 1. 打开 src\components\RevenueDashboard.tsx
echo 2. 将 'TrendingUpIcon' 改为 'ArrowTrendingUpIcon'
echo 3. 保存文件
echo.

echo [3/5] 修复重复属性错误...
echo 正在修复 AffiliateMarketing.tsx...
echo.
echo 请手动编辑文件：
echo 1. 打开 src\components\AffiliateMarketing.tsx
echo 2. 删除第63行的重复 'commission: 12,' 
echo 3. 保存文件
echo.

echo [4/5] 修复类型定义错误...
echo 正在修复 ContentShowcase.tsx...
echo.
echo 请手动编辑文件：
echo 1. 打开 src\components\ContentShowcase.tsx
echo 2. 确保 TechCategory 类型有 icon 和 articleCount 属性
echo 3. 保存文件
echo.

echo [5/5] 验证修复...
echo.
echo 修复完成后，运行：
echo npm start
echo.
echo 如果编译成功，访问：http://localhost:3000
echo.
echo ============================================
echo 手动修复步骤已完成！
echo 请按照上述说明编辑文件。
echo ============================================
echo.
pause
exit /b 0

:file_missing
echo.
echo ⚠️ 关键文件缺失！
echo 可能原因：
echo 1. 项目不完整
echo 2. 选择了错误的项目位置
echo 3. 文件已被删除或移动
echo.
echo 建议：
echo 1. 从C盘复制完整项目到D盘
echo 2. 重新下载或创建项目
echo.
pause
exit /b 1
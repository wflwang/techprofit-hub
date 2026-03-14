@echo off
echo ============================================
echo TechProfitHub 代码错误修复脚本
echo 假设项目已从C盘复制到D盘
echo ============================================
echo.

set PROJECT_PATH="D:\project\techprofit-hub"

echo [1/6] 检查D盘项目文件...
cd /d %PROJECT_PATH% || (
  echo ❌ 无法进入项目目录
  pause
  exit /b 1
)

echo ✅ 当前目录: %CD%
echo.

echo [2/6] 检查关键文件...
set FILE_COUNT=0

if exist "src\components\RevenueDashboard.tsx" (
  set /a FILE_COUNT+=1
  echo ✅ RevenueDashboard.tsx 存在
) else (
  echo ❌ RevenueDashboard.tsx 不存在
)

if exist "src\components\AffiliateMarketing.tsx" (
  set /a FILE_COUNT+=1
  echo ✅ AffiliateMarketing.tsx 存在
) else (
  echo ❌ AffiliateMarketing.tsx 不存在
)

if exist "src\components\ContentShowcase.tsx" (
  set /a FILE_COUNT+=1
  echo ✅ ContentShowcase.tsx 存在
) else (
  echo ❌ ContentShowcase.tsx 不存在
)

echo.
if %FILE_COUNT% neq 3 (
  echo ⚠️ 缺少关键文件，请先完成项目迁移
  pause
  exit /b 1
)

echo [3/6] 备份原文件...
echo 正在备份文件...
copy "src\components\RevenueDashboard.tsx" "src\components\RevenueDashboard.tsx.backup" >nul 2>&1
copy "src\components\AffiliateMarketing.tsx" "src\components\AffiliateMarketing.tsx.backup" >nul 2>&1
copy "src\components\ContentShowcase.tsx" "src\components\ContentShowcase.tsx.backup" >nul 2>&1
echo ✅ 文件已备份

echo.
echo [4/6] 修复 HeroIcons 错误...
echo 正在修改 RevenueDashboard.tsx...
powershell -Command "(Get-Content 'src\components\RevenueDashboard.tsx') -replace 'TrendingUpIcon', 'ArrowTrendingUpIcon' | Set-Content 'src\components\RevenueDashboard.tsx'"
echo ✅ HeroIcons 已修复

echo.
echo [5/6] 修复重复属性错误...
echo 正在修改 AffiliateMarketing.tsx...
echo 请手动编辑文件删除重复的 commission 属性
echo 文件位置: %PROJECT_PATH%\src\components\AffiliateMarketing.tsx
echo 需要删除第63行: commission: 12,
echo.

echo [6/6] 修复类型定义错误...
echo 正在修改 ContentShowcase.tsx...
echo 请手动添加 icon 和 articleCount 到类型定义
echo 文件位置: %PROJECT_PATH%\src\components\ContentShowcase.tsx
echo 需要添加:
echo   icon?: React.ReactNode;
echo   articleCount?: number;
echo.

echo ============================================
echo 修复完成情况:
echo ============================================
echo ✅ HeroIcons 错误已自动修复
echo ⚠️ 重复属性错误需要手动修复 (删除一行)
echo ⚠️ 类型定义错误需要手动修复 (添加两行)
echo.
echo 下一步操作:
echo 1. 手动编辑上面提到的两个文件
echo 2. 运行: npm install --legacy-peer-deps
echo 3. 运行: npm start
echo 4. 访问: http://localhost:3000
echo.
echo 如果编译成功，项目就能正常运行了！
echo ============================================
pause
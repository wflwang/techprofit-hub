@echo off
echo ============================================
echo TechProfitHub 完整迁移脚本
echo 从C盘迁移到D盘并删除C盘原文件
echo ============================================
echo.

set C_PROJECT="c:\Users\Administrator\WorkBuddy\20260312144725\techprofit-hub"
set D_PROJECT="D:\project\techprofit-hub"

echo [1/5] 检查C盘项目...
if exist %C_PROJECT% (
  echo ✅ C盘项目存在: %C_PROJECT%
) else (
  echo ❌ C盘项目不存在: %C_PROJECT%
  echo 请检查路径是否正确
  pause
  exit /b 1
)

echo.
echo [2/5] 检查D盘目标目录...
if exist %D_PROJECT% (
  echo ⚠️ D盘目标已存在，将合并/覆盖
) else (
  echo ✅ D盘目标目录不存在，将创建
)

echo.
echo [3/5] 复制项目文件...
echo 从: %C_PROJECT%
echo 到: %D_PROJECT%
echo.
echo 正在复制，请稍候...

xcopy %C_PROJECT% %D_PROJECT% /E /I /H /Y /C
if %errorlevel% neq 0 (
  echo ⚠️ 复制过程中可能出现警告
  echo 但主要文件应已复制
)

echo.
echo [4/5] 验证复制结果...
if exist "%D_PROJECT%\src\components\RevenueDashboard.tsx" (
  echo ✅ 关键文件已复制: RevenueDashboard.tsx
) else (
  echo ❌ 关键文件未找到，复制可能不完整
)

if exist "%D_PROJECT%\package.json" (
  echo ✅ 配置文件已复制: package.json
) else (
  echo ❌ 配置文件未找到
)

echo.
echo [5/5] 删除C盘原文件...
echo.
echo 警告：这将永久删除C盘的原项目文件！
echo.
set /p confirm="确认删除C盘原文件？(输入 'yes' 确认): "

if /i "%confirm%"=="yes" (
  echo.
  echo 正在删除C盘原文件...
  rmdir /s /q %C_PROJECT%
  if %errorlevel% equ 0 (
    echo ✅ C盘原文件已删除
  ) else (
    echo ⚠️ 删除C盘文件时出错，可能需要手动删除
  )
) else (
  echo.
  echo ℹ️ 跳过删除C盘文件，保留原文件
)

echo.
echo ============================================
echo 迁移完成！
echo ============================================
echo.
echo 新的项目位置: %D_PROJECT%
echo.
echo 下一步操作:
echo 1. 进入D盘项目目录
echo    cd %D_PROJECT%
echo.
echo 2. 安装依赖
echo    npm install --legacy-peer-deps
echo.
echo 3. 修复代码错误
echo    编辑3个文件修复编译错误
echo.
echo 4. 启动项目
echo    npm start
echo.
echo 5. 访问 http://localhost:3000
echo.
pause
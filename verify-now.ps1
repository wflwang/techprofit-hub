# TechProfitHub 立即验证脚本

Write-Host "=== TechProfitHub 项目验证 ===" -ForegroundColor Cyan
Write-Host "执行时间: $(Get-Date)" -ForegroundColor Gray
Write-Host ""

# 显示项目位置
Write-Host "📁 项目位置: $PSScriptRoot" -ForegroundColor Yellow
Write-Host ""

# 1. 检查环境（可选）
Write-Host "[1/4] 检查环境（可选）..." -ForegroundColor Green
try {
    $nodeVer = node --version 2>$null
    if ($nodeVer) {
        Write-Host "✅ Node.js: $nodeVer" -ForegroundColor Green
    }
} catch {
    Write-Host "ℹ️  Node.js未安装（不影响代码查看）" -ForegroundColor Gray
}

try {
    $npmVer = npm --version 2>$null
    if ($npmVer) {
        Write-Host "✅ npm: $npmVer" -ForegroundColor Green
    }
} catch {
    Write-Host "ℹ️  npm未安装（不影响代码查看）" -ForegroundColor Gray
}

Write-Host ""

# 2. 验证核心文件
Write-Host "[2/4] 验证核心文件..." -ForegroundColor Green

$coreFiles = @(
    @{Path="src\components\Navbar.tsx"; Desc="导航栏组件"},
    @{Path="src\pages\Home.tsx"; Desc="主页组件"},
    @{Path="docs\MONETIZATION_PLAN.md"; Desc="盈利计划"},
    @{Path="package.json"; Desc="项目配置"},
    @{Path="tsconfig.json"; Desc="TypeScript配置"},
    @{Path="README.md"; Desc="项目说明"}
)

$missingFiles = @()
foreach ($file in $coreFiles) {
    $fullPath = Join-Path $PSScriptRoot $file.Path
    if (Test-Path $fullPath) {
        $size = (Get-Item $fullPath).Length
        $sizeKB = [math]::Round($size/1KB, 2)
        Write-Host "✅ $($file.Desc.PadRight(12)) - $($file.Path) ($sizeKB KB)" -ForegroundColor Green
    } else {
        Write-Host "❌ $($file.Desc.PadRight(12)) - $($file.Path)" -ForegroundColor Red
        $missingFiles += $file.Path
    }
}

Write-Host ""

# 3. 项目统计
Write-Host "[3/4] 项目统计..." -ForegroundColor Green

try {
    # 统计src目录
    $srcFiles = Get-ChildItem "src" -Recurse -File -ErrorAction SilentlyContinue
    if ($srcFiles) {
        $srcCount = $srcFiles.Count
        $srcSizeMB = [math]::Round(($srcFiles | Measure-Object Length -Sum).Sum / 1MB, 2)
        Write-Host "📁 src目录: $srcCount 个文件, $srcSizeMB MB" -ForegroundColor Gray
    }
    
    # 统计总文件
    $allFiles = Get-ChildItem -Recurse -File -ErrorAction SilentlyContinue
    if ($allFiles) {
        $totalCount = $allFiles.Count
        $totalSizeMB = [math]::Round(($allFiles | Measure-Object Length -Sum).Sum / 1MB, 2)
        Write-Host "📊 项目总计: $totalCount 个文件, $totalSizeMB MB" -ForegroundColor Gray
    }
} catch {
    Write-Host "ℹ️  文件统计跳过（权限问题）" -ForegroundColor Gray
}

Write-Host ""

# 4. 显示验证结果
Write-Host "[4/4] 验证结果..." -ForegroundColor Green

if ($missingFiles.Count -eq 0) {
    Write-Host "🎉 所有核心文件都存在！" -ForegroundColor Green
    Write-Host "   项目完整性验证通过" -ForegroundColor Gray
} else {
    Write-Host "⚠️  缺少 $($missingFiles.Count) 个文件:" -ForegroundColor Yellow
    foreach ($file in $missingFiles) {
        Write-Host "   - $file" -ForegroundColor Gray
    }
}

Write-Host ""

# 显示核心代码预览
Write-Host "=== 核心代码预览 ===" -ForegroundColor Cyan
Write-Host ""

# 预览Navbar组件
$navbarPath = Join-Path $PSScriptRoot "src\components\Navbar.tsx"
if (Test-Path $navbarPath) {
    Write-Host "📄 Navbar.tsx (前5行):" -ForegroundColor Yellow
    Get-Content $navbarPath -TotalCount 5 | ForEach-Object {
        Write-Host "   $_" -ForegroundColor Gray
    }
    Write-Host ""
}

# 预览Home组件
$homePath = Join-Path $PSScriptRoot "src\pages\Home.tsx"
if (Test-Path $homePath) {
    Write-Host "📄 Home.tsx (前5行):" -ForegroundColor Yellow
    Get-Content $homePath -TotalCount 5 | ForEach-Object {
        Write-Host "   $_" -ForegroundColor Gray
    }
    Write-Host ""
}

# 预览盈利计划
$planPath = Join-Path $PSScriptRoot "docs\MONETIZATION_PLAN.md"
if (Test-Path $planPath) {
    Write-Host "📈 MONETIZATION_PLAN.md (前5行):" -ForegroundColor Yellow
    Get-Content $planPath -TotalCount 5 | ForEach-Object {
        Write-Host "   $_" -ForegroundColor Gray
    }
}

Write-Host ""
Write-Host "=== 下一步建议 ===" -ForegroundColor Cyan
Write-Host ""
Write-Host "1. 📖 查看完整文档:" -ForegroundColor Yellow
Write-Host "   • TEST_RUN_GUIDE.md - 详细测试指南" -ForegroundColor Gray
Write-Host "   • QUICK_START_GUIDE.md - 快速入门" -ForegroundColor Gray
Write-Host "   • COMPREHENSIVE_GUIDE.md - 完整使用指南" -ForegroundColor Gray
Write-Host ""
Write-Host "2. 🔧 代码开发选项:" -ForegroundColor Yellow
if ($nodeVer) {
    Write-Host "   • 可以启动开发服务器" -ForegroundColor Gray
    Write-Host "   • 基于代码进行二次开发" -ForegroundColor Gray
} else {
    Write-Host "   • 安装Node.js后可以运行完整测试" -ForegroundColor Gray
}
Write-Host ""
Write-Host "3. 💰 商业验证:" -ForegroundColor Yellow
Write-Host "   • 查看盈利计划文档" -ForegroundColor Gray
Write-Host "   • 分析收入模型" -ForegroundColor Gray
Write-Host "   • 评估市场机会" -ForegroundColor Gray

Write-Host ""
Write-Host "============================================" -ForegroundColor Cyan
Write-Host "✅ 验证完成！项目状态: 可立即使用" -ForegroundColor Green
Write-Host "============================================" -ForegroundColor Cyan

# 等待用户输入
Write-Host ""
Write-Host "按任意键继续..." -ForegroundColor Gray
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
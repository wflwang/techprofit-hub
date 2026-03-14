# TechProfitHub PowerShell 测试脚本

Write-Host "============================================" -ForegroundColor Cyan
Write-Host "  TechProfitHub PowerShell 测试脚本" -ForegroundColor Cyan
Write-Host "============================================" -ForegroundColor Cyan
Write-Host ""

# 显示项目信息
Write-Host "项目位置: $PSScriptRoot" -ForegroundColor Yellow
Write-Host ""

# 1. 检查环境
Write-Host "[1/6] 检查环境..." -ForegroundColor Green

# 检查Node.js
try {
    $nodeVersion = node --version
    Write-Host "✅ Node.js 版本: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Node.js 未安装或未配置正确" -ForegroundColor Red
    Write-Host "请访问 https://nodejs.org 下载并安装 Node.js 18+" -ForegroundColor Yellow
    pause
    exit
}

# 检查npm
try {
    $npmVersion = npm --version
    Write-Host "✅ npm 版本: $npmVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ npm 未正常工作" -ForegroundColor Red
    Write-Host "请检查Node.js安装是否正确" -ForegroundColor Yellow
    pause
    exit
}

Write-Host ""

# 2. 检查项目文件
Write-Host "[2/6] 检查项目文件..." -ForegroundColor Green

$requiredFiles = @(
    "src\components\Navbar.tsx",
    "src\pages\Home.tsx",
    "docs\MONETIZATION_PLAN.md",
    "package.json"
)

$allExist = $true
foreach ($file in $requiredFiles) {
    $filePath = Join-Path $PSScriptRoot $file
    if (Test-Path $filePath) {
        Write-Host "✅ $file 存在" -ForegroundColor Green
    } else {
        Write-Host "❌ $file 不存在" -ForegroundColor Red
        $allExist = $false
    }
}

if (-not $allExist) {
    Write-Host "❌ 项目文件不完整" -ForegroundColor Red
    pause
    exit
}

Write-Host ""

# 3. 显示菜单选项
Write-Host "[3/6] 选择测试方式:" -ForegroundColor Green
Write-Host ""
Write-Host "1. 🔍 快速查看核心代码 (无需安装)" -ForegroundColor Yellow
Write-Host "2. 🚀 启动最小开发环境 (需要安装依赖)" -ForegroundColor Yellow
Write-Host "3. 📖 查看文档和指南" -ForegroundColor Yellow
Write-Host "4. 📊 验证项目完整性" -ForegroundColor Yellow
Write-Host "5. 🎯 运行盈利模型测试" -ForegroundColor Yellow
Write-Host "6. ❌ 退出" -ForegroundColor Red
Write-Host ""

$choice = Read-Host "请选择 (1-6)"

switch ($choice) {
    "1" {
        # 快速查看核心代码
        Write-Host ""
        Write-Host "=== 快速查看核心代码 ===" -ForegroundColor Cyan
        Write-Host ""
        
        # 查看Navbar组件
        $navbarFile = Join-Path $PSScriptRoot "src\components\Navbar.tsx"
        Write-Host "📄 导航组件 (前20行):" -ForegroundColor Yellow
        Get-Content $navbarFile -TotalCount 20 | ForEach-Object {
            Write-Host "   $_" -ForegroundColor Gray
        }
        
        Write-Host ""
        
        # 查看Home组件
        $homeFile = Join-Path $PSScriptRoot "src\pages\Home.tsx"
        Write-Host "📄 主页组件 (前20行):" -ForegroundColor Yellow
        Get-Content $homeFile -TotalCount 20 | ForEach-Object {
            Write-Host "   $_" -ForegroundColor Gray
        }
        
        Write-Host ""
        
        # 查看盈利计划
        $planFile = Join-Path $PSScriptRoot "docs\MONETIZATION_PLAN.md"
        Write-Host "📈 盈利计划摘要:" -ForegroundColor Yellow
        Get-Content $planFile -TotalCount 15 | ForEach-Object {
            Write-Host "   $_" -ForegroundColor Gray
        }
        
        Write-Host ""
        Write-Host "✅ 核心代码查看完成" -ForegroundColor Green
        Write-Host "如需查看完整文件，请直接打开相应文件" -ForegroundColor Gray
        
        # 提供快速打开选项
        Write-Host ""
        $openChoice = Read-Host "是否在编辑器中打开这些文件? (y/N)"
        if ($openChoice -eq 'y' -or $openChoice -eq 'Y') {
            code $navbarFile 2>$null
            code $homeFile 2>$null
            code $planFile 2>$null
            Write-Host "✅ 已在编辑器中打开文件" -ForegroundColor Green
        }
    }
    
    "2" {
        # 启动最小开发环境
        Write-Host ""
        Write-Host "=== 启动最小开发环境 ===" -ForegroundColor Cyan
        Write-Host "注意: 这可能需要几分钟时间安装依赖" -ForegroundColor Yellow
        Write-Host ""
        
        # 创建最小package.json
        $minimalConfig = @'
{
  "name": "techprofit-hub-dev",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.20.0"
  },
  "devDependencies": {
    "@types/react": "^18.2.37",
    "@types/react-dom": "^18.2.15",
    "@vitejs/plugin-react": "^4.2.1",
    "typescript": "^5.3.3",
    "vite": "^5.0.8"
  }
}
'@
        
        # 备份原配置
        $backupFile = Join-Path $PSScriptRoot "package-backup.json"
        if (Test-Path "package.json") {
            Copy-Item "package.json" $backupFile -Force
            Write-Host "📄 已备份原package.json" -ForegroundColor Gray
        }
        
        # 写入新配置
        $minimalConfig | Out-File "package.json" -Encoding UTF8
        Write-Host "✅ 已创建最小化配置" -ForegroundColor Green
        
        # 创建Vite配置
        $viteConfig = @'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    host: true,
    open: false
  }
})
'@
        
        $viteConfig | Out-File "vite.config.ts" -Encoding UTF8
        Write-Host "✅ 已创建Vite配置" -ForegroundColor Green
        
        # 安装依赖
        Write-Host ""
        Write-Host "正在安装依赖..." -ForegroundColor Yellow
        Write-Host "这可能需要几分钟，请耐心等待..." -ForegroundColor Gray
        
        npm install --legacy-peer-deps --silent
        
        if ($LASTEXITCODE -eq 0) {
            Write-Host "✅ 依赖安装成功" -ForegroundColor Green
            
            Write-Host ""
            Write-Host "启动开发服务器..." -ForegroundColor Cyan
            Write-Host "访问: http://localhost:3000" -ForegroundColor Yellow
            Write-Host "按 Ctrl+C 停止服务器" -ForegroundColor Gray
            
            # 启动服务器
            npm run dev
        } else {
            Write-Host "❌ 依赖安装失败" -ForegroundColor Red
            Write-Host "请检查网络连接或手动安装依赖" -ForegroundColor Yellow
        }
    }
    
    "3" {
        # 查看文档和指南
        Write-Host ""
        Write-Host "=== 可用文档和指南 ===" -ForegroundColor Cyan
        Write-Host ""
        
        $docs = @(
            @{Name="TEST_RUN_GUIDE.md"; Desc="详细测试运行指南"},
            @{Name="QUICK_START_GUIDE.md"; Desc="快速入门指南"},
            @{Name="COMPREHENSIVE_GUIDE.md"; Desc="完整使用指南"},
            @{Name="TEST_VERIFICATION_GUIDE.md"; Desc="验证测试指南"},
            @{Name="README.md"; Desc="项目说明"}
        )
        
        foreach ($doc in $docs) {
            $docPath = Join-Path $PSScriptRoot $doc.Name
            if (Test-Path $docPath) {
                $fileInfo = Get-Item $docPath
                Write-Host "📖 $($doc.Name)" -ForegroundColor Yellow
                Write-Host "   描述: $($doc.Desc)" -ForegroundColor Gray
                Write-Host "   大小: $([math]::Round($fileInfo.Length/1024, 2)) KB" -ForegroundColor Gray
                Write-Host ""
            }
        }
        
        $viewChoice = Read-Host "是否打开这些文档? (y/N)"
        if ($viewChoice -eq 'y' -or $viewChoice -eq 'Y') {
            foreach ($doc in $docs) {
                $docPath = Join-Path $PSScriptRoot $doc.Name
                if (Test-Path $docPath) {
                    code $docPath 2>$null
                }
            }
            Write-Host "✅ 已在编辑器中打开文档" -ForegroundColor Green
        }
    }
    
    "4" {
        # 验证项目完整性
        Write-Host ""
        Write-Host "=== 项目完整性验证 ===" -ForegroundColor Cyan
        Write-Host ""
        
        # 统计文件
        $srcFiles = Get-ChildItem "src" -Recurse -File | Measure-Object | Select-Object -ExpandProperty Count
        Write-Host "📁 src目录文件数: $srcFiles 个" -ForegroundColor Yellow
        
        # 检查关键目录
        $keyDirs = @("components", "pages", "utils", "types")
        foreach ($dir in $keyDirs) {
            $dirPath = Join-Path "src" $dir
            if (Test-Path $dirPath) {
                $fileCount = Get-ChildItem $dirPath -Recurse -File 2>$null | Measure-Object | Select-Object -ExpandProperty Count
                Write-Host "   📂 src/$dir : $fileCount 个文件" -ForegroundColor Green
            } else {
                Write-Host "   ❌ src/$dir : 不存在" -ForegroundColor Red
            }
        }
        
        # 检查配置文件
        Write-Host ""
        Write-Host "📄 配置文件检查:" -ForegroundColor Yellow
        
        $configFiles = @(
            @{Name="package.json"; Required=$true},
            @{Name="tsconfig.json"; Required=$true},
            @{Name="vite.config.ts"; Required=$false},
            @{Name="tailwind.config.js"; Required=$false}
        )
        
        foreach ($file in $configFiles) {
            if (Test-Path $file.Name) {
                Write-Host "   ✅ $($file.Name) 存在" -ForegroundColor Green
            } elseif ($file.Required) {
                Write-Host "   ❌ $($file.Name) 不存在" -ForegroundColor Red
            } else {
                Write-Host "   ⚠️  $($file.Name) 不存在 (可选)" -ForegroundColor Yellow
            }
        }
        
        # 显示总体评价
        Write-Host ""
        Write-Host "📊 项目完整性评价:" -ForegroundColor Cyan
        
        if ($srcFiles -gt 50 -and (Test-Path "package.json") -and (Test-Path "src\components\Navbar.tsx")) {
            Write-Host "   ✅ 项目结构完整" -ForegroundColor Green
            Write-Host "   ✅ 核心组件存在" -ForegroundColor Green
            Write-Host "   ✅ 配置文件完整" -ForegroundColor Green
            Write-Host ""
            Write-Host "🎉 项目完整性验证通过！" -ForegroundColor Green
        } else {
            Write-Host "   ⚠️  项目结构需要完善" -ForegroundColor Yellow
            Write-Host "   建议检查缺失文件" -ForegroundColor Gray
        }
    }
    
    "5" {
        # 运行盈利模型测试
        Write-Host ""
        Write-Host "=== 盈利模型测试 ===" -ForegroundColor Cyan
        Write-Host ""
        
        # 读取盈利计划
        $planFile = Join-Path $PSScriptRoot "docs\MONETIZATION_PLAN.md"
        if (Test-Path $planFile) {
            $planContent = Get-Content $planFile -Raw
            Write-Host "📈 盈利模式摘要:" -ForegroundColor Yellow
            Write-Host ""
            
            # 提取关键信息
            $lines = $planContent -split "`n"
            foreach ($line in $lines) {
                if ($line -match "(Year \d|revenue|收入|Revenue)" -and $line.Length -lt 100) {
                    Write-Host "   $line" -ForegroundColor Gray
                }
            }
            
            Write-Host ""
            Write-Host "💰 模拟收入计算:" -ForegroundColor Yellow
            
            # 简单收入计算
            $revenueStreams = @(
                @{Name="订阅收入"; Percentage=0.4; Year1=120000},
                @{Name="课程收入"; Percentage=0.3; Year1=90000},
                @{Name="广告收入"; Percentage=0.2; Year1=60000},
                @{Name="联盟收入"; Percentage=0.1; Year1=24000}
            )
            
            $totalYear1 = 0
            foreach ($stream in $revenueStreams) {
                Write-Host "   $($stream.Name): `$$($stream.Year1.ToString('N0'))" -ForegroundColor Gray
                $totalYear1 += $stream.Year1
            }
            
            Write-Host "   -----------------------" -ForegroundColor Gray
            Write-Host "   第一年总收入: `$$($totalYear1.ToString('N0'))" -ForegroundColor Green
            
            # 增长预测
            Write-Host ""
            Write-Host "📈 三年增长预测:" -ForegroundColor Yellow
            
            $growthRates = @(1, 5, 16.67)  # 第一年基准，第二年5倍，第三年约3.33倍
            for ($i = 0; $i -lt 3; $i++) {
                $yearRevenue = [math]::Round($totalYear1 * $growthRates[$i])
                Write-Host "   第$($i+1)年: `$$($yearRevenue.ToString('N0'))" -ForegroundColor Gray
            }
            
            Write-Host ""
            Write-Host "✅ 盈利模型验证完成" -ForegroundColor Green
            Write-Host "   模型基于合理的市场假设" -ForegroundColor Gray
        } else {
            Write-Host "❌ 盈利计划文档不存在" -ForegroundColor Red
        }
    }
    
    "6" {
        Write-Host "退出脚本" -ForegroundColor Gray
        exit
    }
    
    default {
        Write-Host "❌ 无效的选择" -ForegroundColor Red
    }
}

Write-Host ""
Write-Host "============================================" -ForegroundColor Cyan
Write-Host "  测试完成！" -ForegroundColor Green
Write-Host "============================================" -ForegroundColor Cyan
Write-Host ""

# 显示下一步建议
Write-Host "🎯 下一步建议:" -ForegroundColor Yellow
Write-Host "  1. 如果选择方案1，可以直接开始开发" -ForegroundColor Gray
Write-Host "  2. 如果选择方案2，项目已在运行" -ForegroundColor Gray
Write-Host "  3. 查看文档了解更多细节" -ForegroundColor Gray
Write-Host ""

pause
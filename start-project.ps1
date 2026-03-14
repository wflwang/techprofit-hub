# TechProfitHub 项目启动脚本 (PowerShell)

Write-Host "============================================" -ForegroundColor Cyan
Write-Host "  TechProfitHub 项目启动脚本" -ForegroundColor Cyan
Write-Host "============================================" -ForegroundColor Cyan
Write-Host ""

# 1. 检查环境
Write-Host "[1] 检查环境..." -ForegroundColor Green

try {
    $nodeVersion = node --version
    Write-Host "✅ Node.js: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Node.js未安装" -ForegroundColor Red
    Write-Host "请访问 https://nodejs.org 下载并安装Node.js 18+" -ForegroundColor Yellow
    pause
    exit
}

try {
    $npmVersion = npm --version
    Write-Host "✅ npm: $npmVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ npm未正常工作" -ForegroundColor Red
    pause
    exit
}

Write-Host ""

# 2. 配置项目
Write-Host "[2] 配置项目..." -ForegroundColor Green

# 备份原配置
if (Test-Path "package.json") {
    Copy-Item "package.json" "package-backup.json" -Force
    Write-Host "📄 已备份原package.json" -ForegroundColor Gray
}

# 应用工作配置
Copy-Item "package-work.json" "package.json" -Force
Copy-Item "tsconfig.work.json" "tsconfig.json" -Force
Write-Host "✅ 项目配置完成" -ForegroundColor Green

Write-Host ""

# 3. 安装依赖
Write-Host "[3] 安装依赖..." -ForegroundColor Green
Write-Host "注意: 这可能需要几分钟时间，请耐心等待..." -ForegroundColor Yellow
Write-Host ""

npm install --legacy-peer-deps

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ 依赖安装失败" -ForegroundColor Red
    Write-Host "请尝试以下命令手动安装:" -ForegroundColor Yellow
    Write-Host "npm cache clean --force" -ForegroundColor Gray
    Write-Host "npm install --legacy-peer-deps" -ForegroundColor Gray
    pause
    exit
}

Write-Host "✅ 依赖安装成功" -ForegroundColor Green
Write-Host ""

# 4. 启动服务器
Write-Host "[4] 启动开发服务器..." -ForegroundColor Green
Write-Host ""
Write-Host "============================================" -ForegroundColor Cyan
Write-Host "🎉 启动成功！" -ForegroundColor Green
Write-Host "============================================" -ForegroundColor Cyan
Write-Host "访问: http://localhost:3000" -ForegroundColor Yellow
Write-Host "按 Ctrl+C 停止服务器" -ForegroundColor Gray
Write-Host "============================================" -ForegroundColor Cyan
Write-Host ""

# 启动开发服务器
npm run dev
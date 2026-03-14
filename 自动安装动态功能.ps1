Write-Host "============================================" -ForegroundColor Cyan
Write-Host "TechProfitHub 自动安装动态功能脚本" -ForegroundColor Cyan
Write-Host "============================================" -ForegroundColor Cyan
Write-Host ""

# 检查当前目录
$currentDir = Get-Location
Write-Host "[1/6] 检查当前目录..." -ForegroundColor Yellow
Write-Host "当前目录: $currentDir" -ForegroundColor Green

# 检查项目目录是否正确
$expectedDir = "D:\project\techprofit-hub"
if ($currentDir -ne $expectedDir) {
    Write-Host "切换到项目目录..." -ForegroundColor Yellow
    Set-Location $expectedDir
}

# 检查依赖
Write-Host "[2/6] 检查依赖..." -ForegroundColor Yellow
if (-not (Test-Path "node_modules")) {
    Write-Host "安装依赖..." -ForegroundColor Yellow
    npm install --legacy-peer-deps
} else {
    Write-Host "依赖已存在" -ForegroundColor Green
}

# 检查并安装 framer-motion
Write-Host "[3/6] 检查动画依赖..." -ForegroundColor Yellow
$hasFramerMotion = npm list framer-motion 2>$null | Select-String "framer-motion"
if (-not $hasFramerMotion) {
    Write-Host "安装 framer-motion..." -ForegroundColor Yellow
    npm install framer-motion --save
} else {
    Write-Host "framer-motion 已安装" -ForegroundColor Green
}

# 更新 App.tsx 以使用增强版主页
Write-Host "[4/6] 更新应用入口..." -ForegroundColor Yellow
$appTsxPath = "src\App.tsx"
$appContent = Get-Content $appTsxPath -Raw

# 检查是否已经更新
if ($appContent -like "*EnhancedHome*") {
    Write-Host "App.tsx 已更新，跳过" -ForegroundColor Green
} else {
    # 替换导入
    $newContent = $appContent -replace "import Home from './pages/Home';", "import EnhancedHome from './pages/EnhancedHome';"
    $newContent = $newContent -replace "import EnhancedHome from './pages/EnhancedHome';" + [Environment]::NewLine + "import Home from './pages/Home';", "import EnhancedHome from './pages/EnhancedHome';"
    
    # 替换组件使用
    $newContent = $newContent -replace "<Home />", "<EnhancedHome />"
    
    Set-Content -Path $appTsxPath -Value $newContent -Encoding UTF8
    Write-Host "App.tsx 已更新为使用 EnhancedHome" -ForegroundColor Green
}

# 检查增强版组件是否已创建
Write-Host "[5/6] 检查增强版组件..." -ForegroundColor Yellow
$enhancedComponents = @{
    "EnhancedHome.tsx" = "src\pages\EnhancedHome.tsx";
    "EnhancedNavbar.tsx" = "src\components\EnhancedNavbar.tsx";
    "AppContext.tsx" = "src\contexts\AppContext.tsx";
    "SubscriptionModal.tsx" = "src\components\SubscriptionModal.tsx"
}

foreach ($file in $enhancedComponents.Keys) {
    $path = $enhancedComponents[$file]
    if (Test-Path $path) {
        Write-Host "✅ $file 已存在" -ForegroundColor Green
    } else {
        Write-Host "❌ $file 不存在" -ForegroundColor Red
        Write-Host "请确保文件已创建，或者重新运行之前的修复脚本" -ForegroundColor Yellow
    }
}

# 创建配置文件
Write-Host "[6/6] 创建配置文件..." -ForegroundColor Yellow
$tailwindConfig = @"
/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
          950: '#172554',
        }
      }
    },
  },
  plugins: [],
}
"@

Set-Content -Path "tailwind.config.js" -Value $tailwindConfig -Encoding UTF8
Write-Host "tailwind.config.js 已更新" -ForegroundColor Green

Write-Host ""
Write-Host "============================================" -ForegroundColor Cyan
Write-Host "安装完成！" -ForegroundColor Green
Write-Host "============================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "下一步操作："
Write-Host "1. 启动开发服务器：" -ForegroundColor Yellow
Write-Host "   npm start"
Write-Host ""
Write-Host "2. 访问应用：" -ForegroundColor Yellow
Write-Host "   http://localhost:3000"
Write-Host ""
Write-Host "3. 体验动态功能：" -ForegroundColor Yellow
Write-Host "   • 点击右上角用户图标登录"
Write-Host "   • 切换主题（亮色/暗色）"
WriteHost "   • 更改语言和货币"
Write-Host "   • 查看通知"
Write-Host "   • 测试订阅功能"
Write-Host ""
Write-Host "============================================" -ForegroundColor Cyan
Write-Host "动态功能已完全启用！" -ForegroundColor Green
#!/bin/bash

# GitHub Pages部署脚本

echo "🚀 开始部署到GitHub Pages..."

# 构建项目
echo "📦 构建项目..."
npm run build

# 检查构建是否成功
if [ $? -ne 0 ]; then
    echo "❌ 构建失败，请检查错误信息"
    exit 1
fi

echo "✅ 构建成功！"

# 提交构建文件
echo "📝 提交构建文件..."
git add dist -f
git commit -m "Deploy to GitHub Pages"

# 推送到GitHub
echo "🚀 推送到GitHub..."
git push origin main

echo "🎉 部署完成！"
echo "🌐 您的网站将在几分钟后可通过以下地址访问："
echo "   https://[您的GitHub用户名].github.io/taoJson/"

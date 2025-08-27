# taoJson

一个轻量级的JSON解析与可视化工具，基于Vite和React构建。

## ✨ 功能特性

- **即时JSON解析**: 输入JSON后立即解析并展示，无需点击格式化按钮
- **可视化树形视图**: 使用react-json-view-lite实现高性能的JSON树形展示
- **文件上传支持**: 支持拖拽上传JSON文件或点击选择文件
- **错误提示与建议**: 提供清晰的错误信息和修复建议
- **URL状态分享**: 通过URL分享当前JSON数据，支持书签保存
- **响应式设计**: 使用Tailwind CSS构建的现代化响应式界面
- **纯前端实现**: 所有数据仅存在于内存和URL中，无需后端服务

## 🚀 技术栈

- **构建工具**: Vite
- **UI框架**: React 18 + TypeScript
- **样式框架**: Tailwind CSS
- **JSON可视化**: react-json-view-lite
- **状态管理**: React Hooks (useState, useEffect, useCallback, useMemo)

## 📦 安装与运行

### 环境要求
- Node.js 18+ 
- npm 或 yarn

### 安装依赖
```bash
npm install
```

### 开发模式
```bash
npm run dev
```

### 构建生产版本
```bash
npm run build
```

### 预览生产版本
```bash
npm run preview
```

## 🌐 GitHub Pages 部署

### 自动部署（推荐）

1. **推送代码到GitHub**
   ```bash
   git remote add origin https://github.com/[您的用户名]/taoJson.git
   git branch -M main
   git push -u origin main
   ```

2. **启用GitHub Pages**
   - 进入GitHub仓库设置
   - 找到"Pages"选项
   - 选择"GitHub Actions"作为部署源

3. **自动部署**
   - 每次推送到main分支时，GitHub Actions会自动构建并部署
   - 部署完成后，您的网站将可通过 `https://[用户名].github.io/taoJson/` 访问

### 手动部署

如果需要手动部署，可以使用提供的脚本：

```bash
./deploy.sh
```

## 🎯 使用方法

1. **输入JSON**: 在左侧文本框中输入JSON数据
2. **文件上传**: 拖拽JSON文件到上传区域或点击选择文件
3. **即时解析**: JSON数据会自动解析并显示在右侧可视化区域
4. **错误处理**: 如果JSON格式有误，会显示详细的错误信息和修复建议
5. **状态分享**: 点击"分享链接"按钮复制包含当前数据的URL
6. **示例数据**: 点击"加载示例"按钮查看正确的JSON格式

## 🏗️ 项目结构

```
taoJson/
├── src/
│   ├── components/          # React组件
│   │   ├── JsonInput.tsx   # JSON输入组件
│   │   ├── JsonViewer.tsx  # JSON可视化组件
│   │   └── ErrorDisplay.tsx # 错误显示组件
│   ├── hooks/               # 自定义Hooks
│   │   ├── useJsonParser.ts # JSON解析逻辑
│   │   └── useUrlState.ts   # URL状态管理
│   ├── App.tsx              # 主应用组件
│   ├── main.tsx             # 应用入口
│   └── index.css            # 全局样式
├── public/                  # 静态资源
├── dist/                    # 构建输出目录
├── .github/workflows/       # GitHub Actions工作流
├── deploy.sh                # 手动部署脚本
├── package.json             # 项目配置
├── vite.config.ts           # Vite配置
├── tailwind.config.js       # Tailwind配置
└── postcss.config.js        # PostCSS配置
```

## 🔧 核心设计原则

- **无后端、无数据库**: 所有操作在浏览器内存中完成
- **即时反馈**: 输入JSON后立即解析并展示
- **会话级状态**: 页面刷新后数据丢失，但可通过URL分享当前状态
- **模块化架构**: 使用组合式架构，结合React Hooks和自定义Hooks

## 📱 响应式支持

- 桌面端: 双栏布局，左侧输入，右侧可视化
- 移动端: 单栏布局，垂直排列各组件
- 支持触摸操作和拖拽上传

## 🌟 特色功能

- **智能错误提示**: 根据错误类型提供针对性的修复建议
- **数据统计**: 显示JSON数据的类型、元素数量、字符数等统计信息
- **示例数据**: 内置示例数据帮助用户了解正确的JSON格式
- **URL编码**: 自动将JSON数据编码到URL中，支持分享和书签

## 📄 许可证

MIT License

## 🤝 贡献

欢迎提交Issue和Pull Request来改进这个项目！

---

**taoJson** - 让JSON解析变得简单而优雅 ✨

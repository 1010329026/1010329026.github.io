# 个人网站

## 项目结构

```
personal_web/
├── public/              # 静态资源
├── src/
│   ├── assets/          # 图片、字体等资源文件
│   ├── components/      # 可复用组件
│   │   ├── common/      # 通用组件
│   │   └── layout/      # 布局组件
│   ├── pages/           # 页面组件
│   ├── styles/          # 样式文件
│   ├── utils/           # 工具函数
│   ├── types/           # TypeScript 类型定义
│   ├── App.tsx          # 主应用组件
│   └── main.tsx         # 应用入口
├── index.html           # HTML 模板
├── package.json         # 项目配置
├── tsconfig.json        # TypeScript 配置
└── vite.config.ts       # Vite 配置
```

## 开发指南

### 安装依赖
```bash
npm install
```

### 启动开发服务器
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

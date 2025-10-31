# GrapesJS 编辑器开发指南

## 📋 项目概述

本文档记录了 GrapesJS 编辑器的搭建过程、架构设计和开发规范。

## 📚 官方文档参考

在开发过程中，请务必参考以下 GrapesJS 官方文档：

- [Getting Started - Start from the canvas](https://grapesjs.com/docs/getting-started.html#start-from-the-canvas)
- [Canvas API Reference](https://grapesjs.com/docs/api/canvas.html)
- [Components Module](https://grapesjs.com/docs/modules/Components.html)
- [Block Manager Module](https://grapesjs.com/docs/modules/Blocks.html)
- [Style Manager Module](https://grapesjs.com/docs/modules/Style-manager.html)

## 🎯 开发原则

### 1. 组件化原则

**核心理念**：每个功能模块都应该被拆分为独立的、可复用的组件。

**遵循规则**：
- ✅ 单一职责：每个组件只负责一个明确的功能
- ✅ 低耦合：组件之间通过清晰的接口通信
- ✅ 高内聚：相关的逻辑应该聚合在一起
- ✅ 可测试：每个组件都应该易于单元测试
- ❌ 避免在单个文件中混合多个职责
- ❌ 避免硬编码配置，使用配置文件分离

### 2. 代码分离规范

**核心理念**：保持配置文件的纯粹性，将内容与配置分离。

**强制规则**：
- ✅ **HTML 模板提取**：所有 HTML 内容必须提取到独立的模板文件中
  - 路径：`templates/blocks/*.html`、`templates/components/*.html`
  - 命名：使用小写字母和连字符，如 `hero-section.html`
  
- ✅ **SVG 图标提取**：所有 SVG 图标必须提取到独立文件中
  - 路径：`assets/svg/icons/*.svg`
  - 命名：语义化命名，如 `icon-save.svg`、`icon-undo.svg`
  
- ✅ **配置文件职责**：配置文件只负责配置逻辑
  - 只包含配置对象、ID、类名、命令等
  - 通过导入模板和图标文件来引用内容
  - 保持配置文件的可读性和维护性

**示例**：

❌ **错误做法**（直接在配置中写入 HTML/SVG）：
```typescript
export const blocks = [
  {
    id: 'hero',
    label: 'Hero Section',
    content: `
      <section class="hero">
        <h1>Welcome</h1>
        <p>This is a hero section</p>
      </section>
    `,
  },
  {
    id: 'button',
    label: '<svg><path d="..."/></svg>',
  }
];
```

✅ **正确做法**（提取到独立文件）：
```typescript
// 从模板文件导入
import heroTemplate from '../templates/blocks/hero-section.html';
import iconSave from '../assets/svg/icons/icon-save.svg';

export const blocks = [
  {
    id: 'hero',
    label: 'Hero Section',
    content: heroTemplate,
  },
  {
    id: 'save-button',
    label: iconSave,
  }
];
```

### 3. 文件组织规范

```
apps/app/app/(editor)/editor/
├── assets/              # 静态资源
│   └── svg/                  # SVG 图标
│       └── icons/            # 图标文件
│           ├── icon-save.svg
│           ├── icon-undo.svg
│           ├── icon-redo.svg
│           └── ...
├── templates/           # HTML 模板
│   ├── blocks/              # 区块模板
│   │   ├── hero-section.html
│   │   ├── text-block.html
│   │   └── ...
│   └── components/          # 组件模板
│       ├── button.html
│       ├── card.html
│       └── ...
├── components/          # UI 组件
│   ├── editor-wrapper.tsx   # 编辑器容器组件
│   ├── toolbar/             # 工具栏相关组件
│   ├── panels/              # 面板相关组件
│   └── canvas/              # 画布相关组件
├── config/              # 配置文件
│   ├── plugins.ts           # 插件配置
│   ├── blocks.ts            # 区块配置
│   ├── styles.ts            # 样式配置
│   └── editor-options.ts    # 编辑器选项配置
├── hooks/               # 自定义 Hooks
│   ├── use-editor.ts        # 编辑器实例管理
│   ├── use-blocks.ts        # 区块管理
│   └── use-panels.ts        # 面板管理
├── lib/                 # 工具函数和类型
│   ├── types.ts             # 类型定义
│   ├── utils.ts             # 工具函数
│   └── constants.ts         # 常量定义
├── styles/              # 样式文件
│   └── editor.css           # 编辑器样式
└── page.tsx             # 页面入口
```

### 4. 文档维护规范

**每次开发完成后必须更新以下内容**：

#### 4.1 进度记录
- 记录完成的功能点
- 记录遇到的问题和解决方案
- 记录待优化的点

#### 4.2 API 文档
- 新增组件的 Props 说明
- 新增 Hooks 的使用方法
- 配置项的详细说明

#### 4.3 变更日志
- 按时间顺序记录所有变更
- 包含功能新增、修改、删除
- 标注版本号（如适用）

## 🔧 代码规范

### TypeScript 规范
- 所有组件和函数必须有明确的类型定义
- 避免使用 `any` 类型，优先使用具体类型或泛型
- 导出的接口和类型应该有 JSDoc 注释

### 命名规范
- **组件**：使用 PascalCase，如 `EditorWrapper`
- **函数/变量**：使用 camelCase，如 `handleClick`
- **常量**：使用 UPPER_SNAKE_CASE，如 `DEFAULT_CONFIG`
- **文件**：
  - 组件文件：kebab-case，如 `editor-wrapper.tsx`
  - 配置文件：kebab-case，如 `editor-options.ts`
  - 模板文件：kebab-case，如 `hero-section.html`
  - SVG 文件：kebab-case，如 `icon-save.svg`

### 导入顺序
1. React 相关
2. 第三方库
3. GrapesJS 相关
4. 本地组件
5. 本地工具/类型
6. 样式文件
7. 静态资源（SVG、模板等）

示例：
```typescript
// 1. React
import { useEffect, useRef } from 'react';

// 2. 第三方库
import classNames from 'classnames';

// 3. GrapesJS
import grapesjs from 'grapesjs';
import 'grapesjs/dist/css/grapes.min.css';

// 4. 本地组件
import { EditorWrapper } from './components/editor-wrapper';

// 5. 本地工具/类型
import type { EditorConfig } from './lib/types';
import { mergeConfig } from './lib/utils';

// 6. 样式
import './styles/editor.css';

// 7. 静态资源
import iconSave from './assets/svg/icons/icon-save.svg';
import heroTemplate from './templates/blocks/hero-section.html';
```

## 📝 开发日志

### 当前状态
- ✅ 项目结构规划
- ✅ 开发规范文档建立
- ⏳ 待开始 GrapesJS 基础搭建

---

## 🔄 更新历史

### 2025-10-31
- ✅ 添加 GrapesJS 官方文档引用
- ✅ 新增代码分离规范（HTML/SVG 提取规则）
- ✅ 完善文件组织结构（新增 `assets/svg` 和 `templates` 目录）
- ✅ 新增代码规范章节（TypeScript、命名、导入顺序）
- ✅ 明确禁止在配置文件中直接写入 HTML 和 SVG 代码

### 2025-10-30
- 创建开发规范文档
- 确立组件化原则和文件组织结构
- 建立文档维护规范


# GrapesJS 编辑器变更日志

> 本文档记录编辑器开发过程中的所有变更、问题和解决方案

## 📅 2025-10-31

### ✅ 已完成

#### 1. UI 设计文档更新 (v2.0.0) 📐
**描述**: 重新设计编辑器布局，移除全局顶栏，采用四区域布局

**设计变更**:
- ❌ 移除全局顶部工具栏
- ✅ 新增左侧边栏 Tab 区域 (45px)
- ✅ 新增画布内部顶部栏 (35px)
- ✅ 调整左侧内容区宽度: 240px → 280px
- ✅ 调整右侧边栏宽度: 280px → 240px

**布局结构**:
```
[左侧Tab 45px] [左侧内容 280px] [画布 auto] [右侧 240px]
```

**文件清单**:
- ✅ `docs/prd/editor/editor-module-design.md` - UI 设计文档 v2.0.0

**参考文档**:
- [GrapesJS Getting Started](https://grapesjs.com/docs/getting-started.html#start-from-the-canvas)
- [GrapesJS Canvas API](https://grapesjs.com/docs/api/canvas.html)

---

#### 2. 基础布局实现 🎨
**描述**: 实现四区域基础布局，不包含内部细节功能

**文件清单**:
- ✅ `apps/app/app/(editor)/editor/page.tsx` - 编辑器页面入口
- ✅ `apps/app/app/(editor)/editor/components/editor-layout.tsx` - 主布局组件
- ✅ `apps/app/app/(editor)/editor/components/left-sidebar-tabs.tsx` - 左侧 Tab 组件
- ✅ `apps/app/app/(editor)/editor/components/left-content-area.tsx` - 左侧内容区组件
- ✅ `apps/app/app/(editor)/editor/components/canvas-area.tsx` - 画布区域组件
- ✅ `apps/app/app/(editor)/editor/components/right-sidebar.tsx` - 右侧边栏组件
- ✅ `apps/app/app/(editor)/editor/styles/editor.css` - 编辑器样式
- ✅ `apps/app/app/(editor)/editor/lib/types.ts` - 类型定义

**实现功能**:
- ✅ 四区域容器布局
- ✅ 左侧 Tab 切换 UI（组件库、图层、全局样式、图床）
- ✅ 左侧内容区容器（含顶栏 35px）
- ✅ 画布顶部栏（左中右三区域布局）
  - 左区: 代码编辑按钮
  - 中区: 设备切换器
  - 右区: 操作按钮组
- ✅ 右侧边栏（含 Tab 切换 35px）
- ✅ 响应式设计（小屏幕自动折叠）

**技术实现**:
- 使用 Flexbox 布局
- 固定宽度侧边栏 + 自适应画布
- 深色主题配色方案
- 所有顶部栏统一 35px 高度
- CSS 滚动条样式优化

**样式规范**:
- 主背景: #1a1a1a
- 次级背景: #2a2a2a
- 画布背景: #000000
- 主题色: #7c3aed
- 边框: #3a3a3a

**测试方式**:
```bash
cd apps/app
pnpm dev
# 访问 http://localhost:3000/editor
```

---

### 📋 待办事项

#### 下一步计划
1. [x] 左侧组件库面板实现 ✅
2. [ ] 左侧图层面板实现
3. [x] 画布区域 GrapesJS 集成 ✅
4. [ ] 右侧样式面板实现
5. [ ] 右侧属性面板实现
6. [x] Tab 切换交互逻辑 ✅

---

## 📅 2025-10-31

### ✅ 已完成

#### 3. 画布区域 GrapesJS 集成 🎨
**描述**: 集成 GrapesJS 编辑器到画布区域，实现基础编辑功能

**文件清单**:
- ✅ `config/editor-config.ts` - GrapesJS 编辑器配置
- ✅ `config/plugins.ts` - 插件配置文件
- ✅ `components/canvas-container.tsx` - GrapesJS 容器组件
- ✅ `components/canvas-area.tsx` - 画布区域组件（更新）
- ✅ `lib/types.ts` - 类型定义（更新，新增 GrapesJSEditor 接口）
- ✅ `styles/editor.css` - 样式文件（更新，新增 GrapesJS 样式覆盖）

**实现功能**:
- ✅ GrapesJS 编辑器初始化和生命周期管理
- ✅ Canvas 事件监听（基于官方文档）
  - 拖拽事件: `dragenter`, `dragover`, `drop`, `dragdata`, `dragend`
  - 画布事件: `coords`, `zoom`, `refresh`, `pointer`
  - Frame 事件: `frame:load`, `frame:load:head`, `frame:load:body`
  - Spot 事件: `spot`, `spot:add`, `spot:update`, `spot:remove`
- ✅ 设备切换功能（Desktop/Tablet/Mobile）
- ✅ 撤销/重做功能
- ✅ 保存功能（获取 HTML/CSS）
- ✅ 预览功能
- ✅ 深色主题样式适配
- ✅ 隐藏 GrapesJS 默认面板，使用自定义 UI

**技术实现**:
- 使用 React Hooks (useState, useRef, useEffect) 管理编辑器状态
- 编辑器实例通过 useRef 持久化
- 通过回调函数向父组件暴露编辑器实例
- 完整的事件监听系统（基于 Canvas API）
- TypeScript 类型定义完善

**Canvas API 参考**:
- [Canvas API 文档](https://grapesjs.com/docs/api/canvas.html)
- [Canvas Events](https://grapesjs.com/docs/api/canvas.html#available-events)
- [Getting Started](https://grapesjs.com/docs/getting-started.html#start-from-the-canvas)

**关键代码片段**:
```typescript
// 编辑器初始化
const editor = grapesjs.init({
  container: containerRef.current,
  ...editorConfig,
  plugins,
  pluginsOpts,
});

// 设备切换
editor.setDevice('Desktop');

// 撤销/重做
editor.UndoManager.undo();
editor.UndoManager.redo();

// 获取内容
const html = editor.getHtml();
const css = editor.getCss();

// Canvas 事件监听
editor.on('canvas:drop', (dataTransfer, result) => {
  console.log('组件拖入画布', result);
});
```

**测试方式**:
```bash
cd apps/app
pnpm dev
# 访问 http://localhost:3000/editor
# 应该能看到 GrapesJS 编辑器画布（黑色背景）
# 画布顶部栏功能：设备切换、撤销/重做、保存等
# 打开浏览器控制台可以看到各种 Canvas 事件日志
```

**关键决策**:
- 禁用 GrapesJS 默认面板，使用我们自定义的四区域布局
- 隐藏默认工具栏，功能集成到画布顶部栏
- 使用深色主题适配整体 UI 风格
- 完整的 Canvas 事件监听，为后续功能提供基础

**已解决的问题**:
- ❌ **问题**: `Maximum update depth exceeded` 无限循环错误
- ✅ **原因**: `handleEditorReady` 函数在每次渲染时重新创建，导致 `useEffect` 依赖项变化
- ✅ **解决方案**: 使用 `useCallback` 包裹 `handleEditorReady`，并添加空依赖数组
- ✅ **影响**: 编辑器现在可以正常初始化和渲染

---

#### 4. Blocks 组件库集成 📦
**描述**: 创建组件库面板，集成 GrapesJS Block Manager，实现拖拽添加组件功能

**文件清单**:
- ✅ `config/blocks-config.ts` - Blocks 配置文件
- ✅ `components/blocks-panel.tsx` - Blocks 面板组件
- ✅ `components/left-content-area.tsx` - 左侧内容区（更新，支持Tab切换）
- ✅ `components/left-sidebar-tabs.tsx` - 左侧Tab栏（更新，支持状态管理）
- ✅ `components/editor-layout.tsx` - 编辑器布局（更新，添加状态管理）
- ✅ `components/canvas-area.tsx` - 画布区域（更新，支持编辑器实例回调）
- ✅ `config/editor-config.ts` - 编辑器配置（更新，添加blockManager配置）
- ✅ `styles/editor.css` - 样式文件（更新，添加Blocks样式）

**实现功能**:
- ✅ 17+ 预定义组件 Blocks（基础、布局、媒体、表单）
- ✅ Block 分类管理（基础组件、布局组件、媒体组件、表单组件）
- ✅ 左侧 Tab 切换功能（组件库、图层、全局样式、图床）
- ✅ Block 拖拽到画布功能
- ✅ 编辑器实例在组件间传递
- ✅ SVG 图标支持
- ✅ 深色主题 UI 适配
- ✅ Hover 和拖拽交互效果

**Blocks 列表**:

基础组件:
- 区块 (Section)
- 文本 (Text)
- 图片 (Image)
- 链接 (Link)
- 按钮 (Button)

布局组件:
- 容器 (Container)
- 行容器 (Row)
- 列容器 (Column)

媒体组件:
- 视频 (Video)
- 地图 (Map)

表单组件:
- 表单 (Form)
- 输入框 (Input)
- 文本域 (Textarea)
- 下拉选择 (Select)
- 复选框 (Checkbox)
- 单选框 (Radio)

**技术实现**:
- 使用 React useState 管理 Tab 状态和编辑器实例
- 通过 props 在组件间传递 activeTab 和 editor 实例
- Block 配置完全分离到独立配置文件
- 使用 TypeScript 接口约束 Block 配置
- GrapesJS Block Manager API 集成

**参考文档**:
- [Add Blocks](https://grapesjs.com/docs/getting-started.html#add-blocks)
- [Block Manager Module](https://grapesjs.com/docs/modules/Blocks.html)

**测试方式**:
```bash
cd apps/app
pnpm dev
# 访问 http://localhost:3000/editor
# 1. 点击左侧 Tab 可以切换面板
# 2. 在组件库中可以看到按分类排列的 Blocks
# 3. 拖拽 Block 到画布中可以添加组件
# 4. Hover Block 时有高亮和抬升效果
```

**关键代码片段**:
```typescript
// Block 配置示例
{
  id: 'button',
  label: '按钮',
  category: '基础组件',
  content: {
    type: 'link',
    content: '点击按钮',
    style: {
      'background-color': '#3b82f6',
      color: '#ffffff',
      // ...
    },
  },
  media: '<svg>...</svg>',
}

// Block Manager 配置
blockManager: {
  appendTo: '#blocks-container',
  blocks: allBlocks,
}
```

---

#### 5. Blocks 面板优化 - 搜索和 Tab 切换 🔍
**描述**: 优化 Blocks 面板布局，添加搜索功能和 Regular/Symbols Tab 切换

**文件清单**:
- ✅ `components/blocks-panel.tsx` - 更新，添加搜索和 Tab 功能
- ✅ `styles/editor.css` - 更新，优化 Block 尺寸和样式

**实现功能**:
- ✅ 顶部固定区域（Tab + 搜索框）
- ✅ Regular/Symbols Tab 切换
- ✅ 实时搜索过滤 Blocks
- ✅ 优化 Block 尺寸（一行显示 2 个）
- ✅ 缩小图标和文字大小
- ✅ 搜索框获焦高亮效果

**UI 优化**:
- Block 尺寸从 `50% - 5px` 缩小到 `50% - 4px`
- Block 高度从 80px 降低到 70px
- 图标从 32px 缩小到 28px
- 文字从 12px 缩小到 11px
- 间距优化，更紧凑的布局

**交互优化**:
- Tab 切换有 hover 和 active 状态
- 搜索框支持实时过滤
- 搜索时隐藏不匹配的 Blocks
- 清空搜索框显示所有 Blocks

**技术实现**:
```typescript
// 搜索过滤实现
useEffect(() => {
  if (searchQuery) {
    const blocks = editor.BlockManager.getAll();
    blocks.forEach((block: any) => {
      const label = block.get('label').toLowerCase();
      const shouldShow = label.includes(searchQuery.toLowerCase());
      block.view.el.style.display = shouldShow ? '' : 'none';
    });
  }
}, [editor, searchQuery]);
```

**测试方式**:
```bash
cd apps/app
pnpm dev
# 访问 http://localhost:3000/editor
# 1. 查看 Blocks 一行显示 2 个
# 2. 点击 Regular/Symbols Tab 切换
# 3. 在搜索框输入关键词，Blocks 实时过滤
# 4. 清空搜索，显示所有 Blocks
```

---

### 📋 待办事项

#### 下一步计划
1. [ ] 添加自定义区块（Block）
2. [ ] 配置样式管理器（Style Manager）
3. [ ] 实现图层管理器（Layer Manager）
4. [ ] 添加组件管理面板
5. [ ] 实现内容保存和加载功能

---

## 📅 2025-10-30

### ✅ 已完成

#### 1. 项目规范建立
**描述**: 创建开发规范和技术架构文档

**文件清单**:
- ✅ `docs/prd/editor/grapesjs-development-guide.md` - 开发规范指南
- ✅ `docs/prd/editor/grapesjs-architecture.md` - 技术架构文档
- ✅ `docs/prd/editor/grapesjs-changelog.md` - 变更日志（本文件）

**关键决策**:
- 采用组件化架构，严格分离配置、组件和业务逻辑
- 使用 TypeScript 确保类型安全
- 每次开发完成后必须更新文档

**收益**:
- 为后续开发提供清晰的指导方针
- 确保代码质量和可维护性
- 方便团队协作和知识传递

---

#### 2. GrapesJS 基础画布搭建 🎨
**描述**: 完成 GrapesJS 编辑器的基础搭建，实现可用的画布和工具栏

**文件清单**:
- ✅ `apps/app/app/(editor)/editor/lib/types.ts` - TypeScript 类型定义
- ✅ `apps/app/app/(editor)/editor/config/editor-options.ts` - 编辑器配置文件
- ✅ `apps/app/app/(editor)/editor/config/plugins.ts` - 插件配置
- ✅ `apps/app/app/(editor)/editor/components/editor-wrapper.tsx` - 编辑器容器组件
- ✅ `apps/app/app/(editor)/editor/components/editor-header.tsx` - 顶部导航栏组件（用户提供）
- ✅ `apps/app/app/(editor)/editor/page.tsx` - 编辑器页面入口
- ✅ `apps/app/app/(editor)/editor/styles/editor.css` - 编辑器样式

**实现功能**:
- ✅ 编辑器基础初始化和生命周期管理
- ✅ 加载 GrapesJS 核心库和插件（blocks-basic, preset-webpage）
- ✅ 顶部工具栏（撤销、重做、预览、全屏、导出等）
- ✅ 响应式设备切换（桌面、平板、移动端）
- ✅ 自定义命令系统（清空画布、导出代码）
- ✅ 现代化 UI 样式
- ✅ 集成自定义 EditorHeader 组件
- ✅ 导出 HTML 和 JSON 功能
- ✅ 保存功能接口

**技术亮点**:
- 使用 React Hooks 管理编辑器实例
- 配置与组件完全分离，易于维护和扩展
- TypeScript 类型安全，IDE 友好
- 客户端渲染，避免 SSR 兼容性问题
- 清理机制，防止内存泄漏
- 通过 window 对象实现组件间通信（临时方案）

**关键决策**:
- 编辑器采用客户端组件（'use client'），因为 GrapesJS 依赖浏览器 DOM
- 使用 useRef 管理编辑器实例，避免重复初始化
- 将命令、插件、样式配置分离到独立文件
- 提供 onInit 回调，方便外部扩展
- EditorHeader 通过 window.editor 访问编辑器实例（后续可优化为 Context）

**测试方式**:
```bash
cd apps/app
pnpm dev
# 访问 http://localhost:3000/editor
```

---

### 📋 待办事项

#### 下一步计划
1. [ ] 添加自定义区块（Block）
2. [ ] 配置样式管理器（Style Manager）
3. [ ] 实现图层管理器（Layer Manager）
4. [ ] 添加组件管理面板
5. [ ] 实现内容保存和加载功能

---

## 📝 开发笔记

### 文件组织结构

当前项目结构：
```
apps/app/app/(editor)/editor/
├── components/
│   ├── editor-wrapper.tsx         # 编辑器容器组件 ✅
│   └── editor-header.tsx          # 顶部导航栏组件 ✅
├── config/
│   ├── editor-options.ts          # 编辑器配置 ✅
│   └── plugins.ts                 # 插件配置 ✅
├── lib/
│   └── types.ts                   # 类型定义 ✅
├── styles/
│   └── editor.css                 # 编辑器样式 ✅
└── page.tsx                       # 页面入口 ✅

docs/prd/editor/
├── grapesjs-development-guide.md  # 开发规范指南 ✅
├── grapesjs-architecture.md       # 技术架构文档 ✅
├── grapesjs-quickstart.md         # 快速开始指南 ✅
└── grapesjs-changelog.md          # 变更日志 ✅
```

### 规范要点

**组件化原则**:
- 每个组件单一职责
- 配置与逻辑分离
- 使用 Hooks 封装复杂逻辑

**文档维护**:
- 每次开发后更新 changelog
- 记录遇到的问题和解决方案
- 保持文档与代码同步

---

## 🐛 问题追踪

### 已解决问题

#### 1. 工具栏不显示问题
**问题描述**: 
工具栏（`.panel__basic-actions` 和 `.panel__devices`）没有显示在界面上

**原因分析**:
- 面板容器被放在了编辑器容器（`containerRef`）的内部
- GrapesJS 需要面板容器在编辑器初始化**之前**就独立存在于 DOM 中
- 当面板容器作为编辑器容器的子元素时，GrapesJS 无法正确找到和渲染它们

**解决方案**:
将面板容器从编辑器容器中移出，使其成为 `grapesjs-editor-wrapper` 的直接子元素：
```tsx
<div className="grapesjs-editor-wrapper">
  {/* 面板容器 - 必须在编辑器容器外部 */}
  <div className="editor-toolbar">
    <div className="panel__basic-actions" />
    <div className="panel__devices" />
  </div>
  
  {/* 编辑器容器 */}
  <div ref={containerRef} className="editor-container" />
</div>
```

**影响范围**: `apps/app/app/(editor)/editor/components/editor-wrapper.tsx`

**相关知识**:
- GrapesJS 的面板系统通过 CSS 选择器查找 DOM 元素
- 面板容器必须在编辑器初始化前就存在且可访问
- 面板容器不应该是编辑器容器的子元素

---

#### 2. Next.js 16 事件处理函数传递错误
**问题描述**: 
```
Event handlers cannot be passed to Client Component props.
<... onInit={function handleEditorInit}>
```

**原因分析**:
- `page.tsx` 默认是服务端组件
- 服务端组件不能传递函数给客户端组件
- `EditorWrapper` 是客户端组件（标记了 `'use client'`）

**解决方案**:
在 `page.tsx` 顶部添加 `'use client'` 指令，使其成为客户端组件

**影响范围**: `apps/app/app/(editor)/editor/page.tsx`

**相关知识**:
- Next.js 16 对客户端/服务端组件的边界更加严格
- 包含交互逻辑（如事件处理）的组件必须标记为客户端组件
- GrapesJS 依赖浏览器 DOM，必须在客户端运行

---

### 待解决问题
*暂无*

---

## 💡 最佳实践

### 提交代码前检查清单
- [ ] 代码符合组件化原则
- [ ] TypeScript 类型定义完整
- [ ] 更新相关文档
- [ ] 添加必要的注释
- [ ] 通过 linter 检查

---

*最后更新: 2025-10-30*


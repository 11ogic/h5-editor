# GrapesJS 编辑器 - 快速开始

## 🚀 运行编辑器

### 启动开发服务器

```bash
cd apps/app
pnpm dev
```

访问 http://localhost:3000/editor 即可看到编辑器

## 🎯 基础功能

### 1. 工具栏功能

#### 基础操作
- **👁️ 显示边框**: 切换元素边框显示
- **👀 预览**: 预览模式，隐藏编辑工具
- **🖥️ 全屏**: 全屏编辑模式
- **📄 导出**: 导出 HTML/CSS/JS 代码
- **↩️ 撤销**: 撤销上一步操作
- **↪️ 重做**: 重做已撤销的操作
- **🗑️ 清空**: 清空画布所有内容

#### 设备切换
- **💻 桌面视图**: 默认全宽视图
- **📱 平板视图**: 768px 宽度
- **📱 移动端视图**: 375px 宽度

### 2. 区块面板（左侧）

使用 `grapesjs-blocks-basic` 和 `grapesjs-preset-webpage` 插件提供的基础区块：
- 文本块
- 图片块
- 视频块
- 地图块
- 链接块
- 更多...

**使用方式**: 从左侧拖拽区块到画布

### 3. 画布（中间）

编辑器的主要工作区域：
- 拖拽区块到画布
- 点击选择元素
- 双击编辑文本
- 拖动调整大小和位置

## 📦 项目结构

### 核心文件说明

```
apps/app/app/(editor)/editor/
├── components/
│   └── editor-wrapper.tsx     # 编辑器容器组件
│       - 负责初始化 GrapesJS
│       - 管理编辑器生命周期
│       - 注册自定义命令
│
├── config/
│   ├── editor-options.ts      # 编辑器配置
│   │   - 画布配置
│   │   - 面板配置
│   │   - 设备配置
│   │   - 自定义命令
│   │
│   └── plugins.ts             # 插件配置
│       - 插件列表
│       - 插件选项
│
├── lib/
│   └── types.ts               # TypeScript 类型定义
│       - EditorConfig 接口
│       - EditorWrapperProps 接口
│
├── styles/
│   └── editor.css             # 编辑器样式
│       - 工具栏样式
│       - 按钮样式
│       - 响应式布局
│
└── page.tsx                   # 页面入口
    - 导入 EditorWrapper
    - 提供初始化回调
```

## 🔧 自定义编辑器

### 修改编辑器配置

编辑 `config/editor-options.ts`:

```typescript
export const defaultEditorConfig: GrapesJSEditorConfig = {
  height: '100vh',          // 修改高度
  width: 'auto',            // 修改宽度
  storageManager: false,    // 启用/禁用存储
  // ... 更多配置
};
```

### 添加自定义命令

在 `config/editor-options.ts` 中添加命令:

```typescript
export const customCommands = {
  'my-command': {
    run: (editor) => {
      // 你的命令逻辑
      console.log('执行自定义命令');
    },
  },
};
```

### 添加初始化逻辑

在 `page.tsx` 中的 `handleEditorInit` 回调:

```typescript
const handleEditorInit = (editor: any) => {
  // 设置初始内容
  editor.setComponents('<div>初始内容</div>');
  
  // 监听事件
  editor.on('component:add', (component) => {
    console.log('添加了组件:', component);
  });
};
```

## 📖 GrapesJS API 快速参考

### 常用方法

```typescript
// 获取 HTML
const html = editor.getHtml();

// 获取 CSS
const css = editor.getCss();

// 获取 JS
const js = editor.getJs();

// 设置组件
editor.setComponents('<div>新内容</div>');

// 设置样式
editor.setStyle('.my-class { color: red; }');

// 获取选中的组件
const selected = editor.getSelected();

// 切换设备
editor.setDevice('mobile');

// 运行命令
editor.runCommand('sw-visibility');

// 停止命令
editor.stopCommand('sw-visibility');
```

### 常用事件

```typescript
// 组件添加
editor.on('component:add', (component) => {});

// 组件选中
editor.on('component:selected', (component) => {});

// 组件更新
editor.on('component:update', (component) => {});

// 加载完成
editor.on('load', () => {});
```

## 🎨 样式定制

编辑 `styles/editor.css` 来自定义编辑器外观：

```css
/* 修改工具栏背景 */
.editor-toolbar {
  background-color: #your-color;
}

/* 修改按钮样式 */
.editor-toolbar button {
  border-radius: 8px;
}

/* 修改画布背景 */
.gjs-cv-canvas {
  background-color: #f0f0f0;
}
```

## 🔌 插件管理

### 当前已安装的插件

- `grapesjs-blocks-basic`: 基础区块（文本、图片、视频等）
- `grapesjs-preset-webpage`: 网页预设（表单、导航等）

### 添加新插件

1. 安装插件：
```bash
pnpm add grapesjs-plugin-name
```

2. 在 `config/plugins.ts` 中注册：
```typescript
export const plugins = [
  'grapesjs-blocks-basic',
  'grapesjs-preset-webpage',
  'grapesjs-plugin-name',  // 新插件
];

export const pluginOptions = {
  'grapesjs-plugin-name': {
    // 插件配置
  },
};
```

3. 在 `components/editor-wrapper.tsx` 中导入：
```typescript
import 'grapesjs-plugin-name';
```

## 🐛 故障排除

### 问题：编辑器不显示

**解决方案**:
1. 检查浏览器控制台是否有错误
2. 确认 GrapesJS 样式是否正确加载
3. 检查容器高度是否设置正确

### 问题：样式不生效

**解决方案**:
1. 确认 `editor.css` 被正确导入
2. 检查 CSS 选择器优先级
3. 使用浏览器开发者工具检查元素

### 问题：插件不工作

**解决方案**:
1. 确认插件已安装
2. 检查插件配置是否正确
3. 查看插件文档确认使用方式

## 📚 延伸阅读

- [GrapesJS 官方文档](https://grapesjs.com/docs/)
- [GrapesJS API 参考](https://grapesjs.com/docs/api/)
- [GrapesJS 插件列表](https://grapesjs.com/docs/plugins/)

---

*最后更新: 2025-10-30*


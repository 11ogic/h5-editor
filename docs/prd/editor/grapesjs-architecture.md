# GrapesJS 编辑器技术架构

## 🏗️ 架构概览

```mermaid
graph TD
    A[Editor Page] --> B[EditorWrapper]
    B --> C[GrapesJS Core]
    B --> D[Toolbar Component]
    B --> E[Panels Component]
    B --> F[Canvas Component]
    
    C --> G[Plugin System]
    C --> H[Block Manager]
    C --> I[Style Manager]
    C --> J[Layer Manager]
    
    G --> K[Custom Plugins]
    H --> L[Block Configs]
    I --> M[Style Configs]
```

## 📦 核心模块

### 1. 编辑器核心 (Editor Core)

**职责**：
- 初始化 GrapesJS 实例
- 管理编辑器生命周期
- 提供编辑器配置接口

**关键文件**：
- `components/editor-wrapper.tsx` - 编辑器容器组件
- `config/editor-options.ts` - 编辑器配置
- `hooks/use-editor.ts` - 编辑器实例管理 Hook

### 2. 插件系统 (Plugin System)

**职责**：
- 加载和管理 GrapesJS 插件
- 提供插件配置接口
- 支持自定义插件开发

**关键文件**：
- `config/plugins.ts` - 插件配置和注册
- `lib/plugins/` - 自定义插件实现

### 3. 区块管理器 (Block Manager)

**职责**：
- 定义可拖拽的区块
- 管理区块分类
- 提供区块预览和配置

**关键文件**：
- `config/blocks.ts` - 区块定义和配置
- `components/blocks/` - 自定义区块组件

### 4. 样式管理器 (Style Manager)

**职责**：
- 提供样式编辑界面
- 管理样式属性
- 支持自定义样式配置

**关键文件**：
- `config/styles.ts` - 样式管理器配置
- `components/panels/style-panel.tsx` - 样式面板组件

### 5. 画布系统 (Canvas System)

**职责**：
- 渲染编辑器画布
- 处理元素拖拽和选择
- 提供画布交互功能

**关键文件**：
- `components/canvas/` - 画布相关组件
- `hooks/use-canvas.ts` - 画布操作 Hook

## 🔌 技术栈

- **框架**: Next.js 15 + React 19
- **编辑器**: GrapesJS
- **样式**: Tailwind CSS
- **状态管理**: React Context + Hooks
- **类型检查**: TypeScript

## 🎨 组件设计原则

### 容器组件与展示组件分离

**容器组件** (Smart Components):
- 处理业务逻辑
- 管理状态
- 连接 hooks 和 context
- 例如: `EditorWrapper`, `ToolbarContainer`

**展示组件** (Dumb Components):
- 纯 UI 渲染
- 接收 props
- 无副作用
- 例如: `Button`, `Icon`, `Panel`

### Hooks 优先

- 使用自定义 Hooks 封装复杂逻辑
- Hooks 应该是纯函数，易于测试
- 避免在组件中直接操作 GrapesJS API

### 配置驱动

- 所有可配置项都应该提取到配置文件
- 配置文件应该有清晰的类型定义
- 支持运行时动态修改配置

## 🔐 类型安全

```typescript
// 所有配置和 API 都应该有明确的类型定义
interface EditorConfig {
  container: string;
  height: string;
  width: string;
  plugins: Plugin[];
  pluginsOpts: Record<string, PluginOptions>;
  blockManager: BlockManagerConfig;
  styleManager: StyleManagerConfig;
}

// 使用泛型增强类型安全
type EditorHook<T = void> = (editor: Editor) => T;
```

## 📊 性能优化策略

1. **懒加载**：按需加载插件和区块
2. **代码分割**：使用动态导入分割大型配置文件
3. **记忆化**：使用 `useMemo` 和 `useCallback` 优化渲染
4. **虚拟化**：对大量区块使用虚拟列表

## 🧪 测试策略

- **单元测试**: 测试独立的工具函数和 Hooks
- **组件测试**: 测试 UI 组件的渲染和交互
- **集成测试**: 测试编辑器的核心功能流程
- **E2E 测试**: 测试完整的用户工作流

## 🚀 开发流程

1. **需求分析** → 确认功能需求
2. **设计方案** → 设计组件和模块结构
3. **类型定义** → 定义 TypeScript 接口
4. **实现功能** → 按模块实现代码
5. **编写测试** → 补充单元测试
6. **文档更新** → 更新相关文档
7. **代码审查** → 确保代码质量

---

*最后更新: 2025-10-30*


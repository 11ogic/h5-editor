# 🧩 H5-editor

> 一个基于 **GrapesJS** 与 **AI 问询能力** 的可视化 H5 编辑器，让运营与产品无需开发即可通过拖拽、智能问答生成高质量的 H5 页面。

---

## 🚀 项目简介

**H5-editor** 致力于帮助产运团队通过「**可视化拖拽** + **AI 问询**」的方式快速生成活动页、落地页或营销素材。  
用户无需具备前端开发经验，只需自然描述页面需求或调整组件样式，即可即时预览并发布。  

本项目以 [Vercel/next-forge](https://github.com/vercel/next-forge) 为模板，在此基础上深度整合 **GrapesJS** 作为核心编辑器，并扩展了多语言（i18n）、数据绑定、自定义组件及 AI 辅助功能。

---

## 🏗️ 技术架构

### 🌐 高性能边缘应用
| 模块 | 技术 | 说明 |
|------|------|------|
| 运行时 | **Cloudflare Workers + Hono** | 基于边缘计算的高性能应用运行环境 |
| 数据库 | **Supabase + Drizzle ORM** | 轻量且现代的数据库服务与类型安全 ORM |
| 状态管理 | **Zustand + TanStack Query** | 灵活轻量的全局状态与数据请求层 |

---

### 🧱 企业级应用栈
| 层级 | 技术 | 说明 |
|------|------|------|
| 后端 | **NestJS + PostgreSQL + Drizzle ORM** | 高可维护性后端框架，配合类型安全数据库层 |
| 前端 | **Next.js + React + TypeScript** | 企业级前端框架，支持 SSR 与强类型开发 |
| 部署 | **AWS + Docker** | 云端自动化部署与容器化交付 |

---

## ✨ 核心特性

- 🧩 **可视化拖拽**：通过 GrapesJS 实现所见即所得的 H5 页面编辑。  
- 🤖 **AI 问询生成**：支持自然语言描述，自动生成页面结构与样式。  
- 🌍 **多语言支持（i18n）**：面向国际化的语言切换与文案本地化。  
- 🔗 **数据源绑定**：可将组件与外部数据源进行动态绑定。  
- 🧠 **自定义组件系统**：支持可插拔式组件扩展机制。  
- ⚡ **边缘部署**：Cloudflare Workers 提供极低延迟的全球访问体验。  

---

## 🧰 快速开始

### 1️⃣ 克隆项目
```bash
git clone https://github.com/11ogic/H5-editor.git
cd H5-editor
````

### 2️⃣ 安装依赖

```bash
pnpm install
```

### 3️⃣ 启动开发环境

```bash
pnpm dev
```

### 4️⃣ 访问编辑器

在浏览器中打开：

```
http://localhost:3000
```

---

## 🧪 开发与调试

### Stripe CLI（如涉及支付）

如项目需集成 Stripe，可使用 [Stripe CLI](https://stripe.com/docs/stripe-cli) 调试 Webhook：

```bash
stripe listen --forward-to localhost:3000/api/webhook
```

### 数据迁移

使用 Drizzle ORM：

```bash
pnpm drizzle:generate
pnpm drizzle:migrate
```

---

## 🧭 项目结构（简要）

```
H5-editor/
├─ apps/
│  ├─ web/             # Next.js 前端编辑器
│  └─ api/             # NestJS 后端服务
├─ packages/
│  ├─ ui/              # 共享组件库
│  ├─ hooks/           # 自定义 Hook 集合
│  └─ utils/           # 工具方法
└─ drizzle/            # 数据库 Schema 与迁移文件
```

---

## 📦 部署

### 使用 Docker

```bash
docker build -t h5-editor .
docker run -p 3000:3000 h5-editor
```

### 云部署

* **前端**：部署至 Vercel / Cloudflare Pages
* **边缘函数**：Cloudflare Workers
* **后端**：AWS ECS / Lambda
* **数据库**：Supabase / RDS PostgreSQL

---

## 🧑‍💻 贡献指南

欢迎提交 Issue 或 PR 🙌
请确保提交前通过以下检查：

```bash
pnpm lint
pnpm test
```

---

## 📄 开源协议

本项目基于 [MIT License](./LICENSE) 开源。

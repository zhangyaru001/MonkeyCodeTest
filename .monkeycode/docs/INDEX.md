# 物流状态追踪系统 文档

本文档为物流状态追踪系统的完整技术文档，涵盖系统架构、接口定义、开发指南及核心概念说明。目标读者包括系统开发者、维护人员及相关技术人员。

**快速链接**: [架构设计](./ARCHITECTURE.md) | [接口定义](./INTERFACES.md) | [开发指南](./DEVELOPER_GUIDE.md)

---

## 核心文档

### [架构设计](./ARCHITECTURE.md)
系统设计、技术栈、组件结构和数据流程。从这里开始了解系统如何运作。

### [接口定义](./INTERFACES.md)
公开 API、组件接口、状态管理和数据结构。集成或使用此系统的参考。

### [开发指南](./DEVELOPER_GUIDE.md)
环境搭建、开发工作流、编码规范和常见任务。贡献者必读。

---

## 模块

| 模块 | 描述 | README |
|------|------|--------|
| `src/views/` | 页面视图层，处理用户界面和交互 | [README](../logistics-tracker/src/views/README.md) |
| `src/components/` | 可复用组件库 | [README](../logistics-tracker/src/components/README.md) |
| `src/stores/` | Pinia 状态管理 | [README](../logistics-tracker/src/stores/README.md) |
| `src/router/` | Vue Router 路由配置 | [README](../logistics-tracker/src/router/README.md) |

---

## 核心概念

理解这些领域概念有助于导航代码库：

| 概念 | 描述 |
|------|------|
| [运单 (Shipment)](./专有概念/运单.md) | 物流运输的基本单位，包含发货人、收货人、地址等信息 |
| [物流状态 (ShipmentStatus)](./专有概念/物流状态.md) | 运单的四个核心状态及其流转规则 |
| [状态历史 (StatusHistory)](./专有概念/状态历史.md) | 记录运单状态变更的完整时间线 |

---

## 入门指南

### 项目新人？

按此路径学习：
1. **[架构设计](./ARCHITECTURE.md)** - 了解全局
2. **[核心概念](#核心概念)** - 学习领域术语
3. **[开发指南](./DEVELOPER_GUIDE.md)** - 搭建环境
4. **[接口定义](./INTERFACES.md)** - 探索公开接口

### 首次贡献？

1. **[开发指南](./DEVELOPER_GUIDE.md)** - 搭建和工作流
2. **[常见任务](./DEVELOPER_GUIDE.md#常见任务)** - 分步指南
3. **[编码规范](./DEVELOPER_GUIDE.md#编码规范)** - 代码风格指南

---

## 快速参考

### 命令

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 生产构建
npm run build

# 预览构建结果
npm run preview
```

### 重要文件

| 文件 | 目的 |
|------|------|
| `src/main.js` | 应用入口 |
| `src/App.vue` | 根组件 |
| `src/router/index.js` | 路由配置 |
| `vite.config.js` | Vite 构建配置 |
| `package.json` | 依赖和脚本 |

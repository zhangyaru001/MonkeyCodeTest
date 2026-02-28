# 架构设计

## 概述

物流状态追踪系统是一个基于 Vue 3 的单页应用，用于管理和追踪物流运单的实时状态。系统支持运单创建、状态更新、物流轨迹查看以及超时预警等功能，使物流管理人员能够有效监控货物运输全流程。系统采用客户端本地存储方案，支持离线使用，并预置了演示数据方便快速体验。

## 技术栈

**语言与运行时**
- JavaScript (ES6+)
- Node.js 18+ (开发环境)

**框架与库**
- Vue 3.5.25 - 前端框架
- Vue Router 5.0.3 - 路由管理
- Pinia 3.0.4 - 状态管理
- Element Plus 2.13.2 - UI 组件库
- @element-plus/icons-vue 2.3.2 - 图标库

**构建工具**
- Vite 7.3.1 - 构建工具和开发服务器
- @vitejs/plugin-vue 6.0.2 - Vue 单文件组件支持

**数据存储**
- LocalStorage - 客户端数据持久化

**开发环境**
- 浏览器: Chrome, Firefox, Safari, Edge (现代浏览器)

## 项目结构

```
logistics-tracker/
├── public/                  # 静态资源
├── src/
│   ├── assets/              # 资源文件
│   ├── components/          # 可复用组件
│   │   ├── Navbar.vue       # 导航栏组件
│   │   ├── LogisticsTracker.vue  # 物流追踪组件
│   │   ├── ShipmentList.vue # 运单列表组件
│   │   └── HelloWorld.vue   # 示例组件
│   ├── router/              # 路由配置
│   │   └── index.js         # 路由定义
│   ├── stores/              # Pinia 状态管理
│   │   └── shipment.js      # 运单状态 store
│   ├── views/               # 页面视图
│   │   ├── CreateShipment.vue   # 创建运单页面
│   │   └── ShipmentList.vue     # 运单列表页面
│   ├── App.vue              # 根组件
│   ├── main.js              # 应用入口
│   └── style.css            # 全局样式
├── index.html               # HTML 入口
├── package.json             # 依赖配置
└── vite.config.js           # Vite 配置
```

**入口点**
- `src/main.js` - 应用启动，初始化 Vue、Pinia、Router 和 Element Plus
- `src/router/index.js` - 路由定义，包含列表页和创建页
- `src/stores/shipment.js` - 核心业务逻辑，运单数据管理

## 子系统

### 运单管理 (Shipment Management)
**目的**: 管理运单的生命周期，包括创建、更新、删除和查询
**位置**: `src/stores/shipment.js`
**关键文件**: `shipment.js`
**依赖**: 无
**被依赖**: `src/views/CreateShipment.vue`, `src/views/ShipmentList.vue`

### 状态追踪 (Status Tracking)
**目的**: 记录和展示运单状态变更历史，提供实时状态更新
**位置**: `src/stores/shipment.js`
**关键文件**: `shipment.js`, `src/views/ShipmentList.vue`
**依赖**: 运单管理
**被依赖**: `src/views/ShipmentList.vue`

### 超时监控 (Timeout Monitoring)
**目的**: 监控各阶段运单处理时效，识别超时情况并预警
**位置**: `src/stores/shipment.js`
**关键文件**: `shipment.js`
**依赖**: 状态追踪
**被依赖**: `src/views/ShipmentList.vue`

### 用户界面 (User Interface)
**目的**: 提供用户交互界面，包括导航、表单和列表展示
**位置**: `src/views/`, `src/components/`
**关键文件**: `CreateShipment.vue`, `ShipmentList.vue`, `Navbar.vue`
**依赖**: 运单管理、状态追踪
**被依赖**: 无

## 图表

### 系统架构图

```mermaid
flowchart LR
    subgraph Presentation Layer
        Navbar[Navbar 导航栏]
        CreateShipment[CreateShipment 创建运单页面]
        ShipmentList[ShipmentList 运单列表页面]
    end

    subgraph State Management
        ShipmentStore[ShipmentStore Pinia Store]
    end

    subgraph Data Layer
        LocalStorage[(LocalStorage)]
    end

    Navbar --> CreateShipment
    Navbar --> ShipmentList
    CreateShipment --> ShipmentStore
    ShipmentList --> ShipmentStore
    ShipmentStore --> LocalStorage
    LocalStorage --> ShipmentStore
```

### 运单状态流转图

```mermaid
stateDiagram-v2
    [*] --> 已接单: 创建运单
    已接单 --> 运输中: 更新状态
    运输中 --> 派送中: 更新状态
    派送中 --> 已签收: 更新状态
    已签收 --> [*]
```

### 数据流图

```mermaid
sequenceDiagram
    participant User as 用户
    participant View as 视图层
    participant Store as ShipmentStore
    participant Storage as LocalStorage

    User->>View: 创建运单
    View->>Store: addShipment(shipment)
    Store->>Storage: saveToLocalStorage()
    Storage-->>Store: 确认保存
    Store-->>View: 成功返回
    View-->>User: 显示成功消息

    User->>View: 查看运单列表
    View->>Store: 读取 shipments
    Store->>Storage: loadFromLocalStorage()
    Storage-->>Store: 返回数据
    Store-->>View: 返回运单列表
    View-->>User: 展示列表

    User->>View: 更新运单状态
    View->>Store: updateShipmentStatus(id, newStatus)
    Store->>Storage: saveToLocalStorage()
    Storage-->>Store: 确认保存
    Store-->>View: 成功返回
    View-->>User: 更新界面显示
```

## 关键流程

### 运单创建流程

1. 用户填写运单信息（发货人、收货人、地址等）
2. 系统自动生成运单号（或用户手动输入）
3. 选择初始状态（默认为"已接单"）
4. 表单验证通过后，提交到 ShipmentStore
5. Store 生成唯一 ID，创建状态历史记录
6. 数据持久化到 LocalStorage
7. 跳转到运单列表页面

### 状态更新流程

1. 用户在运单列表中点击"更新状态"按钮
2. 系统根据当前状态自动流转到下一状态
3. 更新当前状态的结束时间
4. 创建新状态记录，记录开始时间和位置
5. 如果是"已签收"状态，同时结束该状态
6. 数据持久化到 LocalStorage
7. 界面刷新显示最新状态

### 超时检测流程

1. 系统为每个状态预设超时阈值（已接单2小时、运输中72小时、派送中4小时）
2. 计算当前状态持续时间
3. 比较持续时间与超时阈值
4. 如果超时，显示红色警告提示和超时分钟数
5. 如果正常，显示绿色提示和剩余时限

### 物流轨迹查看流程

1. 用户点击运单列表中的"查看物流轨迹"
2. 切换到时间线视图
3. 显示所有历史状态记录
4. 每个状态展示：状态名称、位置、开始时间、结束时间、耗时
5. 最后一个状态显示"进行中"或"已完成"
6. 实时检测当前状态是否超时

## 设计决策

### 为什么使用 LocalStorage？

- **离线支持**: 无需服务器，可离线使用
- **简单部署**: 前端单页应用，易于部署和分享
- **快速原型**: 适合演示和 MVP 开发
- **数据隔离**: 每个浏览器的数据相互独立

### 为什么使用 Pinia？

- **Vue 3 原生支持**: 官方推荐的状态管理方案
- **类型支持**: 对 TypeScript 友好
- **简化 API**: 相比 Vuex 更简洁直观
- **模块化**: 易于拆分和管理状态

### 为什么使用 Element Plus？

- **组件丰富**: 提供完整的 UI 组件库
- **中文支持**: 原生中文文档和组件
- **主题定制**: 支持暗色模式等主题切换
- **Vue 3 兼容**: 完整支持 Vue 3 Composition API

### 状态超时阈值设定

- **已接单**: 2小时 - 接单确认应该快速完成
- **运输中**: 72小时 (3天) - 跨省运输的常规时限
- **派送中**: 4小时 - 城市内派送时效
- **已签收**: 0小时 - 终态，无需监控

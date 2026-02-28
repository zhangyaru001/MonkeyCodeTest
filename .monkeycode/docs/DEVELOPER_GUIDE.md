# 开发指南

## 项目目的

物流状态追踪系统是一个基于 Vue 3 的单页应用，用于管理和追踪物流运单的实时状态。系统支持运单创建、状态更新、物流轨迹查看以及超时预警等功能。

**核心职责**:
- 提供友好的用户界面管理运单
- 实时追踪和更新运单状态
- 记录完整的物流轨迹
- 监控各阶段时效，预警超时情况

**相关系统**:
- LocalStorage - 本地数据持久化
- Element Plus - UI 组件库

## 环境搭建

### 前置条件

- Node.js >= 18.0.0
- npm >= 9.0.0
- 现代浏览器（Chrome, Firefox, Safari, Edge）

### 安装

```bash
# 克隆仓库
git clone [repo-url]
cd logistics-tracker

# 安装依赖
npm install
```

### 运行

```bash
# 启动开发服务器
npm run dev

# 生产构建
npm run build

# 预览构建结果
npm run preview
```

### 环境配置

本项目无需环境变量配置，所有数据存储在浏览器 LocalStorage 中。

## 开发工作流

### 代码质量工具

| 工具 | 命令 | 目的 |
|------|------|------|
| Vite | `npm run dev` | 启动开发服务器 |
| Vite | `npm run build` | 生产构建 |
| Vite | `npm run preview` | 预览构建结果 |

### 分支策略

- `main` - 生产就绪代码
- `feature/*` - 新功能
- `fix/*` - Bug 修复

### Pull Request 流程

1. 从 `main` 创建功能分支
2. 编写代码和组件
3. 本地测试功能
4. 创建 PR 并填写描述
5. 处理审查反馈
6. 合并到 `main`

## 常见任务

### 添加新页面

**需修改的文件**:
1. `src/views/[PageName].vue` - 创建页面组件
2. `src/router/index.js` - 添加路由配置
3. `src/components/Navbar.vue` - 添加导航链接（如需要）

**步骤**:
1. 在 `src/views/` 下创建 Vue 单文件组件
2. 使用 Composition API (`<script setup>`)
3. 在路由配置中添加新路由
4. 在导航栏中添加链接（可选）

**示例**:
```javascript
// src/router/index.js
{
  path: '/settings',
  name: 'Settings',
  component: () => import('../views/Settings.vue'),
  meta: {
    title: '系统设置'
  }
}
```

### 添加新状态

**需修改的文件**:
1. `src/stores/shipment.js` - 更新状态列表和超时设置
2. `src/views/ShipmentList.vue` - 更新状态显示逻辑
3. `src/views/CreateShipment.vue` - 更新状态选择器

**步骤**:
1. 在 `statuses` 数组中添加新状态
2. 在 `statusTimeoutSettings` 中配置超时时限
3. 更新状态流转逻辑
4. 测试状态更新和超时检测

**示例**:
```javascript
// src/stores/shipment.js
const statuses = [
  { value: '已接单', label: '已接单', type: 'primary' },
  { value: '运输中', label: '运输中', type: 'warning' },
  { value: '派送中', label: '派送中', type: 'info' },
  { value: '已签收', label: '已签收', type: 'success' },
  { value: '已退回', label: '已退回', type: 'danger' }  // 新增
]

const statusTimeoutSettings = {
  '已接单': 2,
  '运输中': 72,
  '派送中': 4,
  '已签收': 0,
  '已退回': 0  // 新增
}
```

### 修改超时时限

**需修改的文件**:
1. `src/stores/shipment.js` - 更新 `statusTimeoutSettings`

**步骤**:
1. 找到 `statusTimeoutSettings` 对象
2. 修改对应状态的超时时限（单位：小时）
3. 保存并测试

**示例**:
```javascript
const statusTimeoutSettings = {
  '已接单': 4,        // 从 2 小时改为 4 小时
  '运输中': 96,       // 从 72 小时改为 96 小时
  '派送中': 6,        // 从 4 小时改为 6 小时
  '已签收': 0
}
```

### 添加新字段到运单

**需修改的文件**:
1. `src/views/CreateShipment.vue` - 添加表单字段
2. `src/views/ShipmentList.vue` - 显示新字段
3. `src/stores/shipment.js` - 如需特殊处理（可选）

**步骤**:
1. 在创建运单表单中添加输入框
2. 在运单列表中显示新字段
3. 更新表单验证规则（如需要）

**示例**:
```vue
<!-- src/views/CreateShipment.vue -->
<el-form-item label="包裹重量" prop="weight">
  <el-input v-model="form.weight" placeholder="请输入重量（kg）" />
</el-form-item>

<!-- src/views/ShipmentList.vue -->
<el-descriptions-item label="包裹重量">
  {{ shipment.weight || '-' }} kg
</el-descriptions-item>
```

### 自定义主题

**需修改的文件**:
1. `src/style.css` - 修改全局样式
2. `src/App.vue` - 修改应用背景渐变
3. 各组件的 `<style>` 块

**示例**:
```css
/* src/App.vue */
body {
  background: linear-gradient(135deg, #ff6b6b 0%, #4ecdc4 100%);
}

/* 自定义按钮样式 */
.btn-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
```

### 修复 Bug

**流程**:
1. 在 LocalStorage 中复现 bug
2. 使用浏览器开发者工具调试
3. 定位问题代码
4. 用最小改动修复
5. 验证修复效果
6. 检查其他地方是否有类似问题

**示例提交**: `fix(shipment): handle empty status history gracefully`

## 编码规范

### 文件组织
- 组件文件使用 PascalCase: `CreateShipment.vue`
- Store 文件使用 kebab-case: `shipment.js`
- 工具函数放在单独文件或 Store 中

### 命名

| 类型 | 约定 | 示例 |
|------|------|------|
| 组件 | PascalCase | `CreateShipment`, `ShipmentList` |
| 变量 | camelCase | `shipments`, `currentStatus` |
| 常量 | SCREAMING_SNAKE | `STATUS_TIMEOUT_SETTINGS` |
| 函数 | camelCase | `addShipment`, `updateStatus` |
| CSS 类 | kebab-case | `.create-page`, `.form-card` |

### Vue 组件规范

**使用 Composition API**:
```vue
<script setup>
import { ref, computed } from 'vue'
import { useShipmentStore } from '../stores/shipment'

const shipmentStore = useShipmentStore()
const form = ref({})

const handleSubmit = () => {
  // 逻辑
}
</script>
```

**Props 和 Emits**:
```vue
<script setup>
const props = defineProps({
  shipment: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['update', 'delete'])
</script>
```

### 样式规范

**使用 scoped 样式**:
```vue
<style scoped>
.container {
  max-width: 1400px;
  margin: 0 auto;
}
</style>
```

**深度选择器**:
```vue
<style scoped>
/* 修改子组件样式 */
:deep(.el-input__wrapper) {
  border-radius: 6px;
}
</style>
```

### 数据验证

**使用 Element Plus 表单验证**:
```javascript
const rules = {
  trackingNumber: [
    { required: true, message: '请输入运单号', trigger: 'blur' },
    { min: 10, message: '运单号至少10个字符', trigger: 'blur' }
  ]
}
```

### 错误处理

**LocalStorage 操作**:
```javascript
try {
  localStorage.setItem('shipments', JSON.stringify(shipments.value))
} catch (e) {
  console.error('Failed to save to localStorage:', e)
  ElMessage.error('保存失败，请重试')
}
```

### 注释规范

**组件注释**:
```vue
<!--
  CreateShipment - 创建运单页面
  功能：允许用户创建新的物流运单
-->
```

**函数注释**:
```javascript
/**
 * 计算持续时间
 * @param {string} startTime - 开始时间 (ISO 8601)
 * @param {string|null} endTime - 结束时间 (ISO 8601)，默认当前时间
 * @returns {Duration} 持续时间对象
 */
const calculateDuration = (startTime, endTime = null) => {
  // 实现
}
```

## 测试

### 手动测试清单

**创建运单**:
- [ ] 表单验证正常工作
- [ ] 自动生成运单号功能正常
- [ ] 必填字段校验
- [ ] 创建成功后跳转到列表页
- [ ] 数据正确保存到 LocalStorage

**更新状态**:
- [ ] 状态按顺序流转
- [ ] 不能跳级更新状态
- [ ] 已签收状态不能再更新
- [ ] 状态历史正确记录
- [ ] 当前状态进行中标记正确

**超时检测**:
- [ ] 超时时显示红色警告
- [ ] 正常时显示绿色提示
- [ ] 超时分钟数计算正确
- [ ] 已签收状态不检测超时

**物流轨迹**:
- [ ] 时间线正确显示所有历史状态
- [ ] 开始和结束时间正确
- [ ] 耗时计算正确
- [ ] 当前状态显示"进行中"
- [ ] 已结束状态显示"已完成"

### 浏览器兼容性

推荐测试以下浏览器：
- Chrome (最新版本)
- Firefox (最新版本)
- Safari (最新版本)
- Edge (最新版本)

## 构建与部署

### 生产构建

```bash
npm run build
```

构建产物位于 `dist/` 目录。

### 部署

项目是纯静态前端应用，可以部署到任何静态网站托管服务：

- Vercel
- Netlify
- GitHub Pages
- CDN

**示例: 部署到 GitHub Pages**

```bash
npm run build

# 将 dist 目录内容推送到 gh-pages 分支
git subtree push --prefix dist origin gh-pages
```

**示例: 部署到 Vercel**

```bash
# 安装 Vercel CLI
npm i -g vercel

# 部署
vercel --prod
```

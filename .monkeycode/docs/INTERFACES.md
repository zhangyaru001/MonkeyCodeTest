# 接口定义

本文档描述物流状态追踪系统的组件接口、状态管理 API 和数据结构。

## Pinia Store 接口

### ShipmentStore

位置: `src/stores/shipment.js`

#### State (状态)

| 状态名 | 类型 | 描述 |
|--------|------|------|
| `shipments` | `Array<Shipment>` | 运单列表 |
| `loading` | `boolean` | 加载状态 |
| `error` | `Error \| null` | 错误信息 |

#### Actions (操作)

##### addShipment(shipment)

添加新运单

**参数**:
```typescript
interface AddShipmentParams {
  trackingNumber: string     // 运单号
  sender: string             // 发货人
  receiver: string           // 收货人
  senderAddress: string      // 发货地址
  receiverAddress: string    // 收货地址
  currentLocation?: string   // 当前位置
  status: ShipmentStatus     // 当前状态
}
```

**返回值**: `void`

**副作用**:
- 为运单生成唯一 ID (`Date.now()`)
- 创建状态历史记录
- 自动设置预计送达时间（创建后3天）
- 保存到 LocalStorage

**示例**:
```javascript
const shipment = {
  trackingNumber: 'LT20260228001',
  sender: '张三',
  receiver: '李四',
  senderAddress: '北京市朝阳区',
  receiverAddress: '上海市浦东新区',
  status: '已接单'
}
shipmentStore.addShipment(shipment)
```

##### updateShipmentStatus(id, newStatus)

更新运单状态

**参数**:
```typescript
interface UpdateStatusParams {
  id: number           // 运单 ID
  newStatus: ShipmentStatus  // 新状态
}
```

**返回值**: `void`

**副作用**:
- 更新运单当前状态
- 结束上一状态的 endTime
- 创建新状态记录
- 如果是"已签收"，同时结束该状态
- 保存到 LocalStorage

**示例**:
```javascript
shipmentStore.updateShipmentStatus(1234567890, '运输中')
```

##### removeShipment(id)

删除运单

**参数**:
```typescript
id: number  // 运单 ID
```

**返回值**: `void`

**副作用**:
- 从列表中移除运单
- 保存到 LocalStorage

**示例**:
```javascript
shipmentStore.removeShipment(1234567890)
```

##### getShipmentById(id)

根据 ID 获取运单

**参数**:
```typescript
id: number  // 运单 ID
```

**返回值**: `Shipment | undefined`

**示例**:
```javascript
const shipment = shipmentStore.getShipmentById(1234567890)
```

##### getShipmentByTrackingNumber(trackingNumber)

根据运单号获取运单

**参数**:
```typescript
trackingNumber: string  // 运单号
```

**返回值**: `Shipment | undefined`

**示例**:
```javascript
const shipment = shipmentStore.getShipmentByTrackingNumber('LT20260228001')
```

#### Getters (计算属性)

##### calculateDuration(startTime, endTime?)

计算持续时间

**参数**:
```typescript
startTime: string    // ISO 8601 格式时间字符串
endTime?: string     // ISO 8601 格式时间字符串，默认为当前时间
```

**返回值**:
```typescript
interface Duration {
  hours: number        // 小时数
  minutes: number      // 分钟数
  totalMinutes: number // 总分钟数
  text: string         // 格式化文本 "X小时Y分钟"
}
```

**示例**:
```javascript
const duration = shipmentStore.calculateDuration(
  '2026-02-28T10:00:00.000Z',
  '2026-02-28T14:30:00.000Z'
)
// { hours: 4, minutes: 30, totalMinutes: 270, text: '4小时30分钟' }
```

##### checkTimeout(status, startTime, endTime?)

检查是否超时

**参数**:
```typescript
status: ShipmentStatus
startTime: string
endTime?: string
```

**返回值**:
```typescript
interface TimeoutInfo {
  isTimeout: boolean       // 是否超时
  overdueMinutes: number   // 超时分钟数
  timeoutHours: number     // 规定时限（小时）
}
```

**超时阈值**:
- 已接单: 2 小时
- 运输中: 72 小时
- 派送中: 4 小时
- 已签收: 0 小时（不检查）

**示例**:
```javascript
const info = shipmentStore.checkTimeout(
  '运输中',
  '2026-02-25T10:00:00.000Z',
  null  // 当前时间
)
// { isTimeout: true, overdueMinutes: 120, timeoutHours: 72 }
```

## 数据结构

### Shipment (运单)

```typescript
interface Shipment {
  id: number                    // 唯一标识
  trackingNumber: string        // 运单号
  sender: string                // 发货人姓名
  receiver: string              // 收货人姓名
  senderAddress: string         // 发货地址
  receiverAddress: string       // 收货地址
  currentLocation?: string      // 当前位置
  status: ShipmentStatus        // 当前状态
  statusHistory: StatusHistory[]  // 状态历史
  estimatedDelivery: string    // 预计送达时间 (ISO 8601)
  createdAt: string             // 创建时间 (ISO 8601)
}
```

### ShipmentStatus (运单状态)

```typescript
type ShipmentStatus = '已接单' | '运输中' | '派送中' | '已签收'
```

**状态流转规则**:
- 已接单 → 运输中 → 派送中 → 已签收
- 只能按顺序推进，不能跳级

### StatusHistory (状态历史)

```typescript
interface StatusHistory {
  status: ShipmentStatus      // 状态
  timestamp: string            // 记录时间 (ISO 8601)
  location: string             // 所在位置
  startTime: string            // 状态开始时间 (ISO 8601)
  endTime: string | null       // 状态结束时间 (ISO 8601)，null 表示进行中
}
```

## 组件接口

### Navbar

**位置**: `src/components/Navbar.vue`

**Props**: 无

**Emits**: 无

**提供的功能**:
- 导航链接到运单列表和创建运单页面
- 响应式布局，移动端自动适配

**导航项**:
```typescript
interface NavItem {
  path: string      // 路由路径
  name: string      // 显示名称
  icon: string      // emoji 图标
}
```

### CreateShipment

**位置**: `src/views/CreateShipment.vue`

**Props**: 无

**Emits**: 无

**表单字段**:
| 字段 | 类型 | 必填 | 描述 |
|------|------|------|------|
| trackingNumber | string | 是 | 运单号 |
| sender | string | 是 | 发货人姓名 |
| receiver | string | 是 | 收货人姓名 |
| senderAddress | string | 是 | 发货地址 |
| receiverAddress | string | 是 | 收货地址 |
| currentLocation | string | 否 | 当前位置 |
| status | ShipmentStatus | 是 | 当前状态 |

**方法**:
- `generateTrackingNumber()`: 自动生成运单号
- `handleSubmit()`: 提交表单创建运单
- `resetForm()`: 重置表单
- `goBack()`: 返回列表页

### ShipmentList

**位置**: `src/views/ShipmentList.vue`

**Props**: 无

**Emits**: 无

**方法**:
- `handleStatusUpdate(shipment)`: 更新运单状态
- `canUpdateStatus(status)`: 判断是否可以更新状态
- `viewTimeline(shipment)`: 查看物流轨迹
- `backToList()`: 返回列表视图

**视图切换**:
- `list`: 运单列表视图
- `timeline`: 物流轨迹时间线视图

## 路由配置

**位置**: `src/router/index.js`

| 路由 | 组件 | 描述 |
|------|------|------|
| `/` | - | 重定向到 `/list` |
| `/list` | `ShipmentList` | 运单列表页面 |
| `/create` | `CreateShipment` | 创建运单页面 |

**路由守卫**:
- 自动设置页面标题（来自 `meta.title`）
- 默认标题: "物流状态追踪系统"

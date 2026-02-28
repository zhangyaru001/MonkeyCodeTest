<script setup>
import { ref, computed } from 'vue'
import { useShipmentStore } from '../stores/shipment'
import { Document, Van, CircleCheck, Clock, Warning, ArrowLeft, Location, User } from '@element-plus/icons-vue'

const shipmentStore = useShipmentStore()
const activeTab = ref('list')
const selectedShipment = ref(null)

const statuses = [
  { value: '已接单', label: '已接单', type: 'primary', icon: Document },
  { value: '运输中', label: '运输中', type: 'warning', icon: Van },
  { value: '派送中', label: '派送中', type: 'info', icon: Van },
  { value: '已签收', label: '已签收', type: 'success', icon: CircleCheck }
]

const getStatusConfig = (status) => {
  return statuses.find(s => s.value === status) || statuses[0]
}

const formatDateTime = (dateString) => {
  const date = new Date(dateString)
  return date.toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  })
}

const formatTime = (dateString) => {
  const date = new Date(dateString)
  return date.toLocaleTimeString('zh-CN', {
    hour: '2-digit',
    minute: '2-digit'
  })
}

const handleStatusUpdate = (shipment) => {
  const currentIndex = statuses.findIndex(s => s.value === shipment.status)
  if (currentIndex < statuses.length - 1) {
    const newStatus = statuses[currentIndex + 1].value
    shipmentStore.updateShipmentStatus(shipment.id, newStatus)
    ElMessage({
      message: `状态已更新为：${statuses[currentIndex + 1].label}`,
      type: 'success'
    })
  }
}

const canUpdateStatus = (status) => {
  return status !== '已签收'
}

const viewTimeline = (shipment) => {
  selectedShipment.value = shipment
  activeTab.value = 'timeline'
}

const backToList = () => {
  activeTab.value = 'list'
  selectedShipment.value = null
}

const getTimeoutInfo = (history, status) => {
  const timeoutInfo = shipmentStore.checkTimeout(status, history.startTime, history.endTime)
  return timeoutInfo
}
</script>

<template>
  <div class="list-page">
    <div class="container">
      <el-card shadow="hover" class="header-card">
        <template #header>
          <div class="card-header">
            <div>
              <h2 class="page-title">运单列表</h2>
              <p class="subtitle">管理和跟踪所有物流运单</p>
            </div>
            <el-tag :type="shipmentStore.shipments.length > 0 ? 'primary' : 'info'" size="large">
              {{ shipmentStore.shipments.length }} 个运单
            </el-tag>
          </div>
        </template>

        <el-empty
          v-if="shipmentStore.shipments.length === 0"
          description="暂无运单，请创建新运单"
          :image-size="200"
        >
          <el-button type="primary" @click="$router.push('/create')">
            创建新运单
          </el-button>
        </el-empty>

        <div v-else-if="activeTab === 'list'" class="shipment-list">
          <div v-for="shipment in shipmentStore.shipments" :key="shipment.id" class="shipment-item">
            <el-card shadow="hover" class="shipment-card">
              <template #header>
                <div class="shipment-card-header">
                  <div class="header-left">
                    <el-tag :type="getStatusConfig(shipment.status).type" size="large">
                      <el-icon style="margin-right: 4px">
                        <component :is="getStatusConfig(shipment.status).icon" />
                      </el-icon>
                      {{ shipment.status }}
                    </el-tag>
                    <span class="tracking-number">{{ shipment.trackingNumber }}</span>
                  </div>
                  <el-button
                    v-if="canUpdateStatus(shipment.status)"
                    type="primary"
                    size="small"
                    @click="handleStatusUpdate(shipment)"
                    :icon="Clock"
                  >
                    更新状态
                  </el-button>
                </div>
              </template>

              <el-descriptions :column="2" border>
                <el-descriptions-item label="发货人">
                  <el-icon style="margin-right: 4px"><User /></el-icon>
                  {{ shipment.sender }}
                </el-descriptions-item>
                <el-descriptions-item label="收货人">
                  <el-icon style="margin-right: 4px"><User /></el-icon>
                  {{ shipment.receiver }}
                </el-descriptions-item>
                <el-descriptions-item label="当前位置">
                  <el-icon style="margin-right: 4px"><Location /></el-icon>
                  {{ shipment.currentLocation || '-' }}
                </el-descriptions-item>
                <el-descriptions-item label="预计送达">
                  <el-icon style="margin-right: 4px"><Clock /></el-icon>
                  {{ formatDateTime(shipment.estimatedDelivery) }}
                </el-descriptions-item>
              </el-descriptions>

              <el-button
                type="primary"
                link
                style="margin-top: 16px"
                @click="viewTimeline(shipment)"
              >
                查看物流轨迹
              </el-button>
            </el-card>
          </div>
        </div>

        <div v-else-if="activeTab === 'timeline' && selectedShipment" class="timeline-view">
          <el-button :icon="ArrowLeft" @click="backToList" style="margin-bottom: 20px">
            返回列表
          </el-button>

          <el-card shadow="hover">
            <template #header>
              <div class="timeline-header">
                <h3>{{ selectedShipment.trackingNumber }} - 物流轨迹</h3>
                <el-tag :type="getStatusConfig(selectedShipment.status).type" size="large">
                  {{ selectedShipment.status }}
                </el-tag>
              </div>
            </template>

            <el-timeline>
              <el-timeline-item
                v-for="(history, index) in selectedShipment.statusHistory"
                :key="index"
                :type="getStatusConfig(history.status).type"
                :icon="getStatusConfig(history.status).icon"
                :size="index === selectedShipment.statusHistory.length - 1 ? 'large' : 'normal'"
                placement="top"
              >
                <div class="timeline-content">
                  <div class="timeline-main">
                    <div class="timeline-title">
                      <span class="status-label">{{ history.status }}</span>
                      <el-tag size="small" type="info">{{ history.location }}</el-tag>
                    </div>
                    
                    <el-descriptions :column="3" size="small" border style="margin-top: 12px">
                      <el-descriptions-item label="开始时间" label-class-name="desc-label">
                        {{ formatDateTime(history.startTime) }}
                      </el-descriptions-item>
                      
                      <el-descriptions-item label="结束时间" label-class-name="desc-label">
                        <span v-if="history.endTime">{{ formatDateTime(history.endTime) }}</span>
                        <el-tag v-else type="warning" size="small">进行中</el-tag>
                      </el-descriptions-item>
                      
                      <el-descriptions-item label="耗时" label-class-name="desc-label">
                        <el-icon style="margin-right: 4px"><Clock /></el-icon>
                        {{ shipmentStore.calculateDuration(history.startTime, history.endTime).text }}
                      </el-descriptions-item>
                    </el-descriptions>

                    <div class="timeout-info" style="margin-top: 12px">
                      <template v-if="!history.endTime">
                        <template v-if="getTimeoutInfo(history, history.status).isTimeout">
                          <el-alert
                            :closable="false"
                            type="error"
                            :icon="Warning"
                            show-icon
                          >
                            <template #title>
                              <span style="font-size: 13px">
                                已超时 {{ getTimeoutInfo(history, history.status).overdueMinutes }} 分钟
                                （规定时限：{{ getTimeoutInfo(history, history.status).timeoutHours }} 小时）
                              </span>
                            </template>
                          </el-alert>
                        </template>
                        <template v-else>
                          <el-alert
                            :closable="false"
                            type="success"
                            :icon="CircleCheck"
                            show-icon
                          >
                            <template #title>
                              <span style="font-size: 13px">
                                正常进行中
                                （规定时限：{{ getTimeoutInfo(history, history.status).timeoutHours }} 小时）
                              </span>
                            </template>
                          </el-alert>
                        </template>
                      </template>
                      <template v-else>
                        <el-alert
                          :closable="false"
                          type="success"
                          :icon="CircleCheck"
                          show-icon
                        >
                          <template #title>
                            <span style="font-size: 13px">已完成</span>
                          </template>
                        </el-alert>
                      </template>
                    </div>
                  </div>
                </div>
              </el-timeline-item>
            </el-timeline>
          </el-card>
        </div>
      </el-card>
    </div>
  </div>
</template>

<style scoped>
.list-page {
  min-height: calc(100vh - 70px);
  padding: 40px 20px;
}

.container {
  max-width: 1400px;
  margin: 0 auto;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.page-title {
  margin: 0 0 8px;
  font-size: 24px;
  font-weight: 600;
  color: #333;
}

.subtitle {
  margin: 0;
  color: #666;
  font-size: 14px;
}

.shipment-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.shipment-card {
  border-radius: 8px;
  transition: all 0.3s;
}

.shipment-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1) !important;
}

.shipment-card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.tracking-number {
  font-weight: 600;
  color: #333;
  font-size: 16px;
}

.timeline-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.timeline-header h3 {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
}

.timeline-content {
  width: 100%;
}

.timeline-main {
  padding: 16px;
  background: #f8f9fa;
  border-radius: 8px;
}

.timeline-title {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.status-label {
  font-size: 18px;
  font-weight: 600;
  color: #333;
}

:deep(.desc-label) {
  font-weight: 600;
  color: #555;
}

.timeout-info {
  margin-top: 12px;
}

:deep(.el-alert__title) {
  font-weight: normal;
}

:deep(.el-timeline-item__timestamp) {
  font-size: 13px;
  color: #666;
}

:deep(.el-timeline-item__icon) {
  font-size: 18px;
}
</style>

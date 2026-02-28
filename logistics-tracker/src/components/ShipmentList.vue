<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  shipments: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['update-status'])

const statuses = ['已接单', '运输中', '派送中', '已签收']
const selectedShipment = ref(null)

const getStatusColor = (status) => {
  const colors = {
    '已接单': '#667eea',
    '运输中': '#f39c12',
    '派送中': '#3498db',
    '已签收': '#2ecc71'
  }
  return colors[status] || '#95a5a6'
}

const getStatusIcon = (status) => {
  const icons = {
    '已接单': '📦',
    '运输中': '🚚',
    '派送中': '🚴',
    '已签收': '✅'
  }
  return icons[status] || '📦'
}

const formatDate = (dateString) => {
  const date = new Date(dateString)
  return date.toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  })
}

const handleStatusUpdate = (shipment) => {
  const currentIndex = statuses.indexOf(shipment.status)
  if (currentIndex < statuses.length - 1) {
    const newStatus = statuses[currentIndex + 1]
    emit('update-status', shipment.id, newStatus)
  }
}

const canUpdateStatus = (status) => {
  return status !== '已签收'
}
</script>

<template>
  <div class="shipment-list">
    <div class="list-header">
      <h2>运单列表</h2>
      <span class="shipment-count">{{ shipments.length }} 个运单</span>
    </div>
    
    <div class="shipment-cards">
      <div 
        v-for="shipment in shipments" 
        :key="shipment.id"
        class="shipment-card"
        @click="selectedShipment = selectedShipment === shipment.id ? null : shipment.id"
      >
        <div class="card-header">
          <div class="tracking-info">
            <span class="tracking-number">{{ shipment.trackingNumber }}</span>
            <span 
              class="status-badge"
              :style="{ backgroundColor: getStatusColor(shipment.status) }"
            >
              {{ getStatusIcon(shipment.status) }} {{ shipment.status }}
            </span>
          </div>
          <button 
            v-if="canUpdateStatus(shipment.status)"
            class="btn-update"
            @click.stop="handleStatusUpdate(shipment)"
          >
            更新状态
          </button>
        </div>
        
        <div class="card-body">
          <div class="info-row">
            <span class="label">发货人:</span>
            <span class="value">{{ shipment.sender }}</span>
          </div>
          <div class="info-row">
            <span class="label">收货人:</span>
            <span class="value">{{ shipment.receiver }}</span>
          </div>
          <div class="info-row">
            <span class="label">当前位置:</span>
            <span class="value">{{ shipment.currentLocation || '-' }}</span>
          </div>
          <div class="info-row">
            <span class="label">预计送达:</span>
            <span class="value">{{ formatDate(shipment.estimatedDelivery) }}</span>
          </div>
        </div>
        
        <div 
          v-if="selectedShipment === shipment.id" 
          class="card-details"
        >
          <h3>物流轨迹</h3>
          <div class="timeline">
            <div 
              v-for="(history, index) in shipment.statusHistory" 
              :key="index"
              class="timeline-item"
            >
              <div 
                class="timeline-dot"
                :style="{ backgroundColor: getStatusColor(history.status) }"
              ></div>
              <div class="timeline-content">
                <div class="timeline-status">{{ history.status }}</div>
                <div class="timeline-location">{{ history.location }}</div>
                <div class="timeline-time">{{ formatDate(history.timestamp) }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <div v-if="shipments.length === 0" class="empty-state">
      <div class="empty-icon">📦</div>
      <p>暂无运单，请创建新运单</p>
    </div>
  </div>
</template>

<style scoped>
.shipment-list {
  background: white;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.list-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding-bottom: 12px;
  border-bottom: 2px solid #667eea;
}

.list-header h2 {
  margin: 0;
  font-size: 1.5em;
  color: #333;
}

.shipment-count {
  color: #666;
  font-size: 0.9em;
}

.shipment-cards {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.shipment-card {
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  overflow: hidden;
  transition: all 0.3s;
  cursor: pointer;
}

.shipment-card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  border-color: #667eea;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
  background: #f8f9fa;
}

.tracking-info {
  display: flex;
  align-items: center;
  gap: 12px;
}

.tracking-number {
  font-weight: 700;
  color: #333;
  font-size: 1.1em;
}

.status-badge {
  padding: 6px 12px;
  border-radius: 20px;
  color: white;
  font-size: 0.85em;
  font-weight: 600;
}

.btn-update {
  padding: 8px 16px;
  background: #667eea;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  cursor: pointer;
  transition: background 0.3s;
}

.btn-update:hover {
  background: #5568d3;
}

.card-body {
  padding: 16px;
  display: grid;
  gap: 12px;
}

.info-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.info-row .label {
  color: #666;
  font-size: 0.9em;
}

.info-row .value {
  color: #333;
  font-weight: 500;
}

.card-details {
  padding: 16px;
  background: #f8f9fa;
  border-top: 1px solid #e0e0e0;
}

.card-details h3 {
  margin: 0 0 16px;
  font-size: 1.1em;
  color: #333;
}

.timeline {
  position: relative;
  padding-left: 30px;
}

.timeline::before {
  content: '';
  position: absolute;
  left: 10px;
  top: 0;
  bottom: 0;
  width: 2px;
  background: #ddd;
}

.timeline-item {
  position: relative;
  padding-bottom: 20px;
}

.timeline-item:last-child {
  padding-bottom: 0;
}

.timeline-dot {
  position: absolute;
  left: -30px;
  top: 0;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  border: 2px solid white;
  box-shadow: 0 0 0 2px #ddd;
}

.timeline-status {
  font-weight: 600;
  color: #333;
  margin-bottom: 4px;
}

.timeline-location {
  color: #666;
  font-size: 0.9em;
  margin-bottom: 4px;
}

.timeline-time {
  color: #999;
  font-size: 0.85em;
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
  color: #999;
}

.empty-icon {
  font-size: 4em;
  margin-bottom: 16px;
}

@media (max-width: 768px) {
  .card-header {
    flex-direction: column;
    gap: 12px;
    align-items: flex-start;
  }
  
  .info-row {
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
  }
}
</style>

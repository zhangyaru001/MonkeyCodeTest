import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useShipmentStore = defineStore('shipments', () => {
  const shipments = ref([])
  const loading = ref(false)
  const error = ref(null)

  const statusTimeoutSettings = {
    '已接单': 2,
    '运输中': 72,
    '派送中': 4,
    '已签收': 0
  }

  const calculateDuration = (startTime, endTime = null) => {
    const start = new Date(startTime)
    const end = endTime ? new Date(endTime) : new Date()
    const diff = end - start
    const hours = Math.floor(diff / (1000 * 60 * 60))
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
    return {
      hours,
      minutes,
      totalMinutes: hours * 60 + minutes,
      text: `${hours}小时${minutes}分钟`
    }
  }

  const checkTimeout = (status, startTime, endTime = null) => {
    const timeoutHours = statusTimeoutSettings[status]
    if (timeoutHours === 0) return { isTimeout: false, overdueMinutes: 0 }
    
    const duration = calculateDuration(startTime, endTime)
    const timeoutMinutes = timeoutHours * 60
    const isTimeout = duration.totalMinutes > timeoutMinutes
    const overdueMinutes = isTimeout ? duration.totalMinutes - timeoutMinutes : 0
    
    return {
      isTimeout,
      overdueMinutes,
      timeoutHours
    }
  }

  const addShipment = (shipment) => {
    const now = new Date().toISOString()
    shipments.value.push({
      id: Date.now(),
      ...shipment,
      statusHistory: generateStatusHistory(shipment.status, now),
      createdAt: now
    })
    saveToLocalStorage()
  }

  const updateShipmentStatus = (id, newStatus) => {
    const shipment = shipments.value.find(s => s.id === id)
    if (shipment) {
      const now = new Date().toISOString()
      
      const lastHistory = shipment.statusHistory[shipment.statusHistory.length - 1]
      if (lastHistory) {
        lastHistory.endTime = now
      }
      
      shipment.status = newStatus
      shipment.statusHistory.push({
        status: newStatus,
        timestamp: now,
        location: shipment.currentLocation,
        startTime: now,
        endTime: null
      })
      
      if (newStatus === '已签收') {
        shipment.statusHistory[shipment.statusHistory.length - 1].endTime = now
      }
      
      saveToLocalStorage()
    }
  }

  const removeShipment = (id) => {
    const index = shipments.value.findIndex(s => s.id === id)
    if (index !== -1) {
      shipments.value.splice(index, 1)
      saveToLocalStorage()
    }
  }

  const getShipmentById = (id) => {
    return shipments.value.find(s => s.id === id)
  }

  const getShipmentByTrackingNumber = (trackingNumber) => {
    return shipments.value.find(s => s.trackingNumber === trackingNumber)
  }

  const generateStatusHistory = (currentStatus, baseTime) => {
    const statuses = ['已接单', '运输中', '派送中', '已签收']
    const currentIndex = statuses.indexOf(currentStatus)
    const history = []
    const now = baseTime || new Date().toISOString()
    
    for (let i = 0; i <= currentIndex; i++) {
      const isLast = i === currentIndex
      const status = statuses[i]
      const startTime = new Date(Date.now() - (currentIndex - i) * 3600000).toISOString()
      const endTime = isLast ? null : new Date(startTime).toISOString()
      
      history.push({
        status,
        timestamp: startTime,
        location: '物流中心',
        startTime,
        endTime
      })
    }
    
    if (currentStatus === '已签收') {
      history[history.length - 1].endTime = now
    }
    
    return history
  }

  const saveToLocalStorage = () => {
    try {
      localStorage.setItem('shipments', JSON.stringify(shipments.value))
    } catch (e) {
      console.error('Failed to save to localStorage:', e)
    }
  }

  const loadFromLocalStorage = () => {
    try {
      const saved = localStorage.getItem('shipments')
      if (saved) {
        const data = JSON.parse(saved)
        data.forEach(shipment => {
          shipment.statusHistory.forEach(item => {
            if (!item.startTime) {
              item.startTime = item.timestamp
            }
          })
        })
        shipments.value = data
      }
    } catch (e) {
      console.error('Failed to load from localStorage:', e)
    }
  }

  const initializeDemoData = () => {
    if (shipments.value.length === 0) {
      const now = new Date()
      const demoShipments = [
        {
          trackingNumber: 'LT20260228001',
          sender: '张三',
          receiver: '李四',
          senderAddress: '北京市朝阳区',
          receiverAddress: '上海市浦东新区',
          status: '运输中',
          currentLocation: '上海转运中心',
          estimatedDelivery: new Date(Date.now() + 86400000).toISOString()
        },
        {
          trackingNumber: 'LT20260228002',
          sender: '王五',
          receiver: '赵六',
          senderAddress: '广州市天河区',
          receiverAddress: '深圳市南山区',
          status: '派送中',
          currentLocation: '深圳市南山区',
          estimatedDelivery: new Date(Date.now() + 7200000).toISOString()
        }
      ]
      
      demoShipments.forEach(shipment => {
        addShipment(shipment)
      })
    }
  }

  return {
    shipments,
    loading,
    error,
    statusTimeoutSettings,
    calculateDuration,
    checkTimeout,
    addShipment,
    updateShipmentStatus,
    removeShipment,
    getShipmentById,
    getShipmentByTrackingNumber,
    loadFromLocalStorage,
    initializeDemoData
  }
})

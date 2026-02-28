<script setup>
import { ref } from 'vue'

const emit = defineEmits(['add-shipment'])

const form = ref({
  trackingNumber: '',
  sender: '',
  receiver: '',
  senderAddress: '',
  receiverAddress: '',
  currentLocation: '',
  status: '已接单'
})

const statuses = ['已接单', '运输中', '派送中', '已签收']

const generateTrackingNumber = () => {
  const date = new Date()
  const dateStr = date.toISOString().slice(0, 10).replace(/-/g, '')
  const random = Math.floor(Math.random() * 9999).toString().padStart(4, '0')
  return `LT${dateStr}${random}`
}

const resetForm = () => {
  form.value = {
    trackingNumber: '',
    sender: '',
    receiver: '',
    senderAddress: '',
    receiverAddress: '',
    currentLocation: '',
    status: '已接单'
  }
}

const handleSubmit = () => {
  if (!form.value.trackingNumber || !form.value.sender || !form.value.receiver) {
    alert('请填写必填字段')
    return
  }

  const shipment = {
    ...form.value,
    estimatedDelivery: new Date(Date.now() + 86400000 * 3).toISOString()
  }

  emit('add-shipment', shipment)
  resetForm()
  alert('运单创建成功！')
}
</script>

<template>
  <div class="tracker-card">
    <h2 class="card-title">创建新运单</h2>
    
    <form @submit.prevent="handleSubmit" class="tracker-form">
      <div class="form-row">
        <div class="form-group">
          <label>运单号 *</label>
          <div class="tracking-input">
            <input 
              type="text" 
              v-model="form.trackingNumber" 
              placeholder="运单号"
              required
            />
            <button type="button" @click="form.trackingNumber = generateTrackingNumber()" class="btn-generate">
              自动生成
            </button>
          </div>
        </div>
        
        <div class="form-group">
          <label>当前状态</label>
          <select v-model="form.status" class="form-select">
            <option v-for="status in statuses" :key="status" :value="status">
              {{ status }}
            </option>
          </select>
        </div>
      </div>
      
      <div class="form-row">
        <div class="form-group">
          <label>发货人 *</label>
          <input 
            type="text" 
            v-model="form.sender" 
            placeholder="发货人姓名"
            required
          />
        </div>
        
        <div class="form-group">
          <label>收货人 *</label>
          <input 
            type="text" 
            v-model="form.receiver" 
            placeholder="收货人姓名"
            required
          />
        </div>
      </div>
      
      <div class="form-group">
        <label>发货地址 *</label>
        <input 
          type="text" 
          v-model="form.senderAddress" 
          placeholder="详细地址"
          required
        />
      </div>
      
      <div class="form-group">
        <label>收货地址 *</label>
        <input 
          type="text" 
          v-model="form.receiverAddress" 
          placeholder="详细地址"
          required
        />
      </div>
      
      <div class="form-group">
        <label>当前位置</label>
        <input 
          type="text" 
          v-model="form.currentLocation" 
          placeholder="当前位置"
        />
      </div>
      
      <button type="submit" class="btn-submit">创建运单</button>
    </form>
  </div>
</template>

<style scoped>
.tracker-card {
  background: white;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.card-title {
  margin: 0 0 24px;
  font-size: 1.5em;
  color: #333;
  border-bottom: 2px solid #667eea;
  padding-bottom: 12px;
}

.tracker-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-group label {
  font-weight: 600;
  color: #555;
  font-size: 0.9em;
}

.form-group input,
.form-group select {
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 14px;
  transition: border-color 0.3s;
}

.form-group input:focus,
.form-group select:focus {
  outline: none;
  border-color: #667eea;
}

.tracking-input {
  display: flex;
  gap: 10px;
}

.tracking-input input {
  flex: 1;
}

.btn-generate {
  padding: 10px 16px;
  background: #f0f0f0;
  border: 1px solid #ddd;
  border-radius: 6px;
  cursor: pointer;
  font-size: 13px;
  transition: all 0.3s;
}

.btn-generate:hover {
  background: #e0e0e0;
}

.btn-submit {
  padding: 12px 24px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.3s;
}

.btn-submit:hover {
  transform: translateY(-2px);
}

@media (max-width: 768px) {
  .form-row {
    grid-template-columns: 1fr;
  }
}
</style>

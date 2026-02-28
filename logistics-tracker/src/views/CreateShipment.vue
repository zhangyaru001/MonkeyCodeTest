<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useShipmentStore } from '../stores/shipment'
import { Document, Van, CircleCheck, ArrowLeft, Location, User } from '@element-plus/icons-vue'

const router = useRouter()
const shipmentStore = useShipmentStore()

const formRef = ref(null)
const form = ref({
  trackingNumber: '',
  sender: '',
  receiver: '',
  senderAddress: '',
  receiverAddress: '',
  currentLocation: '',
  status: '已接单'
})

const rules = {
  trackingNumber: [{ required: true, message: '请输入运单号', trigger: 'blur' }],
  sender: [{ required: true, message: '请输入发货人姓名', trigger: 'blur' }],
  receiver: [{ required: true, message: '请输入收货人姓名', trigger: 'blur' }],
  senderAddress: [{ required: true, message: '请输入发货地址', trigger: 'blur' }],
  receiverAddress: [{ required: true, message: '请输入收货地址', trigger: 'blur' }]
}

const statuses = [
  { value: '已接单', label: '已接单', icon: Document },
  { value: '运输中', label: '运输中', icon: Van },
  { value: '派送中', label: '派送中', icon: Van },
  { value: '已签收', label: '已签收', icon: CircleCheck }
]

const generateTrackingNumber = () => {
  const date = new Date()
  const dateStr = date.toISOString().slice(0, 10).replace(/-/g, '')
  const random = Math.floor(Math.random() * 9999).toString().padStart(4, '0')
  form.value.trackingNumber = `LT${dateStr}${random}`
}

const resetForm = () => {
  formRef.value?.resetFields()
}

const handleSubmit = () => {
  formRef.value?.validate((valid) => {
    if (valid) {
      const shipment = {
        ...form.value,
        estimatedDelivery: new Date(Date.now() + 86400000 * 3).toISOString()
      }

      shipmentStore.addShipment(shipment)
      
      ElMessage({
        message: '运单创建成功！',
        type: 'success',
        duration: 2000
      })
      
      setTimeout(() => {
        resetForm()
        router.push('/list')
      }, 1500)
    }
  })
}

const goBack = () => {
  router.push('/list')
}
</script>

<template>
  <div class="create-page">
    <div class="container">
      <el-page-header @back="goBack" title="返回列表" class="page-header">
        <template #content>
          <div class="page-header-content">
            <span class="page-title">创建新运单</span>
          </div>
        </template>
      </el-page-header>

      <el-card class="form-card" shadow="hover">
        <el-form
          ref="formRef"
          :model="form"
          :rules="rules"
          label-width="120px"
          label-position="top"
        >
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="运单号" prop="trackingNumber">
                <el-input
                  v-model="form.trackingNumber"
                  placeholder="请输入运单号或自动生成"
                >
                  <template #append>
                    <el-button @click="generateTrackingNumber" :icon="Document">
                      自动生成
                    </el-button>
                  </template>
                </el-input>
              </el-form-item>
            </el-col>

            <el-col :span="12">
              <el-form-item label="当前状态" prop="status">
                <el-select v-model="form.status" placeholder="请选择状态" style="width: 100%">
                  <el-option
                    v-for="item in statuses"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  >
                    <div style="display: flex; align-items: center; gap: 8px">
                      <el-icon><component :is="item.icon" /></el-icon>
                      <span>{{ item.label }}</span>
                    </div>
                  </el-option>
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>

          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="发货人" prop="sender">
                <el-input
                  v-model="form.sender"
                  placeholder="请输入发货人姓名"
                  clearable
                >
                  <template #prefix>
                    <el-icon><User /></el-icon>
                  </template>
                </el-input>
              </el-form-item>
            </el-col>

            <el-col :span="12">
              <el-form-item label="收货人" prop="receiver">
                <el-input
                  v-model="form.receiver"
                  placeholder="请输入收货人姓名"
                  clearable
                >
                  <template #prefix>
                    <el-icon><User /></el-icon>
                  </template>
                </el-input>
              </el-form-item>
            </el-col>
          </el-row>

          <el-form-item label="发货地址" prop="senderAddress">
            <el-input
              v-model="form.senderAddress"
              type="textarea"
              :rows="2"
              placeholder="请输入发货详细地址"
            />
          </el-form-item>

          <el-form-item label="收货地址" prop="receiverAddress">
            <el-input
              v-model="form.receiverAddress"
              type="textarea"
              :rows="2"
              placeholder="请输入收货详细地址"
            />
          </el-form-item>

          <el-form-item label="当前位置">
            <el-input
              v-model="form.currentLocation"
              placeholder="请输入当前位置"
              clearable
            >
              <template #prefix>
                <el-icon><Location /></el-icon>
              </template>
            </el-input>
          </el-form-item>

          <el-form-item>
            <el-button
              type="primary"
              size="large"
              @click="handleSubmit"
              :icon="Document"
              style="width: 200px"
            >
              创建运单
            </el-button>
            <el-button
              size="large"
              @click="resetForm"
              :icon="ArrowLeft"
              style="margin-left: 16px"
            >
              重置表单
            </el-button>
          </el-form-item>
        </el-form>
      </el-card>
    </div>
  </div>
</template>

<style scoped>
.create-page {
  min-height: calc(100vh - 70px);
  padding: 40px 20px;
}

.container {
  max-width: 1000px;
  margin: 0 auto;
}

.page-header {
  margin-bottom: 32px;
}

.page-header-content {
  display: flex;
  align-items: center;
  gap: 12px;
}

.page-title {
  font-size: 24px;
  font-weight: 600;
  color: #333;
}

.form-card {
  border-radius: 12px;
}

:deep(.el-form-item__label) {
  font-weight: 600;
  color: #555;
}

:deep(.el-input__wrapper) {
  border-radius: 6px;
}

:deep(.el-textarea__inner) {
  border-radius: 6px;
}

:deep(.el-button) {
  border-radius: 6px;
}
</style>

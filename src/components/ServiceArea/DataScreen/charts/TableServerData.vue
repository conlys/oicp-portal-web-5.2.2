<template>
  <div class="service-table-container">
    <!-- 使用 div 模拟表格 -->
    <div class="table-wrapper">
      <div class="table-header">
        <div class="table-cell">服务区</div>
        <div class="table-cell">影响范围</div>
        <div class="table-cell">预计开始时间</div>
        <div class="table-cell">预计结束时间</div>
      </div>
      <div class="table-body">
        <div v-for="(item, index) in tableData" :key="index" class="table-row" :class="{ 'highlight': item.highlight }">
          <div class="table-cell">{{ item.serviceArea }}</div>
          <div class="table-cell">{{ item.scope }}</div>
          <div class="table-cell">{{ item.startTime }}</div>
          <div class="table-cell">{{ item.endTime }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

// 当前激活的标签页
const activeTab = ref<'construction' | 'weather'>('construction')

// 表格数据
const tableData = ref([
  {
    serviceArea: '太原服务区',
    scope: '部分区域',
    startTime: '2025-11-13 08:00',
    endTime: '2025-11-13 12:00',
    highlight: false
  },
  {
    serviceArea: '石家庄服务区',
    scope: '部分区域',
    startTime: '2025-11-13 08:00',
    endTime: '2025-11-13 12:00',
    highlight: true
  },
  {
    serviceArea: '太原服务区',
    scope: '部分区域',
    startTime: '2025-11-13 08:00',
    endTime: '2025-11-13 12:00',
    highlight: false
  },
  {
    serviceArea: '石家庄服务区',
    scope: '部分区域',
    startTime: '2025-11-13 08:00',
    endTime: '2025-11-13 12:00',
    highlight: true
  },
  {
    serviceArea: '太原服务区',
    scope: '部分区域',
    startTime: '2025-11-13 08:00',
    endTime: '2025-11-13 12:00',
    highlight: false
  }
])
</script>

<style scoped>
.service-table-container {
  width: 100%;
  background-color: #001f4d;
  color: white;
}



.table-wrapper {
  overflow-x: auto;
  max-width: 100%;
}

.table-header,
.table-row {
  display: flex;

}

.table-header {
  background-color: #224984;
  font-weight: bold;
}

.table-cell {
  padding: 12px 15px;
  text-align: left;
  flex: 1;
  min-width: 120px;
}

.table-row {
  font-size: 12px;
}

.table-row.highlight {
 /* background-color: #0059c2;*/
  border: 1px solid #0393e1;
  box-shadow: inset 0 0 50px rgba(3, 147, 225, 0.6);
  /* 可以添加背景色或其他样式 */
  background: rgba(13, 20, 53, 0.8);
  opacity: 0.7;
}
</style>

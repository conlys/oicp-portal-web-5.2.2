<!--
 * @Author: gaoke
 * @Date: 2026-01-09 15:38:09
 * @LastEditors: gaoke
 * @LastEditTime: 2026-01-09 15:50:38
 * @Description: 人流量峰值时段平均停留时间
-->
<template>
  <div class="dual-stat-card">
    <!-- 左侧卡片 -->
    <div class="stat-item left">
      <div class="title">{{ leftTitle }}</div>
      <div class="value" :style="{ color: leftColor }">{{ leftValue }}</div>
      <div class="sub-value">{{ leftSubValue }}</div>
    </div>

    <!-- 右侧卡片 -->
    <div class="stat-item right">
      <div class="title">{{ rightTitle }}</div>
      <div class="value" :style="{ color: rightColor }">{{ rightValue }}</div>
      <div class="sub-value">{{ rightSubValue }}</div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';

export default defineComponent({
  name: 'DualStatCard',
  props: {
    leftTitle: {
      type: String,
      required: true,
    },
    leftValue: {
      type: String,
      required: true,
    },
    leftSubValue: {
      type: String,
      required: true,
    },
    leftColor: {
      type: String,
      default: '#ff9800', // 橙色
    },
    rightTitle: {
      type: String,
      required: true,
    },
    rightValue: {
      type: String,
      required: true,
    },
    rightSubValue: {
      type: String,
      required: true,
    },
    rightColor: {
      type: String,
      default: '#1890ff', // 蓝色
    },
  },
});
</script>

<style scoped>
.dual-stat-card {
  display: flex;
  gap: 12px;
  width: 100%;
}

.stat-item {
  flex: 1;
  padding: 16px;
  background-color: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  text-align: center;
  font-size: 14px;
}

.title {
  color: #666;
  margin-bottom: 18px;
  font-size: 14px;
}

.value {
  font-size: 24px;
  font-weight: bold;
  margin: 28px 0;
}

.sub-value {
  font-size: 12px;
  color: #999;
}
</style>
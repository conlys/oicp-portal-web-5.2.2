
<!--
 * @Author: gaoke
 * @Date: 2026-01-09 14:38:09
 * @LastEditors: gaoke
 * @LastEditTime: 2026-01-09 14:50:38
 * @Description: 实时车流量 
 * @title: 标题 
 * @formattedValue: 数量 
 * @changeRate: 车流环比昨日比 
-->
<template>
  <div class="traffic-card">
    <div class="title">{{ title }}</div>
    <div class="value" :style="{ color: color }">{{ formattedValue }}</div>
    <div class="change" :class="{ up: changeRate >= 0, down: changeRate < 0 }">
      <span v-if="changeRate >= 0">↑</span>
      <span v-else>↓</span>
      {{ changeRate > 0 ? '+' : '' }}{{ changeRate }}%
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, computed } from 'vue';

export default defineComponent({
  name: 'RealTimeTrafficCard',
  props: {
    title: {
      type: String,
      required: true,
    },
    value: {
      type: Number,
      required: true,
    },
    changeRate: {
      type: Number,
      default: 0,
    },
    unit: {
      type: String,
      default: '',
    },
    color: {
      type: String,
      default: '#1890ff', // 蓝色
    },
    changeColor: {
      type: String,
      default: '#4caf50', // 绿色
    },
  },
  setup(props) {
    // 格式化数值，添加千分位
    const formattedValue = computed(() => {
      return props.value.toLocaleString('zh-CN');
    });

    return {
      formattedValue,
    };
  },
});
</script>

<style scoped>
.traffic-card {
  width: 100%;
  padding: 24px;
  background-color: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  text-align: center;
  font-size: 14px;
}

.title {
  color: #666;
  margin-bottom: 12px;
  font-size: 16px;
}

.value {
  font-size: 32px;
  font-weight: bold;
  margin: 8px 0;
}

.change {
  font-size: 14px;
  margin-top: 4px;
  color: var(--change-color, #4caf50);
  font-weight: 700;
}

.change.up {
  color: var(--change-color, #4caf50);
}

.change.down {
  color: var(--change-color, #f44336);
}
</style>
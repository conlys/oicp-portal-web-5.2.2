<!--
 * @Author: gaoke
 * @Date: 2026-01-09 14:38:09
 * @LastEditors: gaoke
 * @LastEditTime: 2026-01-09 14:50:38
 * @Description: 任务延期率 
-->
<template>
  <div class="delay-rate-card">
    <!-- 左侧：延期率 -->
    <div class="item left">
      <div class="label">任务延期率</div>
      <div class="value" :style="{ color: color }">{{ delayRate }}%</div>
      <div class="sub-value">{{ delayedCount }}/{{ totalTasks }}</div>
    </div>

    <!-- 中间：延期一次 -->
    <div class="item center">
      <div class="label">任务延期一次数</div>
      <div class="value">{{ firstDelayCount }}</div>
      <div class="sub-value">占延期总数{{ firstDelayPercent }}%</div>
    </div>

    <!-- 右侧：延期二次 -->
    <div class="item right">
      <div class="label">任务延期二次数</div>
      <div class="value">{{ secondDelayCount }}</div>
      <div class="sub-value">占延期总数{{ secondDelayPercent }}%</div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, computed } from 'vue';

export default defineComponent({
  name: 'DelayRateCard',
  props: {
    delayRate: {
      type: Number,
      required: true,
    },
    totalTasks: {
      type: Number,
      required: true,
    },
    firstDelayCount: {
      type: Number,
      required: true,
    },
    secondDelayCount: {
      type: Number,
      required: true,
    },
    color: {
      type: String,
      default: '#ff9900', // 默认橙色/黄色
    },
  },
  setup(props) {
    const delayedCount = computed(() => {
      return props.firstDelayCount + props.secondDelayCount;
    });

    const firstDelayPercent = computed(() => {
      if (delayedCount.value === 0) return 0;
      return Math.round((props.firstDelayCount / delayedCount.value) * 100);
    });

    const secondDelayPercent = computed(() => {
      if (delayedCount.value === 0) return 0;
      return Math.round((props.secondDelayCount / delayedCount.value) * 100);
    });

    return {
      delayedCount,
      firstDelayPercent,
      secondDelayPercent,
    };
  },
});
</script>

<style scoped>
.delay-rate-card {
  display: flex;
  background-color: #0a0a1a;
  border-radius: 10px;
  padding: 20px;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.5);
  font-size: 14px;
  color: #fff;
}

.item {
  flex: 1;
  padding: 10px;
  text-align: center;
  border-right: 1px solid #222;
}

.item:last-child {
  border-right: none;
}

.label {
  font-size: 14px;
  margin-bottom: 6px;
  color: #ccc;
}

.value {
  font-size: 24px;
  font-weight: bold;
  margin: 4px 0;
}

.sub-value {
  font-size: 12px;
  color: #999;
}
</style>
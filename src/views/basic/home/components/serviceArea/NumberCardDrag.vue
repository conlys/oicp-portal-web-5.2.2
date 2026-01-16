<template>
  <div class="number-card flex-col">
    <!-- :style="{ backgroundColor: bgColor }" -->
    <div class="card-header">
      <span class="title">{{ title }}</span>
    </div>
    <div class="card-body flex-1 flex-col justify-center mb-20px">
      <div class="value">{{ value }}</div>
      <div class="trend flex justify-center">
        <span :class="['arrow', trendType]"> {{ trendArrow }}</span>
        <span class="percent">{{ trendPercent }} {{ trendText }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { computed } from 'vue';

  interface NumberCardProps {
    title: string;
    value: number | string;
    trend?: number; // 正数表示上升，负数表示下降
    trendText?: string; // 如"较上周",
    bgColor?: string;
  }

  const props = defineProps<NumberCardProps>();

  // 计算趋势类型和箭头
  const trendType = computed(() => {
    if (props.trend === undefined) return '';
    return props.trend >= 0 ? 'up' : 'down';
  });

  const trendArrow = computed(() => {
    if (props.trend === undefined) return '';
    return props.trend >= 0 ? '↑' : '↓';
  });

  const trendPercent = computed(() => {
    if (props.trend === undefined) return '';
    return Math.abs(props.trend).toFixed(0);
  });
</script>

<style scoped lang="less">
  @import '@/design/serviceArea/public.less';
  .number-card {
    width: 100%;
    height: 100%;
    padding: 16px;
    border-radius: 8px;
    transition: all 0.3s ease;

    // &:hover {
    //   transform: translateY(-2px);
    //   box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    // }

    .card-header {
      margin-bottom: 10px;
      font-size: 14px;
      color: #666;
      font-weight: 500;
      span {
        display: block;
        width: 100%;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
    }

    .card-body {
      .value {
        font-size: 44px;
        font-weight: 700;
        text-align: center;
        color: #333;
        margin-bottom: 40px;
      }

      .trend {
        font-size: 16px;

        .arrow {
          &.up {
            color: #52c41a;
            margin-right: 4px;
          }

          &.down {
            color: #f5222d;
            margin-right: 4px;
          }
        }

        .percent {
          color: #666;
        }
      }
    }
  }
</style>

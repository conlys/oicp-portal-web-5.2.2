<!--
 * @Author: gaoke
 * @Date: 2026-01-09 14:38:09
 * @LastEditors: gaoke
 * @LastEditTime: 2026-01-09 14:50:38
 * @Description: 事件任务看板
-->
<template>
  <div class="progress-chart">
    <div class="title">{{ title }}</div>
    <div class="value" :style="{ color: color }">{{ completed }}</div>
    <div class="rate">完成率: {{ rate }}%</div>
    <!-- <div ref="chartRef" class="chart-container"></div> -->
    <a-progress :percent="50" status="active" :stroke-color="{
      '0%': '#108ee9',
      '100%': '#87d068',
    }" />
  </div>
</template>

<script lang="ts">
import { defineComponent, onMounted, ref, watch, computed } from 'vue';
import * as echarts from 'echarts';

export default defineComponent({
  name: 'ProgressChart',
  props: {
    title: {
      type: String,
      required: true,
    },
    completed: {
      type: Number,
      required: true,
    },
    total: {
      type: Number,
      required: true,
    },
    color: {
      type: String,
      default: '#00ff00',
    },
  },
  setup(props) {
    const chartRef = ref<HTMLDivElement | null>(null);
    let chartInstance: echarts.ECharts | null = null;

    const rate = computed(() => {
      return Math.round((props.completed / props.total) * 100);
    });

    // 初始化 ECharts 图表
    const initChart = () => {
      if (!chartRef.value) return;
      if (chartInstance) {
        chartInstance.dispose();
      }

      chartInstance = echarts.init(chartRef.value);

      const option = {
        tooltip: {
          show: false,
        },
        series: [
          {
            type: 'gauge',
            startAngle: 0,
            endAngle: 180,
            axisLine: {
              lineStyle: {
                width: 10,
                color: [
                  [0.2, '#666'],
                  [0.8, '#666'],
                  [1, props.color],
                ],
                opacity: 1,
              },
            },
            splitLine: {
              show: false,
            },
            axisLabel: {
              show: false,
            },
            pointer: {
              show: false,
            },
            detail: {
              show: false,
            },
            data: [
              {
                value: rate.value,
                name: '',
              },
            ],
          },
        ],
      };

      chartInstance.setOption(option);
    };

    // 监听数据变化，重新渲染
    watch(
      () => [props.completed, props.total, props.color],
      () => {
        initChart();
      },
      { immediate: true }
    );

    onMounted(() => {
      initChart();
    });

    return {
      chartRef,
      rate,
    };
  },
});
</script>

<style scoped>
.progress-chart {
  width: 100%;
  padding: 20px;
  /* background-color: #0a0a1a; */
  border-radius: 10px;
  color: white;
  text-align: center;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.5);
}

.title {
  font-size: 16px;
  margin-bottom: 8px;
}

.value {
  font-size: 36px;
  font-weight: bold;
  margin: 8px 0;
}

.rate {
  font-size: 16px;
  margin-bottom: 16px;
}

.chart-container {
  width: 100%;
  height: 30px;
  background-color: transparent;
  position: relative;
  overflow: hidden;
}

/* 使用 ECharts 的自定义样式 */
.chart-container >>> .ec-gauge {
  width: 100%;
  height: 100%;
}
</style>
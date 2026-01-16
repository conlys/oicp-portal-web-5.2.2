<!--
 * @Author: gaoke
 * @Date: 2026-01-09 14:55:09
 * @LastEditors: gaoke
 * @LastEditTime: 2026-01-09 15:50:38
 * @Description: 服务区各状态占比
-->
<template>
  <div class="ring-chart-container">
    <!-- ECharts 图表 -->
    <div ref="chartRef" class="ring-chart"></div>

    <!-- 自定义图例 -->
    <div class="custom-legend">
      <div v-for="(item, index) in data" :key="index" class="legend-item">
        <span class="legend-color" :style="{ backgroundColor: item.color }"></span>
        <span class="legend-text">{{ item.name }} ({{ item.value }}%)</span>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, onMounted, ref, watch } from 'vue';
import * as echarts from 'echarts';

export default defineComponent({
  name: 'StatusRingChart',
  props: {
    data: {
      type: Array as () => Array<{
        name: string;
        value: number;
        color?: string;
      }>,
      required: true,
    },
    innerRadius: {
      type: String,
      default: '60%',
    },
    outerRadius: {
      type: String,
      default: '80%',
    },
  },
  setup(props) {
    const chartRef = ref<HTMLDivElement | null>(null);
    let chartInstance: echarts.ECharts | null = null;

    // 初始化图表
    const initChart = () => {
      if (!chartRef.value) return;
      if (chartInstance) {
        chartInstance.dispose();
      }

      chartInstance = echarts.init(chartRef.value);

      const option = {
        tooltip: {
          trigger: 'item',
          formatter: '{a} <br/>{b}: {c} ({d}%)',
        },
        series: [
          {
            type: 'pie',
            radius: [props.innerRadius, props.outerRadius],
            center: ['50%', '50%'],
            avoidLabelOverlap: false,
            label: {
              show: false,
            },
            labelLine: {
              show: false,
            },
            itemStyle: {
              borderRadius: 10,
            },
            data: props.data.map(item => ({
              name: item.name,
              value: item.value,
              itemStyle: {
                color: item.color || '#ccc',
              },
            })),
            emphasis: {
              itemStyle: {
                shadowBlur: 10,
                shadowOffsetX: 0,
                shadowColor: 'rgba(0, 0, 0, 0.5)',
              },
            },
          },
        ],
      };

      chartInstance.setOption(option);
    };

    // 监听数据变化
    watch(
      () => props.data,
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
    };
  },
});
</script>

<style scoped>
.ring-chart-container {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.ring-chart {
  width: 100%;
  height: 300px;
  /* background-color: #0a0a1a; */
}

.custom-legend {
  margin-top: 16px;
  display: flex;
  gap: 16px;
  font-size: 12px;
  color: #fff;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 4px;
}

.legend-color {
  width: 12px;
  height: 12px;
  border-radius: 2px;
}
</style>
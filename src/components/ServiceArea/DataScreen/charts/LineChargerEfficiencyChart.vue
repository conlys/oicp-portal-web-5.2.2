<!--
 * @Author: gaoke
 * @Date: 2026-01-09 17:38:09
 * @LastEditors: gaoke
 * @LastEditTime: 2026-01-09 17:50:38
 * @Description: 充电桩使用效率 
-->


<template>
  <div class="charger-efficiency-chart" ref="chartRef"></div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch, nextTick, onUnmounted } from 'vue';
import * as echarts from 'echarts';
import type { ECharts } from 'echarts';

// Props定义：支持传入数据和标题
const props = defineProps<{
  title: string; // 图表标题（如“充电桩使用效率”）
  data: Array<{ x: number; y: number }>; // 数据：x轴坐标、y轴效率(%)
}>();

const chartRef = ref<HTMLDivElement | null>(null);
let chartInstance: ECharts | null = null;

// 初始化ECharts实例
const initChart = () => {
  if (!chartRef.value) return;
  
  // 销毁已有实例（避免重复渲染）
  if (chartInstance) {
    chartInstance.dispose();
  }

  chartInstance = echarts.init(chartRef.value);
  
  // 配置项
  const option = {
    title: {
      text: props.title,
      textStyle: { color: '#fff', fontSize: 16 },
      left: '10px',
      top: '10px'
    },
    tooltip: {
      trigger: 'item',
      backgroundColor: 'rgba(0, 0, 0, 0.7)',
      borderColor: '#4080ff',
      borderWidth: 1,
      textStyle: { color: '#fff' },
      formatter: (params: any) => {
        return `
          <div>${params.seriesName}</div>
          <div>${params.value[1].toFixed(2)}%</div>
          <div>x: ${params.value[0]}</div>
        `;
      }
    },
    grid: {
      left: '30px',
      right: '30px',
      bottom: '30px',
      top: '50px',
      containLabel: true
    },
    xAxis: {
      type: 'value',
      axisLine: { lineStyle: { color: 'rgba(255,255,255,0.3)' } },
      axisLabel: { color: 'rgba(255,255,255,0.7)' },
      splitLine: { lineStyle: { color: 'rgba(255,255,255,0.1)' } }
    },
    yAxis: {
      type: 'value',
      min: 0,
      max: 100,
      axisLine: { lineStyle: { color: 'rgba(255,255,255,0.3)' } },
      axisLabel: { 
        color: 'rgba(255,255,255,0.7)',
        formatter: '{value}%' // y轴显示百分比
      },
      splitLine: { lineStyle: { color: 'rgba(255,255,255,0.1)' } }
    },
    series: [
      {
        name: '充电桩使用效率',
        type: 'line',
        symbol: 'circle', // 散点形状
        symbolSize: 8, // 散点大小
        lineStyle: {
          color: 'rgba(64, 128, 255, 0.6)',
          width: 2
        },
        itemStyle: {
          color: '#4080ff' // 散点颜色
        },
        emphasis: {
          itemStyle: {
            color: '#fff',
            borderColor: '#4080ff',
            borderWidth: 2
          }
        },
        data: props.data.map(item => [item.x, item.y]) // 转换为ECharts所需的[x,y]格式
      }
    ],
    backgroundColor: '#14142b' // 深色背景
  };

  chartInstance.setOption(option);
};

// 监听窗口 resize，自适应图表
const resizeChart = () => {
  chartInstance?.resize();
};

// 初始化与监听
onMounted(() => {
  initChart();
  window.addEventListener('resize', resizeChart);
});

// 监听数据变化，重新渲染图表
watch([() => props.data, () => props.title], () => {
  nextTick(() => initChart());
});

// 组件卸载时销毁实例
onUnmounted(() => {
  window.removeEventListener('resize', resizeChart);
  chartInstance?.dispose();
});
</script>

<style scoped>
.charger-efficiency-chart {
  width: 100%;
  height: 300px; /* 可根据父容器调整高度 */
  border-radius: 8px;
  box-shadow: 0 0 8px rgba(0, 0, 0, 0.2);
}
</style>
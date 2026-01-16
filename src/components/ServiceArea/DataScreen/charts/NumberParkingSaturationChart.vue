<!--
 * @Author: gaoke
 * @Date: 2026-01-12 16:08:09
 * @LastEditors: gaoke
 * @LastEditTime: 2026-01-12 16:50:38
 * @Description: 分车型停车位饱和度
-->

<template>
  <div class="parking-saturation">
    <!-- 标题 -->
    <div class="title">
      <span class="icon">P</span> 停车位饱和度分析
    </div>
    
    <!-- 图表容器：环形图（上） + 热力图（下） -->
    <div class="chart-wrapper">
      <!-- 环形图容器【移除了独立的图例容器】 -->
      <div class="top-section">
        <div class="ring-chart" ref="ringChartRef"></div>
      </div>
      
      <!-- 热力图（下） -->
      <div class="heatmap-chart" ref="heatmapChartRef"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch, PropType, onUnmounted } from 'vue';
import * as echarts from 'echarts';
import type { ECharts, EChartsOption } from 'echarts';

// Props定义（完全不变）
const props = defineProps({
  ringData: {
    type: Array as PropType<{ name: string; value: number; color: string }[]>,
    default: () => [
      { name: '小车车位', value: 92, color: '#1890ff' },
      { name: '大车车位', value: 75, color: '#40a9ff' },
      { name: '危险品车位', value: 60, color: '#f5222d' },
      { name: '无障碍车位', value: 45, color: '#fa8c16' },
      { name: '充电车位', value: 80, color: '#52c41a' }
    ]
  },
  heatmapData: {
    type: Array as PropType<{ name: string; values: number[] }[]>,
    default: () => [
      { name: '充电车位', values: [80, 85, 90, 75, 82, 88, 92, 95] },
      { name: '无障碍车位', values: [45, 40, 35, 50, 48, 42, 46, 44] },
      { name: '危险品车位', values: [60, 62, 58, 65, 63, 59, 61, 64] },
      { name: '大车车位', values: [75, 78, 72, 76, 74, 79, 77, 73] },
      { name: '小车车位', values: [92, 90, 95, 88, 93, 91, 94, 96] }
    ]
  },
  timeAxis: {
    type: Array as PropType<string[]>,
    default: () => ['0-2', '2-4', '4-6', '6-8', '8-10', '10-12', '12-16', '16-24']
  },
  size: {
    type: Object,
    default: () => ({ width: '100%', height: '500px' })
  }
});

// 图表实例【删除了legendChart、legendRef 所有相关】
const ringChartRef = ref<HTMLElement | null>(null);
const heatmapChartRef = ref<HTMLElement | null>(null);
let ringChart: ECharts | null = null;
let heatmapChart: ECharts | null = null;

// 初始化环形图（完全不变）
const initRingChart = () => {
  if (!ringChartRef.value) return;
  if (ringChart) echarts.dispose(ringChart);
  ringChart = echarts.init(ringChartRef.value);
  renderRingChart();
};

// ✅ 核心修改：渲染环形图，【内置原生图例配置】，图例显示在饼图右侧
const renderRingChart = () => {
  if (!ringChart) return;

  const option: EChartsOption = {
    backgroundColor: 'transparent',
    // ========== 新增：饼图内置右侧图例【百分百显示，核心修复】 ==========
    legend: {
      orient: 'vertical',       // 图例垂直排列
      right: '10%',             // 图例靠右显示（饼图右侧）
      top: 'center',            // 图例垂直居中
      textStyle: { 
        color: '#ffffff',       // 图例文字白色，适配深色背景
        fontSize: 14,
        lineHeight: 26
      },
      itemWidth: 16,            // 图例方块宽度
      itemHeight: 16,           // 图例方块高度
      itemGap: 10,              // 图例项间距
      data: props.ringData.map(item => ({
        name: item.name,
        icon: 'rect',
        itemStyle: { 
          color: item.color,    // 图例颜色和饼图完全一致
          borderRadius: 2
        }
      }))
    },
    // ========== 原有tooltip配置不变 ==========
    tooltip: {
      trigger: 'item',
      formatter: (params: any) => `饱和度\n${params.name}: ${params.value}%`,
      backgroundColor: '#fff',
      textStyle: { color: '#333' },
      borderWidth: 0,
      padding: 8
    },
    series: [
      {
        type: 'pie',
        radius: ['50%', '70%'],
        center: ['30%', '50%'], // ✅ 微调饼图位置：向左移，给右侧图例留出空间
        label: {
          show: false,
          position: 'center',
          formatter: '{b}',
          fontSize: 20,
          color: '#fff',
          fontWeight: 'bold'
        },
        labelLine: { show: false },
        data: props.ringData.map(item => ({
          name: item.name,
          value: item.value,
          itemStyle: { color: item.color, borderWidth: 2, borderColor: '#1e1e2d' }
        }))
      }
    ]
  };
  ringChart.setOption(option);
};

// 初始化热力图（完全不变）
const initHeatmapChart = () => {
  if (!heatmapChartRef.value) return;
  if (heatmapChart) echarts.dispose(heatmapChart);
  heatmapChart = echarts.init(heatmapChartRef.value);
  renderHeatmapChart();
};

// 渲染热力图（完全不变）
const renderHeatmapChart = () => {
  if (!heatmapChart) return;

  const option: EChartsOption = {
    backgroundColor: 'transparent',
    tooltip: {
      formatter: '{b}\n{a}: {c}%',
      backgroundColor: '#fff',
      textStyle: { color: '#333' }
    },
    grid: {
      left: '5%',
      right: '5%',
      bottom: '10%',
      top: '15%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: props.timeAxis,
      axisLabel: { color: '#ccc', fontSize: 12 },
      axisLine: { lineStyle: { color: '#444' } },
      splitLine: { show: false }
    },
    yAxis: {
      type: 'category',
      data: props.heatmapData.map(item => item.name),
      axisLabel: { color: '#ccc', fontSize: 12 },
      axisLine: { lineStyle: { color: '#444' } },
      splitLine: { show: false }
    },
    visualMap: {
      min: 0,
      max: 100,
      calculable: true,
      orient: 'horizontal',
      left: 'center',
      bottom: '2%',
      inRange: { color: ['#e0f7ff', '#1890ff'] },
      textStyle: { color: '#ccc' },
      borderColor: '#666'
    },
    series: [
      {
        name: '饱和度',
        type: 'heatmap',
        data: props.heatmapData.flatMap((item, yIdx) =>
          item.values.map((val, xIdx) => [xIdx, yIdx, val])
        ),
        itemStyle: { borderWidth: 1, borderColor: '#1e1e2d' }
      }
    ]
  };
  heatmapChart.setOption(option);
};

// 初始化所有图表（删除了initLegend()）
const initCharts = () => {
  initRingChart();
  initHeatmapChart();
};

// 监听数据变化（删除了renderLegend()）
watch([() => props.ringData, () => props.heatmapData], () => {
  renderRingChart();
  renderHeatmapChart();
});

// 自适应窗口（删除了legendChart?.resize()）
const handleResize = () => {
  ringChart?.resize();
  heatmapChart?.resize();
};

// 组件生命周期（完全不变）
onMounted(() => {
  initCharts();
  window.addEventListener('resize', handleResize);
});

onUnmounted(() => {
  window.removeEventListener('resize', handleResize);
  [ringChart, heatmapChart].forEach(chart => {
    if (chart) echarts.dispose(chart);
  });
});
</script>

<style scoped>
.parking-saturation {
  width: v-bind('size.width');
  height: v-bind('size.height');
  background: #1e1e2d;
  border: 1px solid #333;
  border-radius: 8px;
  padding: 16px;
  box-sizing: border-box;
}

.title {
  color: #fff;
  font-size: 18px;
  font-weight: bold;
	margin-bottom: 12px;
  display: flex;
  align-items: center;
}

.title .icon {
  display: inline-block;
  width: 24px;
	height: 24px;
  line-height: 24px;
  text-align: center;
  background: #1890ff;
  color: #fff;
	border-radius: 4px;
  margin-right: 8px;
}

.chart-wrapper {
  display: flex;
  flex-direction: column;
  height: calc(100% - 44px);
  gap: 16px;
}

/* ✅ 修复布局挤压问题：饼图区域高度足够，图例显示无压力 */
.top-section {
  height: 40%;
  min-height: 180px; /* 加高最小高度，保证饼图+图例都能显示 */
  padding: 0 10px;
}

.ring-chart {
  width: 100%;
  height: 100%;
}

/* 热力图区域（完全不变） */
.heatmap-chart {
  flex: 1;
  height: 60%;
  min-height: 200px;
}
</style>
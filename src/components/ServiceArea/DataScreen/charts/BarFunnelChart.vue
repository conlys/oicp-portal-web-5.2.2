<!--
 * @Author: gaoke
 * @Date: 2026-01-12 13:30:09
 * @LastEditors: gaoke
 * @LastEditTime: 2026-01-122 13:59:38
 * @Description: 进区转化链路
-->
<template>
  <div class="sandglass-funnel-chart">
    <!-- 标题 -->
    <div class="title">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M7 14L7 2M7 2L5 4M7 2L9 4M15 8H1M8 15V1" stroke="#fff" stroke-width="2" />
      </svg>
      <span>转化率漏斗分析</span>
    </div>

    <!-- 图表 -->
    <div ref="chartRef" class="chart"></div>

    <!-- 可拖拽控件（装饰用） -->
    <div class="corner-controls">
      <div class="corner top-left"></div>
      <div class="corner top-right"></div>
      <div class="corner bottom-left"></div>
      <div class="corner bottom-right"></div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, onMounted, ref, watch } from 'vue';
import * as echarts from 'echarts';

export default defineComponent({
  name: 'FunnelChart', // 更名更准确
  props: {
    data: {
      type: Array as () => Array<{
        name: string;
        value: number;
        percent?: number;
      }>,
      required: true,
    },
    // 可选：颜色数组
    colors: {
      type: Array as () => string[],
      default: () => ['#3254fe', '#6588ff', '#84a1ff', '#adc3ff', '#9B1AD9'],
    },
  },
  setup(props) {
    const chartRef = ref<HTMLDivElement | null>(null);
    let chartInstance: echarts.ECharts | null = null;

    const initChart = () => {
      if (!chartRef.value) return;
      if (chartInstance) {
        chartInstance.dispose();
      }

      chartInstance = echarts.init(chartRef.value);

      const option = {
        tooltip: {
          trigger: 'item',
          formatter: (params: any) => {
            const item = params.data;
            return `
              <div style="color:#fff;">
                <strong>${item.name}</strong><br/>
                数值: ${item.value}<br/>
                转化率: ${item.percent || '--'}%
              </div>
            `;
          },
          backgroundColor: '#1a1a2e',
          borderColor: '#409eff',
          borderRadius: 4,
          padding: [8, 12],
          textStyle: { color: '#fff' },
        },
        legend: { show: false },
        series: [
          {
            name: '转化漏斗',
            type: 'funnel',
            left: '15%',     // 左侧留白
            top: '10%',
            width: '70%',    // 宽度适中
            height: '80%',   // 高度占满
            sort: 'descending', // 从大到小（标准漏斗）
            gap: 2,
            label: {
              show: true,
              position: 'inside',
              fontSize: 14,
              fontWeight: 'bold',
              color: '#fff',
              formatter: '{b}\n{c}',
            },
            labelLine: {
              show: true,
              length: 10,
              lineStyle: {
                width: 1,
                color: '#aaa',
              },
            },
            itemStyle: {
              borderColor: '#fff',
              borderWidth: 1,
              opacity: 0.9,
            },
            emphasis: {
              label: {
                color: '#32F8A4',
                fontSize: 16,
              },
            },
            data: props.data.map((item, index) => ({
              ...item,
              itemStyle: {
                color: props.colors[index % props.colors.length],
              },
            })),
          },
        ],
      };

      chartInstance.setOption(option);
    };

    watch(
      () => props.data,
      () => initChart(),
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
.sandglass-funnel-chart {
  width: 100%;
  height: 300px;
  background-color: #0a0a1a;
  border-radius: 10px;
  overflow: hidden;
  position: relative;
  /* border: 1px solid #409eff; */
}

.title {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  color: #fff;
  font-size: 16px;
  background-color: rgba(0, 0, 0, 0.5);
  /* border-bottom: 1px solid #409eff; */
}

.chart {
  width: 100%;
  height: calc(100% - 40px); /* 减去标题高度 */
}

.corner-controls {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

/* .corner {
  position: absolute;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background-color: rgba(255, 255, 255, 0.2);
  border: 1px solid #409eff;
} */

.top-left { top: 0; left: 0; }
.top-right { top: 0; right: 0; }
.bottom-left { bottom: 0; left: 0; }
.bottom-right { bottom: 0; right: 0; }
</style>
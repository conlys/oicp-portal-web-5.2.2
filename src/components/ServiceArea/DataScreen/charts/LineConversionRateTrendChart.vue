<!--
 * @Author: gaoke
 * @Date: 2026-01-12 10:06:09
 * @LastEditors: gaoke
 * @LastEditTime: 2026-01-122 11:50:38
 * @Description: 进区转化率趋势
-->
<template>
  <div class="conversion-rate-trend-chart">
    <!-- 图表 -->
    <div ref="chartRef" class="chart"></div>

    <!-- 右下角按钮 -->
    <div class="action-buttons">
      <button @click="refreshData" class="btn-refresh">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M8 14C10.2091 14 12 12.2091 12 10C12 7.79086 10.2091 6 8 6C5.79086 6 4 7.79086 4 10C4 12.2091 5.79086 14 8 14Z" fill="#fff" />
          <path d="M8 10V12M8 8H8.01" stroke="#fff" stroke-width="2" stroke-linecap="round" />
        </svg>
      </button>
      <button @click="quickStats" class="btn-lightning">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M8 14L14 6L10 2L8 6L6 2L2 6L8 14Z" fill="#fff" />
        </svg>
      </button>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, onMounted, ref, watch } from 'vue';
import * as echarts from 'echarts';

export default defineComponent({
  name: 'ConversionRateTrendChart',
  props: {
    data: {
      type: Array as () => Array<{
        time: string; // 如 "8:00"
        value: number; // 百分比，如 65
      }>,
      required: true,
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
        title: {
          text: '进区转化率趋势',
          left: 'left',
          textStyle: {
            color: '#fff',
            fontSize: 16,
          },
        },
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'shadow',
          },
          formatter: (params: any) => {
            const point = params[0];
            return `
              <div style="color:#fff;">
                <div><strong>${point.value}%</strong></div>
                <div>进区转化率: ${point.value}%</div>
              </div>
            `;
          },
          backgroundColor: '#1a1a2e',
          borderColor: '#409eff',
          borderRadius: 4,
          padding: [8, 12],
          textStyle: {
            color: '#fff',
          },
        },
        legend: {
          show: false,
        },
        grid: {
          left: '10%',
          right: '10%',
          bottom: '10%',
          containLabel: true,
        },
        xAxis: {
          type: 'category',
          data: props.data.map(item => item.time),
          axisLabel: {
            color: '#ccc',
            formatter: '{value}',
          },
          axisLine: {
            lineStyle: {
              color: '#409eff',
            },
          },
          splitLine: {
            show: false,
          },
        },
        yAxis: {
          type: 'value',
          min: 0,
          max: 100,
          interval: 20,
          axisLabel: {
            color: '#ccc',
            formatter: '{value}%',
          },
          axisLine: {
            lineStyle: {
              color: '#409eff',
            },
          },
          splitLine: {
            lineStyle: {
              color: '#222',
              opacity: 0.2,
            },
          },
        },
        series: [
          {
            name: '进区转化率',
            type: 'line',
            data: props.data.map(item => item.value),
            smooth: true,
            lineStyle: {
              color: '#409eff',
              width: 2,
            },
            symbol: 'circle',
            symbolSize: 6,
            itemStyle: {
              color: '#409eff',
            },
            label: {
              show: true,
              position: 'top',
              formatter: '{c}',
              color: '#ffd700',
              fontWeight: 'bold',
              fontSize: 12,
            },
            emphasis: {
              focus: 'series',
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

    // 刷新数据
    const refreshData = () => {
      console.log('刷新数据');
      // 这里可以触发重新加载数据逻辑
    };

    // 快速统计
    const quickStats = () => {
      console.log('快速统计');
      // 这里可以触发快速统计逻辑
    };

    return {
      chartRef,
      refreshData,
      quickStats,
    };
  },
});
</script>

<style scoped>
.conversion-rate-trend-chart {
  width: 100%;
  height: 300px;
  background-color: #0a0a1a;
  border-radius: 10px;
  overflow: hidden;
  position: relative;
}

.chart {
  width: 100%;
  height: 100%;
}

.action-buttons {
  position: absolute;
  bottom: 10px;
  right: 10px;
  display: flex;
  gap: 8px;
}

.btn-refresh,
.btn-lightning {
  width: 32px;
  height: 32px;
  background-color: rgba(255, 255, 255, 0.1);
  border: 1px solid #409eff;
  border-radius: 4px;
  color: #fff;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
}

.btn-refresh:hover,
.btn-lightning:hover {
  background-color: rgba(255, 255, 255, 0.2);
}
</style>
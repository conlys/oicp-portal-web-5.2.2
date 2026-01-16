<!--
 * @Author: gaoke
 * @Date: 2026-01-09 15:55:09
 * @LastEditors: gaoke
 * @LastEditTime: 2026-01-09 16:50:38
 * @Description: 各区域车流量总数
-->
<template>
  <div class="vehicle-flow-card">
    <!-- 顶部总览 -->
    <div class="header">
      <div class="icon-wrapper">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M5 16H19M5 12H19M5 8H19" stroke="#fff" stroke-width="2" stroke-linecap="round" />
          <rect x="7" y="16" width="10" height="4" rx="2" fill="#fff" opacity="0.1" />
          <circle cx="8" cy="18" r="1" fill="#fff" />
          <circle cx="16" cy="18" r="1" fill="#fff" />
        </svg>
      </div>
      <div class="stat-item total">
        <div class="label">实时总车辆数</div>
        <div class="value">{{ totalVehicles }}万辆</div>
      </div>
      <div class="divider"></div>
      <div class="stat-item inbound">
        <div class="label">实时进京车辆数</div>
        <div class="value">{{ inboundCount }}万辆</div>
      </div>
      <div class="divider"></div>
      <div class="stat-item outbound">
        <div class="label">实时出京车辆数</div>
        <div class="value">{{ outboundCount }}万辆</div>
      </div>
    </div>

    <!-- 下方条形图 -->
    <div ref="chartRef" class="chart"></div>
  </div>
</template>

<script lang="ts">
import { defineComponent, onMounted, ref, watch } from 'vue';
import * as echarts from 'echarts';

export default defineComponent({
  name: 'VehicleFlowCard',
  props: {
    totalVehicles: {
      type: Number,
      required: true,
    },
    inboundCount: {
      type: Number,
      required: true,
    },
    outboundCount: {
      type: Number,
      required: true,
    },
    vehicleTypes: {
      type: Array as () => Array<{
        name: string;
        inbound: number;
        outbound: number;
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
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'shadow',
          },
        },
        legend: {
          show: true,
          data: [
            { name: '进京', icon: 'rect', itemStyle: { color: '#1890ff' } },
            { name: '出京', icon: 'rect', itemStyle: { color: '#f57c00' } },
          ],
          top: '10%',
          right: '10%',
          textStyle: {
            color: '#fff',
            fontSize: 12,
          },
        },
        grid: {
          left: '10%',
          right: '10%',
          bottom: '10%',
          containLabel: true,
        },
        xAxis: {
          type: 'value',
          axisLabel: {
            formatter: '{value}万辆',
          },
          splitLine: {
            show: false,
          },
          axisLine: {
            show: false,
          },
          axisTick: {
            show: false,
          },
        },
        yAxis: {
          type: 'category',
          data: props.vehicleTypes.map(item => item.name),
          axisLabel: {
            color: '#fff',
          },
          axisLine: {
            show: false,
          },
          axisTick: {
            show: false,
          },
        },
        series: [
          {
            name: '进京',
            type: 'bar',
            barWidth: '12px',
            barGap: '-100%',
            data: props.vehicleTypes.map(item => item.inbound),
            itemStyle: {
              color: '#1890ff',
            },
            label: {
              show: true,
              position: 'insideRight',
              formatter: '{c}万辆',
              color: '#fff',
            },
          },
          {
            name: '出京',
            type: 'bar',
            barWidth: '12px',
            barGap: '-100%',
            data: props.vehicleTypes.map(item => item.outbound),
            itemStyle: {
              color: '#f57c00',
            },
            label: {
              show: true,
              position: 'insideLeft',
              formatter: '{c}万辆',
              color: '#fff',
            },
          },
        ],
      };

      chartInstance.setOption(option);
    };

    // 监听数据变化
    watch(
      () => props.vehicleTypes,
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
.vehicle-flow-card {
  width: 100%;
  background-color: #15264e;
  border-radius: 10px;
  overflow: hidden;
}

.header {
  display: flex;
  align-items: center;
  padding: 16px;
  background-color: #15264e;
  color: #fff;
  font-size: 14px;
}

.icon-wrapper {
  margin-right: 12px;
  color: #1890ff;
}

.stat-item {
  flex: 1;
  text-align: center;
}

.stat-item .label {
  color: #ccc;
  margin-bottom: 4px;
}

.stat-item .value {
  font-size: 18px;
  font-weight: bold;
}

.divider {
  width: 1px;
  height: 24px;
  background-color: #222;
  margin: 0 12px;
}

.chart {
  width: 100%;
  height: 200px;
}
</style>
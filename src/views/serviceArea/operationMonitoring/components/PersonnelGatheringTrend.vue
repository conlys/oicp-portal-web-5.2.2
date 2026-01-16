<template>
  <div class="personnel-gathering-trend">
    <!-- 标题栏 -->
    <div class="personnel-gathering-trend__header">
      <TeamOutlined class="personnel-gathering-trend__icon" />
      <span class="personnel-gathering-trend__title">人员聚集趋势分析</span>
    </div>

    <!-- 内容区域 -->
    <div class="personnel-gathering-trend__content">
      <!-- 图表 -->
      <div class="personnel-gathering-trend__chart">
        <div ref="chartRef" class="chart-container"></div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref, onMounted, onUnmounted, watch } from 'vue';
  import * as echarts from 'echarts';
  import { TeamOutlined } from '@ant-design/icons-vue';
  import dayjs from 'dayjs';

  interface GatheringData {
    date: string;
    count: number;
  }

  interface Props {
    gatheringData?: GatheringData[];
    warningThreshold?: number;
  }

  const props = withDefaults(defineProps<Props>(), {
    gatheringData: () => {
      // 默认数据：5月14日到5月20日
      const dates = [];
      for (let i = 14; i <= 20; i++) {
        dates.push({
          date: `05-${i.toString().padStart(2, '0')}`,
          count: Math.floor(Math.random() * 10) + 1,
        });
      }
      return dates;
    },
    warningThreshold: 5,
  });

  const chartRef = ref<HTMLDivElement | null>(null);
  let chartInstance: echarts.ECharts | null = null;

  const handleResize = () => {
    chartInstance?.resize();
  };

  const initChart = () => {
    if (!chartRef.value) return;

    chartInstance = echarts.init(chartRef.value);

    const option = {
      tooltip: {
        trigger: 'axis',
        formatter: (params: any) => {
          const data = params[0];
          return `聚集事件次数: ${data.value}<br/>预警阈值: ${props.warningThreshold}`;
        },
      },
      grid: {
        left: '10%',
        right: '10%',
        bottom: '15%',
        top: '15%',
        containLabel: true,
      },
      xAxis: {
        type: 'category',
        data: props.gatheringData.map((item) => item.date),
        axisLabel: {
          color: '#666',
          fontSize: 12,
        },
        axisLine: {
          lineStyle: {
            color: '#e8e8e8',
          },
        },
        splitLine: {
          show: false,
        },
      },
      yAxis: {
        type: 'value',
        axisLabel: {
          color: '#666',
          fontSize: 12,
        },
        axisLine: {
          lineStyle: {
            color: '#e8e8e8',
          },
        },
        splitLine: {
          lineStyle: {
            color: '#f0f0f0',
            type: 'solid',
          },
        },
      },
      series: [
        // 预警阈值线
        {
          type: 'line',
          data: props.gatheringData.map(() => props.warningThreshold),
          lineStyle: {
            color: '#ff4d4f',
            type: 'dashed',
            width: 2,
          },
          symbol: 'none',
          silent: true,
          label: {
            show: true,
            position: 'right',
            formatter: `预警阈值: ${props.warningThreshold}`,
            color: '#ff4d4f',
            fontSize: 12,
          },
        },
        // 聚集事件数据
        {
          type: 'line',
          data: props.gatheringData.map((item) => item.count),
          smooth: true,
          symbol: 'circle',
          symbolSize: 6,
          lineStyle: {
            color: '#1890ff',
            width: 2,
          },
          itemStyle: {
            color: '#1890ff',
          },
          areaStyle: {
            color: {
              type: 'linear',
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [
                {
                  offset: 0,
                  color: 'rgba(24, 144, 255, 0.3)',
                },
                {
                  offset: 1,
                  color: 'rgba(24, 144, 255, 0.05)',
                },
              ],
            },
          },
        },
      ],
    };

    chartInstance.setOption(option);

    // 响应式更新
    window.addEventListener('resize', handleResize);
  };

  watch(
    () => props.gatheringData,
    () => {
      if (chartInstance) {
        const option = {
          xAxis: {
            data: props.gatheringData.map((item) => item.date),
          },
          series: [
            {
              data: props.gatheringData.map(() => props.warningThreshold),
            },
            {
              data: props.gatheringData.map((item) => item.count),
            },
          ],
        };
        chartInstance.setOption(option);
      }
    },
    { deep: true }
  );

  onMounted(() => {
    initChart();
  });

  onUnmounted(() => {
    if (chartInstance) {
      chartInstance.dispose();
      chartInstance = null;
    }
    window.removeEventListener('resize', handleResize);
  });
</script>

<style lang="less" scoped>
  .personnel-gathering-trend {
    background: #fff;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
    overflow: hidden;
    display: flex;
    flex-direction: column;
    height: 100%;

    &__header {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 12px 20px;
      color: #000;
    }

    &__icon {
      font-size: 18px;
    }

    &__title {
      font-size: 16px;
      font-weight: 600;
    }

    &__content {
      flex: 1;
      padding: 20px;
      display: flex;
      flex-direction: column;
      min-height: 0;
    }

    &__chart {
      flex: 1;
      display: flex;
      flex-direction: column;
      min-height: 0;
    }
  }

  .chart-container {
    flex: 1;
    width: 100%;
  }
</style>


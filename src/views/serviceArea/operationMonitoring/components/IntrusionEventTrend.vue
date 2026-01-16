<template>
  <div class="intrusion-event-trend">
    <!-- 标题栏 -->
    <div class="intrusion-event-trend__header">
      <WarningOutlined class="intrusion-event-trend__icon" />
      <span class="intrusion-event-trend__title">入侵事件趋势分析</span>
    </div>

    <!-- 内容区域 -->
    <div class="intrusion-event-trend__content">
      <!-- 视图切换 -->
      <div class="intrusion-event-trend__tabs">
        <a-radio-group v-model:value="viewType" @change="handleViewTypeChange" size="small">
          <a-radio-button value="day">日视图</a-radio-button>
          <a-radio-button value="week">周视图</a-radio-button>
          <a-radio-button value="month">月视图</a-radio-button>
        </a-radio-group>
      </div>

      <!-- 图表 -->
      <div class="intrusion-event-trend__chart">
        <div ref="chartRef" class="chart-container"></div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref, onMounted, onUnmounted, watch } from 'vue';
  import * as echarts from 'echarts';
  import { WarningOutlined } from '@ant-design/icons-vue';
  import dayjs from 'dayjs';

  interface TrendData {
    date: string;
    count: number;
  }

  interface Props {
    trendData?: TrendData[];
  }

  const props = withDefaults(defineProps<Props>(), {
    trendData: () => {
      // 默认数据：10月21日到10月27日
      const dates = [];
      for (let i = 21; i <= 27; i++) {
        dates.push({
          date: `10-${i.toString().padStart(2, '0')}`,
          count: Math.floor(Math.random() * 20) + 1,
        });
      }
      return dates;
    },
  });

  const viewType = ref<string>('day');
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
          return `入侵事件次数: ${data.value}`;
        },
      },
      grid: {
        left: '10%',
        right: '10%',
        bottom: '15%',
        top: '10%',
        containLabel: true,
      },
      xAxis: {
        type: 'category',
        data: props.trendData.map((item) => item.date),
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
        name: '事件次数',
        nameTextStyle: {
          color: '#666',
          fontSize: 12,
        },
        max: 20,
        interval: 5,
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
        {
          type: 'line',
          data: props.trendData.map((item) => item.count),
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

  const handleViewTypeChange = () => {
    // 根据视图类型更新数据
    console.log('View type changed:', viewType.value);
    // 这里可以根据viewType重新获取数据并更新图表
    if (chartInstance) {
      initChart();
    }
  };

  watch(
    () => props.trendData,
    () => {
      if (chartInstance) {
        const option = {
          xAxis: {
            data: props.trendData.map((item) => item.date),
          },
          series: [
            {
              data: props.trendData.map((item) => item.count),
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
  .intrusion-event-trend {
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

    &__tabs {
      margin-bottom: 16px;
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


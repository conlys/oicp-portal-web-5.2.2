<template>
  <div class="temperature-trend">
    <!-- 标题栏 -->
    <div class="temperature-trend__header">
      <FireOutlined class="temperature-trend__icon" />
      <span class="temperature-trend__title">环境温度趋势(最近24小时)</span>
    </div>

    <!-- 内容区域 -->
    <div class="temperature-trend__content">
      <!-- 图表 -->
      <div class="temperature-trend__chart">
        <div ref="chartRef" class="chart-container"></div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref, onMounted, onUnmounted, watch } from 'vue';
  import * as echarts from 'echarts';
  import { FireOutlined } from '@ant-design/icons-vue';
  import dayjs from 'dayjs';

  interface TemperatureData {
    time: string;
    temperature: number;
  }

  interface Props {
    temperatureData?: TemperatureData[];
    warningThreshold?: number;
    alarmThreshold?: number;
  }

  const props = withDefaults(defineProps<Props>(), {
    temperatureData: () => {
      // 默认数据：最近24小时，每小时一个数据点
      const data = [];
      const now = dayjs();
      for (let i = 23; i >= 0; i--) {
        const time = now.subtract(i, 'hour');
        data.push({
          time: time.format('HH:mm'),
          temperature: Math.random() * 18 + 20, // 20-38度之间
        });
      }
      return data;
    },
    warningThreshold: 36,
    alarmThreshold: 38,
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
          return `环境温度: ${data.value.toFixed(3)}`;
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
        data: props.temperatureData.map((item) => item.time),
        axisLabel: {
          color: '#666',
          fontSize: 12,
          rotate: 45,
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
        name: '温度(°C)',
        nameTextStyle: {
          color: '#666',
          fontSize: 12,
        },
        min: 20,
        max: 38,
        interval: 2,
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
        // 预警线
        {
          type: 'line',
          data: props.temperatureData.map(() => props.warningThreshold),
          lineStyle: {
            color: '#ff7a00',
            type: 'dashed',
            width: 2,
          },
          symbol: 'none',
          silent: true,
          label: {
            show: true,
            position: 'right',
            formatter: `预警线(${props.warningThreshold}℃)`,
            color: '#ff7a00',
            fontSize: 12,
          },
        },
        // 报警线
        {
          type: 'line',
          data: props.temperatureData.map(() => props.alarmThreshold),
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
            formatter: `报警线(${props.alarmThreshold}℃)`,
            color: '#ff4d4f',
            fontSize: 12,
          },
        },
        // 温度数据
        {
          type: 'line',
          data: props.temperatureData.map((item) => item.temperature),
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
    () => props.temperatureData,
    () => {
      if (chartInstance) {
        const option = {
          xAxis: {
            data: props.temperatureData.map((item) => item.time),
          },
          series: [
            {
              data: props.temperatureData.map(() => props.warningThreshold),
            },
            {
              data: props.temperatureData.map(() => props.alarmThreshold),
            },
            {
              data: props.temperatureData.map((item) => item.temperature),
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
  .temperature-trend {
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


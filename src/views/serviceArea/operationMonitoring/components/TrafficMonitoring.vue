<template>
  <div class="traffic-monitoring">
    <!-- 标题栏 -->
    <div class="traffic-monitoring__header">
      <CarOutlined class="traffic-monitoring__icon" />
      <span class="traffic-monitoring__title">车流监测</span>
    </div>

    <!-- 内容区域 -->
    <div class="traffic-monitoring__content">
      <!-- 车流数量卡片 -->
      <div class="traffic-monitoring__stat-card">
        <div class="stat-card__icon">
          <HourglassOutlined />
        </div>
        <div class="stat-card__content">
          <div class="stat-card__label">车流数量</div>
          <div class="stat-card__value">{{ trafficVolume }}</div>
          <div class="stat-card__trend">
            <CaretDownOutlined class="trend-icon trend-icon--down" />
            <span class="trend-value">{{ Math.abs(trendValue) }}</span>
            <span class="trend-text">同比昨日</span>
          </div>
        </div>
      </div>

      <!-- 车型结构流量图表 -->
      <div class="traffic-monitoring__chart">
        <div class="chart-title">车型结构流量</div>
        <div ref="chartRef" class="chart-container"></div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref, onMounted, onUnmounted, watch } from 'vue';
  import * as echarts from 'echarts';
  import { CarOutlined, HourglassOutlined, CaretDownOutlined } from '@ant-design/icons-vue';

  interface VehicleTypeData {
    name: string;
    value: number;
  }

  interface Props {
    trafficVolume?: number;
    trendValue?: number;
    vehicleTypeData?: VehicleTypeData[];
  }

  const props = withDefaults(defineProps<Props>(), {
    trafficVolume: 643,
    trendValue: -83,
    vehicleTypeData: () => [
      { name: '大客车', value: 22 },
      { name: '小客车', value: 60 },
      { name: '新能源车', value: 40 },
      { name: '危化品车', value: 12 },
      { name: '拖挂车', value: 28 },
    ],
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
        axisPointer: {
          type: 'shadow',
        },
        formatter: (params: any) => {
          const data = params[0];
          return `${data.name}: ${data.value}`;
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
        data: props.vehicleTypeData.map((item) => item.name),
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
        max: 60,
        interval: 15,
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
          type: 'bar',
          data: props.vehicleTypeData.map((item) => item.value),
          barWidth: '40%',
          itemStyle: {
            color: '#1890ff',
            borderRadius: [4, 4, 0, 0],
          },
          label: {
            show: true,
            position: 'top',
            color: '#333',
            fontSize: 12,
          },
        },
      ],
    };

    chartInstance.setOption(option);

    // 响应式更新
    window.addEventListener('resize', handleResize);
  };

  watch(
    () => props.vehicleTypeData,
    () => {
      if (chartInstance) {
        const option = {
          xAxis: {
            data: props.vehicleTypeData.map((item) => item.name),
          },
          series: [
            {
              data: props.vehicleTypeData.map((item) => item.value),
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
  .traffic-monitoring {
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
      background: #ff7a00;
      color: #fff;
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
      gap: 20px;
    }

    &__stat-card {
      display: flex;
      align-items: center;
      gap: 16px;
      padding: 16px;
      background: #f7f9fb;
      border-radius: 8px;
    }

    &__chart {
      flex: 1;
      display: flex;
      flex-direction: column;
      min-height: 0;
    }
  }

  .stat-card {
    &__icon {
      width: 48px;
      height: 48px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #52c41a;
      border-radius: 50%;
      color: #fff;
      font-size: 20px;
      flex-shrink: 0;
    }

    &__content {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    &__label {
      font-size: 14px;
      color: #666;
    }

    &__value {
      font-size: 32px;
      font-weight: 600;
      color: #333;
      line-height: 1;
    }

    &__trend {
      display: flex;
      align-items: center;
      gap: 4px;
      font-size: 14px;
      color: #666;
    }
  }

  .trend-icon {
    font-size: 14px;

    &--down {
      color: #ff4d4f;
    }
  }

  .trend-value {
    color: #ff4d4f;
    font-weight: 500;
  }

  .trend-text {
    color: #999;
  }

  .chart-title {
    font-size: 16px;
    font-weight: 600;
    color: #333;
    margin-bottom: 16px;
  }

  .chart-container {
    flex: 1;
    width: 100%;
  }
</style>


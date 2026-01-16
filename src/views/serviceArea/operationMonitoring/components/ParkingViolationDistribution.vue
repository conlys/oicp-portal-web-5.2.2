<template>
  <div class="parking-violation-distribution">
    <!-- 标题栏 -->
    <div class="parking-violation-distribution__header">
      <StopOutlined class="parking-violation-distribution__icon" />
      <span class="parking-violation-distribution__title">24小时违停分布</span>
    </div>

    <!-- 内容区域 -->
    <div class="parking-violation-distribution__content">
      <!-- 图表 -->
      <div class="parking-violation-distribution__chart">
        <div ref="chartRef" class="chart-container"></div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref, onMounted, onUnmounted, watch } from 'vue';
  import * as echarts from 'echarts';
  import { StopOutlined } from '@ant-design/icons-vue';

  interface ViolationData {
    hour: string;
    count: number;
  }

  interface Props {
    violationData?: ViolationData[];
  }

  const props = withDefaults(defineProps<Props>(), {
    violationData: () => {
      // 默认数据：24小时，每小时一个数据点
      const data = [];
      for (let i = 0; i < 24; i++) {
        data.push({
          hour: `${i.toString().padStart(2, '0')}:00`,
          count: Math.floor(Math.random() * 20),
        });
      }
      return data;
    },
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
          return `违停次数: ${data.value}`;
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
        data: props.violationData.map((item) => item.hour),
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
        name: '违停次数',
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
          type: 'bar',
          data: props.violationData.map((item) => item.count),
          barWidth: '60%',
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
    () => props.violationData,
    () => {
      if (chartInstance) {
        const option = {
          xAxis: {
            data: props.violationData.map((item) => item.hour),
          },
          series: [
            {
              data: props.violationData.map((item) => item.count),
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
  .parking-violation-distribution {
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


<template>
  <div class="event-monitoring">
    <!-- 标题栏 -->
    <div class="event-monitoring__header">
      <FileTextOutlined class="event-monitoring__icon" />
      <span class="event-monitoring__title">事件监测</span>
    </div>

    <!-- 内容区域 -->
    <div class="event-monitoring__content">
      <!-- 事件数量卡片 -->
      <div class="event-monitoring__stat-card">
        <div class="stat-card__icon">
          <FileTextOutlined />
        </div>
        <div class="stat-card__content">
          <div class="stat-card__label">事件数量</div>
          <div class="stat-card__value">{{ eventCount }}</div>
          <div class="stat-card__trend">
            <CaretDownOutlined class="trend-icon trend-icon--down" />
            <span class="trend-value">{{ Math.abs(trendValue) }}</span>
            <span class="trend-text">同比昨日</span>
          </div>
        </div>
      </div>

      <!-- 事件类型占比图表 -->
      <div class="event-monitoring__chart">
        <div class="chart-title">事件类型占比</div>
        <div class="chart-container">
          <div class="chart-item-wrapper">
            <div class="chart-item-label">人员事件</div>
            <div ref="personnelChartRef" class="chart-item"></div>
          </div>
          <div class="chart-item-wrapper">
            <div class="chart-item-label">违停事件</div>
            <div ref="parkingChartRef" class="chart-item"></div>
          </div>
          <div class="chart-item-wrapper">
            <div class="chart-item-label">设备事件</div>
            <div ref="equipmentChartRef" class="chart-item"></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref, onMounted, onUnmounted, watch } from 'vue';
  import * as echarts from 'echarts';
  import { FileTextOutlined, CaretDownOutlined } from '@ant-design/icons-vue';

  interface EventTypeData {
    name: string;
    value: number;
    percentage: number;
  }

  interface Props {
    eventCount?: number;
    trendValue?: number;
    eventTypeData?: EventTypeData[];
  }

  const props = withDefaults(defineProps<Props>(), {
    eventCount: 33,
    trendValue: -8,
    eventTypeData: () => [
      { name: '人员事件', value: 19, percentage: 58 },
      { name: '违停事件', value: 11, percentage: 32 },
      { name: '设备事件', value: 3, percentage: 10 },
    ],
  });

  const personnelChartRef = ref<HTMLDivElement | null>(null);
  const parkingChartRef = ref<HTMLDivElement | null>(null);
  const equipmentChartRef = ref<HTMLDivElement | null>(null);
  let personnelChartInstance: echarts.ECharts | null = null;
  let parkingChartInstance: echarts.ECharts | null = null;
  let equipmentChartInstance: echarts.ECharts | null = null;

  const handleResize = () => {
    personnelChartInstance?.resize();
    parkingChartInstance?.resize();
    equipmentChartInstance?.resize();
  };

  const initChart = (chartRef: HTMLDivElement, data: EventTypeData, color: string) => {
    const chartInstance = echarts.init(chartRef);

    const option = {
      tooltip: {
        trigger: 'item',
        formatter: (params: any) => {
          return `${params.name}: ${params.value} (${params.percent}%)`;
        },
      },
      series: [
        {
          type: 'pie',
          radius: ['50%', '80%'],
          center: ['50%', '40%'],
          avoidLabelOverlap: false,
          itemStyle: {
            borderRadius: 4,
            borderColor: '#fff',
            borderWidth: 2,
          },
          label: {
            show: true,
            position: 'center',
            formatter: `${data.percentage}%`,
            fontSize: 18,
            fontWeight: 'bold',
            color: '#333',
          },
          emphasis: {
            label: {
              show: true,
              fontSize: 20,
              fontWeight: 'bold',
            },
          },
          labelLine: {
            show: false,
          },
          data: [
            {
              value: data.value,
              name: data.name,
              itemStyle: {
                color: color,
              },
            },
            {
              value: 100 - data.percentage,
              name: '',
              itemStyle: {
                color: '#f0f0f0',
              },
              label: {
                show: false,
              },
            },
          ],
        },
      ],
    };

    chartInstance.setOption(option);
    return chartInstance;
  };

  const initCharts = () => {
    if (!personnelChartRef.value || !parkingChartRef.value || !equipmentChartRef.value) return;

    const personnelData = props.eventTypeData.find((d) => d.name === '人员事件') || props.eventTypeData[0];
    const parkingData = props.eventTypeData.find((d) => d.name === '违停事件') || props.eventTypeData[1];
    const equipmentData = props.eventTypeData.find((d) => d.name === '设备事件') || props.eventTypeData[2];

    personnelChartInstance = initChart(personnelChartRef.value, personnelData, '#1890ff');
    parkingChartInstance = initChart(parkingChartRef.value, parkingData, '#52c41a');
    equipmentChartInstance = initChart(equipmentChartRef.value, equipmentData, '#faad14');

    // 响应式更新
    window.addEventListener('resize', handleResize);
  };

  watch(
    () => props.eventTypeData,
    () => {
      if (personnelChartInstance && parkingChartInstance && equipmentChartInstance) {
        const personnelData = props.eventTypeData.find((d) => d.name === '人员事件') || props.eventTypeData[0];
        const parkingData = props.eventTypeData.find((d) => d.name === '违停事件') || props.eventTypeData[1];
        const equipmentData = props.eventTypeData.find((d) => d.name === '设备事件') || props.eventTypeData[2];

        personnelChartInstance.setOption({
          series: [
            {
              data: [
                { value: personnelData.value, name: personnelData.name },
                { value: 100 - personnelData.percentage, name: '' },
              ],
            },
          ],
        });

        parkingChartInstance.setOption({
          series: [
            {
              data: [
                { value: parkingData.value, name: parkingData.name },
                { value: 100 - parkingData.percentage, name: '' },
              ],
            },
          ],
        });

        equipmentChartInstance.setOption({
          series: [
            {
              data: [
                { value: equipmentData.value, name: equipmentData.name },
                { value: 100 - equipmentData.percentage, name: '' },
              ],
            },
          ],
        });
      }
    },
    { deep: true }
  );

  onMounted(() => {
    initCharts();
  });

  onUnmounted(() => {
    if (personnelChartInstance) {
      personnelChartInstance.dispose();
      personnelChartInstance = null;
    }
    if (parkingChartInstance) {
      parkingChartInstance.dispose();
      parkingChartInstance = null;
    }
    if (equipmentChartInstance) {
      equipmentChartInstance.dispose();
      equipmentChartInstance = null;
    }
    window.removeEventListener('resize', handleResize);
  });
</script>

<style lang="less" scoped>
  .event-monitoring {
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
      background: #ff4d4f;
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
      background: #1890ff;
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
    display: flex;
    justify-content: space-around;
    align-items: center;
    gap: 16px;
  }

  .chart-item-wrapper {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
  }

  .chart-item-label {
    font-size: 14px;
    color: #666;
    font-weight: 500;
  }

  .chart-item {
    flex: 1;
    width: 100%;
    height: 100%;
    min-height: 150px;
  }
</style>


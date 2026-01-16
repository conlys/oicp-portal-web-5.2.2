<template>
  <div class="heat-map-container">
    <div class="chart-header">
      <h3 class="chart-title">实时排队热力图</h3>
      <button class="view-map-btn">
        <span class="map-icon">📍</span> 查看地图
      </button>
    </div>
    <!-- ECharts 热力图 -->
    <div ref="chartRef" class="heat-map-chart"></div>
  </div>
</template>

<script lang="ts">
import { defineComponent, onMounted, ref, watch } from 'vue';
import * as echarts from 'echarts';

export default defineComponent({
  name: 'HeatMapQueueChart',
  props: {
    data: {
      type: Array as () => Array<[number, number, number]>,
      required: false,
    },
    stations: {
      type: Array as () => Array<string>,
      required: false,
    },
    timeSlots: {
      type: Array as () => Array<string>,
      required: false,
    },
    height: {
      type: String,
      default: '300px',
    },
  },
  setup(props) {
    const chartRef = ref<HTMLDivElement | null>(null);
    let chartInstance: echarts.ECharts | null = null;

    // 默认示例数据
    // 数据格式：[stationIndex, timeSlotIndex, queueLength]
    const defaultData = [
      // 站1
      [0, 0, 0], [0, 1, 0], [0, 2, 0], [0, 3, 0], [0, 4, 0], [0, 5, 0], [0, 6, 0], [0, 7, 0],
      // 站3
      [1, 0, 7], [1, 1, 7], [1, 2, 7], [1, 3, 8], [1, 4, 6], [1, 5, 5], [1, 6, 4], [1, 7, 4],
      // 站5
      [2, 0, 0], [2, 1, 0], [2, 2, 0], [2, 3, 5], [2, 4, 6], [2, 5, 7], [2, 6, 8], [2, 7, 5],
      // 站7
      [3, 0, 0], [3, 1, 0], [3, 2, 0], [3, 3, 3], [3, 4, 4], [3, 5, 5], [3, 6, 3], [3, 7, 2],
      // 站9
      [4, 0, 0], [4, 1, 2], [4, 2, 3], [4, 3, 4], [4, 4, 15], [4, 5, 18], [4, 6, 24], [4, 7, 4],
      // 站11
      [5, 0, 0], [5, 1, 2], [5, 2, 3], [5, 3, 7], [5, 4, 28], [5, 5, 35], [5, 6, 29], [5, 7, 4],
    ];

    const defaultStations = ['站1', '站3', '站5', '站7', '站9', '站11'];
    const defaultTimeSlots = ['00:00', '06:00', '09:00', '12:00', '15:00', '18:00', '21:00', '22:00'];

    // 初始化图表
    const initChart = () => {
      if (!chartRef.value) return;
      if (chartInstance) {
        chartInstance.dispose();
      }

      chartInstance = echarts.init(chartRef.value);

      // 使用外部传入的数据或默认数据
      const dataToUse = props.data || defaultData;
      const stationsToUse = props.stations || defaultStations;
      const timeSlotsToUse = props.timeSlots || defaultTimeSlots;

      const option = {
        backgroundColor: 'transparent',
        tooltip: {
          position: 'top',
          backgroundColor: '#000',
          borderColor: '#000',
          borderWidth: 1,
          textStyle: {
            color: '#fff',
            fontSize: 12,
          },
          padding: 10,
          formatter: function (params: any) {
            const station = stationsToUse[params.data[0]];
            const time = timeSlotsToUse[params.data[1]];
            const queueLength = params.data[2];
            return `${station}${time}<br/>排队车辆: ${queueLength}辆`;
          },
        },
        grid: {
          height: '80%',
          top: '10%',
          left: '10%',
          right: '5%',
          bottom: '15%',
        },
        xAxis: {
          type: 'category',
          data: timeSlotsToUse,
          splitArea: {
            show: true,
          },
          axisLabel: {
            color: '#fff',
            fontSize: 10,
          },
          axisLine: {
            lineStyle: {
              color: '#555',
            },
          },
          axisTick: {
            show: false,
          },
        },
        yAxis: {
          type: 'category',
          data: stationsToUse,
          splitArea: {
            show: true,
          },
          axisLabel: {
            color: '#fff',
            fontSize: 10,
          },
          axisLine: {
            lineStyle: {
              color: '#555',
            },
          },
          axisTick: {
            show: false,
          },
        },
        visualMap: {
          min: 0,
          max: 40,
          calculable: true,
          orient: 'horizontal',
          left: 'center',
          bottom: '0%',
          inRange: {
            color: ['#00ff00', '#ffff00', '#ff8000', '#ff0000'],
          },
          textStyle: {
            color: '#fff',
            fontSize: 10,
          },
          handleIcon: 'M10.7,11.9v-1.3H9.3v1.3c-4.9,0.3-8.8,4.4-8.8,9.4c0,5,3.9,9.1,8.8,9.4v1.3h1.3v-1.3c4.9-0.3,8.8-4.4,8.8-9.4C19.5,16.3,15.6,12.2,10.7,11.9z M13.3,24.4H6.7V23h6.6V24.4z M13.3,19.6H6.7v-1.4h6.6V19.6z',
          handleStyle: {
            color: '#fff',
            shadowBlur: 3,
            shadowColor: 'rgba(0, 0, 0, 0.6)',
            shadowOffsetX: 2,
            shadowOffsetY: 2,
          },
        },
        series: [
          {
            name: '排队车辆数',
            type: 'heatmap',
            data: dataToUse,
            label: {
              show: false,
            },
            emphasis: {
              itemStyle: {
                shadowBlur: 10,
                shadowColor: 'rgba(0, 0, 0, 0.5)',
              },
            },
          },
        ],
      };

      chartInstance.setOption(option);
    };

    // 监听数据变化
    watch(
      [() => props.data, () => props.stations, () => props.timeSlots],
      () => {
        initChart();
      },
      { deep: true, immediate: true }
    );

    // 监听窗口大小变化
    const handleResize = () => {
      if (chartInstance) {
        chartInstance.resize();
      }
    };

    onMounted(() => {
      initChart();
      window.addEventListener('resize', handleResize);
    });

    return {
      chartRef,
    };
  },
});
</script>

<style scoped>
.heat-map-container {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  background-color: transparent;
}

.chart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.chart-title {
  font-size: 14px;
  color: #fff;
  margin: 0;
  font-weight: 500;
}

.view-map-btn {
  display: flex;
  align-items: center;
  gap: 5px;
  background-color: transparent;
  border: 1px solid #00ff00;
  color: #00ff00;
  padding: 4px 12px;
  border-radius: 4px;
  font-size: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.view-map-btn:hover {
  background-color: rgba(0, 255, 0, 0.1);
}

.map-icon {
  font-size: 16px;
}

.heat-map-chart {
  width: 100%;
  height: 300px;
}
</style>
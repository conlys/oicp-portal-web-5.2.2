<template>
  <div class="stay-duration-chart-container">
    <!-- ECharts 图表 -->
    <div ref="chartRef" class="stay-duration-chart"></div>
  </div>
</template>

<script lang="ts">
import { defineComponent, onMounted, ref, watch } from 'vue';
import * as echarts from 'echarts';

export default defineComponent({
  name: 'BarStayDurationChart',
  props: {
    data: {
      type: Array as () => Array<{
        time: string;
        duration: number;
      }>,
      required: false,
    },
    height: {
      type: String,
      default: '500px',
    },
  },
  setup(props) {
    const chartRef = ref<HTMLDivElement | null>(null);
    let chartInstance: echarts.ECharts | null = null;

    // 默认示例数据
    const defaultData = [
      { time: '09:00', duration: 8 },
      { time: '09:30', duration: 48 },
      { time: '10:00', duration: 20 },
      { time: '10:30', duration: 39 },
      { time: '11:00', duration: 23 },
      { time: '11:30', duration: 15 },
      { time: '12:00', duration: 8 },
      { time: '12:30', duration: 40 },
      { time: '13:00', duration: 31 },
      { time: '13:30', duration: 30 },
      { time: '14:00', duration: 11 },
      { time: '14:30', duration: 76 },
      { time: '15:00', duration: 67 },
      { time: '15:30', duration: 60 },
    ];

    // 初始化图表
    const initChart = () => {
      if (!chartRef.value) return;
      if (chartInstance) {
        chartInstance.dispose();
      }

      chartInstance = echarts.init(chartRef.value);

      // 使用外部传入的数据或默认数据
      const dataToUse = props.data || defaultData;

      // 处理数据
      const times = dataToUse.map(item => item.time);
      const durations = dataToUse.map(item => item.duration);

      const option = {
        backgroundColor: 'transparent',
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'cross',
            label: {
              backgroundColor: '#000',
              borderColor: '#000',
              color: '#fff',
              fontSize: 12,
              formatter: function (params: any) {
                const dataIndex = params[0].dataIndex;
                const time = times[dataIndex];
                const duration = durations[dataIndex];
                return `${time}: ${duration}分钟`;
              },
            },
          },
          formatter: function (params: any) {
            const dataIndex = params[0].dataIndex;
            const time = times[dataIndex];
            const duration = durations[dataIndex];
            return `${time}: ${duration}分钟`;
          },
          backgroundColor: '#000',
          borderColor: '#000',
          borderWidth: 1,
          textStyle: {
            color: '#fff',
            fontSize: 12,
          },
          padding: 10,
        },
        grid: {
          left: '3%',
          right: '4%',
          bottom: '15%',
          top: '10%',
          containLabel: true,
        },
        xAxis: {
          type: 'category',
          data: times,
          axisLabel: {
            color: '#fff',
            fontSize: 10,
            interval: 1,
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
          type: 'value',
          name: '停留时长',
          nameTextStyle: {
            color: '#fff',
            fontSize: 12,
          },
          axisLabel: {
            color: '#fff',
            fontSize: 10,
            formatter: '{value}m',
          },
          axisLine: {
            lineStyle: {
              color: '#555',
            },
          },
          splitLine: {
            lineStyle: {
              color: '#333',
              type: 'dashed',
            },
          },
        },
        series: [
          {
            name: '停留时长',
            type: 'bar',
            data: durations,
            barWidth: '60%',
            itemStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                {
                  offset: 0,
                  color: '#2f89fc',
                },
                {
                  offset: 1,
                  color: '#a5c5ff',
                },
              ]),
              borderRadius: [4, 4, 0, 0],
            },
            emphasis: {
              itemStyle: {
                shadowBlur: 10,
                shadowOffsetX: 0,
                shadowColor: 'rgba(0, 0, 0, 0.5)',
              },
            },
          },
        ],
      };

      chartInstance.setOption(option);

      // 添加滑块交互
      chartInstance.on('mousemove', function (params: any) {
        if (params.componentType === 'series') {
          const dataIndex = params.dataIndex;
          const time = times[dataIndex];
          const duration = durations[dataIndex];
          
          // 可以在这里添加自定义滑块逻辑
          console.log(`当前时间: ${time}, 停留时长: ${duration}分钟`);
        }
      });
    };

    // 监听数据变化
    watch(
      () => props.data,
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
.stay-duration-chart-container {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  background-color: transparent;
}

.stay-duration-chart {
  width: 100%;
  height: 500px;
}
</style>
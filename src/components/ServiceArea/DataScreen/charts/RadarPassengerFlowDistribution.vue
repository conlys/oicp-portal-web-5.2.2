<template>
  <TitleRightArrow title="客流量分布情况" />
  <div ref="chartRadarRef" class="chartRadar" style="width: 100%; height: 300px"></div>
</template>

<script setup lang="ts">
  import { onMounted, ref, shallowRef, unref } from 'vue';
  import * as echarts from 'echarts';
  import TitleRightArrow from '../components/TitleRightArrow.vue';

  const props = defineProps({
    values: {
      type: Array,
      default: () => [1, 1, 1, 1, 1, 1],
    },
  });

  const chartRadarRef = ref(null);
  const chartInstance = shallowRef(null); // 图表实例
  const options = ref({
    tooltip: {
      show: true,
      trigger: 'item',
    },
    legend: {
      type: 'scroll',
      orient: 'vertical',
      left: 10,
      top: 10,
      itemGap: 10, // 图例项间距
      data: ['路过客流', '到店客流'],
      textStyle: {
        color: function (params) {
          // 根据图例名称获取对应颜色
          let index = options.value.series[0].data.findIndex(item => item.name === params.name);
          return index !== -1 ? options.value.color : '#687F96'; // 默认颜色
        },
      },
    },
    radar: {
      center: ['55%', '50%'],
      radius: '75%',
      startAngle: 90,
      splitNumber: 4,
      shape: 'circle',
      splitArea: {
        areaStyle: {
          color: ['transparent'],
        },
      },
      axisLabel: {
        show: true,
        color: '#fff',
        fontSize: 10,
      },
      axisLine: {
        show: true,
        lineStyle: {
          color: '#e9e9e9', //
        },
      },
      splitLine: {
        show: true,
        lineStyle: {
          color: '#fff', //
        },
      },
      indicator: [{ name: '卫生间' }, { name: '餐厅' }, { name: '充电桩' }, { name: '加油站' }, { name: '服务大厅' }],
      axisName: {
        color: '#fff',
        fontSize: 14,
        lineHeight: 16,
      },
    },

    series: [
      {
        name: '客流分布情况',
        type: 'radar',
        symbol: 'none',
        label: {
          show: true, // 显示标签（数值）
          formatter: '{c}', // 使用 {c} 来表示数据值，即 value 中的值
        },
        lineStyle: {
          width: 2, // 数据线：明显
        },
        data: [
          {
            value: [5, 5, 6, 2, 4],
            name: '路过客流',
            areaStyle: {
              // 线性渐变
              color: '#3b897a',
            },
            label: {
              show: true,
              formatter: function (params) {
                return params.value; // 或者使用 params.data.value 根据需要格式化输出
              },
            },
          },
          {
            value: [3, 3, 4, 4, 5],
            name: '到店客流',
            areaStyle: {
              // 线性渐变
              color: '#5c8ef9',
            },
            label: {
              show: true,
              formatter: function (params) {
                return params.value; // 或者使用 params.data.value 根据需要格式化输出
              },
            },
          },
        ],
      },
    ],
  });

  //   const reloadChart = data => {
  //     options.value.series[0].data[0].value = data[0];
  //     options.value.series[0].data[1].value = data[1];
  //     chartInstance.value.setOption(options.value, true);
  //   };
  //   defineExpose({
  //     reloadChart,
  //   });
  const getRadarChart = () => {
    chartInstance.value.setOption(options.value, true);
    // 监听容器变化
    // observeCanvas(chartInstance.value)
  };

  // 监听容器宽度变化
  //   useDebouncedResize(chartRadarRef, {
  //     debounceTime: 300,
  //     onResizeEnd: width => {
  //       chartInstance.value.resize(); // 自动调整大小
  //     },
  //   });

  onMounted(() => {
    if (chartRadarRef.value) {
      chartInstance.value = echarts.init(chartRadarRef.value);
      getRadarChart();
    }
  });
</script>
<style lang="less">
  .chartRadar {
    width: 100%;
    height: 332px;
    div {
      width: 100% !important;
      canvas {
        width: 100% !important;
      }
    }
  }
</style>

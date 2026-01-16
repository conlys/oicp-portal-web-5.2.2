<template>
  <TitleRightArrow title="入区转化率趋势" :btnStatus="true"></TitleRightArrow>
  <div ref="chartRef" class="dual-y-axis-chart"></div>
</template>

<script setup lang="ts">
  import { ref, onMounted, onUnmounted } from 'vue';
  import TitleRightArrow from '../components/TitleRightArrow.vue';
  import * as echarts from 'echarts';
  // 初始化图表
  const chartRef = ref<HTMLDivElement | null>(null);
  let chartInstance: echarts.ECharts | null = null;
  let xData = (function () {
    let data = [];
    for (let i = 1; i < 24; i++) {
      data.push(i + '时');
    }
    return data;
  })();
  onMounted(() => {
    if (!chartRef.value) return;
    // 初始化 ECharts 实例
    chartInstance = echarts.init(chartRef.value, 'dark');

    // 配置项
    const option = {
      backgroundColor: '#0D1334',
      tooltip: {
        trigger: 'item',
        formatter: '{a}: <br/>{b} : {c}%',
        //trigger: "axis",
        axisPointer: {
          type: 'shadow',
          textStyle: {
            color: '#fff',
          },
        },
      },
      grid: {
        borderWidth: 0,
        top: 110,
        bottom: 95,
        textStyle: {
          color: '#fff',
        },
      },
      legend: {
        x: '46%',
        top: '11%',
        left: 'center',
        textStyle: {
          color: '#90979c',
        },
        data: ['入区转化率', '预测入区转化率'],
      },

      calculable: true,
      xAxis: [
        {
          type: 'category',
          axisLine: {
            lineStyle: {
              color: 'rgba(204,187,225,0.5)',
            },
          },
          axisLabel: {
            textStyle: {
              color: '#90979c',
            },
          },
          splitLine: {
            show: false,
          },
          axisTick: {
            show: false,
          },
          data: xData,
        },
      ],

      yAxis: [
        {
          type: 'value',
          min: 0,
          max: 150,
          axisLabel: {
            formatter: '{value}%',
          },
          splitLine: {
            show: true,
            lineStyle: {
              type: 'dashed',
              color: 'rgba(204,187,225,0.5)',
              width: 1,
            },
          },
          axisLine: {
            lineStyle: {
              color: 'rgba(204,187,225,0.5)',
            },
          },
        },
      ],
      dataZoom: [
        {
          show: true,
          height: 30,
          xAxisIndex: [0],
          bottom: 30,

          start: 10,
          end: 80,
          handleIcon: 'path://M306.1,413c0,2.2-1.8,4-4,4h-59.8c-2.2,0-4-1.8-4-4V200.8c0-2.2,1.8-4,4-4h59.8c2.2,0,4,1.8,4,4V413z',
          handleSize: '110%',
          handleStyle: {
            color: '#5B3AAE',
          },
          textStyle: {
            color: 'rgba(204,187,225,0.5)',
          },
          fillerColor: 'rgba(67,55,160,0.4)',
          borderColor: 'rgba(204,187,225,0.5)',
        },
        {
          type: 'inside',
          show: true,
          height: 15,
          start: 1,
          end: 35,
        },
      ],
      series: [
        {
          name: '入区转化率',
          type: 'line',
          symbolSize: 10,
          symbol: 'circle',
          itemStyle: {
            color: '#6f7de3',
          },
          markPoint: {
            label: {
              normal: {
                textStyle: {
                  color: '#fff',
                },
              },
            },
            data: [
              {
                type: 'max',
                name: '最大值',
              },
              {
                type: 'min',
                name: '最小值',
              },
            ],
          },
          data: [50, 91, 24, 26, 27, 30, 30, 30, 27, 28, 21, 2, 14, 12, 7, 73, 94, 22, 22, 33, 39, 36, 29, 28],
        },
        {
          name: '预测入区转化率',
          type: 'line',
          symbolSize: 10,
          symbol: 'circle',
          itemStyle: {
            color: '#c257F6',
          },
          markPoint: {
            label: {
              normal: {
                textStyle: {
                  color: '#fff',
                },
              },
            },
            data: [
              {
                type: 'max',
                name: '最大值',
              },
              {
                type: 'min',
                name: '最小值',
              },
            ],
          },
          data: [21, 36, 29, 38, 35, 34, 39, 38, 34, 43, 40, 34, 35, 38, 42, 33, 34, 39, 37, 36, 40, 44, 35, 32],
        },
      ],
    };

    // 设置配置项
    chartInstance.setOption(option);

    // 响应式更新
    window.addEventListener('resize', () => {
      chartInstance?.resize();
    });
  });

  // 组件销毁时清理
  onUnmounted(() => {
    chartInstance?.dispose();
  });
</script>

<style scoped>
  .dual-y-axis-chart {
    width: 100%;
    height: 400px;
    background-color: #001f4d;
    border-radius: 4px;
  }
</style>

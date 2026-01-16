<template>
  <TitleRightArrow title="入区转化率TOP5" :btnStatus="true"></TitleRightArrow>
  <div ref="chartRef" class="dual-y-axis-chart"></div>
</template>

<script setup lang="ts">
  import { ref, onMounted, onUnmounted } from 'vue';
  import * as echarts from 'echarts';
  import TitleRightArrow from '../components/TitleRightArrow.vue';
  // 初始化图表
  const chartRef = ref<HTMLDivElement | null>(null);
  let chartInstance: echarts.ECharts | null = null;
  onMounted(() => {
    if (!chartRef.value) return;
    // 初始化 ECharts 实例
    chartInstance = echarts.init(chartRef.value, 'dark');
    let xData = ['土沟', '百葛', '太师屯', '窦店', '田家府'];

    // 配置项
    const option = {
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          // 坐标轴指示器，坐标轴触发有效
          type: 'none', // 默认为直线，可选为：'line' | 'shadow'
        },
        formatter: '{a} <br/>{b}: {c} %', // 这里是鼠标移上去的显示数据
      },
      grid: {
        left: '3%',
        right: '4%',
        bottom: '6%',
        containLabel: true,
      },
      xAxis: [
        {
          show: true, //隐藏x轴
          type: 'value',
          splitLine: {
            lineStyle: {
              color: '#2d2d2d',
              type: 'dashed',
            },
          },
          axisLabel: {
            color: '#fff',
            fontSize: 10,
            formatter: function (value: number) {
              return value + ' %'; // 添加百分号
            },
          },
        },
      ],
      yAxis: [
        {
          type: 'category',
          axisLine: {
            lineStyle: {
              type: 'solid',
              color: '#188df0',
              width: '2', // y轴宽度
            },
          },
          axisTick: {
            show: false,
          },
          data: xData,
        },
      ],
      series: [
        {
          name: '数据',
          type: 'bar',
          barWidth: 15,
          itemStyle: {
            normal: {
              label: {
                show: true, //开启显示
                position: 'right', //在上方显示
                textStyle: {
                  //数值样式
                  color: '#fff',
                  fontSize: 10,
                },
                formatter: '{c}%', // 这里是数据展示的时候显示的数据
              },
              color: new echarts.graphic.LinearGradient(
                0,
                0,
                1,
                0, // 0,0,1,0表示从左向右    0,0,0,1表示从右向左
                [
                  { offset: 1, color: '#83bff6' },
                  { offset: 0, color: '#188df0' },
                ],
              ),
            },
          },
          data: [12, 23, 45, 88, 23],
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
    height: 240px;
    background-color: #001f4d;
    border-radius: 4px;
  }
</style>

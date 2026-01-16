<template>
  <div class="white-bg radius-8 p-10px flex-col justify-between bottom-box finish-chart">
    <ul style="height: calc(100% - 40px)">
      <Chart :options="options" height="100%" style="height: 100%" />
    </ul>
  </div>
</template>

<script lang="ts" setup>
  import { Chart } from '@/components/Chart';
  import * as echarts from 'echarts';
  import { reactive } from 'vue';
  defineProps({});
  const options = reactive({
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow',
      },
    },
    grid: {
      top: '10px',
      left: 0,
      right: 0,
      bottom: 0,
      containLabel: true,
    },
    xAxis: {
      type: 'category',
      data: ['一月', '二月', '三月', '四月', '五月', '六月', '七月'],
      axisLine: {
        lineStyle: {
          color: '#8c8e9e',
          width: 1,
        },
      },
      axisLabel: {
        textStyle: {
          fontSize: 10,
        },
      },
    },
    yAxis: {
      type: 'value',
      axisLine: {
        lineStyle: {
          color: '#8c8e9e',
          width: 1,
        },
      },
      axisLabel: {
        textStyle: {
          fontSize: 10,
        },
      },
      splitLine: {
        lineStyle: {
          color: '#e0e0e0',
        },
      },
    },
    series: [
      {
        name: '日完成量',
        type: 'line',
        smooth: true,
        symbol: 'circle',
        symbolSize: 3,
        itemStyle: {
          color: '#2386fb', // 拐点填充颜色
          borderColor: '#fff', // 拐点边框颜色
          borderWidth: 1, // 拐点边框宽度
          shadowColor: 'rgba(0,0,0,0.5)', // 拐点阴影颜色
          shadowBlur: 2, // 拐点阴影模糊度
        },
        lineStyle: {
          width: 1,
          color: '#2386fb',
        },
        data: [34, 45, 56, 67, 78, 32, 12],
        areaStyle: {
          normal: {
            color: '#d7edec',
          },
        },
      },
      {
        name: '周完成量',
        type: 'line',
        smooth: true,
        symbol: 'circle',
        symbolSize: 3,
        itemStyle: {
          color: '#01ab48', // 拐点填充颜色
          borderColor: '#fff', // 拐点边框颜色
          borderWidth: 1, // 拐点边框宽度
          shadowColor: 'rgba(0,0,0,0.5)', // 拐点阴影颜色
          shadowBlur: 2, // 拐点阴影模糊度
        },
        lineStyle: {
          width: 1,
          color: '#01ab48',
        },
        data: [340, 450, 506, 607, 708, 302, 102],
        areaStyle: {
          normal: {
            color: '#eaf6ec',
          },
        },
      },
    ],
  });
</script>
<style lang="less" scoped>
  @import '@/design/serviceArea/public.less';
  .finish-chart {
    height: 100%;
  }
</style>

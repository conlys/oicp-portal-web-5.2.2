<template>
  <div class="white-bg radius-8 p-10px flex-col justify-between bottom-box overtime-chart">
    <ul>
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
      formatter: params => {
        return `${params[0].seriesName}<br>${params[0].axisValue}：${params[0].value}%`;
      },
    },
    grid: {
      top: '30px',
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
      name: '超时率(%)',
      axisLine: {
        lineStyle: {
          color: '#8c8e9e',
          width: 1,
        },
      },
      axisLabel: {
        formatter: function (value) {
          return value + '%';
        },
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
        name: '超时率',
        type: 'line',
        smooth: true,
        symbol: 'circle',
        symbolSize: 3,
        itemStyle: {
          color: '#fe332f', // 拐点填充颜色
          borderColor: '#fff', // 拐点边框颜色
          borderWidth: 1, // 拐点边框宽度
          shadowColor: 'rgba(0,0,0,0.5)', // 拐点阴影颜色
          shadowBlur: 2, // 拐点阴影模糊度
        },
        lineStyle: {
          width: 1,
          color: '#fe332f',
        },
        data: [34, 45, 56, 67, 78, 32, 12],
        areaStyle: {
          normal: {
            color: '#ffebec',
          },
        },
      },
    ],
  });
</script>

<style lang="less" scoped>
  @import '@/design/serviceArea/public.less';
  .overtime-chart {
    height: 100%;

    ul {
      height: calc(100% - 40px);
    }
  }
</style>

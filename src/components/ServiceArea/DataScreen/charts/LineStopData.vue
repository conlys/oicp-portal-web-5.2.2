<template>
  <TitleHexagon title="车辆停留时长分析" />
  <div class="stop-data mt-10px">
    <Chart :options="options" height="250px" />
  </div>
</template>
<script lang="ts" setup>
  import TitleHexagon from '../components/TitleHexagon.vue';
  import { Chart } from '@/components/Chart';
  import * as echarts from 'echarts';
  import { reactive, ref } from 'vue';
  import { generateRecent24Hours, getRandomNumber } from './hooks/index';

  const dateArr = ['今日'];
  const activeTab = ref('今日');
  const times = ref(generateRecent24Hours());
  const options = reactive({
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow',
      },
    },
    grid: {
      top: 10,
      left: 0,
      right: 10,
      bottom: 10,
      containLabel: true,
    },
    xAxis: {
      type: 'category',
      data: ['一月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月'],
      axisLine: {
        lineStyle: {
          color: '#8c8e9e',
          width: 1,
        },
      },
    },
    yAxis: {
      type: 'value',
      axisTick: {
        show: false,
      },
      axisLine: {
        lineStyle: {
          color: '#8c8e9e',
          width: 1,
        },
      },
      axisLabel: {
        formatter: function (value) {
          return value + '分钟'; // 格式化标签
        },
        textStyle: {
          fontSize: 14,
        },
      },
      splitLine: {
        lineStyle: {
          color: '#181e3d',
        },
      },
    },
    series: [
      {
        name: '平均停留时长',
        type: 'line',
        smooth: true,
        symbol: 'circle',
        symbolSize: 3,
        itemStyle: {
          color: '#3498dc', // 拐点填充颜色
          borderColor: '#fff', // 拐点边框颜色
          borderWidth: 1, // 拐点边框宽度
          shadowColor: 'rgba(0,0,0,0.5)', // 拐点阴影颜色
          shadowBlur: 5, // 拐点阴影模糊度
        },
        lineStyle: {
          width: 2,
          color: '#4e70cb',
        },
        data: getRandomNumber(12, 19),
      },
      {
        name: '最长停留时长',
        type: 'line',
        smooth: true,
        symbol: 'circle',
        symbolSize: 3,
        itemStyle: {
          color: '#3498dc', // 拐点填充颜色
          borderColor: '#fff', // 拐点边框颜色
          borderWidth: 1, // 拐点边框宽度
          shadowColor: 'rgba(0,0,0,0.5)', // 拐点阴影颜色
          shadowBlur: 5, // 拐点阴影模糊度
        },
        lineStyle: {
          width: 2,
          color: '#81cf6a',
        },
        data: getRandomNumber(12, 19),
      },
      {
        name: '最短停留时长',
        type: 'line',
        smooth: true,
        symbol: 'circle',
        symbolSize: 3,
        itemStyle: {
          color: '#3498dc', // 拐点填充颜色
          borderColor: '#fff', // 拐点边框颜色
          borderWidth: 1, // 拐点边框宽度
          shadowColor: 'rgba(0,0,0,0.5)', // 拐点阴影颜色
          shadowBlur: 5, // 拐点阴影模糊度
        },
        lineStyle: {
          width: 2,
          color: '#ffc642',
        },
        data: getRandomNumber(12, 69),
      },
    ],
  });
</script>

<style lang="less" scoped>
  @import '@/design/serviceArea/public.less';
  .stop-data {
    width: 100%;
    height: 250px;
  }
</style>

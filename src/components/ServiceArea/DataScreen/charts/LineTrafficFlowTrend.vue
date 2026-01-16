<template>
  <TitleRightArrow title="车流量趋势分析" />
  <div class="traffic-flow-trend mt-10px">
    <div class="flex justify-between top">
      <p class="p-dark-color">车流量趋势分析</p>
      <ul class="flex">
        <li v-for="(item, index) in dateArr" :key="index" :class="activeTab == item ? 'active-tab' : ''" class="p-dark-color">{{ item }}</li>
      </ul>
    </div>
    <Chart :options="options" height="250px" />
  </div>
</template>
<script lang="ts" setup>
  import TitleRightArrow from '../components/TitleRightArrow.vue';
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
      top: '30px',
      left: '20px',
      right: '10px',
      bottom: '10px',
      containLabel: true,
    },
    xAxis: {
      type: 'category',
      data: times.value,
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
          return value; // 格式化标签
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
        name: '进入',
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
          width: 1,
          color: '#3656ff',
        },
        data: getRandomNumber(24),
        areaStyle: {
          normal: {
            color: new echarts.graphic.LinearGradient(
              0,
              0,
              0,
              1,
              [
                {
                  offset: 0,
                  color: 'rgba(54, 86, 255, .6)',
                },
                {
                  offset: 0.8,
                  color: 'rgba(54, 86, 255, .1)',
                },
              ],
              false,
            ),
            shadowColor: 'rgba(0, 0, 0, 0.1)',
            shadowBlur: 10,
          },
        },
      },
      {
        name: '离开',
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
          width: 1,
          color: '#f44e48',
        },
        data: getRandomNumber(24),
        areaStyle: {
          normal: {
            color: new echarts.graphic.LinearGradient(
              0,
              0,
              0,
              1,
              [
                {
                  offset: 0,
                  color: 'rgba(255, 77, 79, .6)',
                },
                {
                  offset: 0.8,
                  color: 'rgba(255, 77, 79, .1)',
                },
              ],
              false,
            ),
            shadowColor: 'rgba(0, 0, 0, 0.1)',
            shadowBlur: 10,
          },
        },
      },
      {
        name: '净流量',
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
          width: 1,
          color: '#40c831',
        },
        data: getRandomNumber(24),
        areaStyle: {
          normal: {
            color: new echarts.graphic.LinearGradient(
              0,
              0,
              0,
              1,
              [
                {
                  offset: 0,
                  color: 'rgba(64,200,49,.6)',
                },
                {
                  offset: 0.8,
                  color: 'rgba(64,200,49,.2)',
                },
              ],
              false,
            ),
            shadowColor: 'rgba(0, 0, 0, 0.1)',
            shadowBlur: 10,
          },
        },
      },
    ],
  });
</script>

<style lang="less" scoped>
  @import '@/design/serviceArea/public.less';
  .traffic-flow-trend {
    width: 100%;
    height: 250px;

    .top {
      p {
        font-size: 12px;
      }
      ul {
        li {
          padding: 4px 6px;
          border-radius: 4px;
          background-color: rgba(0, 0, 0, 0.2);
          cursor: pointer;
          line-height: 1;
          font-size: 12px;
        }
        .active-tab {
          background-color: #3656ff;
          color: #fff;
        }
      }
    }
  }
</style>

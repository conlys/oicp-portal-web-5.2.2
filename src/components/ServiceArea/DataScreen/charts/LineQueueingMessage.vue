<template>
  <TitleRightArrow title="排队车辆数与排队时长信息">
    <div class="flex tabs">
      <ul class="flex justify-end">
        <li v-for="item in tabsList" :key="item.id" :class="{ 'active-tab': activeRadio == item.id }" @click="handleTabs(item)">{{ item.fullName }}</li>
      </ul>
    </div> 
  </TitleRightArrow> 
  <div class="queueing-message">
    <Chart :options="options" height="210px" />
  </div>
</template>
<script lang="ts" setup>
  import { reactive, ref } from 'vue';
  import { Chart } from '@/components/Chart';
  import * as echarts from 'echarts';
  import TitleRightArrow from '../components/TitleRightArrow.vue';
  import { generateRecent24Hours } from './hooks';
  const activeRadio = ref('1');
  const tabsList = [
    { fullName: '当日', id: '1' },
    { fullName: '近30日', id: '3' },
    { fullName: '今年', id: '4' },
  ];
  function handleTabs(item) {
    activeRadio.value = item.id;
  }
  const options = reactive({
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow',
      },
    },
    grid: {
      top: '10px',
      left: '10px',
      right: 0,
      bottom: '10px',
      containLabel: true,
    },
    xAxis: {
      type: 'category',
      data: generateRecent24Hours(3),
      axisLine: {
        lineStyle: {
          color: '#8c8e9e',
          width: 1,
        },
      },
    },
    yAxis: [
      {
        type: 'value',
        name: '排队车辆数',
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
            return value + '辆'; // 格式化标签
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
      {
        type: 'value',
        name: '时长',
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
            return value + '小时'; // 格式化标签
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
    ],
    series: [
      {
        name: '排队车辆数',
        type: 'line',
        smooth: true,
        symbol: 'circle',
        symbolSize: 4,
        itemStyle: {
          color: '#3498dc', // 拐点填充颜色
          borderColor: '#fff', // 拐点边框颜色
          borderWidth: 1, // 拐点边框宽度
          shadowColor: 'rgba(0,0,0,0.5)', // 拐点阴影颜色
          shadowBlur: 4, // 拐点阴影模糊度
        },
        lineStyle: {
          width: 1,
          color: {
            type: 'linear', // 线性渐变
            x: 0,
            y: 0,
            x2: 1,
            y2: 0, // 渐变方向（水平）
            colorStops: [
              { offset: 0, color: '#47c2d3' }, // 起始颜色
              { offset: 1, color: '#3498dc' }, // 结束颜色
            ],
            globalCoord: false, // 相对坐标
          },
        },
        data: [34, 45, 56, 67, 78, 32, 12, 20],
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
                  color: '#184467',
                },
                {
                  offset: 0.8,
                  color: '#0c2039',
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
        name: '排队时长',
        type: 'line',
        smooth: true,
        symbol: 'circle',
        symbolSize: 4,
        itemStyle: {
          color: '#3498dc', // 拐点填充颜色
          borderColor: '#fff', // 拐点边框颜色
          borderWidth: 1, // 拐点边框宽度
          shadowColor: 'rgba(0,0,0,0.5)', // 拐点阴影颜色
          shadowBlur: 4, // 拐点阴影模糊度
        },
        lineStyle: {
          width: 1,
          color: '#e9c15c',
        },
        data: [3, 5, 6, 7, 7, 2, 2, 5],
        yAxisIndex: 1,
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
                  color: '#4f5554',
                },
                {
                  offset: 0.8,
                  color: '#1e3850',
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

  function getRandomNumber(length) {
    let array: number[] = [];
    for (let i = 0; i < length; i++) {
      const num = Math.floor(Math.random() * 4901) + 100;
      array.push(num);
    }
    return array;
  }
</script>
<style lang="less" scoped>
  .tabs {
    ul {
      background-color: #151a2e;
      padding: 5px;
      li {
        padding: 5px 10px;
        border-radius: 4px;
        color: #838c99;
        font-size: clamp(12px, 0.6vw, 16px);
        line-height: 1;
        cursor: pointer;
      }
      .active-tab {
        background-color: #165dff;
        color: #fff;
      }
    }
    span {
      font-size: clamp(12px, 0.7vw, 16px);
      cursor: pointer;
    }
  }
  .queueing-message {
    width: 100%;
    height: 210px;
  }
</style>

<template>
  <TitleRightArrow title="本周满意度趋势" />
  <div class="satisfaction">
    <Chart :options="options" class="mt-10px" height="100%" />
  </div>
</template>
<script lang="ts" setup>
  import { reactive, ref } from 'vue';
  import { Chart } from '@/components/Chart';
  import * as echarts from 'echarts';
  import TitleRightArrow from '../components/TitleRightArrow.vue';

  const options = reactive({
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow',
      },
      formatter: params => {
        return `${params[0].axisValue}：${params[0].value}%`;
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
      data: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
      axisLine: {
        lineStyle: {
          color: '#8c8e9e',
          width: 1,
        },
      },
    },
    yAxis: {
      type: 'value',
      name: '满意度',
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
          return value + '%'; // 格式化标签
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
        name: '充电量',
        type: 'line',
        smooth: true,
        symbol: 'circle',
        symbolSize: 10,
        itemStyle: {
          color: '#3498dc', // 拐点填充颜色
          borderColor: '#fff', // 拐点边框颜色
          borderWidth: 2, // 拐点边框宽度
          shadowColor: 'rgba(0,0,0,0.5)', // 拐点阴影颜色
          shadowBlur: 5, // 拐点阴影模糊度
        },
        lineStyle: {
          width: 5,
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
        data: [34, 45, 56, 67, 78, 32, 12],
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
  .satisfaction {
    width: 100%;
    height: 210px;

    .mt-10px {
      height: 100%;
    }
  }
</style>

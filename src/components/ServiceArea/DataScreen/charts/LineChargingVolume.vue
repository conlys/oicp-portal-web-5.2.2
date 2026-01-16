<template>
  <TitleRightArrow title="充电量趋势分析" />
  <div class="charging-volume">
    <ul class="flex tabs justify-end">
      <li v-for="item in tabs" :key="item.id" :class="{ 'active-box': activeTab == item.id }" @click="tabsChange(item)" class="ml-10px">{{ item.fullName }}</li>
    </ul>
    <Chart :options="options" class="mt-10px" height="calc(100% - 34px)" />
  </div>
</template>
<script lang="ts" setup>
  import { reactive, ref } from 'vue';
  import { Chart } from '@/components/Chart';
  import * as echarts from 'echarts';
  import TitleRightArrow from '../components/TitleRightArrow.vue';

  const tabs = [
    { fullName: '今日分时', id: '1' },
    { fullName: '近30天', id: '2' },
    { fullName: '近12月', id: '3' },
  ];
  const activeTab = ref('1');

  const options = reactive({
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow',
      },
      formatter: params => {
        return `${params[0].axisValue}：${params[0].value}kWh`;
      },
    },
    grid: {
      top: '30px',
      left: '10px',
      right: '10px',
      bottom: '10px',
      containLabel: true,
    },
    xAxis: {
      type: 'category',
      data: generateRecent24Hours(),
      axisLine: {
        lineStyle: {
          color: '#dfe5f1',
          width: 1,
        },
      },
    },
    yAxis: {
      type: 'value',
      name: '充电量（kWh）',
      axisTick: {
        show: false,
      },
      axisLine: {
        lineStyle: {
          color: '#dfe5f1',
          width: 1,
        },
      },
      axisLabel: {
        textStyle: {
          fontSize: 14,
        },
      },
      splitLine: {
        lineStyle: {
          color: '#dfe5f1',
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
        showSymbol: false,
        lineStyle: {
          normal: {
            width: 3,
            color: '#3498dc',
          },
        },
        data: [1220, 3232, 2301, 5334, 1390, 3330, 132, 1220, 3232, 2301, 5334, 1390],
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

  function generateRecent24Hours() {
    const now = new Date();
    const times = [];
    for (let i = 0; i < 12; i++) {
      let time = new Date(now);
      time.setHours(now.getHours() - i * 2);
      time.setMinutes(0);
      time.setSeconds(0);
      times.push(time.toISOString().slice(11, 16));
    }
    return times.reverse();
  }

  const tabsChange = item => {
    activeTab.value = item.id;
    options.series[0].data = getRandomNumber(12);
  };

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
  .charging-volume {
    width: 100%;
    height: 310px;

    .mt-10px {
      height: 100%;
    }

    .tabs {
      li {
        color: #6c8aac;
        background: linear-gradient(to bottom, #0c1436, #0f2453);
        font-size: clamp(12px, 1vw, 20px);
        padding: 2px 10px;
        border-radius: 2px;
        border: 1px solid #042b56;
        cursor: pointer;
      }
      .active-box {
        color: #aac9e6;
        background: linear-gradient(to bottom, #0e173b, #113b81);
        border-color: #1c6ec2;
      }
    }
  }
</style>

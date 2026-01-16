<template>
  <TitleRightArrow title="客流数据统计">
    <div class="flex tabs">
      <ul class="flex justify-end mr-10px">
        <li v-for="item in tabsList" :key="item.id" :class="{ 'active-tab': activeRadio == item.id }" @click="handleTabs(item)">{{ item.fullName }}</li>
      </ul>
      <span><RedoOutlined /></span>
    </div>
  </TitleRightArrow>
  <div class="number-passenger-data">
    <div class="flex justify-between mt-10px data-board">
      <ul class="flex-col items-center">
        <p class="mb-10px">总客流量</p>
        <Statistic :value="boardData.value1" :valueStyle="{ color: '#fff', fontSize: 'clamp(16px, 1.1vw, 20px)' }" />
      </ul>
      <ul class="flex-col items-center">
        <p class="mb-10px">总客流量</p>
        <Statistic :value="boardData.value2" :valueStyle="{ color: '#fff', fontSize: 'clamp(16px, 1.1vw, 20px)' }" />
      </ul>
      <ul class="flex-col items-center">
        <p class="mb-10px">总客流量</p>
        <Statistic :value="boardData.value3" :valueStyle="{ color: '#fff', fontSize: 'clamp(16px, 1.1vw, 20px)' }" />
      </ul>
    </div>
    <div class="chart">
      <div ref="chartBarRef" style="width: 100%; height: 100%"></div>
    </div>
  </div>
</template>
<script lang="ts" setup>
  import TitleRightArrow from '../components/TitleRightArrow.vue';
  import { RedoOutlined } from '@ant-design/icons-vue';
  import { Statistic } from 'ant-design-vue';
  import * as echarts from 'echarts';
  import { onMounted, ref, shallowRef, unref } from 'vue';
  const props = defineProps({
    value: {
      type: Array,
      default: () => [
        [20, 30, 40, 10, 50, 20, 30, 40, 10],
        [260, 360, 460, 160, 560, 360, 460, 160, 560],
        [120, 130, 140, 110, 150, 130, 140, 110, 150],
        [360, 460, 560, 460, 360, 460, 560, 460, 360],
      ],
    },
    xAxisLabel: {
      type: Array,
      default: () => [],
    },
    areaColor: {
      type: Array,
      default: () => ['#2685F8', '#2685F8'],
    },
  });
  const activeRadio = ref('1');
  const tabsList = [
    { fullName: '日', id: '1' },
    { fullName: '周', id: '2' },
    { fullName: '月', id: '3' },
    { fullName: '季', id: '4' },
    { fullName: '年', id: '5' },
  ];
  function handleTabs(item) {
    activeRadio.value = item.id;
  }

  const boardData = ref({
    value1: 1000,
    value2: 2000,
    value3: 3000,
  });

  const options = ref({
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow',
      },
    },
    xAxis: {
      type: 'category',
      data: generateRecent24Hours(),
      axisLine: {
        onZero: true, // 确保x轴与y轴的0点对齐
        lineStyle: {
          color: 'rgba(204,187,225,0.5)',
        },
      },
      splitLine: {
        color: '#6d7486',
      },
    },
    yAxis: {
      type: 'value',
      splitNumber: 4,
      axisLabel: {
        color: '#6d7486',
      },
      axisTick: {
        show: true,
      },
    },
    series: [
      {
        name: '总体客流量',
        type: 'bar',
        data: props.value[0],
        barMaxWidth: 20,
        barMinHeight: 1,
        itemStyle: {
          barBorderRadius: [4, 4, 0, 0],
          color: '#165dff',
        },
        barWidth: '30%',
        barGap: '5%',
        barCategoryGap: '20%',
      },
      {
        name: '到店客流量',
        type: 'bar',
        data: props.value[1],
        barMaxWidth: 20,
        barMinHeight: 1,
        itemStyle: {
          barBorderRadius: [4, 4, 0, 0],
          color: '#2c848e',
        },
        barWidth: '30%',
        barGap: '5%',
        barCategoryGap: '20%',
      },
      {
        name: '路过客流量',
        type: 'bar',
        data: props.value[2],
        barMaxWidth: 20,
        barMinHeight: 1,
        itemStyle: {
          barBorderRadius: [4, 4, 0, 0],
          color: '#4a2492',
        },
        barWidth: '30%',
        barGap: '5%',
        barCategoryGap: '20%',
      },
      {
        name: '预测客流量',
        type: 'line',
        data: props.value[3],
        smooth: true,
        symbol: 'circle',
        symbolSize: 10,
        showSymbol: false,
        lineStyle: {
          normal: {
            width: 2,
            type: 'dashed',
            color: '#3498dc',
          },
        },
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
                  color: 'rgba(248, 125, 0, .3)',
                },
                {
                  offset: 0.8,
                  color: 'rgba(248, 125, 0, .2)',
                },
              ],
              false,
            ),
            shadowColor: 'rgba(0, 0, 0, 0.1)',
            shadowBlur: 10,
          },
        },
        markPoint: {
          data: [
            { type: 'max', name: '', symbol: 'pin', symbolSize: 20, itemStyle: { color: '#FF6347' } },
            { type: 'min', name: '', symbol: 'pin', symbolSize: 20, itemStyle: { color: '#4682B4' } },
          ],
          label: {
            show: true,
            position: 'top',
            formatter: function (params) {
              return params.value;
            },
          },
        },
      },
    ],
    grid: { left: 20, right: 20, top: 30, bottom: 10, containLabel: true },
  });
  const chartBarRef = ref(null);
  let chartInstance: echarts.ECharts | null = null;
  const geBarChart = () => {
    chartInstance = echarts.init(unref(chartBarRef));
    chartInstance.setOption(options.value);
  };
  //   const reloadChart = data => {
  //     options.value.series[0].data = data.values;
  //     options.value.xAxis.data = data.names;
  //     chartInstance.setOption(options.value, true);
  //   };
  function generateRecent24Hours() {
    const now = new Date();
    const times = [];
    for (let i = 0; i < 8; i++) {
      let time = new Date(now);
      time.setHours(now.getHours() - i * 3);
      time.setMinutes(0);
      time.setSeconds(0);
      times.push(time.toISOString().slice(11, 16));
    }
    return times.reverse();
  }
  onMounted(() => {
    geBarChart();
  });
</script>
<style scoped lang="less">
  @import '@/design/serviceArea/public.less';

  ::v-deep(.ant-radio-button) {
    outline: none;
    background-color: red !important;
  }
  .tabs {
    ul {
      background-color: #151a2e;
      padding: 5px;
      li {
        padding: 5px 10px;
        border-radius: 4px;
        color: #838c99;
        font-size: clamp(12px, 0.7vw, 16px);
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
  .number-passenger-data {
    .data-board {
      padding: 0 20px 10px;
      ul {
        width: 25%;
        height: 60px;
        background-image: url('@/assets/images/serviceArea/stall/number_passenger_data.png');
        background-size: 100% 100%;
        background-position: bottom center;
        background-repeat: no-repeat;
        p {
          color: #fff;
          font-size: clamp(12px, 0.8vw, 16px);
        }
      }
    }
    .chart {
      width: 100%;
      height: 300px;
    }
  }
</style>

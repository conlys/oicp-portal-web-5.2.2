<template>
  <TitleRightArrow title="危化品车流量分析">
    <div class="flex tabs">
      <ul class="flex justify-end mr-10px">
        <li v-for="item in tabsList" :key="item.id" :class="{ 'active-tab': activeRadio == item.id }" @click="handleTabs(item)">{{ item.fullName }}</li>
      </ul>
    </div>
  </TitleRightArrow>
  <div class="number-passenger-data">
    <div ref="chartBarRef" style="width: 100%; height: 100%"></div>
  </div>
</template>
<script lang="ts" setup>
  import TitleRightArrow from '../components/TitleRightArrow.vue';
  import * as echarts from 'echarts';
  import { onMounted, ref, shallowRef, unref } from 'vue';
  const props = defineProps({
    value: {
      type: Array,
      default: () => [
        [20, 30, 40, 10, 50, 20, 30, 40, 10],
        [260, 360, 460, 160, 560, 360, 460, 160, 560],
        [12, 13, 14, 11, 15, 13, 14, 11, 15],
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
    { fullName: '当日', id: '1' },
    { fullName: '本周', id: '2' },
    { fullName: '近30日', id: '3' },
    { fullName: '今年', id: '4' },
  ];
  function handleTabs(item) {
    activeRadio.value = item.id;
  }

  const options = ref({
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow',
      },
      formatter: function (params) {
        let res = '';
        params.forEach(param => {
          if (param.seriesName === '占比') {
            res += param.seriesName + ': ' + param.value + '%<br/>';
          } else {
            res += param.seriesName + ': ' + param.value + '<br/>';
          }
        });
        return res;
      },
    },
    legend: {
      x: '46%',
      top: '0%',
      left: 'center',
      textStyle: {
        color: '#90979c',
      },
      data: ['总车流量', '危化品车', '占比'],
    },
    xAxis: {
      type: 'category',
      data: generateRecent24Hours(),
      splitLine: {
        color: '#6d7486',
      },
      axisLine: { show: false },
    },
    yAxis: [
      {
        type: 'value',
        name: '车辆数',
        position: 'left',
        axisLabel: {
          color: '#6d7486',
          formatter: function (value) {
            return value + '辆'; // 格式化标签
          },
        },
        splitLine: {
          show: true,
          lineStyle: {
            color: '#fff',
            width: 1,
            type: 'dashed',
          },
        },
        axisTick: {
          show: true,
        },
      },
      {
        type: 'value',
        name: '占比',
        position: 'right',
        axisLine: { show: false },
        axisLabel: {
          color: '#6d7486',
          formatter: function (value) {
            return value + '%'; // 格式化标签
          },
        },
      },
    ],
    series: [
      {
        name: '危化品车',
        type: 'bar',
        position: 'left',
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
        name: '总车流量',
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
        name: '占比',
        type: 'line',
        data: props.value[2],
        yAxisIndex: 1,
        smooth: true,
        symbol: 'circle',
        symbolSize: 10,
        showSymbol: false,
        lineStyle: {
          normal: {
            width: 2,
            color: '#3ad327',
          },
        },
      },
    ],
    grid: { left: 0, right: 0, top: '15%', bottom: 10, containLabel: true },
  });
  const chartBarRef = ref(null);
  let chartInstance: echarts.ECharts | null = null;
  const geBarChart = () => {
    chartInstance = echarts.init(unref(chartBarRef));
    chartInstance.setOption(options.value);
  };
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
    width: 100%;
    height: 300px;
  }
</style>

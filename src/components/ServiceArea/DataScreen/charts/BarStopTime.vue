<template>
  <TitleRightArrow title="车型停留时长对比" />
  <div class="stop-time">
    <Chart :options="options" class="mt-10px" height="300px" />
  </div>
</template>
<script lang="ts" setup>
  import TitleRightArrow from '../components/TitleRightArrow.vue';
  import { Chart } from '@/components/Chart';
  import { onMounted, ref, shallowRef, unref } from 'vue';

  const options = ref({
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow',
      },
    },
    legend: {
      show: false,
    },
    xAxis: {
      type: 'category',
      data: ['小型客车', '大型客车', '货车', '危化品车', '新能源车'],
      splitLine: {
        lineStyle: {
          color: '#67769f',
        },
      },
    },
    yAxis: {
      type: 'value',
      splitLine: {
        lineStyle: {
          color: '#67769f',
        },
      },
      axisLabel: {
        color: '#67769f',
        formatter: function (value) {
          return value + '分钟'; // 格式化标签
        },
      },
    },
    series: [
      {
        name: '平均停留时长',
        type: 'bar',
        barWidth: '30%',
        itemStyle: {
          barBorderRadius: [4, 4, 0, 0],
          color: '#00c4b3',
        },
        data: [182, 234, 34, 104, 744],
      },
      {
        name: '充电时长',
        type: 'bar',
        barWidth: '30%',
        itemStyle: {
          barBorderRadius: [4, 4, 0, 0],
          color: '#5e7cff',
        },
        data: [203, 189, 234, 970, 744],
      },
    ],
    grid: { left: 0, right: 0, top: 10, bottom: 10, containLabel: true },
  });
</script>
<style scoped lang="less">
  @import '@/design/serviceArea/public.less';

  ::v-deep(.ant-radio-button) {
    outline: none;
    background-color: red !important;
  }
  .stop-time {
    width: 100%;
  }
</style>

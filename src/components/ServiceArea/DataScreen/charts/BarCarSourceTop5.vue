<template>
  <TitleRightArrow title="车流量来源TOP5" />
  <div class="car-source-top5">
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
      type: 'value',
      splitLine: {
        lineStyle: {
          color: '#fff',
          type: 'dashed',
        },
      },
      boundaryGap: [0, 0.01],
    },
    yAxis: {
      type: 'category',
      data: ['河北', '天津', '山东', '河南', '山西'],
    },
    series: [
      {
        name: '2011',
        type: 'bar',
        barWidth: '50%',
        data: [18203, 23489, 29034, 104970, 131744],
      },
    ],
    grid: { left: 20, right: 30, top: 10, bottom: 10, containLabel: true },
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
  .car-source-top5 {
    width: 100%;
  }
</style>

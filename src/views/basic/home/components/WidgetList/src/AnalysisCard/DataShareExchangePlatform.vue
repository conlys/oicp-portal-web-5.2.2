<template>
  <div class="h-full grid grid-cols-4 gap-x-2.5 overflow-hidden">
    <Chart :options="chartOptions1" height="100%" />
    <Chart :options="chartOptions2" height="100%" />
    <Chart :options="chartOptions3" height="100%" />
    <Chart :options="chartOptions4" height="100%" />
  </div>
</template>

<script lang="ts" setup>
  import { onMounted, ref } from 'vue';
  // import reqFns from './config/api';
  import { Chart } from '@/components/Chart';
  import { cloneDeep, merge } from 'lodash-es';
  import { EChartsOption } from 'echarts';
  import { gaugeOptions, gaugeSeriesItem } from './config/gaugeOptions';
  import { lineOption, baseLineSeries } from './config/lineOption';

  defineOptions({
    name: 'DataShareExchangePlatform',
    inheritAttrs: false,
  });

  const props = defineProps({
    fun: { type: String, default: '' },
  });

  const chartOptions1 = ref<EChartsOption>(cloneDeep(gaugeOptions));
  const chartOptions2 = ref<EChartsOption>(cloneDeep(lineOption));
  const chartOptions3 = ref<EChartsOption>(cloneDeep(lineOption));
  const chartOptions4 = ref<EChartsOption>(cloneDeep(lineOption));

  // onMounted(async () => {
  //   const data = await reqFns[props.fun]();
  //   if (!Array.isArray(data) || !data.length) return;
  //   // 业务系统入湖
  //   const latestData = data[data.length - 1];
  //   const { bizDate, rhCount, ghRhCount } = latestData;
  //   const rhRate = rhCount && ghRhCount ? ((rhCount / ghRhCount) * 100).toFixed(2) + '%' : '--';
  //   const chartData1 = [
  //     {
  //       bizDate,
  //       name: '入湖数',
  //       value: rhCount ?? 0,
  //       title: {
  //         offsetCenter: ['0%', '-40%'],
  //       },
  //       detail: {
  //         valueAnimation: true,
  //         offsetCenter: ['0%', '-20%'],
  //       },
  //     },
  //     {
  //       bizDate,
  //       name: '规划入湖数',
  //       value: ghRhCount ?? 0,
  //       title: {
  //         offsetCenter: ['0%', '20%'],
  //       },
  //       detail: {
  //         valueAnimation: true,
  //         offsetCenter: ['0%', '40%'],
  //       },
  //     },
  //   ];
  //   chartOptions1.value = merge(chartOptions1.value, {
  //     title: { text: bizDate, subtext: `入湖率: ${rhRate}` },
  //     graphic: { invisible: true },
  //     series: [{ ...gaugeSeriesItem, data: chartData1, max: (ghRhCount ?? 0) > 100 ? ghRhCount : 100 }],
  //   });
  //   const dateList: any[] = [];
  //   // 结构化表数量
  //   const dataList2: any[] = [];
  //   // 结构化数据 条数和存储量
  //   const dataList31: any[] = [];
  //   const dataList32: any[] = [];
  //   // 非结构化数据 存储量
  //   const dataList4: any[] = [];
  //   data.forEach(item => {
  //     const { bizDate, jghCount, jghDataCount, jghDataStorage, fjghDataStorage } = item;
  //     dateList.push(bizDate);
  //     dataList2.push({ name: '结构化表数量', value: jghCount ?? 0 });
  //     dataList31.push({ name: '结构化数据条数', value: jghDataCount ?? 0 });
  //     dataList32.push({ name: '结构化数据存储量', value: jghDataStorage ?? 0 });
  //     dataList4.push({ name: '非结构化数据存储量', value: fjghDataStorage ?? 0 });
  //   });
  //   chartOptions2.value = merge(chartOptions2.value, {
  //     graphic: { invisible: true },
  //     title: {
  //       text: '结构化表统计',
  //       textStyle: { fontSize: 14 },
  //       left: 'center',
  //     },
  //     grid: {
  //       bottom: 10,
  //       top: 36,
  //     },
  //     xAxis: {
  //       data: dateList,
  //     },
  //     yAxis: [
  //       {
  //         name: '单位: 个',
  //       },
  //     ],
  //     series: [
  //       {
  //         ...baseLineSeries,
  //         name: '结构化表数量',
  //         data: dataList2,
  //       },
  //     ],
  //   });

  //   chartOptions3.value = merge(chartOptions3.value, {
  //     graphic: { invisible: true },
  //     title: {
  //       text: '结构化数据统计',
  //       textStyle: { fontSize: 14 },
  //       left: 'center',
  //     },
  //     grid: {
  //       bottom: 10,
  //       top: 36,
  //     },
  //     xAxis: {
  //       data: dateList,
  //     },
  //     series: [
  //       {
  //         ...baseLineSeries,
  //         name: '数据条数',
  //         data: dataList31,
  //       },
  //       {
  //         ...baseLineSeries,
  //         name: '数据存储量(gb)',
  //         data: dataList32,
  //       },
  //     ],
  //   });

  //   chartOptions4.value = merge(chartOptions4.value, {
  //     graphic: { invisible: true },
  //     title: {
  //       text: '非结构化数据统计',
  //       textStyle: { fontSize: 14 },
  //       left: 'center',
  //     },
  //     grid: {
  //       bottom: 10,
  //       top: 36,
  //     },
  //     xAxis: {
  //       data: dateList,
  //     },
  //     series: [
  //       {
  //         ...baseLineSeries,
  //         name: '非结构化数据存储量(gb)',
  //         data: dataList4,
  //       },
  //     ],
  //   });
  // });
</script>

<style scoped></style>

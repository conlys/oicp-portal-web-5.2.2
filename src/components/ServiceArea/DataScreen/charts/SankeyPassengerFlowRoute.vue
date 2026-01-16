<template>
  <TitleHexagon title="车辆停留时长分析" />
  <div class="passenger-flow-route mt-10px">
    <Chart :options="options" height="250px" />
  </div>
</template>
<script lang="ts" setup>
  import TitleHexagon from '../components/TitleHexagon.vue';
  import { Chart } from '@/components/Chart';
  import { reactive, ref } from 'vue';

  const options = reactive({
    grid: { left: 0, right: '-50%', top: 10, bottom: 10, containLabel: true },
    series: {
      type: 'sankey',
      layout: 'none',
      right: 30,
      emphasis: {
        focus: 'adjacency',
      },
      data: [
        { name: '入口', itemStyle: { color: '#fa814d' } },
        { name: '停车场', itemStyle: { color: '#fa72d0' } },
        { name: '餐厅区域', itemStyle: { color: '#ed6773' } },
        { name: '卫生区域', itemStyle: { color: '#44bbc2' } },
        { name: '便利店区域', itemStyle: { color: '#ffac4b' } },
        { name: '加油站区域', itemStyle: { color: '#4e70cb' } },
        { name: '出口', itemStyle: { color: '#29b5a7' } },
      ],
      links: [
        {
          source: '入口',
          target: '停车场',
          value: 5,
          lineStyle: { color: 'source' },
        },
        {
          source: '停车场',
          target: '餐厅区域',
          value: 3,
          lineStyle: { color: 'source' },
        },
        {
          source: '停车场',
          target: '卫生区域',
          value: 4,
          lineStyle: { color: 'source' },
        },
        {
          source: '停车场',
          target: '便利店区域',
          value: 2,
          lineStyle: { color: 'source' },
        },
        {
          source: '停车场',
          target: '加油站区域',
          value: 1,
          lineStyle: { color: 'source' },
        },
        {
          source: '餐厅区域',
          target: '便利店区域',
          value: 2,
          lineStyle: { color: 'source' },
        },
        {
          source: '餐厅区域',
          target: '卫生区域',
          value: 1,
          lineStyle: { color: 'source' },
        },
        {
          source: '餐厅区域',
          target: '出口',
          value: 2,
          lineStyle: { color: 'source' },
        },
        {
          source: '卫生区域',
          target: '便利店区域',
          value: 2,
          lineStyle: { color: 'source' },
        },
        {
          source: '卫生区域',
          target: '加油站区域',
          value: 1,
          lineStyle: { color: 'source' },
        },
        {
          source: '便利店区域',
          target: '加油站区域',
          value: 1,
          lineStyle: { color: 'source' },
        },
        {
          source: '便利店区域',
          target: '出口',
          value: 1,
          lineStyle: { color: 'source' },
        },
        {
          source: '加油站区域',
          target: '出口',
          value: 2,
          lineStyle: { color: 'source' },
        },
      ],
    },
  });
</script>

<style lang="less" scoped>
  @import '@/design/serviceArea/public.less';
  .passenger-flow-route {
    width: 100%;
    height: 250px;
  }
</style>

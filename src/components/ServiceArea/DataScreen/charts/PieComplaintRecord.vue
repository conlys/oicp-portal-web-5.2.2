<template>
  <TitleHexagon title="投诉记录跟踪管理" />
  <div class="complaint-record">
    <Chart :options="options" class="mt-10px" height="100%" />
  </div>
</template>
<script lang="ts" setup>
  import { reactive, ref } from 'vue';
  import { Chart } from '@/components/Chart';
  import * as echarts from 'echarts';
  import TitleHexagon from '../components/TitleHexagon.vue';

  const options = reactive({
    color: ['#ff4545', '#fc7c02', '#f0b50b', '#10c6c2', '#86909c'],
    tooltip: {
      trigger: 'item',
      formatter: '{a} <br/>{b} : {c} ({d}%)',
      backgroundColor: 'rgba(0,0,0,0.3)',
      textStyle: {
        color: '#fff',
        fontSize: 14,
      },
    },
    grid: {
      top: '30px',
      left: '10px',
      right: '10px',
      bottom: '10px',
      containLabel: true,
    },
    legend: {
      type: 'scroll',
      orient: 'vertical',
      right: 10,
      top: 40,
      itemGap: 20, // 图例项间距
      data: ['服务态度', '商品质量', '价格争议', '设施问题', '其他'],
      textStyle: {
        color: function (params) {
          // 根据图例名称获取对应颜色
          let index = options.series[0].data.findIndex(item => item.name === params.name);
          return index !== -1 ? options.color[index] : '#687F96'; // 默认颜色
        },
      },
    },
    series: [
      {
        name: '投诉类型',
        type: 'pie',
        radius: ['40%', '70%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 10,
          borderWidth: 4,
          borderColor: 'rgba(0,0,0,.3)',
        },
        center: ['30%', '50%'],
        label: { show: false },
        labelLine: { show: false },
        data: [
          { value: 50, name: '服务态度' },
          { value: 31, name: '商品质量' },
          { value: 27, name: '价格争议' },
          { value: 40, name: '设施问题' },
          { value: 4, name: '其他' },
        ],
      },
    ],
  });
</script>
<style lang="less" scoped>
  .complaint-record {
    width: 100%;
    height: 250px;

    .mt-10px {
      height: 100%;
    }
  }
</style>

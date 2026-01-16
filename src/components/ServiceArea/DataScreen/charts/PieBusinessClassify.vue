<template>
  <TitleHexagon title="商户业态分类" />
  <div class="business-classify">
    <Chart :options="options" class="mt-10px" height="100%" />
  </div>
</template>
<script lang="ts" setup>
  import { reactive, ref } from 'vue';
  import { Chart } from '@/components/Chart';
  import * as echarts from 'echarts';
  import TitleHexagon from '../components/TitleHexagon.vue';

  const options = reactive({
    color: ['#21E6A4', '#0783fa', '#caffc1', '#04d1fb', '#af6af6'],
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
      data: ['餐饮', '商超', '加油', '维修服务', '其他'],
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
        name: '商户业态分类',
        type: 'pie',
        radius: '65%',
        center: ['30%', '50%'],
        label: { show: false },
        labelLine: { show: false },
        data: [
          { value: 50, name: '餐饮' },
          { value: 31, name: '商超' },
          { value: 27, name: '加油' },
          { value: 40, name: '维修服务' },
          { value: 4, name: '其他' },
        ],
      },
    ],
  });
</script>
<style lang="less" scoped>
  .business-classify {
    width: 100%;
    height: 250px;

    .mt-10px {
      height: 100%;
    }
  }
</style>

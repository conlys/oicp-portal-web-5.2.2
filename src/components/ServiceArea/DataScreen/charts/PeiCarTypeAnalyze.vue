<template>
  <TitleRightArrow title="车辆结构分析" :btnStatus="true"></TitleRightArrow>
  <div ref="chartRef" class="parking-chart"></div>
</template>
<script setup lang="ts">
  import { ref, onMounted, onUnmounted } from 'vue';
  import * as echarts from 'echarts';
  import TitleRightArrow from '../components/TitleRightArrow.vue';

  let chartRef = ref<HTMLDivElement | null>(null);

  let myChart: echarts.ECharts | null = null;
  let colorList = ['#73DDFF', '#73ACFF', '#FDD56A', '#FDB36A', '#FD866A', '#9E87FF', '#58D5FF'];
  let arr = [
    { value: 123, name: '大货车' },
    { value: 102, name: '小车' },
    { value: 122, name: '危化品车' },
    { value: 137, name: '大客车' },
    { value: 109, name: '内部车辆' },
    { value: 111, name: '新能源' },
  ];
  onMounted(() => {
    if (!chartRef.value) return;
    myChart = echarts.init(chartRef.value, 'dark');

    let option = {
      backgroundColor: {
        type: 'linear',
        x: 0,
        y: 0,
        x2: 1,
        y2: 1,
        colorStops: [
          {
            offset: 0,
            color: '#0f2c70', // 0% 处的颜色
          },
          {
            offset: 1,
            color: '#091732', // 100% 处的颜色
          },
        ],
        globalCoord: false, // 缺省为 false
      },
      color: colorList,
      title: {
        x: 'center',
        y: 'center',
        textStyle: {
          color: '#fff',
          fontSize: 15,
        },
      },
      tooltip: {
        trigger: 'item',
      },
      series: [
        {
          type: 'pie',
          center: ['50%', '50%'],
          radius: ['24%', '35%'],
          clockwise: true,
          avoidLabelOverlap: true,
          hoverOffset: 15,
          itemStyle: {
            normal: {
              color: function (params) {
                return colorList[params.dataIndex];
              },
            },
          },
          label: {
            show: true,
            position: 'outside',
            formatter: '{a|{b}：{d}%}\n{hr|}',
            rich: {
              hr: {
                backgroundColor: 't',
                borderRadius: 3,
                width: 3,
                height: 3,
                padding: [3, 3, 0, -12],
              },
              a: {
                padding: [-30, 15, -20, 15],
              },
            },
            color: '#fff',
          },
          labelLine: {
            normal: {
              length: 20,
              length2: 30,
              lineStyle: {
                width: 1,
              },
            },
          },
          data: arr,
        },
        {
          name: '第一层环',
          type: 'pie',
          z: 2,
          tooltip: {
            show: false,
          },
          center: ['50%', '50%'],
          radius: ['45%', '58%'],
          hoverAnimation: false,
          clockWise: false,
          itemStyle: {
            normal: {
              // shadowBlur: 40,
              // shadowColor: 'rgba(0, 255, 255,.3)',
              color: 'rgba(1,15,80,.4)',
            },
            emphasis: {
              color: 'rgba(1,15,80,.4)',
            },
          },
          label: {
            show: false,
          },
          data: [100],
        },
        {
          name: '第二层环',
          type: 'pie',
          z: 1,
          tooltip: {
            show: false,
          },
          center: ['50%', '50%'],
          radius: ['58%', '76%'],
          hoverAnimation: false,
          clockWise: false,
          itemStyle: {
            normal: {
              // shadowBlur: 40,
              // shadowColor: 'rgba(0, 255, 255,.3)',
              color: 'rgba(0,15,69,.2)',
            },
            emphasis: {
              color: 'rgba(0,15,69,.2)',
            },
          },
          label: {
            show: false,
          },
          data: [100],
        },
      ],
    };
    //myChart.setOption(option);
    setInterval(function () {
      for (let index in arr) {
        arr[index].value = (Math.random() * 50 + 100).toFixed(0);
      }
      myChart.setOption(option);
    }, 1000);
  });
  onUnmounted(() => {
    if (myChart.value) {
      myChart.value.dispose();
    }
  });
</script>
<style scoped lang="less">
  .parking-chart {
    width: 100%;
    height: 300px;
    background-color: #001f4d;
    border-radius: 4px;
  }
</style>

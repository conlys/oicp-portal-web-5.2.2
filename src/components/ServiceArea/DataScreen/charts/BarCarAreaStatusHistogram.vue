<template>
  <div class="title">
    <RightLiftTitle title="停车位使用情况"></RightLiftTitle>
  </div>
  <div ref="chartRef" class="parking-chart"></div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue";
import * as echarts from 'echarts'
import RightLiftTitle from "@/components/ServiceArea/DataScreen/components/TitleLAndR.vue";

// 数据定义
const chartData = [
  { name: '小车位', total: 60, occupied: 30 },
  { name: '大车位', total: 50, occupied: 20 },
  { name: '危化品车位', total: 35, occupied: 15 },
  { name: '无障碍车位', total: 45, occupied: 20 },
  { name: '充电车位', total: 35, occupied: 10 }
]

// 初始化图表
const chartRef = ref<HTMLDivElement | null>(null)
let chartInstance: echarts.ECharts | null = null

onMounted(() => {
  if (!chartRef.value) return

  // 初始化 ECharts 实例
  chartInstance = echarts.init(chartRef.value, 'dark')

  // 配置项
  const option = {
    tooltip: {
      trigger: 'item',
      axisPointer: {
        type: 'shadow'
      },
      formatter: (params: any) => {
        const data = params.data
        const name = params.name
        return `
          <div style="padding: 8px; background: rgba(0,0,0,0.8); border-radius: 4px; color: white;">
            <strong>${name}</strong><br/>
            总数 ${data.total}<br/>
            占用 ${data.occupied}
          </div>
        `
      }
    },
    legend: {
      top: '5%',
      left: 'center',
      data: ['实时占用数', '停车位总数'],
      textStyle: {
        color: '#fff'
      },
      itemWidth: 12,
      itemHeight: 8
    },
    grid: {
      left: '10%',
      right: '10%',
      bottom: '15%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: chartData.map(item => item.name),
      axisLabel: {
        color: '#fff',
        fontSize: 12
      },
      axisLine: {
        lineStyle: {
          color: '#404040'
        }
      },
      splitLine: {
        show: false
      }
    },
    yAxis: {
      type: 'value',
      max: 100,
      axisLabel: {
        color: '#fff',
        fontSize: 12
      },
      axisLine: {
        lineStyle: {
          color: '#404040'
        }
      },
      splitLine: {
        lineStyle: {
          color: '#2d2d2d',
          type: 'dashed'
        }
      }
    },
    series: [
      {
        name: '实时占用数',
        type: 'bar',
        stack: 'total',
        barWidth: '30%',
        label: {
          show: true,
          position: 'insideBottom',
          color: '#fff'
        },
        itemStyle: {
          color: '#0059c2'
        },
        data: chartData.map(item => item.occupied)
      },
      {
        name: '停车位总数',
        type: 'bar',
        stack: 'total',
        barWidth: '30%',
        label: {
          show: true,
          position: 'top',
          color: '#fff'
        },
        itemStyle: {
          color: '#0099ff'
        },
        data: chartData.map(item => item.total - item.occupied)
      }
    ]
  }

  // 设置配置项
  chartInstance.setOption(option)

  // 响应式更新
  window.addEventListener('resize', () => {
    chartInstance?.resize()
  })
})

// 组件销毁时清理
onUnmounted(() => {
  chartInstance?.dispose()
})
</script>

<style lang="less" scoped>
.title{
  margin:10px 0;
}
.parking-chart {
  width: 100%;
  height: 400px;
  background-color: #001f4d;
  border-radius: 4px;
}
</style>


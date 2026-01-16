<template>
  <div ref="chartRef" class="dual-y-axis-chart"></div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import * as echarts from 'echarts'
import RightLiftTitle from "@/components/ServiceArea/DataScreen/components/TitleLAndR.vue";

// 时间轴数据
const timeData = ['9:00', '11:00', '13:00', '15:00', '17:00', '19:00', '21:00', '23:00', '01:00', '03:00', '05:00', '07:00']

// 模拟数据
const totalData = [8, 9, 10, 11, 10, 9, 10, 12, 13, 14, 12, 10]
const occupiedData = [5, 6, 4, 3, 4, 5, 6, 8, 10, 9, 6, 2]

// 计算占有率（百分比）
const occupancyRateData = occupiedData.map((val, index) => (val / totalData[index]) * 100)

// 初始化图表
const chartRef = ref<HTMLDivElement | null>(null)
let chartInstance: echarts.ECharts | null = null

onMounted(() => {
  if (!chartRef.value) return

  // 初始化 ECharts 实例
  chartInstance = echarts.init(chartRef.value, 'dark')

  // 配置项
  const option = {
    backgroundColor: '#0D1334',
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      },
      formatter: (params: any) => {
        const time = params[0].axisValue
        const total = params[0].data
        const occupied = params[1]?.data || 0
        const rate = params[2]?.data || 0
        return `
          <div style="padding: 8px; background: rgba(0,0,0,0.8); border-radius: 4px; color: white;">
            <strong>${time}</strong><br/>
            总数 ${total}<br/>
            占有数 ${occupied}<br/>
            占有率 ${rate.toFixed(1)}%
          </div>
        `
      }
    },
    legend: {
      top: '5%',
      left: 'center',
      data: ['总数', '占有数'],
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
      data: timeData,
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
    yAxis: [
      {
        type: 'value',
        name: '单位：个',
        position: 'left',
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
        },
        max: 15
      },
      {
        type: 'value',
        name: '单位：% ',
        position: 'right',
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
        },
        max: 100
      }
    ],
    series: [
      {
        name: '总数',
        type: 'line',
        yAxisIndex: 0,
        smooth: true,
        lineStyle: {
          color: '#0099ff'
        },
        areaStyle: {
          color: 'rgba(0, 153, 255, 0.2)'
        },
        symbol: 'circle',
        symbolSize: 8,
        data: totalData
      },
      {
        name: '占有数',
        type: 'line',
        yAxisIndex: 0,
        smooth: true,
        lineStyle: {
          color: '#ff9900'
        },
        areaStyle: {
          color: 'rgba(255, 153, 0, 0.2)'
        },
        symbol: 'circle',
        symbolSize: 8,
        data: occupiedData
      },
      {
        name: '占有率',
        type: 'line',
        yAxisIndex: 1,
        smooth: true,
        lineStyle: {
          color: '#0059c2'
        },
        areaStyle: {
          color: 'rgba(0, 89, 194, 0.2)'
        },
        symbol: 'circle',
        symbolSize: 8,
        data: occupancyRateData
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

<style scoped>
.title{
  margin:10px 0;
}
.dual-y-axis-chart {
  width: 100%;
  height: 400px;
  background-color: #001f4d;
  border-radius: 4px;
}
</style>


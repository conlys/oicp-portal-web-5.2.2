<template>
  <div class="weather-chart">
    <!-- 图表容器 -->
    <div ref="chartRef" class="chart-container"></div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted,onUnmounted } from 'vue'
import * as echarts from 'echarts'

// 模拟数据
const data = [
  { week: '星期一', total: 800, hazardousChemicals: 800, proportion: 800 },
  { week: '星期二', total: 600, hazardousChemicals: 700, proportion: 800 },
  { week: '星期三', total: 500, hazardousChemicals: 600, proportion: 800 },
  { week: '星期四', total: 900, hazardousChemicals: 400, proportion: 800 },
  { week: '星期五', total: 700, hazardousChemicals: 1300, proportion: 800 },
  { week: '星期六', total: 1600, hazardousChemicals: 330, proportion: 800 },
  { week: '星期日', total: 300, hazardousChemicals: 200, proportion: 700 },
]

// 图表容器引用
const chartRef = ref<HTMLDivElement | null>(null)
let chartInstance: echarts.ECharts | null = null

// 初始化图表
onMounted(() => {
  if (chartRef.value) {
    chartInstance = echarts.init(chartRef.value)
    initChart()
  }
})

// 销毁图表
onUnmounted(() => {
  if (chartInstance) {
    chartInstance.dispose()
  }
})

// 初始化图表配置
const initChart = () => {
  const option = {
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      },
      formatter: (params: any) => {
        const data = params[0].data
        return `
          <div style="padding: 8px; background: white; border-radius: 4px; color: #333;">
            <div style="font-weight: bold;">${data.week}</div>
            <div style="margin-top: 8px;">
              <span style="color: #32BC26;">总车流量: ${data.total}辆</span><br/>
              <span style="color: #FF8A04;">危化品车: ${data.hazardousChemicals}辆</span><br/>
              <span style="color: #34C724;">危化品占比: ${data.proportion}%</span>
            </div>
          </div>
        `
      }
    },
    grid: {
      left: '10%',
      right: '10%',
      bottom: '15%',
      top: '15%'
    },
    xAxis: {
      type: 'category',
      data: data.map(item => item.week),
      axisLabel: {
        color: '#fff',
        fontSize: 12
      },
      axisLine: {
        lineStyle: {
          color: '#333'
        }
      },
      splitLine: {
        show: false
      }
    },
    yAxis: {
      type: 'value',
      name: '车流辆',
      max: 1800,
      axisLabel: {
        color: '#fff',
        fontSize: 12,
        formatter: '{value} 辆'
      },
      axisLine: {
        lineStyle: {
          color: '#333'
        }
      },
      splitLine: {
        lineStyle: {
          color: '#333'
        }
      }
    },
    series: [
      {
        name: 'total',
        type: 'bar',
        barWidth: '30%',
        data: data.map(item => item.total),
        itemStyle: {
          color: '#32BC26'
        }
      },
      {
        name: 'hazardousChemicals',
        type: 'bar',
        barWidth: '30%',
        data: data.map(item => item.hazardousChemicals),
        itemStyle: {
          color: '#FF8A04'
        }
      },
      {
        name: 'proportion',
        type: 'line',
        data: data.map(item => item.proportion),
        lineStyle: {
          color: '#34C724'
        },
        areaStyle: {
          color: 'rgba(52, 199, 36, 0.3)'
        },
        symbol: 'circle',
        symbolSize: 6
      }
    ]
  }

  chartInstance?.setOption(option)
}
</script>

<style scoped lang="less">
.weather-chart {
  width: 100%;
  background-color: #1a1a1a;
  border-radius: 8px;
  padding: 16px;
  color: white;
  font-family: 'PingFang SC', 'Microsoft YaHei', sans-serif;

  .chart-container {
    width: 100%;
    height: 400px;
    background-color: #12194A;
    border-radius: 8px;
    padding: 24px;
  }
}
</style>

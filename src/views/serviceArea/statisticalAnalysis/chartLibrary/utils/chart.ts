import * as echarts from 'echarts';
import { generateRecent24Hours } from '@/components/ServiceArea/DataScreen/charts/hooks';
export function getLineChart(config) {
  const option = {
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow',
      },
    },
    grid: {
      top: '30px',
      left: '10px',
      right: '10px',
      bottom: '10px',
      containLabel: true,
    },
    xAxis: {
      type: 'category',
      data: generateRecent24Hours(),
      axisLine: {
        lineStyle: {
          color: '#dfe5f1',
          width: 1,
        },
      },
    },
    yAxis: {
      type: 'value',
      name: '',
      axisTick: {
        show: false,
      },
      axisLine: {
        lineStyle: {
          color: '#a0a0a0',
          width: 1,
        },
      },
      axisLabel: {
        textStyle: {
          fontSize: 14,
        },
      },
      splitLine: {
        lineStyle: {
          color: '#555555',
        },
      },
    },
    series: [
      {
        name: '',
        type: config.type,
        smooth: true,
        symbol: 'circle',
        symbolSize: 10,
        showSymbol: false,
        lineStyle: {
          normal: {
            width: 3,
            color: '#3498dc',
          },
        },
        data: [1220, 3232, 2301, 5334, 1390, 3330, 132, 1220, 3232, 2301, 5334, 1390],
        areaStyle: {
          normal: {
            color: new echarts.graphic.LinearGradient(
              0,
              0,
              0,
              1,
              [
                {
                  offset: 0,
                  color: 'rgba(24, 144, 255, .5)',
                },
                {
                  offset: 0.8,
                  color: 'rgba(24, 144, 255, .1)',
                },
              ],
              false,
            ),
            shadowColor: 'rgba(0, 0, 0, 0.1)',
            shadowBlur: 10,
          },
        },
      },
    ],
  };
  return option;
}
export function getPieChart(config) {
  const option = {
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
      left: '20px',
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
    },
    series: [
      {
        name: '商户业态分类',
        type: 'pie',
        radius: '50%',
        center: ['40%', '50%'],
        data: [
          { value: 50, name: '餐饮' },
          { value: 31, name: '商超' },
          { value: 27, name: '加油' },
          { value: 40, name: '维修服务' },
          { value: 4, name: '其他' },
        ],
      },
    ],
  };
  return option;
}

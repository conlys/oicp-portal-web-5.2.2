import { EChartsOption } from 'echarts';
import { colorList } from './color';

export const stackBarOption: EChartsOption = {
  color: colorList,
  graphic: {
    type: 'text',
    left: 'center',
    top: 'middle',
    silent: true,
    invisible: false,
    style: {
      text: '暂无数据',
      fontSize: 18,
      fill: '#999',
    },
  },
  tooltip: {
    trigger: 'axis',
    axisPointer: { type: 'shadow' },
    formatter: (params: any) => {
      const total = params[0].value;
      const complete = params[1].value;
      return `${params[0].name}
      <br/>${params[0].seriesName}: ${total}
      <br/>${params[1].seriesName}: ${complete}
      <br/>完成度: ${((complete / total) * 100).toFixed(2)}%`;
    },
  },
  legend: { data: ['总任务数', '已完成数'] },
  grid: {
    top: '15%',
    left: '3%',
    right: '2%',
    bottom: 25,
    containLabel: true,
  },
  xAxis: {
    type: 'category',
    data: [],
    axisLabel: {
      width: 80,
      overflow: 'truncate',
      color: 'rgba(0,0,0,0.7)',
      fontSize: 12,
    },
    axisLine: {
      show: false,
    },
    axisTick: {
      show: false,
    },
  },
  yAxis: { type: 'value', minInterval: 1 },
  series: [
    {
      name: '',
      type: 'bar',
      barWidth: 10,
      z: 1,
      barGap: '-100%',
      data: [],
      itemStyle: {
        color: 'rgba(200, 200, 200, 0.5)', // 半透明效果
      },
      label: {
        show: true,
        position: 'insideTop',
        color: '#000',
        fontSize: 12,
      },
    },
    {
      name: '',
      type: 'bar',
      data: [],
      barWidth: 10,
      z: 2,
      itemStyle: { color: '#4B85FA', borderRadius: [4, 4, 0, 0] },
      emphasis: {
        itemStyle: {
          color: '#3a4e9a',
        },
      },
      label: {
        show: true,
        position: 'insideBottom',
        color: '#666',
        fontSize: 10,
      },
    },
  ],
};

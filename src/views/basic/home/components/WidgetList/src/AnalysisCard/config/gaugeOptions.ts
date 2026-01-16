import { EChartsOption, GaugeSeriesOption } from 'echarts';

export const gaugeOptions: EChartsOption = {
  title: {
    text: '',
    left: 'center',
    textStyle: {
      color: '#333',
      fontSize: 13,
    },
    subtextStyle: {
      color: '#666',
      fontSize: 13,
    },
  },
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
    trigger: 'item',
  },
};

export const gaugeSeriesItem: GaugeSeriesOption = {
  type: 'gauge',
  startAngle: 90,
  endAngle: -270,
  center: ['50%', '60%'],
  radius: '65%',
  pointer: {
    show: false,
  },
  progress: {
    show: true,
    overlap: true,
    roundCap: true,
    clip: false,
    width: 10,
    itemStyle: {
      borderWidth: 0,
    },
  },
  axisLine: {
    lineStyle: {
      width: 10,
    },
  },
  splitLine: {
    show: false,
    distance: 0,
    length: 0,
  },
  axisTick: {
    show: false,
  },
  axisLabel: {
    show: false,
    distance: 0,
  },
  title: {
    fontSize: 13,
  },
  detail: {
    fontSize: 12,
    color: 'inherit',
  },
  data: [],
};

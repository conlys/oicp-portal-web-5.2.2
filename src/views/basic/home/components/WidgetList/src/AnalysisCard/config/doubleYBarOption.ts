import { EChartsOption } from 'echarts';

export const barSeriesItem: EChartsOption['series'] = {
  name: '',
  type: 'bar',
  data: [],
  barWidth: 20,
  emphasis: {
    focus: 'series',
  },
};

export const doubleYBarOption: EChartsOption = {
  grid: {
    top: 15,
    left: 10,
    right: 10,
    bottom: 6,
    containLabel: true,
  },
  tooltip: {
    trigger: 'axis',
    axisPointer: {
      type: 'shadow',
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
  xAxis: {
    type: 'category',
    data: [],
    splitLine: {
      show: false,
    },
    axisTick: {
      show: false,
    },
    axisLine: {
      show: false,
    },
  },
  yAxis: [
    {
      type: 'value',
      name: '',
      nameTextStyle: {
        fontSize: 12,
        color: '#272636',
      },
      nameLocation: 'end',
      splitLine: {
        lineStyle: {
          color: '#eee',
        },
      },
      axisLabel: {
        color: '#272636',
        fontSize: 10,
        fontWeight: 400,
      },
    },
    {
      type: 'value',
      name: '',
      nameTextStyle: {
        fontSize: 12,
        color: '#272636',
      },
      // nameLocation: 'end',
      splitLine: {
        lineStyle: {
          color: '#eee',
        },
      },
      axisLabel: {
        color: '#272636',
        fontSize: 10,
        fontWeight: 400,
      },
    },
  ],
  series: [],
};

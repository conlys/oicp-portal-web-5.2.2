import { EChartsOption } from 'echarts';
import { colorList } from './color';

export const horizontalBarOption: EChartsOption = {
  title: {
    text: '',
    textStyle: {
      color: '#333',
      fontSize: 14,
    },
    left: 'center',
  },
  grid: {
    top: 24,
    bottom: 5,
    right: 60,
    left: 0,
    containLabel: true,
  },
  tooltip: {
    trigger: 'axis',
    axisPointer: {
      type: 'shadow',
    },
    formatter: (params: any) => {
      if (!params.length) return '';
      const { seriesName, name, value } = params[0];
      return `${name}<br/>${seriesName}: ${value}${seriesName.includes('完成度') ? '%' : ''}`;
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
    type: 'value',
    axisLine: {
      show: false,
    },
    splitLine: {
      lineStyle: {
        type: 'dashed',
        color: '#eee',
      },
    },
  },
  yAxis: [
    {
      type: 'category',
      triggerEvent: true,
      // nameLocation: 'start',
      // nameTextStyle: {
      //   fontSize: 12,
      //   color: '#666',
      // },
      show: true,
      inverse: true,
      data: [],
      axisLine: {
        show: false,
      },
      splitLine: {
        show: false,
      },
      axisTick: {
        show: false,
      },
      axisLabel: {
        interval: 0,
        color: '#666',
        fontSize: 12,
        formatter: function (value, index) {
          return '{idx' + index + '|' + (1 + index) + '} {title|' + value + '}';
          // if (index < 3) {
          //   return '{idx' + index + '|' + (1 + index) + '} {title|' + value + '}';
          // } else if (index < 9) {
          //   return '{idx|0' + (1 + index) + '} {title|' + value + '}';
          // } else {
          //   return '{idx|' + (1 + index) + '} {title|' + value + '}';
          // }
        },
        rich: {
          idx0: {
            fontSize: 10,
            color: '#FB375E',
            backgroundColor: '#FFE8EC',
            borderRadius: 100,
            padding: [3, 5],
          },
          idx1: {
            fontSize: 10,
            color: '#FF9023',
            backgroundColor: '#FFEACF',
            borderRadius: 100,
            padding: [3, 5],
          },
          idx2: {
            fontSize: 10,
            color: '#01B599',
            backgroundColor: '#E1F7F3',
            borderRadius: 100,
            padding: [3, 5],
          },
          idx: {
            color: '#333',
            borderRadius: 100,
            padding: [2, 5],
          },
        },
      },
    },
  ],
  series: [
    {
      name: '',
      type: 'bar',
      yAxisIndex: 0,
      data: [],
      colorBy: 'data',
      barWidth: 10,
      itemStyle: {
        borderRadius: 30,
        color: params => {
          return colorList[params.dataIndex % colorList.length];
        },
      },
      label: {
        show: true,
        position: 'right',
        color: 'inherit',
      },
    },
  ],
};

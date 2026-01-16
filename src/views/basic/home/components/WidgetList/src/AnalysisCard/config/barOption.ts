import { EChartsOption } from 'echarts';
import { colorList } from './color';

export const barOption: EChartsOption = {
  grid: {
    top: '18%',
    left: 16,
    right: '0',
    bottom: '25',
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
      return `${name}<br/>${seriesName}: ${value}`;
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
    axisLabel: {
      width: 90,
      overflow: 'truncate',
      color: 'rgba(0,0,0,0.7)',
      fontSize: 11,
      fontWeight: 400,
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
  ],
  series: [
    {
      name: '',
      type: 'bar',
      data: [],
      barWidth: 10,
      showBackground: true,
      itemStyle: {
        borderRadius: [5, 5, 0, 0], // 设置柱子的圆角
        color: params => {
          return colorList[params.dataIndex % colorList.length];
        },
      },
      colorBy: 'data',
    },
    // {
    //   type: 'pictorialBar',
    //   symbolSize: [10, 4],
    //   symbolOffset: [0, -2],
    //   symbolPosition: 'end',
    //   z: 12,
    //   itemStyle: {
    //     borderRadius: [5, 5, 0, 0], // 设置柱子的圆角
    //   },
    //   data: [],
    // },
    // {
    //   type: 'pictorialBar',
    //   symbolSize: [10, 4],
    //   symbolOffset: [0, -2],
    //   symbolPosition: 'end',
    //   z: 12,
    //   itemStyle: {
    //     color: '#ffffff4d',
    //     borderRadius: [5, 5, 0, 0], // 设置柱子的圆角
    //   },
    //   data: [],
    // },
    // {
    //   name: '',
    //   type: 'pictorialBar',
    //   symbolSize: [10, 4],
    //   symbolOffset: [0, 2],
    //   z: 12,
    //   itemStyle: {
    //     borderRadius: [5, 5, 0, 0], // 设置柱子的圆角
    //   },
    //   data: [],
    // },
    //阴影的顶部
    {
      name: '', //头部
      type: 'pictorialBar',
      symbolSize: [9, 4],
      symbolOffset: [0, -2],
      z: 12,
      symbolPosition: 'end',
      itemStyle: {
        color: '#ffffff4d',
        //opacity: 0.6,
      },
      // data: [100, 100, 100, 100, 100, 100],
    },
    //后面的背景
    {
      name: '',
      type: 'bar',
      barWidth: 10,
      barGap: '-100%',
      z: 0,
      itemStyle: {
        color: '#E4EDFE',
        //opacity: .7,
      },

      // data: [100, 100, 100, 100, 100, 100],
    },
  ],
};

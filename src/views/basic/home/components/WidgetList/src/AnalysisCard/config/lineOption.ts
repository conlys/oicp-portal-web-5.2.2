import { EChartsOption, LineSeriesOption } from 'echarts';
import { colorList } from './color';

export const baseLineSeries: LineSeriesOption = {
  name: '',
  type: 'line',
  data: [],
  lineStyle: {
    width: 3,
    shadowColor: 'rgba(72,216,191, 0.3)',
    shadowBlur: 10,
    shadowOffsetY: 20,
  },
  smooth: true,
};

export const lineOption: EChartsOption = {
  color: colorList,
  tooltip: {
    trigger: 'axis',
    // position: function (pos, _params, _dom, _rect, size) {
    //   // 鼠标在左侧时 tooltip 显示到右侧，鼠标在右侧时 tooltip 显示到左侧。
    //   var obj = { top: 60 };
    //   obj[['left', 'right'][+(pos[0] < size.viewSize[0] / 2)]] = 5;
    //   return obj;
    // },
  },
  grid: {
    top: 8,
    bottom: 30,
    left: 8,
    right: 8,
    containLabel: true,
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
    axisLabel: {
      width: 90,
      overflow: 'truncate',
      fontSize: 11,
    },
    axisLine: {
      show: false,
    },
  },
  yAxis: [
    {
      type: 'value',
      splitNumber: 5,
      splitLine: {
        lineStyle: {
          type: 'dashed',
          color: '#ddd',
        },
      },
      axisLine: {
        show: false,
      },
      splitArea: {
        show: false,
      },
    },
  ],
  series: [],
};

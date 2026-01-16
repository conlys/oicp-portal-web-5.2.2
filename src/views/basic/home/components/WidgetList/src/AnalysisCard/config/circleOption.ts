import { EChartsOption } from 'echarts';
import { colorList } from './color';

const dashedPic =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAM8AAAAOBAMAAAB6G1V9AAAAD1BMVEX////Kysrk5OTj4+TJycoJ0iFPAAAAG0lEQVQ4y2MYBaNgGAMTQQVFOiABhlEwCugOAMqzCykGOeENAAAAAElFTkSuQmCC';

const chartData: any[] = [];
const arrName: any = [];
const arrValue: any = [];
let sum = 0;
const pieSeries: any[] = [];
const lineYAxis: any[] = [];

// 数据处理
chartData.forEach(v => {
  arrName.push(v.name);
  arrValue.push(v.value);
  sum = sum + v.value;
});

export function renderSeries(chartData: any[], sum: number) {
  const series: EChartsOption['series'] = [];
  chartData.forEach((v, i) => {
    series.push({
      type: 'pie',
      clockwise: true,
      radius: [73 - i * 15 + '%', 68 - i * 15 + '%'],
      center: ['50%', '50%'],
      label: {
        show: false,
      },
      itemStyle: {
        borderRadius: 20,
      },
      data: [
        {
          value: v.value,
          name: v.name,
          path: v?.path,
          itemStyle: {
            borderWidth: 5,
            borderColor: colorList[i],
          },
        },
        {
          value: sum - v.value,
          name: '',
          itemStyle: {
            color: 'rgba(0,0,0,0)',
          },
        },
      ],
    });
    series.push({
      name: '',
      type: 'pie',
      silent: true,
      z: 1,
      clockwise: true, //顺时加载
      radius: [73 - i * 15 + '%', 68 - i * 15 + '%'],
      center: ['50%', '50%'],
      label: {
        show: false,
      },
      itemStyle: {
        borderCap: 'round',
        borderJoin: 'round',
      },
      data: [
        {
          value: 7.5,
          itemStyle: {
            borderWidth: 5,
            borderColor: '#E3F0FF',
          },
        },
        {
          value: 2.5,
          name: '',
          itemStyle: {
            color: 'rgba(0,0,0,0)',
          },
        },
      ],
    });
  });
  return series;
}

// 图表option整理
chartData.forEach((v, i) => {
  pieSeries.push({
    type: 'pie',
    clockwise: true,
    radius: [73 - i * 15 + '%', 68 - i * 15 + '%'],
    center: ['50%', '50%'],
    label: {
      show: false,
    },
    itemStyle: {
      borderRadius: 20,
    },
    data: [
      {
        value: v.value,
        name: v.name,
        itemStyle: {
          borderWidth: 5,
          borderColor: colorList[i],
        },
      },
      {
        value: sum - v.value,
        name: '',
        itemStyle: {
          color: 'rgba(0,0,0,0)',
        },
      },
    ],
  });
  pieSeries.push({
    name: '',
    type: 'pie',
    silent: true,
    z: 1,
    clockwise: true, //顺时加载
    radius: [73 - i * 15 + '%', 68 - i * 15 + '%'],
    center: ['50%', '50%'],
    label: {
      show: false,
    },
    itemStyle: {
      borderCap: 'round',
      borderJoin: 'round',
    },
    data: [
      {
        value: 7.5,
        itemStyle: {
          borderWidth: 5,
          borderColor: '#E3F0FF',
        },
      },
      {
        value: 2.5,
        name: '',
        itemStyle: {
          color: 'rgba(0,0,0,0)',
        },
      },
    ],
  });
  // v.percent = ((v.value / sum) * 100).toFixed(1) + '%';
  lineYAxis.push({
    value: i,
    textStyle: {
      rich: {
        circle: {
          color: colorList[i],
          padding: [0, 5],
        },
      },
    },
  });
});

export const circleOption: EChartsOption = {
  backgroundColor: '#fff',
  color: colorList,
  grid: {
    top: '10%',
    bottom: '67%',
    left: '50%',
    containLabel: false,
  },
  tooltip: {
    trigger: 'item',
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
  yAxis: [
    {
      type: 'category',
      inverse: true,
      axisLine: {
        show: false,
      },
      axisTick: {
        show: false,
      },
      axisLabel: {
        interval: 0,
        inside: false,
        fontSize: 12,
        rich: {
          line: {
            width: 100,
            height: 10,
            backgroundColor: { image: dashedPic },
          },
          name: {
            color: '#666',
            fontSize: 12,
          },
          bd: {
            color: '#ccc',
            padding: [0, 5],
            fontSize: 12,
          },
          percent: {
            color: '#333',
            fontSize: 12,
          },
          value: {
            color: '#333',
            fontSize: 12,
            fontWeight: 500,
            padding: [0, 0, 0, 20],
          },
          unit: {
            fontSize: 12,
          },
        },
        show: true,
      },
      data: [],
    },
  ],
  xAxis: [
    {
      show: false,
    },
  ],
  series: [],
};

import { EChartsOption } from 'echarts';
import { colorList } from './color';

const color = ['#65E4E9', '#6FA8FF', '#3A74C9', '#9F74DD', '#C7CB42'];

export const pieSeriesItem: EChartsOption['series'] = {
  type: 'pie',
  radius: ['35%', '60%'],
  minAngle: 5,
  itemStyle: {
    color: params => {
      return colorList[params.dataIndex % colorList.length];
    },
  },
  label: {
    alignTo: 'edge',
    formatter: '{b} ' + '\n' + ' {c}',
    edgeDistance: 10,
    lineHeight: 15,
    width: 100,
    overflow: 'break',
  },
  // 引导线第一段长度固定，第二段长度设置为0，引导线终点位置由 labelLayout 中points[2][0]确定
  labelLine: {
    length: 15,
    length2: 0,
    maxSurfaceAngle: 80,
  },
  data: [],
};

export const pieOption: EChartsOption = {
  color: color,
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
    formatter: '{b} <br/> {c} ({d}%)',
  },
  series: [],
};

<template>
  <TitleRightArrow title="充电桩利用率TOP5" />
  <div ref="chartRef" class="parking-chart"></div>
</template>
<script setup lang="ts">
  import { ref, onMounted, onUnmounted } from 'vue';
  import TitleRightArrow from '../components/TitleRightArrow.vue';
  import * as echarts from 'echarts';
  export interface RichTextStyle {
  color?: string;
  align?: 'center' | 'left' | 'right' | string;
  fontSize?: number;
  fontWeight?: string | number;
}

export interface LabelNormal {
  rich?: Record<string, RichTextStyle>;
  formatter?: (params?: any) => string;
  position?: string;
  show?: boolean;
  textStyle?: {
    fontSize?: number | string;
    fontWeight?: string | number;
    color?: string;
  };
}

export interface Label {
  normal?: LabelNormal;
}

export interface ItemStyleNormal {
  color?: string;
  shadowColor?: string;
  shadowBlur?: number;
  borderRadius?: number;
}

export interface ItemStyle {
  normal?: ItemStyleNormal;
  emphasis?: Partial<ItemStyleNormal>;
}

export interface PieDataItem {
  value: number;
  name?: string;
  label?: Label;
  itemStyle?: ItemStyle;
}

export interface PieSeries {
  name: string;
  type: 'pie';
  clockWise?: boolean;
  radius?: [number | string, number] | string[]; 
  itemStyle?: ItemStyle;
  left?: string | number;
  hoverAnimation?: boolean;
  center?: [string, string] | [number, number];
  data: PieDataItem[];
}
  let data = [
    {
      name: '田家府',
      value: 54,
    },
    {
      name: '太师屯',
      value: 44,
    },
    {
      name: '土沟',
      value: 35,
    },
    {
      name: '窦店',
      value: 30,
    },
    {
      name: '韩村河',
      value: 20,
    },
  ];
  let dataStyle = {
    normal: {
      label: {
        show: false,
      },
      labelLine: {
        show: false,
      },
      shadowBlur: 0,
      shadowColor: '#203665',
    },
  };

  let seriesArr : PieSeries[] = [];
  data.forEach((item : any,index: number) => {
    seriesArr.push({
      name: '圆环1',
      type: 'pie',
      clockWise: false,
      radius: [25, 35],
      itemStyle: dataStyle,
      left: index * 22 + '%',
      hoverAnimation: false,
      center: ['15%', '50%'],
      data: [
        {
          value: item.value,
          label: {
            normal: {
              rich: {
                a: {
                  color: '#3a7ad5',
                  align: 'center',
                  fontSize: 14,
                  fontWeight: 'bold',
                },
                b: {
                  color: '#fff',
                  align: 'center',
                  fontSize: 10,
                },
                c: {
                  color: '#fff',
                  align: 'center',
                  fontSize: 8,
                },
              },
              formatter: function (params) {
                return `{a|${item.value}}{c|%}\n{b|${item.name}}`;
              },
              position: 'center',
              show: true,
              textStyle: {
                fontSize: '12',
                fontWeight: 'normal',
                color: '#fff',
              },
            },
          },
          itemStyle: {
            normal: {
              color: '#172E5C',
              shadowColor: '#172E5C',
              shadowBlur: 0,
            },
          },
        },
        {
          value: 100,
          name: 'invisible',
          itemStyle: {
            normal: {
              color: '#00AAFF',
              borderRadius: 8, // <- 端点圆角，数值越大越圆
            },
            emphasis: {
              color: '#00AAFF',
            },
          },
        },
      ],
    });
  });

  let chartRef = ref<HTMLDivElement | null>(null);
  let myChart: echarts.ECharts | null = null;

  onMounted(() => {
    if (!chartRef.value) return;
    myChart = echarts.init(chartRef.value, 'dark');
    let option = {
      backgroundColor: '#0D1334',
      series: seriesArr /*  [
        {
          name: '圆环1',
          type: 'pie',
          clockWise: false,
          radius: [30, 40],
          itemStyle: dataStyle,
          hoverAnimation: false,
          center: ['15%', '50%'],
          data: [
            {
              value: 20,
              label: {
                normal: {
                  rich: {
                    a: {
                      color: '#3a7ad5',
                      align: 'center',
                      fontSize: 14,
                      fontWeight: 'bold',
                    },
                    b: {
                      color: '#fff',
                      align: 'center',
                      fontSize: 10,
                    },
                    c: {
                      color: '#fff',
                      align: 'center',
                      fontSize: 8,
                    },
                  },
                  formatter: function (params) {
                    return `{a|20}{c|%}\n{b|田家府}`;
                  },
                  position: 'center',
                  show: true,
                  textStyle: {
                    fontSize: '12',
                    fontWeight: 'normal',
                    color: '#fff',
                  },
                },
              },
              itemStyle: {
                normal: {
                  color: '#172E5C',
                  shadowColor: '#172E5C',
                  shadowBlur: 0,
                 
                },
              },
            },
            {
              value: 100,
              name: 'invisible',
              itemStyle: {
                normal: {
                  color: '#00AAFF',
                  borderRadius: 8,   // <- 端点圆角，数值越大越圆

                },
                emphasis: {
                  color: '#00AAFF',
                },
              },
            },
          ],
        },
      ] */,
    };
    myChart.setOption(option);
  });
  onUnmounted(() => {
    if (myChart) {
      myChart.dispose();
      myChart = null;
    }
  });
</script>
<style scoped lang="less">
  .parking-chart {
    width: 100%;
    height: 100px;
    background-color: #0d1334;
    border-radius: 4px;
  }
</style>

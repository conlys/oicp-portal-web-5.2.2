<!--
 * @Author: gaoke
 * @Date: 2026-01-12 16:38:09
 * @LastEditors: gaoke
 * @LastEditTime: 2026-01-12 17:50:38
 * @Description: 连锁品牌商户占比
-->

<template>
  <div class="dual-ring-chart-container">
    <!-- ECharts 图表 -->
    <div ref="chartRef" class="dual-ring-chart"></div>
  </div>
</template>

<script lang="ts">
import { defineComponent, onMounted, ref, watch } from 'vue';
import * as echarts from 'echarts';

export default defineComponent({
  name: 'DualRingChart',
  props: {
    outerData: {
      type: Array as () => Array<{
        name: string;
        value: number;
        color?: string;
      }>,
      required: false,
    },
    innerData: {
      type: Array as () => Array<{
        name: string;
        value: number;
        color?: string;
      }>,
      required: false,
    },
    outerRadius: {
      type: String,
      default: '80%',
    },
    innerRadius: {
      type: String,
      default: '65%',
    },
    innerOuterRadius: {
      type: String,
      default: '55%',
    },
    innerInnerRadius: {
      type: String,
      default: '40%',
    },
  },
  setup(props) {
    const chartRef = ref<HTMLDivElement | null>(null);
    let chartInstance: echarts.ECharts | null = null;

    // 默认示例数据
    const defaultOuterData = [
      { name: '餐饮', value: 35, color: '#d1eaff' },
      { name: '娱乐', value: 20, color: '#a5c5ff' },
      { name: '服务', value: 25, color: '#f0d363' },
      { name: '零售', value: 20, color: '#ffffff' },
    ];

    const defaultInnerData = [
      { name: '连锁品牌', value: 38, color: '#2f89fc' },
      { name: '非连锁品牌', value: 62, color: '#5a616e' },
    ];

    // 初始化图表
    const initChart = () => {
      if (!chartRef.value) return;
      if (chartInstance) {
        chartInstance.dispose();
      }

      chartInstance = echarts.init(chartRef.value);

      // 使用外部传入的数据或默认数据
      const outerDataToUse = props.outerData || defaultOuterData;
      const innerDataToUse = props.innerData || defaultInnerData;

      const option = {
        backgroundColor: 'transparent',
        tooltip: {
          trigger: 'item',
          formatter: '{b}: {c} ({d}%)',
          backgroundColor: '#000',
          borderColor: '#000',
          borderWidth: 1,
          textStyle: {
            color: '#fff',
            fontSize: 12,
          },
          padding: 10,
        },
        series: [
          // 外层环
          {
            name: '主要分类',
            type: 'pie',
            radius: [props.innerRadius, props.outerRadius],
            center: ['50%', '50%'],
            avoidLabelOverlap: false,
            label: {
              show: true,
              position: 'outside',
              formatter: '{b}',
              fontSize: 12,
              color: '#fff',
              distance: 10,
            },
            labelLine: {
              show: true,
              length: 10,
              length2: 20,
              lineStyle: {
                color: '#fff',
              },
            },
            itemStyle: {
              borderRadius: 5,
            },
            data: outerDataToUse.map(item => ({
              name: item.name,
              value: item.value,
              itemStyle: {
                color: item.color || '#ccc',
              },
            })),
            emphasis: {
              itemStyle: {
                shadowBlur: 10,
                shadowOffsetX: 0,
                shadowColor: 'rgba(0, 0, 0, 0.5)',
              },
              label: {
                show: true,
                fontSize: 14,
                fontWeight: 'bold',
                color: '#fff',
              },
            },
          },
          // 内层环
          {
            name: '品牌类型',
            type: 'pie',
            radius: [props.innerInnerRadius, props.innerOuterRadius],
            center: ['50%', '50%'],
            avoidLabelOverlap: false,
            label: {
              show: true,
              position: 'outside',
              formatter: '{b}',
              fontSize: 12,
              color: '#fff',
              distance: 15,
            },
            labelLine: {
              show: true,
              length: 10,
              length2: 20,
              lineStyle: {
                color: '#fff',
              },
            },
            itemStyle: {
              borderRadius: 5,
            },
            data: innerDataToUse.map(item => ({
              name: item.name,
              value: item.value,
              itemStyle: {
                color: item.color || '#ccc',
              },
            })),
            emphasis: {
              itemStyle: {
                shadowBlur: 10,
                shadowOffsetX: 0,
                shadowColor: 'rgba(0, 0, 0, 0.5)',
              },
              label: {
                show: true,
                fontSize: 14,
                fontWeight: 'bold',
                color: '#fff',
              },
            },
          },
        ],
      };

      chartInstance.setOption(option);
    };

    // 监听数据变化
    watch(
      [() => props.outerData, () => props.innerData],
      () => {
        initChart();
      },
      { deep: true, immediate: true }
    );

    onMounted(() => {
      initChart();
    });

    return {
      chartRef,
    };
  },
});
</script>

<style scoped>
.dual-ring-chart-container {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  background-color: transparent;
}

.dual-ring-chart {
  width: 100%;
  height: 350px;
}
</style>
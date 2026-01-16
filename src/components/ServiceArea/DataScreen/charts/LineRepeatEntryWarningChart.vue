<!--
 * @Author: gaoke
 * @Date: 2026-01-09 17:38:09
 * @LastEditors: gaoke
 * @LastEditTime: 2026-01-09 17:50:38
 * @Description: 服务区重复进入率预警
-->
<template>
    <div class="repeat-entry-warning-chart">
        <!-- 状态标签 -->
        <div class="status-badge">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M8 14C10.2091 14 12 12.2091 12 10C12 7.79086 10.2091 6 8 6C5.79086 6 4 7.79086 4 10C4 12.2091 5.79086 14 8 14Z"
                    fill="#FFA500" />
                <path d="M8 10V12M8 8H8.01" stroke="white" stroke-width="2" stroke-linecap="round" />
            </svg>
            <span>注意</span>
        </div>

        <!-- 图表 -->
        <div ref="chartRef" class="chart"></div>
    </div>
</template>

<script lang="ts">
import { defineComponent, onMounted, ref, watch } from 'vue';
import * as echarts from 'echarts';

export default defineComponent({
    name: 'RepeatEntryWarningChart',
    props: {
        data: {
            type: Array as () => Array<{
                date: string; // 如 "1/1"
                value: number; // 百分比，如 65
            }>,
            required: true,
        },
    },
    setup(props) {
        const chartRef = ref<HTMLDivElement | null>(null);
        let chartInstance: echarts.ECharts | null = null;

        // 初始化图表
        const initChart = () => {
            if (!chartRef.value) return;
            if (chartInstance) {
                chartInstance.dispose();
            }

            chartInstance = echarts.init(chartRef.value);

            const option = {
                title: {
                    text: '服务区重复进入率预警',
                    left: '10px',
                    top: '10px',
                    textStyle: {
                        color: '#fff',
                        fontSize: 16,
                    },
                },
                tooltip: {
                    trigger: 'axis',
                    axisPointer: {
                        type: 'shadow',
                    },
                    formatter: (params: any) => {
                        const point = params[0];
                        return `
              <div style="color:#fff;">
                <div><strong>${point.value}%</strong></div>
                <div>${point.name}</div>
              </div>
            `;
                    },
                    backgroundColor: 'rgba(0, 0, 0, 0.7)',
                    borderColor: '#4080ff',
                    borderRadius: 4,
                    padding: [8, 12],
                    textStyle: {
                        color: '#fff',
                    },
                },
                legend: {
                    show: false,
                },
                grid: {
                    left: '10%',
                    right: '10%',
                    bottom: '10%',
                    containLabel: true,
                },
                xAxis: {
                    type: 'category',
                    data: props.data.map(item => item.date),
                    axisLabel: {
                        color: '#ccc',
                        formatter: '{value}',
                    },
                    axisLine: {
                        lineStyle: {
                            color: '#409eff',
                        },
                    },
                    splitLine: {
                        show: false,
                    },
                },
                yAxis: {
                    type: 'value',
                    min: 0,
                    max: 100,
                    interval: 20,
                    axisLabel: {
                        color: '#ccc',
                        formatter: '{value}%',
                    },
                    axisLine: {
                        lineStyle: {
                            color: '#409eff',
                        },
                    },
                    splitLine: {
                        lineStyle: {
                            color: '#222',
                            opacity: 0.2,
                        },
                    },
                },
                series: [
                    {
                        name: '重复进入率',
                        type: 'line',
                        data: props.data.map(item => item.value),
                        smooth: true,
                        lineStyle: {
                            color: '#409eff',
                            width: 2,
                        },
                        symbol: 'circle',
                        symbolSize: 6,
                        itemStyle: {
                            color: '#409eff',
                        },
                        label: {
                            show: true,
                            position: 'top',
                            formatter: '{c}%',
                            color: '#fff',
                            fontWeight: 'bold',
                        },
                        emphasis: {
                            focus: 'series',
                        },
                    },
                    {
                        name: '预警线',
                        type: 'line',
                        data: Array.from({ length: props.data.length }, () => 80),
                        lineStyle: {
                            color: '#ff4d4f',
                            type: 'dashed',
                            width: 2,
                        },
                        symbol: 'none',
                        label: {
                            show: false,
                        },
                    },
                ],
            };

            chartInstance.setOption(option);
        };

        // 监听数据变化
        watch(
            () => props.data,
            () => {
                initChart();
            },
            { immediate: true }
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
.repeat-entry-warning-chart {
    width: 100%;
    height: 300px;
    background-color: #0a0a1a;
    border-radius: 10px;
    overflow: hidden;
    position: relative;
}

.status-badge {
    position: absolute;
    top: 10px;
    right: 10px;
    display: flex;
    align-items: center;
    gap: 4px;
    background-color: rgba(255, 165, 0, 0.2);
    border: 1px solid #ffa500;
    color: #ffa500;
    padding: 4px 8px;
    border-radius: 8px;
    font-size: 12px;
    z-index: 10;
}

.chart {
    width: 100%;
    height: 100%;
}
</style>
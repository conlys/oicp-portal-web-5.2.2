<template>
  <div class="white-bg radius-8 p-10px task-efficiency">
    <div class="content common-box">
      <div class="task-efficiency">
        <div class="top">
          <ul class="top-left">
            <li class="mb-10px">
              <p>{{ average }}</p>
              <span>min</span>
            </li>
            <li>
              <svg
                t="1767692475665"
                class="ml-10px mr-5px"
                viewBox="0 0 1024 1024"
                version="1.1"
                xmlns="http://www.w3.org/2000/svg"
                p-id="5974"
                width="16"
                height="16">
                <path
                  d="M641.92 648.96a31.904 31.904 0 0 1-45.248 0l-107.296-107.232a31.872 31.872 0 0 1-9.376-22.624V320a32 32 0 0 1 64 0v185.856l97.92 97.888a31.968 31.968 0 0 1 0 45.248M512 128C300.256 128 128 300.256 128 512s172.256 384 384 384 384-172.256 384-384S723.744 128 512 128"
                  fill="#969697"
                  p-id="5975"></path>
              </svg>
              <p>平均处置时效</p>
            </li>
          </ul>
          <ul class="top-right">
            <li class="mb-10px">
              <p>{{ percent }}%</p>
            </li>
            <li>
              <svg
                t="1767696408907"
                class="ml-10px mr-5px"
                viewBox="0 0 1024 1024"
                version="1.1"
                xmlns="http://www.w3.org/2000/svg"
                p-id="9091"
                width="13"
                height="13">
                <path
                  d="M1023.988542 512.578635C1023.988542 231.385111 792.603431 0 511.409907 0h-2.016627l2.016627 512.578635z"
                  p-id="9092"
                  fill="#ff7d00"></path>
                <path
                  d="M475.672056 69.917399C214.495854 70.662176 0 285.776768 0 546.95297c0 261.703275 215.343755 477.04703 477.035572 477.04703s477.035572-215.343755 477.035571-477.04703H477.035572z"
                  p-id="9093"
                  fill="#ff7d00"></path>
              </svg>
              <p>平均处置时效</p>
            </li>
          </ul>
        </div>
        <div class="bottom">
          <Chart :options="options" height="100%" style="height: 100%" />
        </div>
      </div>
    </div>
  </div>
</template>
<script lang="ts" setup>
  import { Chart } from '@/components/Chart';
  import * as echarts from 'echarts';
  import { reactive } from 'vue';
  defineProps({
    average: {
      type: Number,
      default: 45,
    },
    percent: {
      type: Number,
      default: 75,
    },
  });
  const options = reactive({
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow',
      },
    },
    grid: {
      top: '30px',
      left: 0,
      right: 0,
      bottom: 0,
      containLabel: true,
    },
    xAxis: {
      type: 'category',
      data: ['一月', '二月', '三月', '四月', '五月', '六月', '七月'],
      axisLine: {
        lineStyle: {
          color: '#8c8e9e',
          width: 1,
        },
      },
      axisLabel: {
        textStyle: {
          fontSize: 10,
        },
      },
    },
    yAxis: {
      type: 'value',
      name: '平均时长(min)',
      nameTextStyle: {
        padding: [0, 0, 0, 35], // 上右下左与原位置距离
      },
      axisLine: {
        lineStyle: {
          color: '#8c8e9e',
          width: 1,
        },
      },
      axisLabel: {
        textStyle: {
          fontSize: 10,
        },
      },
      splitLine: {
        lineStyle: {
          color: '#e0e0e0',
        },
      },
    },
    series: [
      {
        name: '时长',
        type: 'line',
        smooth: true,
        symbol: 'circle',
        symbolSize: 10,
        itemStyle: {
          color: '#3498dc', // 拐点填充颜色
          borderColor: '#fff', // 拐点边框颜色
          borderWidth: 3, // 拐点边框宽度
        },
        lineStyle: {
          width: 3,
          color: {
            type: 'linear', // 线性渐变
            x: 0,
            y: 0,
            x2: 1,
            y2: 0, // 渐变方向（水平）
            colorStops: [
              { offset: 0, color: '#165dff' }, // 起始颜色
              { offset: 1, color: '#165dff' }, // 结束颜色
            ],
            globalCoord: false, // 相对坐标
          },
        },
        data: [34, 45, 56, 67, 78, 32, 12],
        areaStyle: {
          normal: {
            color: new echarts.graphic.LinearGradient(
              0,
              0,
              0,
              1,
              [
                {
                  offset: 0,
                  color: '#e2e9fe',
                },
                {
                  offset: 1,
                  color: '#fff',
                },
              ],
              false,
            ),
          },
        },
      },
    ],
  });
</script>
<style lang="less" scoped>
  @import '@/design/serviceArea/public.less';
  .common-box {
    height: 335px;
  }
  .task-efficiency {
    height: 100%;
    .top {
      display: flex;
      justify-content: space-around;
      padding: 16px 0;
      ul {
        display: flex;
        flex-direction: column;
        align-items: center;
        li {
          display: flex;
        }
        li:nth-child(1) {
          align-items: flex-end;
          p {
            font-size: 20px;
            font-weight: bold;
          }
          span {
            margin: 0 0 2px 2px;
          }
        }
        li:nth-child(2) {
          display: flex;
          align-items: center;
          p {
            font-size: 12px;
          }
        }
      }
    }
    .content {
      height: calc(100% - 25px);
    }
    .bottom {
      height: calc(100% - 90px);
    }
  }
</style>

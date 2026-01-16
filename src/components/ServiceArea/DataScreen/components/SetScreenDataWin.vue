<template>
  <BasicModal
    v-bind="$attrs"
    class="JNPF-complex-header-Modal"
    @register="registerModal"
    title="设置个性化图表"
    wrap-class-name="custom-full-modal"
    defaultFullscreen
    :closable="false"
    :loading="loading"
    :confirmLoading="loading"
    @ok="handleOk"
    cancelText="关闭">
    <div class="chart-config-container">
      <!-- 已添加区域 -->
      <div class="section" ref="topBox">
        <div class="section-header">
          <span>已添加 {{ addedCharts.length }}/10</span>
          <button @click="clearAll" class="btn-clear">清空</button>
        </div>
        <div class="chart-grid">
          <draggable v-model="addedCharts" tag="div" item-key="id" class="chart-item-wrapper" handle=".drag-handle" animation="200" @end="onDragEnd">
            <template #item="{ element }">
              <div class="chart-item">
                <div class="drag-handle">
                  <div class="chart-title">{{ element.title }}</div>
                  <img :src="`/src/components/ServiceArea/DataScreen/static/images/${element.id}.png`" alt="chart-preview" class="chart-preview" />
                  <CloseCircleOutlined @click="removeChart(element)" class="btn-remove" />
                </div>
              </div>
            </template>
          </draggable>
        </div>
      </div>

      <!-- 未添加区域 -->
      {{ topHeight }}
      <div class="section un-select" :style="{ height: `calc(100% - ${topHeight}px)` }" style="margin: 0">
        <div class="section-header">
          <span>未添加</span>
        </div>
        <div class="hot-word-container">
          <a-space direction="vertical">
            <a-input v-model:value="hotWord" placeholder="请输入图表名称" />
          </a-space>
        </div>
        <div class="chart-grid chart-grid-bottom">
          <div v-for="chart in filteredCharts" :key="chart.id" class="chart-item">
            <div class="chart-title">{{ chart.title }}</div>
            <img :src="`/src/components/ServiceArea/DataScreen/static/images/${chart.id}.png`" alt="chart-preview" class="chart-preview" />
            <PlusCircleOutlined @click="addChart(chart)" class="btn-add" />
          </div>
        </div>
      </div>
    </div>
  </BasicModal>
</template>

<script setup lang="ts">
  import { computed, ComputedRef, nextTick, ref } from 'vue';
  import draggable from 'vuedraggable';
  import { CloseCircleOutlined, PlusCircleOutlined } from '@ant-design/icons-vue';
  import { message } from 'ant-design-vue';
  import { BasicModal, useModalInner } from '@/components/Modal';
  interface ChartItem {
    id: string;
    title: string;
  }
  let hotWord = ref('');
  const filteredCharts: ComputedRef<ChartItem[]> = computed(() => {
    if (!hotWord.value) {
      return availableCharts.value;
    }
    return availableCharts.value.filter(chart => chart.title.includes(hotWord.value));
  });
  const topBox = ref(null);
  const topHeight = ref(170);
  const getTopHeight = () => {
    nextTick(() => {
      console.log('topBox.value', topBox.value.offsetHeight);
      topHeight.value = topBox.value?.offsetHeight || 170;
    });
  };
  // 可用图表列表
  const availableCharts = ref<ChartItem[]>([
    {
      id: 'NumberServersTotal',
      title: '信息数据总览',
    },
    {
      id: 'NumberTodayTrafficTem',
      title: '入区流量统计',
    },
    {
      id: 'PeiCarTypeAnalyze',
      title: '车辆结构分析',
    },
    {
      id: 'LineLabelConversionRate',
      title: '入区转化率趋势',
    },
    {
      id: 'BarConversionRateTopFive',
      title: '入区转化率TOP5',
    },
    {
      id: 'NumberAverageTurnoverRate',
      title: '资源利用效率',
    },
    {
      id: 'TableTurnoverRate',
      title: '充电桩周转率TOP5',
    },
    {
      id: 'PeiUtilizationRateOfChargingStations',
      title: '充电桩利用率TOP5',
    },
    {
      id: 'NumberStatisticsTraffic',
      title: '车流量统计',
    },
    {
      id: 'Pie3dVehicleClassification',
      title: '车辆结构分析',
    },
    {
      id: 'BarCarSourceTop5',
      title: '车流量来源TOP5',
    },
    {
      id: 'BarDangerCars',
      title: '危化品车流量分析',
    },
    {
      id: 'LineStopData',
      title: '车辆停留时长分析',
    },
    {
      id: 'BarStopTime',
      title: '车型停留时长对比',
    },
    {
      id: 'SankeyPassengerFlowRoute',
      title: '车辆停留时长分析',
    },
    {
      id: 'ListStallStatus',
      title: '加油车位使用状态',
    },
    {
      id: 'ListQueueingVideo',
      title: '排队视频监测',
    },
    {
      id: 'TableParkingViolation',
      title: '违停信息监测',
    },
    {
      id: 'NumberOverviewPetrolStation',
      title: '加油站数据总览',
    },
    {
      id: 'ProgressOilSurplus',
      title: '油品状态',
    },
    {
      id: 'ListWarningInfo',
      title: '最近告警信息',
    },
    {
      id: 'NumberOverviewEleStation',
      title: '充电站数据总览',
    },
    {
      id: 'ListEleStationUseState',
      title: '充电桩使用状态',
    },
    {
      id: 'NumberSOH',
      title: '电池健康度',
    },
    {
      id: 'LineChargingVolume',
      title: '充电量趋势分析',
    },
    {
      id: 'LineQueueingMessage',
      title: '排队车辆数与排队时长信息',
    },
    {
      id: 'PieBusinessClassify',
      title: '商户业态分类',
    },
    {
      id: 'NumberPassengerData',
      title: '客流数据统计',
    },
    {
      id: 'RadarPassengerFlowDistribution',
      title: '客流量分布情况',
    },
    {
      id: 'PieComplaintRecord',
      title: '投诉记录跟踪管理',
    },
    {
      id: 'TableComplaintRecord',
      title: '近期投诉记录',
    },
    {
      id: 'ProgressSatisfactionMange',
      title: '满意度管理',
    },
    {
      id: 'LineSatisfaction',
      title: '本周满意度趋势',
    },
  ]);

  // 已添加图表
  const addedCharts = ref<ChartItem[]>([]);
  // 初始化图表
  const activePage = ref('');
  const loading = ref(false);
  const init = data => {
    console.log('init', data);
    activePage.value = data.tab.id;
    const defaultData = localStorage.getItem('dashboardComponents');
    if (defaultData) {
      let value = JSON.parse(defaultData)[data.tab.id] || { left: [], right: [] };
      let checkedArr = value.left.concat(value.right);
      let arr: ChartItem[] = [];
      checkedArr.map(item => {
        const chart = filteredCharts.value.find(obj => obj.id === item);
        if (chart) {
          arr.push(chart);
        } else {
          arr.push({ id: item, title: '' });
        }
      });
      addedCharts.value = arr;
    } else {
      addedCharts.value = [];
    }
    getTopHeight();
  };

  // 添加图表
  const addChart = (chart: ChartItem) => {
    if (addedCharts.value.length == 10) {
      message.error('最多添加10个图表，请检查！');
      return;
    }
    if (!addedCharts.value.find(item => item.id === chart.id)) {
      addedCharts.value.push(chart);
      getTopHeight();
    } else {
      message.error('已添加该图表，请勿重复添加！');
    }
  };

  // 移除图表
  const removeChart = (chart: ChartItem) => {
    addedCharts.value = addedCharts.value.filter(item => item.id !== chart.id);
  };

  // 清空所有
  const clearAll = () => {
    addedCharts.value = [];
  };

  const emit = defineEmits(['register', 'confirm']);
  const [registerModal, { closeModal }] = useModalInner(init);
  const onDragEnd = () => {
    // 触发父组件事件
    console.log('onDragEnd获取拖拽顺序：', addedCharts.value);
  };
  defineExpose({
    addedCharts,
  });

  const handleOk = () => {
    loading.value = true;
    console.log('choosed', addedCharts.value, activePage);
    // 分割数组
    let left: string[] = [],
      right: string[] = [];
    const arr = addedCharts.value.map(item => item.id);
    if (arr.length) {
      const mid = Math.ceil(arr.length / 2);
      left = arr.slice(0, mid);
      right = arr.slice(mid);
    }
    const localComponents = localStorage.getItem('dashboardComponents');

    if (localComponents) {
      let value = JSON.parse(localComponents);
      value[activePage.value] = { left, right, prop: {} };
      localStorage.setItem('dashboardComponents', JSON.stringify(value));
    } else {
      const obj = {
        [activePage.value]: { left, right, prop: {} },
      };
      localStorage.setItem('dashboardComponents', JSON.stringify(obj));
    }
    emit('confirm', {});
    loading.value = false;
    closeModal();
  };
</script>

<style lang="less" scoped>
  :deep(.ant-input) {
    background: #0a1a3f;
    color: #fff;
  }
  :deep(.ant-input)::-webkit-input-placeholder {
    color: #fff;
  }

  :deep(.ant-input):-moz-placeholder {
    color: #fff;
  }

  :deep(.ant-input)::-moz-placeholder {
    color: #fff;
  }

  :deep(.ant-input):-ms-input-placeholder {
    color: #fff;
  }
  .chart-config-container {
    width: 100%;
    height: 100%;
    // calc(100vh - 117px)
    color: #fff;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
  }

  .section {
    margin-bottom: 20px;
    min-height: 150px;
    display: inline-table;
    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 10px;
      font-size: 14px;
      color: #99d6ff;
    }
    .chart-grid {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      &.chart-grid-bottom {
        padding: 10px 0;
        height: 280px;
        overflow-y: scroll;
        align-content: flex-start;
      }
    }
    .hot-word-container {
      padding: 0 10px 10px 0;
    }

    .chart-item-wrapper {
      display: flex;
      flex-direction: row;
      flex-wrap: wrap;
      gap: 10px;
      width: 100%;
    }

    .chart-item {
      width: 220px;
      height: 130px;
      position: relative;
      background: #0c1e4c;
      border: 2px solid #00bfff;
      border-radius: 8px;
      transition: transform 0.2s;
    }

    .chart-item:hover {
      transform: scale(1.02);
    }

    .chart-item .drag-handle {
      width: 100%;
      height: 100%;
      color: #00bfff;
      font-size: 16px;
      cursor: move;
      img {
        display: block;
        margin: 0 auto;
        width: 90%;
      }
    }

    .chart-preview {
      width: 100%;
      height: 80px;
      object-fit: cover;
    }

    .chart-title {
      padding: 8px;
      text-align: center;
      font-size: 12px;
      color: #fff;
      white-space: nowrap;
      text-overflow: ellipsis;
    }
  }

  .un-select {
    .chart-grid {
      flex-grow: 1;
      &.chart-grid-bottom {
        height: calc(100% - 63px);
        overflow-y: auto;
      }
    }
  }

  .btn-clear {
    background: transparent;
    border: 1px solid #00bfff;
    color: #00bfff;
    padding: 4px 8px;
    border-radius: 4px;
    cursor: pointer;
    font-size: 12px;
  }

  .btn-add,
  .btn-remove {
    position: absolute;
    width: 24px;
    height: 24px;
    background: #00bfff;
    color: white;
    border-radius: 50%;
    font-size: 24px;
    cursor: pointer;
  }
  .btn-add {
    top: -10px;
    right: -6px;
  }
  .btn-remove {
    background: #ff4444;
    top: -14px;
    right: -2px;
  }

  .footer-buttons {
    display: flex;
    justify-content: flex-end;
    gap: 16px;
    margin-top: 20px;
  }

  button {
    padding: 8px 16px;
    border: 1px solid #00bfff;
    background: transparent;
    color: #fff;
    border-radius: 4px;
    cursor: pointer;
  }

  .btn-confirm {
    background: #00bfff;
  }
</style>
<style lang="less">
  .custom-full-modal {
    .ant-modal-header {
      background-color: #3a5083 !important;
      .jnpf-basic-title {
        color: #fff;
      }
    }
    .ant-modal-body {
      padding: 4px 10px !important;
      height: calc(100% - 117px);
      background-color: #0a1a3f;
      .scrollbar {
        padding: 0 10px;
        .scrollbar__view {
          height: calc(100% - 12px);
        }
        .scrollbar__view > div:first-child {
          height: 100% !important;
        }
      }
    }
    .ant-modal-footer {
      background-color: #0a1a3f;
    }
  }
</style>

<template>
  <div id="cmap-container"></div>
  <div class="content-container">
    <div class="header">
      <Header @getTabStatus="getTabStatus"></Header>
    </div>
    <div class="set_table_container">
      <div class="left_tab_container tab-button">返回首页</div>
      <div class="center_btns">
        <div @click="handleLeftFoldUp" class="reset-btn tab-button">
          {{ leftFoldUp ? '左侧展开' : '左侧收起' }}
        </div>
        <div @click="handleReset" class="reset-btn tab-button">地图复位</div>
        <div @click="handleRightFoldUp" class="reset-btn tab-button">
          {{ rightFoldUp ? '右侧展开' : '右侧收起' }}
        </div>
      </div>
      <div @click="showModal" class="right_tab_container tab-button">图表配置</div>
    </div>
    <div class="box-container">
      <div :class="['left-box', leftFoldUp ? 'collapsed' : '']">
        <!-- <TitleLAndR title="流量规模与转化效率" /> -->
        <!-- <div class="component-box">
          <NumberServersTotal></NumberServersTotal>
        </div> -->
        <div class="component-box">
          <template v-for="(Comp, index) in activeModuleList.left" :key="index">
            <component :is="getComponent(Comp)" v-if="hasComponent(Comp)" :prop="propOptions[Comp]" :key="index + componentKey" />
          </template>
        </div>
      </div>
      <div class="center-box"> </div>
      <div class="container-header" v-if="tabStatus.id.indexOf('energy') != -1">
        <ul class="top">
          <EnergyTabs @energy-tab="getEnergyTab" />
        </ul>
      </div>
      <div :class="['right-box', rightFoldUp ? 'collapsed' : '']">
        <!-- <TitleLAndR title="资源效能与服务体验" v-if="tabStatus.index == 0"></TitleLAndR> -->
        <template v-for="(Comp, index) in activeModuleList.right" :key="index">
          <component :is="getComponent(Comp)" v-if="hasComponent(Comp)" :prop="propOptions[Comp]" :key="index + componentKey" />
        </template>
      </div>
    </div>
  </div>
  <SetScreenDataWin @register="registerScreenDataModal" @confirm="handleOk" />
</template>

<script setup lang="ts" name="CMap">
  import { createMap, stopEarthRotate, resetMap } from '@plugins/map-wrapper';
  import { computed, inject, onBeforeUnmount, onMounted, ref, watch } from 'vue';
  import { useMapEdit } from '@/store/modules/mapEdit';
  import { Modal as AModal, Modal } from 'ant-design-vue';
  import Header from '@/components/ServiceArea/DataScreen/components/Header.vue';
  import TitleLAndR from '@/components/ServiceArea/DataScreen/components/TitleLAndR.vue';
  import SetScreenDataWin from '@/components/ServiceArea/DataScreen/components/SetScreenDataWin.vue';
  import EnergyTabs from '@/components/ServiceArea/DataScreen/Common/EnergyTabs.vue';
  import useComponentMap, { type ComponentName } from '@/components/ServiceArea/DataScreen/charts/hooks/Mixins';
  import { useModal } from '@/components/Modal';
  const { getComponent, hasComponent } = useComponentMap();
  interface TabItem {
    id: string;
  }
  const tabStatus = ref<TabItem>({ id: 'overview' });
  const getTabStatus = (obj: any) => {
    tabStatus.value = obj;
    getComponents(getDefaultComp());
  };
  interface Modules {
    left: ComponentName[];
    right: ComponentName[];
    prop: any;
  }
  const activeModuleList = ref<Modules>({
    left: [],
    right: [],
    prop: {},
  });
  const [registerScreenDataModal, { openModal: openScreenDataModal }] = useModal();
  //初始化组件信息
  function initComp() {
    getComponents(getDefaultComp());
  }
  //设置初始组件显示
  async function setDefaultComp() {
    const obj = {
      overview: {
        left: ['NumberServersTotal', 'NumberTodayTrafficTem', 'PeiCarTypeAnalyze', 'LineLabelConversionRate', 'BarConversionRateTopFive'],
        right: ['NumberAverageTurnoverRate', 'TableTurnoverRate', 'PeiUtilizationRateOfChargingStations'],
        prop: {},
      },
      traffic_flow: {
        left: ['NumberStatisticsTraffic', 'Pie3dVehicleClassification', 'BarCarSourceTop5', 'BarDangerCars'],
        right: ['LineStopData', 'BarStopTime', 'SankeyPassengerFlowRoute', 'ListWarningInfo'],
        prop: {},
      },
      energy_jyz: {
        left: ['NumberOverviewPetrolStation', 'ListStallStatus'],
        right: ['ListQueueingVideo', 'TableParkingViolation', 'ProgressOilSurplus', 'ListWarningInfo'],
        prop: {},
      },
      energy_cdz: {
        left: ['NumberOverviewEleStation', 'ListEleStationUseState', 'NumberSOH', 'LineChargingVolume'],
        right: ['ListQueueingVideo', 'LineQueueingMessage', 'Pie3dOccupancyRate', 'TableParkingViolation', 'ListWarningInfo'],
        prop: {},
      },
      energy_jq: {
        left: [],
        right: [],
        prop: {},
      },
      energy_nh: {
        left: [],
        right: [],
        prop: {},
      },
      merchant: {
        left: ['PieBusinessClassify', 'NumberPassengerData', 'RadarPassengerFlowDistribution'],
        right: ['PieComplaintRecord', 'TableComplaintRecord', 'ProgressSatisfactionMange', 'LineSatisfaction'],
        prop: {},
      },
    };
    localStorage.setItem('dashboardComponents', JSON.stringify(obj));
  }
  //导航切换
  const getComponents = (data: { left: ComponentName[]; right: ComponentName[]; prop: {} }) => {
    console.log('data', data);
    activeModuleList.value = data;
  };
  const propOptions = computed(() => {
    return activeModuleList.value.prop || {};
  });
  function getEnergyTab(data) {
    tabStatus.value = data;
    getComponents(data);
  }
  // 打开表单配置
  const showModal = () => {
    console.log('tabStatus.value', tabStatus.value);
    openScreenDataModal(true, { tab: tabStatus.value });
  };
  const componentKey = ref(0);
  const handleOk = (e: MouseEvent) => {
    getComponents(getDefaultComp());
    componentKey.value++;
  };
  // 获取默认显示组件
  const getDefaultComp = () => {
    let compData = {
      left: [],
      right: [],
      prop: {},
    };
    const defaultData = localStorage.getItem('dashboardComponents');
    if (defaultData) {
      const data = JSON.parse(localStorage.getItem('dashboardComponents')!);
      data[tabStatus.value.id] ? (compData = data[tabStatus.value.id]) : null;
    } else {
      setDefaultComp().then(res => {
        getComponents(getDefaultComp());
      });
    }
    return compData;
  };

  let leftFoldUp = ref(false);
  let rightFoldUp = ref(false);
  const handleLeftFoldUp = () => {
    leftFoldUp.value = !leftFoldUp.value;
  };
  const handleRightFoldUp = () => {
    rightFoldUp.value = !rightFoldUp.value;
  };
  const mapStore = useMapEdit();
  const emitter = inject('emitter') as any;

  const showCar = ref(false);
  const showRoadNetFlag = ref(false);
  const rotate = ref(0);

  const isMapLoaded = computed(() => mapStore.isMapLoaded);

  // 创建事件中心适配器，兼容 sf-onemap 的 eventHub 接口
  const eventHub = {
    $emit: (event: string, ...args: any[]) => emitter?.emit?.(event, ...args),
    $on: (event: string, handler: (...args: any[]) => void) => emitter?.on?.(event, handler),
    $off: (event: string, handler: (...args: any[]) => void) => emitter?.off?.(event, handler),
  };

  const handleChangeShowCar = (val: boolean) => {
    showCar.value = val;
  };

  // 复位地图
  const handleReset = () => {
    resetMap();
  };

  // 地图放大
  const zoomIn = () => {
    if (window.map) window.map.zoomIn();
  };

  // 地图缩小
  const zoomOut = () => {
    if (window.map) window.map.zoomOut();
  };

  const bearingStyle = computed(() => {
    return { transform: `rotate(${rotate.value}deg)` };
  });

  const getRotate = () => {
    if (window.map) rotate.value = 360 - window.map.getBearing();
  };

  const showRoadNet = () => {
    stopEarthRotate();
    showCar.value = false;
    mapStore.selectedTab = null;
    showRoadNetFlag.value = !showRoadNetFlag.value;

    const map = window.map;
    if (!map) return;

    if (showRoadNetFlag.value) {
      map.fitBounds(mapStore.initBoundBox, {
        pitch: 5,
        duration: 2000,
        zoom: 7.66,
      });
      // 显示所有道路高亮
      if (map.getLayer('lineLayerRoadNet')) {
        map.setLayoutProperty('lineLayerRoadNet', 'visibility', 'visible');
        map.setFilter('lineLayerRoadNet', null);
      }
    } else if (map.getLayer('lineLayerRoadNet')) {
      map.setLayoutProperty('lineLayerRoadNet', 'visibility', 'none');
    }
  };

  const keydownHandler = (e: KeyboardEvent) => {
    if (e.keyCode === 115) {
      showRoadNet();
    }
  };

  onMounted(() => {
    initComp();
    document.addEventListener('keydown', keydownHandler);
    // 创建地图
    createMap('cmap-container', eventHub, () => {
      mapStore.isMapLoaded = true;
    });

    eventHub.$on('changeShowCar', handleChangeShowCar);

    watch(
      () => isMapLoaded.value,
      val => {
        if (val) {
          if (window.map) {
            window.map.on('rotate', getRotate);
          }
        }
      },
    );
  });

  onBeforeUnmount(() => {
    // 清理事件监听
    if (window.map) {
      window.map.off('rotate', getRotate);
    }
    document.removeEventListener('keydown', keydownHandler);
    eventHub.$off('changeShowCar', handleChangeShowCar);
  });
</script>
<style lang="scss" scoped>
  .component-box {
    margin: 10px 0;
  }

  :deep(.ant-modal-content .ant-modal-header) {
    background-color: #0a1a3f;
    color: #fff;
  }

  :deep(.ant-modal-body) {
    padding: 0 !important;
  }

  .full-modal {
    z-index: 1000;

    .ant-modal {
      max-width: 100%;
      top: 0;
      padding-bottom: 0;
      margin: 0;
      background: #0a1a3f;
    }
  }

  .content-container {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    z-index: 3;
    display: flex;
    flex-direction: column;
    height: 100vh;
    border: 1px solid #fff;
    pointer-events: none;

    .header {
      width: 100%;
      pointer-events: auto;
    }

    .box-container {
      flex: 1;
      display: flex;
      justify-content: space-between;
      overflow: hidden;

      .right-box {
        width: 410px;
        padding: 5px;
        overflow-y: auto;
        overflow-x: hidden;
        max-height: calc(100vh - 140px);
        will-change: scroll-position;
        -webkit-overflow-scrolling: touch;
        pointer-events: auto;
        transition: transform 0.3s ease, opacity 0.4s ease; // 添加过渡效果
        overflow-x: hidden;
        background-color: rgba(13, 19, 52, 0.4);
        border-radius: 6px;
        &::-webkit-scrollbar {
          width: 8px;
          position: absolute;
          right: 0;
        }

        &.collapsed {
          transform: translateX(420px); // 向左移动超出容器宽度
          opacity: 0; // 逐渐消失
        }
      }

      .left-box {
        width: 410px;
        padding: 0 5px;
        overflow-y: auto;
        overflow-x: hidden;
        max-height: calc(100vh - 140px);
        will-change: scroll-position;
        -webkit-overflow-scrolling: touch;
        pointer-events: auto;
        transition: transform 0.3s ease, opacity 0.4s ease; // 添加过渡效果
        background-color: rgba(13, 19, 52, 0.4);
        border-radius: 6px;
        &::-webkit-scrollbar {
          width: 8px;
        }

        &::-webkit-scrollbar-track {
          background: transparent;
        }

        &.collapsed {
          transform: translateX(-420px); // 向左移动超出容器宽度
          opacity: 0; // 逐渐消失
        }
      }

      .container-header {
        width: calc(100vw - 820px);
        will-change: scroll-position;
        -webkit-overflow-scrolling: touch;
        pointer-events: auto;
        .top {
          display: flex;
          justify-content: center;
        }
      }
    }
  }

  .el-popper.is-light {
    background: #1d263c;
    border: none;
  }

  .el-tree {
    background: transparent !important;
    color: #fff;
  }

  #cmap-container {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 1;

    .car-model {
      position: absolute;
      top: 0%;
      left: 0%;
      width: 100%;
      height: 100%;
      background-size: 100% 100%;
    }

    .map-wrap {
      width: 100%;
      height: 100%;
      z-index: 1;
      position: absolute;
      top: 0;
      left: 0;
      pointer-events: none;
    }

    .right-box {
      position: absolute;
      right: 20px;
      bottom: 20px;
      z-index: 1;
      width: 32px;
      pointer-events: auto;

      .mapLayerWrap {
        width: 36px;
        height: 36px;
        border-radius: 4px;
        margin-bottom: 8px;
        cursor: pointer;
      }

      .el-icon {
        font-size: 18px;
        color: #fff;
      }

      .activeMapLayer {
        background: #0055ff;
      }

      .normalMapLayer {
        background: rgba(29, 38, 60, 0.9);
      }
    }
  }

  .set_table_container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 10px 0;
    padding: 0 20px;
    pointer-events: auto;

    .tab-button {
      font-size: 12px;
      padding: 4px 8px;
      color: #aaa;
      cursor: pointer;
      border-radius: 4px;
      transition: background-color 0.3s;
      border: 1px solid #0393e1;
      box-shadow: inset 0 0 8px rgba(3, 147, 225, 0.6);
      background: rgba(13, 20, 53, 0.8);
      opacity: 0.7;
      font-weight: bold;

      &:hover {
        opacity: 1;
      }
    }

    .tab-button.active {
      color: #fff;
    }

    .center_btns {
      display: flex;
      align-items: center;
      gap: 10px;
    }
  }
  .trafficStatistics {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .chart-components {
    height: calc(100vh - 122px);
    overflow-y: auto;
  }
</style>

<template>
  <div class="header-container">
    <div class="top">
      <div class="logo">
        <img src="../../../../assets/images/serviceArea/data-screen-logo.png" alt="" />
      </div>
      <div class="img-content">
        <img src="../../../../assets/images/serviceArea/data-screen-header.png" alt="" />
      </div>
      <div class="user">
        <p class="date">{{ formattedTime }}</p>
        <img src="../../../../assets/images/serviceArea/data-screen-user.png" alt="" />
      </div>
    </div>
    <div class="jump-btns">
      <div class="left-buttons">
        <a
          v-for="(item, index) in titles.slice(0, 2)"
          :key="item.id"
          @click="setTabStatus({ ...item, index })"
          :class="['nav-link', item.active ? 'active' : '']"
          >{{ item.name }}
        </a>
      </div>
      <div class="right-buttons">
        <a
          v-for="(item, index) in titles.slice(2, 4)"
          :key="item.id"
          @click="setTabStatus({ ...item, index: index + 2 })"
          :class="['nav-link', item.active ? 'active' : '']"
          >{{ item.name }}
        </a>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
  import { onMounted, onUnmounted, ref, toRaw } from 'vue';
  interface title {
    name: string;
    id: string | number;
    active: boolean;
    componentsLeft: any[];
    componentsRight: any[];
    prop: Object;
  }
  const titles = ref<title[]>([
    {
      name: '总览信息',
      id: 'overview',
      active: true,
      componentsLeft: ['NumberServersTotal', 'NumberTodayTrafficTem', 'PeiCarTypeAnalyze', 'LineLabelConversionRate', 'BarConversionRateTopFive'],
      componentsRight: ['NumberAverageTurnoverRate', 'TableTurnoverRate', 'PeiUtilizationRateOfChargingStations'],
      prop: {},
    },
    {
      name: '车流监测',
      id: 'traffic_flow',
      active: false,
      componentsLeft: ['NumberStatisticsTraffic', 'Pie3dVehicleClassification', 'BarCarSourceTop5', 'BarDangerCars'],
      componentsRight: ['LineStopData', 'BarStopTime', 'SankeyPassengerFlowRoute', 'ListWarningInfo'],
      prop: {},
    },
    {
      name: '能源监测',
      id: 'energy_jyz',
      active: false,
      componentsLeft: ['NumberOverviewPetrolStation', 'ListStallStatus'],
      componentsRight: ['ListQueueingVideo', 'TableParkingViolation', 'ProgressOilSurplus', 'ListWarningInfo'],
      prop: {
        TableParkingViolation: {
          titleCom: 'TitleHexagon',
          title: '违停信息监测',
        },
      },
    },
    {
      name: '商户监测',
      id: 'merchant',
      active: false,
      componentsLeft: ['PieBusinessClassify', 'NumberPassengerData', 'RadarPassengerFlowDistribution'],
      componentsRight: ['PieComplaintRecord', 'TableComplaintRecord', 'ProgressSatisfactionMange', 'LineSatisfaction'],
      prop: {},
    },
  ]);
  const emits = defineEmits(['getTabStatus', 'getComponents']);
  type TabStatus = {
    name: string;
    id: string | number;
    index: number;
    componentsLeft: any[];
    componentsRight: any[];
  };
  const setTabStatus = (status: TabStatus) => {
    titles.value.forEach((item: title) => {
      item.active = false;
    });
    titles.value[status.index].active = true;
    emits('getTabStatus', status);
    const obj = {
      left: toRaw(titles.value[status.index].componentsLeft),
      right: toRaw(titles.value[status.index].componentsRight),
      prop: toRaw(titles.value[status.index].prop),
    };
    emits('getComponents', obj);
  };
  const formattedTime = ref(new Date().toLocaleString());
  let timer;
  const updateTime = () => {
    formattedTime.value = new Date().toLocaleString();
  };
  onMounted(() => {
    timer = setInterval(updateTime, 1000);
    const obj = {
      left: toRaw(titles.value[0].componentsLeft),
      right: toRaw(titles.value[0].componentsRight),
      prop: toRaw(titles.value[0].prop),
    };
    emits('getComponents', obj);
  });

  onUnmounted(() => {
    clearInterval(timer);
  });
</script>
<style scoped lang="less">
  .header-container {
    width: 100%;
    .top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 10px;
      .logo {
        width: 165px;
        img {
          width: 40px;
          height: 40px;
        }
      }
      .img-content {
        width: calc(100% - 310px);
        height: 50px;
        margin: 0 auto;
        img {
          width: 100%;
        }
      }
      .user {
        width: 165px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        img {
          width: 30px;
          height: 30px;
        }
        .date {
          word-break: break-all;
          color: #fff;
          font-size: clamp(12px, 1vw, 20px);
        }
      }
    }

    .jump-btns {
      width: 100%;
      padding: 0 40px;
      display: flex;
      justify-content: space-between;
      margin: 0px auto;
      .left-buttons,
      .right-buttons {
        display: flex;
        gap: 50px;
        .nav-link {
          display: inline-block;
          width: 90px;
          height: 33px;
          line-height: 33px;
          text-align: center;
          color: #fff;
          font-size: 14px;
          /* 可以添加背景色或其他样式 */
          background: url('@/assets/images/serviceArea/btn-bg-01.png') center center no-repeat;
          background-size: 90px 33px;
          opacity: 0.7;
          cursor: pointer;
          &:hover,
          &.active {
            opacity: 1;
            background: url('@/assets/images/serviceArea/btn-bg-02.png') center center no-repeat;
            background-size: 90px 33px;
          }
        }
      }
    }
  }
</style>

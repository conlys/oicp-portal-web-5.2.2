<template>
  <div class="energy-tabs flex justify-between">
    <li v-for="(item, index) in tabs" :key="index" @click="handleTabs(item)" :class="{ 'active-tab': activeTab == item.id }" class="flex justify-center">
      <p>{{ item.fullName }}</p>
      <span class="flex justify-center" v-if="activeTab == item.id">
        <img src="/src/assets/images/serviceArea/stall/active_tab_bottom.png" alt="" />
      </span>
    </li>
  </div>
</template>
<script lang="ts" setup>
  import { ref, toRaw } from 'vue';
  const tabs = ref([
    {
      fullName: '加油站监测',
      id: 'energy_jyz',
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
      fullName: '充换电监测',
      id: 'energy_cdz',
      componentsLeft: ['NumberOverviewEleStation', 'ListEleStationUseState', 'NumberSOH', 'LineChargingVolume'],
      componentsRight: ['ListQueueingVideo', 'LineQueueingMessage', 'Pie3dOccupancyRate', 'TableParkingViolation', 'ListWarningInfo'],
      prop: {
        TableParkingViolation: {
          titleCom: 'TitleHexagon',
          title: '违停信息监测',
        },
      },
    },
    {
      fullName: '加气加氢监测',
      id: 'energy_jq',
      componentsLeft: [],
      componentsRight: [],
      prop: {},
    },
    {
      fullName: '能耗统计分析',
      id: 'energy_nh',
      componentsLeft: [],
      componentsRight: [],
      prop: {},
    },
  ]);
  const activeTab = ref('energy_jyz');
  const handleTabs = item => {
    activeTab.value = item.id;
    const obj = {
      left: item.componentsLeft,
      right: item.componentsRight,
      prop: item.prop,
      id: item.id
    };
    emits('energyTab', obj);
  };

  const emits = defineEmits(['energyTab']);
</script>
<style lang="less" scoped>
  @import '@/design/serviceArea/public.less';
  .energy-tabs {
    width: clamp(400px, 33vw, 800px);

    li {
      width: 24%;
      height: 55px;
      font-size: clamp(12px, 1vw, 18px);
      font-weight: bold;
      color: #00a3ff;
      text-align: center;
      background-image: url('/src/assets/images/serviceArea/stall/default_tab.png');
      background-size: 100% 100%;
      cursor: pointer;
      position: relative;

      span {
        width: 100%;
        position: absolute;
        bottom: -35px;
        img {
          width: 35px;
          height: 35px;
        }
      }
    }
    .active-tab {
      color: #fff;
      font-size: clamp(14px, 1.05vw, 20px);
      background-image: url('/src/assets/images/serviceArea/stall/active_tab.png');
    }
  }
</style>

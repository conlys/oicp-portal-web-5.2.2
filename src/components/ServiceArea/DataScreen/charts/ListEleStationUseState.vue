<template>
  <TitleRightArrow title="充电桩使用状态" />
  <div class="use-state flex-col">
    <li class="use-state-tabs flex justify-end mb-10px">
      <span v-for="item in tabs" :key="item.id" @click="handleTab(item)" :class="{ 'active-tab-style': activeTab == item.id }" class="p-dark-color">{{
        item.fullName
      }}</span>
    </li>
    <div class="flex justify-between use-state-list">
      <div
        v-for="item in stateList"
        :key="item.id"
        :class="item.powerUsed == 18.5 ? 'car-bg' : 'truck-bg'"
        :style="item.isMalfunction ? 'border-color: #d63a3f' : item.status == 'on' ? 'border-color: #0aaf2e' : 'border-color: #f97b05'"
        class="use-state-list-item mb-10px">
        <ul class="flex justify-between use-state-list-item-header">
          <p class="stall-name flex-1 p-light-color">{{ item.stallName }}</p>
          <span :class="item.isMalfunction ? 'error-tag' : item.status == 'on' ? 'running-tag' : 'waitting-tag'" class="station-status">{{
            item.isMalfunction ? '故障' : item.status == 'on' ? '进行中' : '待机中'
          }}</span>
        </ul>
        <ul class="use-state-list-item-content flex-col mt-10px">
          <template v-if="item.isMalfunction">
            <li class="flex">
              <p class="p-dark-color">故障类型：</p>
              <p class="p-light-color">{{ item.malfunctionInfo.part }}</p>
            </li>
            <li class="flex">
              <p class="p-dark-color">上报时间：</p>
              <p class="p-light-color">{{ item.malfunctionInfo.time }}</p>
            </li>
          </template>
          <template v-else>
            <li class="flex">
              <p class="p-dark-color">当前功率：</p>
              <p class="p-light-color">{{ item.powerNow }} kW</p>
            </li>
            <li class="flex">
              <p class="p-dark-color">已充电：</p>
              <p class="p-light-color">{{ item.powerUsed }} kW</p>
            </li>
          </template>
          <li class="flex">
            <p class="p-dark-color">循环次数：</p>
            <p class="p-light-color">{{ item.cycleTimes }} 次</p>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
  import { ref } from 'vue';
  import TitleRightArrow from '../components/TitleRightArrow.vue';
  const tabs = ref([
    { fullName: '实时视图', id: '1' },
    { fullName: '历史记录', id: '2' },
  ]);
  const activeTab = ref('1');
  const stateList = ref([
    {
      id: '1',
      status: 'off',
      stallName: '充电桩#01',
      powerNow: 68,
      powerUsed: 18.5,
      cycleTimes: 30,
      isMalfunction: true,
      malfunctionInfo: { part: '枪头', time: '2025-12-25 12:00' },
    },
    {
      id: '2',
      status: 'on',
      stallName: '充电桩#02',
      powerNow: 68,
      powerUsed: 18.5,
      cycleTimes: 30,
      isMalfunction: false,
      malfunctionInfo: {},
    },
    {
      id: '3',
      status: 'on',
      stallName: '充电桩#03',
      powerNow: 68,
      powerUsed: 18.5,
      cycleTimes: 130,
      isMalfunction: false,
      malfunctionInfo: {},
    },
    {
      id: '4',
      status: 'off',
      stallName: '充电桩#04',
      powerNow: 0,
      powerUsed: 45.5,
      cycleTimes: 300,
      isMalfunction: false,
      malfunctionInfo: {},
    },
  ]);
  const handleTab = item => {
    activeTab.value = item.id;
  };
</script>
<style scoped lang="less">
  @import '@/design/serviceArea/public.less';
  .use-state {
    height: 100%;
    overflow-y: auto;
    &-tabs {
      padding: 0 5px;
      span {
        font-size: clamp(12px, 1.05vw, 16px);
        line-height: 1.8;
        border-radius: 12px;
        padding: 0 15px;
        cursor: pointer;
        margin-left: 5px;
      }
      .active-tab-style {
        background-color: rgb(45 55 104);
        color: #fff;
      }
    }
    &-list {
      flex-wrap: wrap;
      &-item {
        width: calc(50% - 5px);
        padding: 10px 8px;
        border: 1px solid rgb(7, 209, 250);
        filter: drop-shadow(rgba(7, 209, 250, 0.118) 5px 5px 5px);
        border-radius: 6px;
        background-repeat: no-repeat;
        background-size: 25% 25%;
        background-position: 94% 94%;
        &-icon {
          width: 30px;
          height: 30px;
          img {
            width: 100%;
            height: 100%;
          }
        }
        .stall-name {
          font-size: clamp(14px, 1.1vw, 24px);
        }
        .station-status {
          font-size: clamp(12px, 0.8vw, 16px);
          border-radius: 9px;
          padding: 0 8px;
          line-height: 1.8;
        }
        .error-tag {
          background-color: #3d1e37;
          color: #d63a3f;
        }
        .running-tag {
          background-color: #123336;
          color: #0aaf2e;
        }
        .waitting-tag {
          background-color: #3e2930;
          color: #f97b05;
        }
        &-content {
          p {
            line-height: 1.6;
            font-size: clamp(12px, 0.8vw, 16px);
          }
        }
      }
      .car-bg {
        background-image: url('/src/assets/images/serviceArea/stall/car.png');
      }
      .truck-bg {
        background-image: url('/src/assets/images/serviceArea/stall/truck.png');
      }
    }
  }
  .p-light-color {
    color: #e5e6ea;
  }
  .p-dark-color {
    color: #9da2ae;
  }
</style>

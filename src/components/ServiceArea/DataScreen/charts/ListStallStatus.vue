<template>
  <TitleRightArrow title="加油车位使用状态" style="margin-top: 15px;" />
  <div class="stall-list flex-col">
    <li class="stall-list-tabs flex justify-end mb-10px">
      <span v-for="item in tabs" :key="item.id" @click="handleTab(item)" :class="{ 'active-tab-style': activeTab == item.id }" class="p-dark-color">{{
        item.fullName
      }}</span>
    </li>
    <div v-for="item in stallList" :key="item.id" class="stall-list-item mb-10px">
      <ul class="flex stall-list-item-header">
        <li class="stall-list-item-icon">
          <img v-if="!item.used" src="/src/assets/images/serviceArea/stall/icon_stall_on.png" alt="" />
          <img v-else src="/src/assets/images/serviceArea/stall/icon_stall_off.png" alt="" />
        </li>
        <p class="stall-name flex-1 p-light-color p-bold">{{ item.stallName }}</p>
        <p class="used-time p-dark-color">{{ item.used ? `已占用 ${item.used}分钟` : '空闲中' }} </p>
      </ul>
      <ul :class="item.used ? 'justify-between' : 'justify-center'" class="stall-list-item-content flex">
        <template v-if="item.used">
          <li class="flex-col justify-between">
            <p class="p-dark-color">车辆类型</p>
            <p class="p-light-color">{{ item.carType }}</p>
          </li>
          <li class="flex-col justify-between">
            <p class="p-dark-color">油品类型</p>
            <p class="p-light-color">{{ item.oilType }}</p>
          </li>
          <li class="flex-col justify-between">
            <p class="p-dark-color">预计完成</p>
            <p class="p-light-color">{{ item.predictTime }}</p>
          </li>
        </template>
        <template v-else>
          <p class="p-dark-color">当前无车辆加油</p>
        </template>
      </ul>
    </div>
  </div>
</template>
<script setup lang="ts">
  import TitleRightArrow from '../components/TitleRightArrow.vue';
  import { ref } from 'vue';
  const tabs = ref([
    { fullName: '实时视图', id: '1' },
    { fullName: '历史记录', id: '2' },
  ]);
  const activeTab = ref('1');
  const stallList = ref([
    { id: '1', status: 'off', stallName: '1号加油车位', used: 15, carType: '小型轿车', oilType: '95#汽油', predictTime: '20' },
    { id: '2', status: 'off', stallName: '2号加油车位', used: 0, carType: '小型轿车', oilType: '95#汽油', predictTime: '20' },
    { id: '3', status: 'off', stallName: '3号加油车位', used: 15, carType: '小型轿车', oilType: '95#汽油', predictTime: '20' },
    { id: '4', status: 'off', stallName: '4号加油车位', used: 35, carType: '小型轿车', oilType: '95#汽油', predictTime: '20' },
    { id: '5', status: 'off', stallName: '5号加油车位', used: 105, carType: '小型轿车', oilType: '95#汽油', predictTime: '20' },
  ]);
  const handleTab = item => {
    activeTab.value = item.id;
  };
</script>
<style scoped lang="less">
  @import '@/design/serviceArea/public.less';
  .stall-list {
    height: 100%;
    overflow-y: auto;
    &-tabs {
      padding: 0 5px;
      span {
        font-size: clamp(12px, 0.9vw, 16px);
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

    &-item {
      width: 100%;
      padding: 15px;
      border: 1px solid rgb(7, 209, 250);
      filter: drop-shadow(rgba(7, 209, 250, 0.118) 5px 5px 5px);
      border-radius: 6px;
      background-color: rgba(0, 0, 0, .3);
      &-icon {
        width: 30px;
        height: 30px;
        img {
          width: 100%;
          height: 100%;
        }
      }
      .stall-name {
        font-size: clamp(14px, 1.05vw, 22px);
        padding: 0 6px;
      }
      .used-time {
        font-size: clamp(12px, 1.05vw, 18px);
      }
      &-content {
        height: 40px;
        margin-top: 10px;
        li {
          height: 100%;
          p {
            font-size: clamp(12px, 0.9vw, 18px);
          }
        }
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

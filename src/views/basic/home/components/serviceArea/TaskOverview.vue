<template>
  <div class="white-bg radius-8 p-10px flex-col justify-between common-box">
    <div class="flex justify-around task-overview">
      <a-progress type="circle" :percent="30" :strokeWidth="10" strokeColor="#3d83f6" :size="195">
        <template #format="percent">
          <ul class="flex-col items-center" style="color: #1f40b0">
            <span style="font-size: 36px" class="p-bold">5 / 10</span>
            <span class="mt-15px" style="font-size: 16px">待派发任务</span>
          </ul>
        </template>
      </a-progress>
      <div class="flex-col ml-10px justify-between list">
        <ul v-for="(item, index) in taskOverview" :key="index" class="flex">
          <span :style="`background-color:${item.bg}`" class="flex radius-cir mr-10px items-center"></span>
          <p class="mr-10px">{{ item.title }}</p>
          <p class="mr-10px value" :style="`color:${item.color}`">{{ item.value }} {{ item.percent ? `(${item.percent}%)` : '' }}{{ item.unit }}</p>
        </ul>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
  import { ref } from 'vue';
  defineProps({
    listHeight: {
      type: String,
      default: '137px',
    },
    itemWidth: {
      type: String,
      default: '16%',
    },
  });
  /* 任务总览 */
  const taskOverview = ref([
    { title: '未关闭任务数', value: 6, color: '#f2615e', bg: '#fff3f2' },
    { title: '逾期任务数', value: 2, percent: 5, color: '#3f74ff', bg: '#e7f3ff' },
    { title: '平均响应时长', value: 32, color: '#6ccb48', bg: '#f6ffef', unit: '分钟' },
  ]);
</script>
<style lang="less" scoped>
  @import '@/design/serviceArea/public.less';
  // 任务总览
  .common-box {
    height: 335px;
  }
  .task-overview {
    padding-bottom: 10px;
    padding-left: 30px;
    .list {
      height: 80%;
      span {
        width: 25px;
        height: 25px;
      }
      .value {
        font-weight: bold;
      }
    }
  }
</style>

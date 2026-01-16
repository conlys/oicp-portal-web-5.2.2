<template>
  <div class="white-bg radius-8 p-10px flex-col justify-between bottom-box">
    <div class="flex justify-around workpiece-ratio">
      <ul v-for="(item, index) in workpieceRatioOptions" :key="index" class="flex-col">
        <a-progress type="circle" :percent="item.value" :strokeColor="item.color" :size="90" class="mb-10px">
          <template #format="percent">
            <ul class="flex-col items-center">
              <span :style="`color: ${item.color}`">{{ percent }}%</span>
              <span class="mt-5px" style="font-size: 12px">完成率</span>
            </ul>
          </template>
        </a-progress>
        <li class="flex">
          <CheckOutlined v-if="index == 0" class="mr-5px" style="color: #00b62a; font-size: 12px" />
          <CloseOutlined v-if="index == 1" class="mr-5px" style="color: #ff7d00; font-size: 12px" />
          <ExclamationCircleOutlined v-if="index == 2" class="mr-5px" style="color: #f55959; font-size: 12px" />
          <p>{{ item.desc }}</p>
        </li>
      </ul>
    </div>
  </div>
</template>
<script setup lang="ts">
  import { ref } from 'vue';
  import { CheckOutlined, CloseOutlined, ExclamationCircleOutlined } from '@ant-design/icons-vue';
  /* 效率仪表盘 */
  const workpieceRatioOptions = ref([
    { title: '任务完成率', value: 86, desc: '86%任务如期完成', color: '#00b62a' },
    { title: '一次性通过率', value: 73, desc: '73%任务一次审核通过', color: '#ff7c01' },
    { title: '超时率', value: 14, desc: '14%存在超时情况', color: '#f55959' },
  ]);
</script>
<style lang="less" scoped>
  @import '@/design/serviceArea/public.less';
  .workpiece-ratio {
    height: calc(100% - 35px);
    ul {
      align-items: center;
    }
  }
</style>

<template>
  <div class="statistic-card">
    <!-- 左侧图标 -->
    <div class="icon-wrapper">
      <span class="_txt">{{ title }}</span>
    </div>

    <!-- 统计项列表 -->
    <div class="statistic-items">
      <div v-for="(item, index) in statistics" :key="index" class="statistic-item">
        <span class="label">
          {{ item.label }}
        </span>
        <span class="value"
          >{{ item.value }}<span class="unit">{{ item.unit }}</span></span
        >
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import TitleRightArrow from '../components/TitleRightArrow.vue';
  import { ref } from 'vue';
  interface StatisticItem {
    label: string;
    value: string;
    unit?: string;
  }
  const props = defineProps<{
    title: string;
  }>();

  const statistics = ref<StatisticItem[]>([
    { label: '入区车流总量', value: '12.025', unit: '万辆' },
    { label: '入区客流总量', value: '115.125', unit: '万人' },
    { label: '入区转化率', value: '75.6%' },
  ]);
</script>

<style scoped lang="less">
  .statistic-card {
    display: flex;
    align-items: center;
    background: rgba(21, 38, 77, 0.5);
    padding: 20px;

    .icon-wrapper {
      width: 40px;
      height: 40px;
      margin-right: 20px;
      background: #2886e0;
      border-radius: 4px;
      display: flex;
      justify-content: center;
      align-items: center;
      background: url('@/assets/images/serviceArea/icon-today-traffic-01.png') center center no-repeat;
      background-size: 40px 40px;
      ._txt {
        display: block;
        width: 80%;
        text-align: center;
        color: #fff;
        font-size: 13px;
      }
    }

    .statistic-items {
      display: flex;
      flex-direction: row;
      gap: 40px;
      flex: 1;
      .statistic-item {
        position: relative;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;

        .label {
          font-size: 10px;
          color: #dfe1e7;
          opacity: 0.7;
          margin-bottom: 4px;
        }
        .value {
          font-size: 16px;
          font-weight: bold;
          color: #b2d1ff;
          .unit {
            font-size: 9px;
          }
        }
      }
    }

    // 分隔线样式
    .statistic-item:not(:last-child)::after {
      content: '';
      position: absolute;
      right: -20px;
      top: 50%;
      transform: translateY(-50%);
      width: 2px;
      height: 30px;
      background: linear-gradient(180deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.3) 100%);
    }
  }
</style>

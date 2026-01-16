<template>
  <TitleHexagon title="数据总览" style="margin: 0;" />
  <div class="statistic-card">
    <!-- 左侧图标 -->
    <div class="icon-wrapper">
      <img src="@/assets/images/serviceArea/data-screen-parking-icon-01.png" alt="停车图标" />
    </div>

    <!-- 统计项列表 -->
    <div class="statistic-items">
      <div v-for="(item, index) in statistics" :key="index" class="statistic-item">
        <span class="label">{{ item.label }}</span>
        <span class="value">{{ item.value }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import TitleHexagon from '../components/TitleHexagon.vue';
  import { ref } from 'vue';
  interface StatisticItem {
    label: string;
    value: number;
  }

  const statistics = ref<StatisticItem[]>([
    { label: '服务区总数', value: 19 },
    { label: '已入网', value: 18 },
    { label: '运营中', value: 18 },
    { label: '充电繁忙服务区', value: 5 },
  ]);
</script>

<style scoped lang="less">
  .statistic-card {
    display: flex;
    align-items: center;
    background: #15264d;
    padding: 20px;

    .icon-wrapper {
      width: 40px;
      height: 40px;
      margin-right: 20px;
      border-radius: 4px;
      display: flex;
      justify-content: center;
      align-items: center;

      img {
        width: 100%;
      }
    }

    .statistic-items {
      display: flex;
      flex-direction: row;
      gap: 35px;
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
          font-size: 20px;
          font-weight: bold;
          color: #b2d1ff;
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

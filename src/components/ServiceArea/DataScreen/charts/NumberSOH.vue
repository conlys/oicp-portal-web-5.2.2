<template>
  <TitleRightArrow title="电池健康度（SOH）分布" />
  <div class="flex soh">
    <ul class="soh-left flex-col items-center">
      <p class="p-light-color">电池数量</p>
      <p class="p-bold">{{ totalBattery }}</p>
    </ul>
    <div class="soh-right flex-col justify-between ml-10px flex-1">
      <li class="average">
        <p>平均SOH：{{ batteryInfo.average }}%</p>
      </li>
      <div class="content flex justify-between">
        <ul class="flex-col flex-1">
          <span class="flex">≥90%</span>
          <Statistic
            :value="batteryInfo.plus_90"
            :valueStyle="{
              fontSize: 'clamp(17px, 1.6vw, 24px)',
              fontWeight: 'bold',
              background: 'linear-gradient(to bottom, #e9f7fe, #18a0ef)',
              '-webkitBackgroundClip': 'text',
              '-webkit-text-fill-color': 'transparent',
            }" />
        </ul>
        <ul class="flex-col flex-1">
          <span class="flex">≥80%</span>
          <Statistic
            :value="batteryInfo.plus_80"
            :valueStyle="{
              fontSize: 'clamp(17px, 1.6vw, 24px)',
              fontWeight: 'bold',
              background: 'linear-gradient(to bottom, #e9f7fe, #18a0ef)',
              '-webkitBackgroundClip': 'text',
              '-webkit-text-fill-color': 'transparent',
            }" />
        </ul>
        <ul class="flex-col flex-1">
          <span class="flex">≥70%</span>
          <Statistic
            :value="batteryInfo.plus_70"
            :valueStyle="{
              fontSize: 'clamp(17px, 1.6vw, 24px)',
              fontWeight: 'bold',
              background: 'linear-gradient(to bottom, #e9f7fe, #18a0ef)',
              '-webkitBackgroundClip': 'text',
              '-webkit-text-fill-color': 'transparent',
            }" />
        </ul>
        <ul class="flex-col flex-1">
          <span class="flex">≥60%</span>
          <Statistic
            :value="batteryInfo.plus_60"
            :valueStyle="{
              fontSize: 'clamp(17px, 1.6vw, 24px)',
              fontWeight: 'bold',
              background: 'linear-gradient(to bottom, #e9f7fe, #18a0ef)',
              '-webkitBackgroundClip': 'text',
              '-webkit-text-fill-color': 'transparent',
            }" />
        </ul>
        <ul class="flex-col flex-1">
          <span class="flex"> ≤50% </span>
          <Statistic
            :value="batteryInfo.under_60"
            :valueStyle="{
              fontSize: 'clamp(17px, 1.6vw, 24px)',
              fontWeight: 'bold',
              background: 'linear-gradient(to bottom, #e9f7fe, #18a0ef)',
              '-webkitBackgroundClip': 'text',
              '-webkit-text-fill-color': 'transparent',
            }" />
        </ul>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
  import { ref, computed } from 'vue';
  import { Statistic } from 'ant-design-vue';
  import TitleRightArrow from '../components/TitleRightArrow.vue';
  const props = defineProps({
    batteryInfo: {
      type: Object,
      default: {
        average: 80,
        plus_90: 24,
        plus_80: 24,
        plus_70: 24,
        plus_60: 24,
        under_60: 24,
      },
    },
  });
  const totalBattery = computed(() => {
    const { plus_90, plus_80, plus_70, plus_60, under_60 } = props.batteryInfo;
    return plus_90 + plus_80 + plus_70 + plus_60 + under_60;
  });
</script>
<style lang="less" scoped>
  @import '@/design/serviceArea/public.less';
  .soh {
    height: 176px;
    &-left {
      width: 17%;
      height: 100%;
      background: linear-gradient(to bottom, #163f70, #0e2144);
      border-radius: 6px;
      padding-top: 15px;

      .p-light-color {
        font-size: clamp(12px, 1.05vw, 28px);
      }
      .p-bold {
        font-size: clamp(14px, 1.4vw, 28px);
        background: linear-gradient(to bottom, #e9f7fe, #18a0ef);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
      }
    }
    &-right {
      height: 100%;
      .average {
        background-image: url('/src/assets/images/serviceArea/stall/average_bg.png');
        background-size: 260px 100%;
        background-position: 0 0;
        background-repeat: no-repeat;
        width: 100%;
        height: 60px;
        font-size: clamp(16px, 1.5vw, 26px);
        line-height: 60px;
        padding-left: 50px;
        color: #18a0ef;
      }
      .content {
        ul {
          span {
            color: #b5e1fa;
            font-size: 17px;
            font-weight: 200;
          }
          span::before {
            content: '';
            width: 3px;
            height: 20px;
            border-radius: 2px;
            margin-right: 5px;
            background-color: #0e9ef1;
            display: inline-block;
          }
        }
      }
    }
  }
</style>

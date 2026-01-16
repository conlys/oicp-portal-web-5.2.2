<template>
  <TitleHexagon title="数据总览" />
  <div class="overview flex justify-between">
    <div class="overview-item overview-first flex-col justify-between">
      <ul class="flex justify-between">
        <li class="flex-col">
          <p class="title p-dark-color">总充电量</p>
          <Statistic :value="totalOil.value1" :valueStyle="{ color: '#fff', fontSize: 'clamp(16px, 1vw, 20px)', fontWeight: 'bold' }" suffix="kWh" />
        </li>
      </ul>
      <ul class="bottom flex">
        <Statistic
          :value="totalOil.value2"
          suffix="%"
          :valueStyle="{ color: totalOil.value3 ? '#00b62a' : '#f4403f', fontSize: 'clamp(12px, 0.7vw, 16px)' }">
          <template #prefix>
            <arrow-up-outlined v-if="totalOil.value3" />
            <arrow-down-outlined v-else />
          </template>
        </Statistic>
        <p class="p-dark-color ml-5px">较昨日</p>
      </ul>
    </div>
    <div class="overview-item overview-second flex-col justify-between">
      <ul class="flex justify-between">
        <li class="flex-col">
          <p class="title p-dark-color">总充电次数</p>
          <Statistic :value="totalOil.value1" :valueStyle="{ color: '#fff', fontSize: 'clamp(16px, 1vw, 20px)', fontWeight: 'bold' }" />
        </li>
      </ul>
      <ul class="bottom flex">
        <Statistic
          :value="overViewCars.value2"
          suffix="%"
          :valueStyle="{ color: overViewCars.value3 ? '#00b62a' : '#f4403f', fontSize: 'clamp(12px, 0.7vw, 16px)' }">
          <template #prefix>
            <arrow-up-outlined v-if="overViewCars.value3" />
            <arrow-down-outlined v-else />
          </template>
        </Statistic>
        <p class="p-dark-color ml-5px">较昨日</p>
      </ul>
    </div>
    <div class="overview-item overview-third flex-col justify-between">
      <ul class="flex justify-between">
        <li class="flex-col">
          <p class="title p-dark-color">活跃充电桩</p>
          <div class="flex">
            <Statistic :value="activeStation.value1" :valueStyle="{ color: '#fff', fontSize: 'clamp(16px, 1vw, 20px)', fontWeight: 'bold' }" />
            <p class="ml-5px mr-5px" style="color: #fff">/</p>
            <Statistic :value="activeStation.value2" :valueStyle="{ color: '#fff', fontSize: 'clamp(16px, 1vw, 20px)', fontWeight: 'bold' }" />
          </div>
        </li>
      </ul>
      <ul class="bottom flex">
        <Statistic
          :value="activeStation.value3"
          suffix="%"
          :valueStyle="{ color: '#00b62a', fontSize: 'clamp(12px, 0.7vw, 16px)', display: 'flex', alignItems: 'center' }">
          <template #prefix>
            <svg t="1766826374074" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="12631" width="1.1vw" height="1.1vw">
              <path
                d="M544.234145 146.178267c-202.342428 0-366.335433 163.993005-366.335433 366.335433 0 202.343451 163.993005 366.332363 366.335433 366.332363 202.366987 0 366.331339-163.988912 366.331339-366.332363C910.565485 310.171272 746.577596 146.178267 544.234145 146.178267L544.234145 146.178267zM475.964272 690.441065 312.25984 526.736633l37.042661-37.042661L475.964272 616.355743l263.221983-263.225053 37.042661 37.042661L475.964272 690.441065 475.964272 690.441065zM475.964272 690.441065"
                fill="#00b52a"
                p-id="12632"></path>
            </svg>
          </template>
        </Statistic>
        <p class="p-dark-color ml-5px">使用率</p>
      </ul>
    </div>
  </div>
</template>
<script setup lang="ts">
  import { Progress, Statistic } from 'ant-design-vue';
  import { ArrowDownOutlined, ArrowUpOutlined } from '@ant-design/icons-vue';
  import { computed, ref } from 'vue';
  import TitleHexagon from '../components/TitleHexagon.vue';
  interface publicData {
    value1: number;
    value2: number;
    value3: number;
  }
  const props = defineProps({
    totalOil: {
      type: Object as () => publicData,
      default: {
        value1: 8,
        value2: 5,
        value3: 1,
      },
    },
    overViewCars: {
      type: Object as () => publicData,
      default: {
        value1: 3,
        value2: 5,
        value3: 0,
      },
    },
    activeStation: {
      type: Object as () => publicData,
      default: {
        value1: 1200,
        value2: 1258,
        value3: 80,
      },
    },
  });
  const percentOil = computed(() => {
    return parseInt((props.totalOil.value2 * 100) / props.totalOil.value3);
  });
</script>
<style scoped lang="less">
  @import '@/design/serviceArea/public.less';
  .overview {
    &-item {
      width: calc(33% - 5px);
      min-height: 86px;
      border: 1px solid #07d1fa;
      border-radius: 5.5px;
      padding: 6px 10px;
      background-color: #1e2951;
      .title {
        font-size: clamp(12px, 0.8vw, 15px);
      }
      .value {
        font-size: clamp(14px, 0.8vw, 17px);
        font-weight: bold;
      }
      .icon {
        width: 1.8vw;
        height: 1.8vw;
        border-radius: 4px;
      }
      .bottom {
        p {
          font-size: clamp(12px, 0.7vw, 15px);
          width: max-content;
          line-height: 1.2;
        }
      }
    }
  }
</style>

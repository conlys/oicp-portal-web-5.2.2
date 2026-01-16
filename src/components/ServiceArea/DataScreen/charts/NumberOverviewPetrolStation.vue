<template>
  <TitleHexagon title="数据总览"></TitleHexagon>
  <div class="overview flex justify-between mt-10px">
    <div class="overview-item overview-first flex-col justify-between">
      <ul class="flex justify-between">
        <li class="flex-col">
          <p class="title p-dark-color">总加油车位</p>
          <Statistic :value="totalOil.value1" :valueStyle="{ color: '#fff', fontSize: 'clamp(14px, 0.8vw, 17px)' }" suffix="L" />
        </li>
        <li class="icon flex justify-center">
          <svg t="1766823151561" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="9317" width="1.4vw" height="1.4vw">
            <path
              d="M608 426.688a53.376 53.376 0 0 1-53.312 53.312h-96V373.312h96a53.44 53.44 0 0 1 53.312 53.376zM896 272v480A127.296 127.296 0 0 1 752 896h-480A127.296 127.296 0 0 1 128 752v-480A127.296 127.296 0 0 1 272 128h480A127.296 127.296 0 0 1 896 272z m-224 154.688a117.44 117.44 0 0 0-117.312-117.312h-128a32 32 0 0 0-32 32v341.312a32 32 0 0 0 64 0V544h96A117.44 117.44 0 0 0 672 426.688z"
              fill="#165dff"
              p-id="9318"></path>
          </svg>
        </li>
      </ul>
      <ul class="bottom flex">
        <Progress :percent="percentOil" :showInfo="false" strokeColor="#165dff" trailColor="#0d1334" />
        <li class="flex-col items-center">
          <p class="p-dark-color">{{ totalOil.value2 }}/{{ totalOil.value3 }}</p>
          <p class="p-dark-color">占用</p>
        </li>
      </ul>
    </div>
    <div class="overview-item overview-second flex-col justify-between">
      <ul class="flex justify-between">
        <li class="flex-col">
          <p class="title p-dark-color">排队车辆</p>
          <Statistic :value="overViewCars.value1" :valueStyle="{ color: '#fff', fontSize: 'clamp(14px, 0.8vw, 17px)' }" />
        </li>
        <li class="icon flex justify-center">
          <svg t="1766823471578" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="10412" width="1.2vw" height="1.2vw">
            <path
              d="M906.88 456.64l-64-256C811.2 130.88 661.44 96 512 96S212.8 130.88 179.84 200.96l-64 256A207.04 207.04 0 0 0 128 800v96a64 64 0 0 0 64 64h64a64 64 0 0 0 64-64v-64h384v64a64 64 0 0 0 64 64h64a64 64 0 0 0 64-64v-96a207.04 207.04 0 0 0 10.88-342.08zM224 712a88 88 0 1 1 88-88A88 88 0 0 1 224 712zM240 416h-12.48l42.88-174.08c22.72-17.92 107.52-48 241.6-48s218.88 29.44 241.6 48L796.48 416h-12.48zM800 712a88 88 0 1 1 88-88A88 88 0 0 1 800 712z"
              fill="#ff7c01"
              p-id="10413"></path>
          </svg>
        </li>
      </ul>
      <ul class="bottom flex">
        <Statistic :value="overViewCars.value2" suffix="%" :valueStyle="{ color: '#00b62a', fontSize: 'clamp(12px, 0.7vw, 16px)' }">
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
          <p class="title p-dark-color">今日销量</p>
          <Statistic :value="sales.value1" :valueStyle="{ color: '#fff', fontSize: 'clamp(14px, 0.8vw, 17px)' }" suffix="L" />
        </li>
        <li class="icon flex justify-center">
          <svg t="1766823580440" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="11646" width="1.2vw" height="1.2vw">
            <path
              d="M128 85.312c23.552 0 42.688 19.136 42.688 42.688v469.312c0 71.68 0.064 121.024 5.12 158.208 1.536 12.032 3.648 22.08 6.144 30.592a1512.32 1512.32 0 0 1 70.528-238.72c21.056-52.992 46.208-104.32 75.2-143.04 27.52-36.736 66.56-73.088 117.248-73.088 36.608 0 63.552 19.2 82.432 39.168 17.856 18.88 32.64 42.944 44.544 62.4l0.832 1.344c13.312 21.76 23.68 38.336 34.56 50.048 10.368 11.072 16.064 12.16 19.328 12.16 10.88 0 24.128-5.888 41.344-36.032 16.576-28.992 29.888-68.288 45.248-113.728l1.856-5.44c15.232-44.992 32.768-96.064 57.6-135.68C798.208 165.12 836.928 128 896 128a42.688 42.688 0 1 1 0 85.312c-17.088 0-33.024 8.96-51.008 37.632-18.56 29.504-33.152 70.528-49.152 117.632l-2.944 8.704c-14.208 42.24-30.016 88.96-50.88 125.44-22.272 38.912-57.856 79.04-115.392 79.04-36.48 0-63.232-19.52-81.728-39.36-17.28-18.56-31.744-42.112-43.52-61.312l-1.344-2.24c-13.248-21.568-23.68-38.144-34.688-49.792-10.368-11.008-16.448-12.48-20.416-12.48-8.064 0-24.96 6.784-48.896 38.912-22.528 30.08-44.416 73.408-64.256 123.392a1403.2 1403.2 0 0 0-74.24 267.648c3.392 0.64 7.04 1.216 10.944 1.728 37.12 4.992 86.592 5.12 158.208 5.12H896a42.688 42.688 0 1 1 0 85.312H423.616c-67.84 0-123.008 0-166.528-5.888-45.376-6.08-84.416-19.2-115.52-50.368-31.104-31.104-44.288-70.144-50.368-115.584-5.888-43.52-5.888-98.688-5.888-166.4V128c0-23.552 19.136-42.688 42.688-42.688z"
              fill="#00b62a"
              p-id="11647"></path>
          </svg>
        </li>
      </ul>
      <ul class="bottom flex">
        <Statistic :value="sales.value2" suffix="%" :valueStyle="{ color: '#00b62a', fontSize: 'clamp(12px, 0.7vw, 16px)' }">
          <template #prefix>
            <arrow-up-outlined v-if="sales.value3" />
            <arrow-down-outlined v-else />
          </template>
        </Statistic>
        <p class="p-dark-color ml-5px">较昨日</p>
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
        value3: 8,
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
    sales: {
      type: Object as () => publicData,
      default: {
        value1: 1258,
        value2: 5,
        value3: 1,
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
    &-first {
      .icon {
        background-color: #1d2e61;
      }
      .bottom {
        li {
          width: fit-content;
        }
      }
    }
    &-second {
      .icon {
        background-color: #37324c;
      }
      .bottom {
        height: 30px;
      }
    }
    &-third {
      .icon {
        background-color: #1f384e;
      }
      .bottom {
        height: 30px;
      }
    }
  }
</style>

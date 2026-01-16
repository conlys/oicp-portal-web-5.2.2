<template>
  <TitleHexagon title="满意度管理" />
  <div class="satisfaction-mange">
    <div v-for="(item, index) in value" :key="item.id" :class="{ defaultColor: index > 2 }" class="flex justify-between satisfaction-mange-item mb-10px">
      <ul class="flex justify-center left mr-10px">
        {{
          index + 1
        }}
      </ul>
      <ul class="flex-col flex-1 right justify-between mt-5px">
        <li class="flex justify-between" :style="`color:${item.startColor}`">
          <p>{{ item.name }}</p>
          <p>{{ item.surplusPercent }}%</p>
        </li>
        <Progress
          :percent="item.surplusPercent"
          :strokeColor="{
            '0%': item.startColor,
            '100%': item.endColor,
          }"
          :strokeWidth="8"
          :showInfo="false"
          status="active"
          class="progress" />
      </ul>
    </div>
  </div>
</template>
<script setup lang="ts">
  import { ref } from 'vue';
  import { Statistic, Progress } from 'ant-design-vue';
  import TitleHexagon from '../components/TitleHexagon.vue';
  interface OilItem {
    id: string;
    name: string;
    price: string;
    surplus: string;
    startColor: string;
    endColor: string;
    surplusPercent: number;
    color: string;
  }
  defineProps({
    value: {
      type: Array as () => OilItem[],
      default: () => [
        { id: '1', name: '商超', surplusPercent: 65, startColor: '#5adbc9', endColor: '#71ffd8' },
        { id: '2', name: '维修服务', surplusPercent: 85, startColor: '#0387ff', endColor: '#48d0ff' },
        { id: '3', name: '加油', surplusPercent: 75, startColor: '#5adbc9', endColor: '#71ffd8' },
        { id: '4', name: '餐饮', surplusPercent: 25, startColor: '#0387ff', endColor: '#48d0ff' },
        { id: '5', name: '其他', surplusPercent: 55, startColor: '#5adbc9', endColor: '#71ffd8' },
      ],
    },
  });
</script>
<style lang="less" scoped>
  @import '@/design/serviceArea/public.less';
  .satisfaction-mange {
    &-item {
      .left {
        width: 30px;
        height: 30px;
        border-radius: 50%;
        background-color: #1a2c66;
        color: #165dfc;
        font-size: clamp(14px, 1vw, 18px);
      }
      .right {
        li {
          p {
            width: clamp(60px, 5vw, 100px);
            text-align: center;
            font-size: clamp(15px, 1vw, 21px);
            width: auto;
          }
        }
        .progress {
          margin: 0;
          width: 100%;
        }
      }
    }
    .defaultColor {
      .left {
        color: #7f7f7f !important;
      }
    }
  }
</style>

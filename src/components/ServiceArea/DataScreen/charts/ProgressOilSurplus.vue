<template>
  <TitleHexagon title="油品状态" />
  <div class="oil-surplus">
    <div v-for="item in value" :key="item.id" class="flex-col oil-surplus-item mb-20px">
      <ul class="flex top">
        <span class="mr-20px">
          <img v-if="item.surplusPercent > 30" src="/src/assets/images/serviceArea/stall/oil_state_on.svg" alt="" />
          <img v-else src="/src/assets/images/serviceArea/stall/oil_state_off.svg" alt="" />
          <p class="flex justify-center">{{ item.surplusPercent > 30 ? '正常供应' : '库存偏低' }}</p>
        </span>
        <p :style="`color:${item.color}`" class="price flex-1">￥{{ item.price }}/L</p>
        <li class="flex">
          <p class="surplus">{{ item.surplusPercent }}%</p>
          (<Statistic :value="item.surplus" :valueStyle="{ color: '#fff', fontSize: 'clamp(15px, 1.05vw, 21px)' }" />L)
        </li>
      </ul>
      <ul class="flex bottom justify-between mt-5px">
        <p>{{ item.name }}</p>
        <Progress
          :percent="item.surplusPercent"
          :strokeColor="item.color"
          :strokeWidth="12"
          :showInfo="false"
          trailColor="#aaa"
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
    surplusPercent: number;
    color: string;
  }
  defineProps({
    value: {
      type: Array as () => OilItem[],
      default: () => [
        { id: '1', name: '92#汽油', price: '7.89', surplus: 6500, surplusPercent: 65, color: '#f5554f' },
        { id: '2', name: '95#汽油', price: '8.89', surplus: 5500, surplusPercent: 85, color: '#165dff' },
        { id: '3', name: '98#汽油', price: '9.89', surplus: 4500, surplusPercent: 75, color: '#11c6c2' },
        { id: '4', name: '0#柴油', price: '7.65', surplus: 2500, surplusPercent: 25, color: '#722ed1' },
      ],
    },
  });
</script>
<style lang="less" scoped>
  @import '@/design/serviceArea/public.less';
  .oil-surplus {
    &-item {
      .top {
        span {
          position: relative;
          p {
            position: absolute;
            width: 100%;
            top: 0;
            font-size: clamp(14px, 1vw, 20px);
            height: 78%;
          }
          img {
            width: clamp(60px, 5vw, 100px);
            height: clamp(35px, 2.5vw, 50px);
          }
        }
        p {
          color: #fff;
        }
        .price {
          font-size: clamp(14px, 1vw, 20px);
        }
        .surplus {
          font-size: clamp(15px, 1vw, 21px);
          margin-right: 4px;
        }
        li {
          font-size: clamp(15px, 1.05vw, 21px);
          color: #fff;
          font-weight: 300;
        }
      }
      .bottom {
        p {
          width: clamp(60px, 5vw, 100px);
          text-align: center;
          font-size: clamp(15px, 1vw, 21px);
          color: #fff;
          margin-right: 4px;
        }
        .progress {
          margin: 0;
          width: calc(100% - clamp(60px, 5vw, 100px) - 20px);
        }
      }
    }
  }
</style>

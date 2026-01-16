<template>
  <TitleHexagon title="车流量统计" />
  <div class="statistics-traffic flex justify-between">
    <div v-for="(item, index) in dataList" :key="index" class="statistics-traffic-item flex justify-between">
      <ul class="flex-col">
        <p class="p-dark-color top">{{ item.fullName }}</p>
        <Statistic :value="item.value" :valueStyle="{ color: '#fff', fontSize: 'clamp(16px, 1.1vw, 20px)', fontWeight: 'bold' }" style="margin: 5px 0 8px" />
        <li class="flex">
          <ArrowDownOutlined v-if="item.value < 0" style="color: #ff4d4f" />
          <ArrowUpOutlined v-else style="color: #34c525" />
          <p :style="`color:${item.value < 0 ? '#ff4d4f' : '#34c525'}`" class="percent">{{ Math.abs(item.percent) }}</p>
          <p class="p-dark-color"> vs 昨日</p>
        </li>
      </ul>
      <li :style="`background-color: ${item.color}`" class="icon flex justify-center">
        <img :src="item.icon" alt="" />
      </li>
    </div>
  </div>
</template>
<script lang="ts" setup>
  import { ref } from 'vue';
  import { ArrowUpOutlined, ArrowDownOutlined } from '@ant-design/icons-vue';
  import { Statistic } from 'ant-design-vue';
  import TitleHexagon from '../components/TitleHexagon.vue';
  import icon_1 from '@/assets/images/serviceArea/stall/statisticsTraffic/left.png';
  import icon_2 from '@/assets/images/serviceArea/stall/statisticsTraffic/right.png';
  import icon_3 from '@/assets/images/serviceArea/stall/statisticsTraffic/replace.png';
  import icon_4 from '@/assets/images/serviceArea/stall/statisticsTraffic/car.png';
  const dataList = ref([
    { fullName: '今日进入车流量', value: 12545, percent: 12.5, icon: icon_1, color: '#19285b' },
    { fullName: '今日离开车流量', value: 12545, percent: -12.5, icon: icon_2, color: '#443230' },
    { fullName: '净流量', value: 12545, percent: 12.5, icon: icon_3, color: '#204237' },
    { fullName: '总通过量', value: 42545, percent: -12.5, icon: icon_4, color: '#464135' },
  ]);
</script>
<style lang="less" scoped>
  @import '@/design/serviceArea/public.less';
  .statistics-traffic {
    flex-wrap: wrap;
    &-item {
      width: calc(50% - 12px);
      padding: 10px;
      background-color: #131b32;
      box-shadow: 0 0 4px 4px #0f1846;
      margin: 0 6px 12px;
      ul {
        .top {
          font-size: clamp(12px, 0.8vw, 16px);
        }
        li {
          .anticon {
            font-size: clamp(12px, 0.8vw, 16px);
          }
          p {
            font-size: clamp(12px, 0.8vw, 16px);
          }
          .p-dark-color {
            margin-left: 3px;
          }
        }
      }

      .icon {
        width: 35px;
        height: 40px;
        border-radius: 4px;
        img {
          width: 20px;
          height: 20px;
        }
      }
    }
  }
</style>

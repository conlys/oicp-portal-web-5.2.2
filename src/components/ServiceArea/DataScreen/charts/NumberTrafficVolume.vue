<template>
  <div class="number-card">
    <div class="top" v-if="cardType == 1">
      <!-- 标题 -->
      <div class="title">{{ title }}</div>

      <!-- 数值 -->
      <div class="value">{{ value.toLocaleString() }}</div>
      <!-- 变化趋势 -->
      <div class="trend">
      <span :class="['trend-icon', trend > 0 ? 'up' : 'down']">
        <ArrowUpOutlined v-if="trend > 0" />
        <ArrowDownOutlined v-else />
      </span>
        <span class="trend-text">
         <span :class="['trend-num', trend < 0 ? 'trend-num-warning' : '']"> {{ trend > 0 ? "+" : ""
           }}{{ trend }}% </span>
         vs
         {{ compareText }}</span>
      </div>
    </div>
    <div class="top" v-if="cardType == 2">

      <!-- 数值 -->
      <div class="value">{{ value.toLocaleString() }}</div>
      <!-- 标题 -->
      <div class="title">{{ title }}</div>

    </div>
    <!-- 刷新按钮 -->
    <div class="icon-container" v-if="cardType == 1">
      <!--1. 右 2.左 3. 左右 4. 汽车-->
      <TrafficVolumeIcons :type="iconType"></TrafficVolumeIcons>
    </div>
  </div>

</template>

<script setup lang="ts">
import {
  ArrowUpOutlined,
  ArrowDownOutlined,
} from "@ant-design/icons-vue";
import TrafficVolumeIcons from "@/components/ServiceArea/DataScreen/charts/IconTrafficVolumeIcons.vue";

// 接收 props
interface Props {
  title: string;
  value: number;
  trend: number; // 正数表示上升，负数表示下降
  compareText: string; // 如 "昨日"
  type: number | string;  //
  iconType: number;
  cardType: number; //1 显示icon的卡片，2 不显示icon的卡片
}

const props = withDefaults(defineProps<Props>(), {
  title: "今日进入车流量（环比）",
  value: 1248,
  trend: 0,
  compareText: "昨日",
  type: "number",
  iconType: 1,
  cardType: 2  //1 显示icon的卡片，2 不显示icon的卡片
});
</script>

<style scoped lang="less">
.number-card {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
  // 将纯色背景改为渐变背景
  background: linear-gradient(to bottom, #12194A, #0F172C);
  border-radius: 8px;
  color: white;
  font-family: 'PingFang SC', 'Microsoft YaHei', sans-serif;

  .top {
    display: flex;
    flex-direction: column;

    .title {
      font-size: 12px;
      color: rgba(255, 255, 255, 0.6);
      margin-bottom: 8px;
    }

    .value {
      font-size: 24px;
      font-weight: bold;
      margin-bottom: 4px;
    }

    .trend {
      display: flex;
      align-items: center;
      font-size: 12px;
      color: rgba(255, 255, 255, 0.6);

      .trend-icon {
        margin-right: 4px;

        &.up {
          color: #32BC26;
        }

        &.down {
          color: #F03152;
        }
      }

      .trend-text {
        .trend-num {
          color: #32BC26;

          &.trend-num-warning {
            color: #F03152;
          }
        }

      }
    }
  }

}
</style>

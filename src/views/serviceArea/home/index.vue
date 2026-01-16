<template>
  <div>
    <a-row>
      <a-col :span="14">
        <div class="card-container">
          <NumberCard
            v-for="(item, index) in data"
            :key="index"
            :title="item.title"
            :value="item.value"
            :trend="item.trend"
            :trend-text="item.trendText"
            :bg-color="item.bgColor"
          />
        </div>
        <div class="left_tab_container">
          <a-tabs v-model:activeKey="activeKey">
            <a-tab-pane key="1">
              <template #tab>
                <span>
                  <DatabaseOutlined />
                  <span>待办</span>
                </span>
              </template>
              <div>
                待办内容
              </div>
            </a-tab-pane>
            <a-tab-pane key="2">
              <template #tab>
                <span>
                  <DatabaseOutlined />
                  <span>进行中</span>
                </span>
              </template>
              <div>
                <ChargingStatusBar
                  title="北区充电桩5号桩故障维修"
                  company="北京首能能源发展有限公司"
                  time="2025-11-12 15:00"
                  description="充电桩无法正常充电，用户反馈显示&quot;设备故障&quot;。"
                  :attachmentCount="2"
                ></ChargingStatusBar>
              </div>
            </a-tab-pane>
            <a-tab-pane key="3">
              <template #tab>
                <span>
                  <DatabaseOutlined />
                  <span>已完成</span>
                </span>
              </template>
              <div>
                进行中内容
              </div>
            </a-tab-pane>
            <template #rightExtra>
              <div>查看更多</div>
            </template>
          </a-tabs>
        </div>

      </a-col>
      <a-col :span="10">col-10</a-col>
    </a-row>
    <a-row>
      <a-col :span="24">col</a-col>
    </a-row>
    <router-link :to="{ name: 'DataScreen' }" target="_blank">刷新一下</router-link>
  </div>
</template>
<script setup lang="ts">
import NumberCard from "@/components/ServiceArea/Home/NumberCard.vue";
import { ref } from "vue";
import ChargingStatusBar from "@/components/ServiceArea/Home/ChargingStatusBar.vue";
import { AppleOutlined, AndroidOutlined, DatabaseOutlined } from "@ant-design/icons-vue";

const activeKey = ref("1");

interface Data {
  title: string;
  value: string | number;
  trend: number;
  trendText: string;
  bgColor: string;
}

const data = ref<Data[]>([
  {
    title: "待处置任务数",
    value: "15",
    trend: -12,
    trendText: "较上周",
    bgColor: "#e9fff3"
  },
  {
    title: "处置中任务数",
    value: "6",
    trend: 2,
    trendText: "已超时",
    bgColor: "#f2f3f5"
  },
  {
    title: "已完成任务数",
    value: "15",
    trend: -12,
    trendText: "较上周",
    bgColor: "#dff6f8"
  },
  {
    title: "待处理任务数",
    value: "15",
    trend: -12,
    trendText: "较上周",
    bgColor: "#e9fff3"
  }
]);


</script>
<style scoped lang="less">
.card-container {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  padding: 20px;
  background: #fff;
  border-radius: 4px;
}

.left_tab_container {
  padding: 20px;
  background: #fff;
  border-radius: 4px;
  margin-top: 20px;
}

</style>

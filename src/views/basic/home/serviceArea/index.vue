<template>
  <div class="service-area">
    <a-row :gutter="12">
      <a-col :span="14">
        <div class="search-wrap mb-10px">
          <a-input-group compact class="flex">
            <a-select v-model:value="searchForm.type">
              <a-select-option v-for="item in typeOptions" :key="item.id" :value="item.id">{{ item.label }}</a-select-option>
            </a-select>
            <a-input v-model:value="searchForm.keyword" placeholder="请输入任务名称/编号/公司">
              <template #suffix>
                <SearchOutlined />
              </template>
            </a-input>
          </a-input-group>
        </div>
        <div class="card-container white-bg flex justify-between radius-8">
          <ul v-for="(item, index) in dataBoard" :key="index" class="card-container-item">
            <NumberCard :title="item.title" :value="item.value" :trend="item.trend" :trend-text="item.trendText" :bg-color="item.bgColor" />
          </ul>
        </div>
      </a-col>
      <a-col :span="10">
        <div style="height: 196px">
          <QuickAccess />
        </div>
      </a-col>
      <a-col :span="14">
        <div class="mt-10px" style="height: 680px">
          <TaskMessage />
        </div>
      </a-col>
      <a-col :span="10">
        <a-row>
          <a-col :span="24" class="mt-10px">
            <TaskOverview />
          </a-col>
          <a-col :span="24" class="mt-10px" style="height: 335px">
            <TaskEfficiency />
          </a-col>
        </a-row>
      </a-col>
      <a-col :span="8" class="mt-10px">
        <EfficiencyIndicator />
      </a-col>
      <a-col :span="8" class="mt-10px">
        <OvertimeChart />
      </a-col>
      <a-col :span="8" class="mt-10px">
        <FinishChart />
      </a-col>
    </a-row>
  </div>
</template>
<script setup lang="ts">
  import { ref } from 'vue';
  import { SearchOutlined, RightCircleOutlined, CheckOutlined, CloseOutlined, ExclamationCircleOutlined } from '@ant-design/icons-vue';
  import NumberCard from '../components/serviceArea/NumberCard.vue'; //上部报表
  import QuickAccess from '../components/serviceArea/QuickAccess.vue'; //快捷入口
  import TaskOverview from '../components/serviceArea/TaskOverview.vue';
  import HeaderTabs from '../components/serviceArea/HeaderTabs.vue';
  import TaskEfficiency from '../components/serviceArea/TaskEfficiency.vue';
  import OvertimeChart from '../components/serviceArea/OvertimeChart.vue';
  import FinishChart from '../components/serviceArea/FinishChart.vue';
  import TaskMessage from '../components/serviceArea/TaskMessage.vue';
  import EfficiencyIndicator from '../components/serviceArea/EfficiencyIndicator.vue';

  const activeKey = ref('1');

  const searchForm = ref({
    type: '',
    keyword: '',
  });
  const typeOptions = [
    { id: '', label: '全部' },
    { id: 'pending', label: '待处置' },
    { id: 'inprogress', label: '处置中' },
    { id: 'finished', label: '已完成' }
  ];

  interface Data {
    title: string;
    value: string | number;
    trend: number;
    trendText: string;
    bgColor: string;
  }
  const dataBoard = ref<Data[]>([
    {
      title: '待处置任务数',
      value: 43,
      trend: 3,
      trendText: '本周新增',
      bgColor: '#e9fff3',
    },
    {
      title: '处置中任务数',
      value: 16,
      trend: 2,
      trendText: '超时 1',
      bgColor: '#f2f3f5',
    },
    {
      title: '已完成任务数',
      value: 27,
      trend: 5,
      trendText: '本周完成',
      bgColor: '#dff6f8',
    },
    {
      title: '待处理工单',
      value: 8,
      trend: -1,
      trendText: '环比',
      bgColor: '#e9fff3',
    },
  ]);
  /* 效率仪表盘 */
  const workpieceRatioOptions = ref([
    { title: '任务完成率', value: 86, desc: '86%任务如期完成', color: '#00b62a' },
    { title: '一次性通过率', value: 73, desc: '73%任务一次审核通过', color: '#ff7c01' },
    { title: '超时率', value: 14, desc: '14%存在超时情况', color: '#f55959' },
  ]);
</script>
<style scoped lang="less">
  @import '@/design/serviceArea/public.less';
  .service-area {
    .search-wrap {
      width: 100%;
    }
    .card-container {
      padding: 15px 10px;
      &-item {
        width: calc(25% - 10px);
      }
    }
    .bottom-box {
      height: 275px;
    }
  }
  .ant-btn-sm {
    font-size: 12px;
  }
</style>

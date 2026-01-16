<template>
  <div class="monitoring-center">
    <div class="border-e6 radius-8 p-10px top-board">
      <li class="service-box-title flex mb-15px">
        <svg t="1768290094354" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="5228" width="20" height="20">
          <path
            d="M919.6 405.6l-57.2-8c-12.7-1.8-23-10.4-28-22.1-11.3-26.7-25.7-51.7-42.9-74.5-7.7-10.2-10-23.5-5.2-35.3l21.7-53.5c6.7-16.4 0.2-35.3-15.2-44.1L669.1 96.6c-15.4-8.9-34.9-5.1-45.8 8.9l-35.4 45.3c-7.9 10.2-20.7 14.9-33.5 13.3-14-1.8-28.3-2.8-42.8-2.8-14.5 0-28.8 1-42.8 2.8-12.8 1.6-25.6-3.1-33.5-13.3l-35.4-45.3c-10.9-14-30.4-17.8-45.8-8.9L230.4 168c-15.4 8.9-21.8 27.7-15.2 44.1l21.7 53.5c4.8 11.9 2.5 25.1-5.2 35.3-17.2 22.8-31.7 47.8-42.9 74.5-5 11.8-15.3 20.4-28 22.1l-57.2 8C86 408 72.9 423 72.9 440.8v142.9c0 17.7 13.1 32.7 30.6 35.2l57.2 8c12.7 1.8 23 10.4 28 22.1 11.3 26.7 25.7 51.7 42.9 74.5 7.7 10.2 10 23.5 5.2 35.3l-21.7 53.5c-6.7 16.4-0.2 35.3 15.2 44.1L354 927.8c15.4 8.9 34.9 5.1 45.8-8.9l35.4-45.3c7.9-10.2 20.7-14.9 33.5-13.3 14 1.8 28.3 2.8 42.8 2.8 14.5 0 28.8-1 42.8-2.8 12.8-1.6 25.6 3.1 33.5 13.3l35.4 45.3c10.9 14 30.4 17.8 45.8 8.9l123.7-71.4c15.4-8.9 21.8-27.7 15.2-44.1l-21.7-53.5c-4.8-11.8-2.5-25.1 5.2-35.3 17.2-22.8 31.7-47.8 42.9-74.5 5-11.8 15.3-20.4 28-22.1l57.2-8c17.6-2.5 30.6-17.5 30.6-35.2V440.8c0.2-17.8-12.9-32.8-30.5-35.2z m-408 245.5c-76.7 0-138.9-62.2-138.9-138.9s62.2-138.9 138.9-138.9 138.9 62.2 138.9 138.9-62.2 138.9-138.9 138.9z"
            fill="#2563eb"
            p-id="5229"></path>
        </svg>
        <p>工单关联规则配置</p> </li
      > 
      <div class="flex justify-between">
        <ul v-for="(item, index) in dataBoard" :key="index" class="flex-col border-e6 radius-8 items-center top-board-item">
          <p>{{ item.title }}</p>
          <p class="p-bold mt-10px mb-10px">{{ item.value }}</p>
          <p>{{ item.desc }}</p>
        </ul>
      </div>
    </div>
    <div class="border-e6 radius-8 p-10px mt-10px mb-10px">
      <a-form :model="formState" name="basic" ref="formRef" layout="vertical" :wrapperCol="{ style: { flex: 'auto' } }" autocomplete="off">
        <a-row :gutter="16">
          <a-col :span="4">
            <a-form-item label="服务台类型" name="f1">
              <a-select v-model:value="formState.f1" placeholder="请选择服务台类型">
                <a-select-option v-for="item in areaOptions" :key="item.id" :value="item.id">{{ item.fullName }}</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
          <a-col :span="4">
            <a-form-item label="内容类型" name="f2">
              <a-select v-model:value="formState.f2" placeholder="请选择内容类型">
                <a-select-option v-for="item in areaOptions" :key="item.id" :value="item.id">{{ item.fullName }}</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
          <a-col :span="4">
            <a-form-item label="发布模式" name="f3">
              <a-select v-model:value="formState.f3" placeholder="请选择发布模式">
                <a-select-option v-for="item in areaOptions" :key="item.id" :value="item.id">{{ item.fullName }}</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
          <a-col :span="4">
            <a-form-item label="时间周期" name="f4">
              <a-select v-model:value="formState.f4" placeholder="请选择时间周期">
                <a-select-option v-for="item in dateOptions" :key="item.id" :value="item.id">{{ item.fullName }}</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
          <a-col :span="4">
            <a-form-item label="区域" name="f5">
              <a-select v-model:value="formState.f5" placeholder="请选择区域">
                <a-select-option v-for="item in areaOptions" :key="item.id" :value="item.id">{{ item.fullName }}</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
          <a-col :span="4">
            <a-button type="primary" style="margin-top: 28px">
              <template #icon>
                <SearchOutlined />
              </template>
              查询
            </a-button>
          </a-col>
        </a-row>
      </a-form>
    </div>
    <div class="flex justify-between mb-10px chart-board">
      <div class="border-e6 radius-8 flex-col">
        <li class="title">话术调取量趋势（今日）</li>
      </div>
      <div class="border-e6 radius-8 flex-col">
        <li class="title">语音收听率趋势（本周）</li>
      </div>
    </div>
    <BasicTable @register="registerTable" :data-source="dataList">
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'action'">
          <a-button type="primary" success ghost size="small" class="mr-5px">查看详情</a-button>
        </template>
      </template>
    </BasicTable>
  </div>
</template>
<script lang="ts" setup>
  import { reactive, ref, UnwrapRef } from 'vue';
  import { SearchOutlined } from '@ant-design/icons-vue';
  import { BasicTable, useTable, TableAction, BasicColumn, ActionItem } from '@/components/Table';

  const dataBoard = ref([
    { title: '话术调取量', value: '111', desc: '今日累计调取次数' },
    { title: '话术使用率', value: '78.5%', desc: '调取次数/咨询次数' },
    { title: '语音完整收听率', value: '65.2%', desc: '完整收听/总播报次数' },
    { title: '用户满意度', value: '92.3%', desc: '回访评分≥4分占比' },
  ]);
  // 所属区域
  const areaOptions = ref([
    { id: '', fullName: '全部区域' },
    { id: '1', fullName: '区域1' },
    { id: '2', fullName: '区域2' },
    { id: '3', fullName: '区域3' },
  ]);
  // 时间选择
  const dateOptions = ref([
    { id: '1', fullName: '今日' },
    { id: '2', fullName: '本周' },
    { id: '3', fullName: '本月' },
  ]);
  interface FormState {
    f1: any;
    f2: any;
    f3: any;
    f4: any;
    f5: any;
  }
  const formState: UnwrapRef<FormState> = reactive({
    f1: undefined, //服务台类型
    f2: undefined, //
    f3: undefined, //
    f4: undefined, //时间周期
    f5: undefined, //区域
  });
  // 表格
  /* 设备控制 表格 */
  const columns: BasicColumn[] = [
    { title: '内容名称', dataIndex: 'A1', ellipsis: true },
    { title: '服务台类型', dataIndex: 'A2', ellipsis: true },
    { title: '发布模式', dataIndex: 'A3', ellipsis: true },
    { title: '调取量', dataIndex: 'A4', width: 100 },
    { title: '使用率', dataIndex: 'A5', width: 160, customRender: ({ record }) => record.A5 + '%' },
    { title: '收听率', dataIndex: 'A6', width: 160, customRender: ({ record }) => record.A6 + '%' },
    { title: '满意度', dataIndex: 'A7', width: 160, customRender: ({ record }) => record.A7 + '%' },
  ];
  const dataList = [
    { A1: 'XX服务区实时车位信息', A2: '12345政务服务热线', A3: '人工坐席+自助语音', A4: '896', A5: '78.5', A6: '65.2', A7: '92.3' },
    { A1: 'YY高速路况预警', A2: '96交通服务热线', A3: '人工坐席+自助语音', A4: '1896', A5: '78.5', A6: '65.2', A7: '89.8' },
  ];
  const [registerTable] = useTable({
    // api: getPrintDevList,
    columns,
    bordered: true,
    showTableSetting: false,
    useSearchForm: false,
    pagination: false,
    scroll: { y: '1000px' },
    actionColumn: {
      width: 100,
      title: '操作',
      dataIndex: 'action',
    },
  });
</script>
<style lang="less" scoped>
  @import '@/design/serviceArea/public.less';
  .monitoring-center {
    .top-board {
      &-item {
        width: calc(33% - 10px);
      }
    }
    .chart-board {
      div {
        width: calc(50% - 15px);
        height: 300px;
        .title {
          padding: 4px 10px;
          font-size: 17px;
          line-height: 34px;
          background-color: #f8f8f8;
          border-bottom: 1px solid #e6e6e6;
        }
      }
    }
  }
  :deep(.ant-table-wrapper) {
    padding: 0;
  }
</style>

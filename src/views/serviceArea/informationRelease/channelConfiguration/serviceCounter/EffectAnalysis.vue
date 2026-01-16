<template>
  <div class="effect-analysis border-e6 radius-8">
    <div class="flex justify-between top-board">
      <ul v-for="(item, index) in dataBoard" :key="index" class="flex-col border-e6 radius-8 items-center">
        <p>{{ item.title }}</p>
        <p class="p-bold mt-10px mb-10px">{{ item.value }}</p>
        <p>{{ item.desc }}</p>
      </ul>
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
  .effect-analysis {
    padding: 20px;
    .top-board {
      ul {
        padding: 20px;
        width: calc(25% - 10px);
        p:nth-child(1) {
          color: #777d8a;
        }
        p:nth-child(2) {
          font-size: 26px;
          color: #2563eb;
        }
        p:nth-child(3) {
          color: #212529;
          font-size: 15px;
        }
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

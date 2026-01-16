<template>
  <div class="condition-monitoring border-e6 radius-8">
    <div class="flex justify-between top-board">
      <ul class="flex-col border-e6 radius-8 items-center">
        <p>情报板在线率</p>
        <p class="p-bold mt-10px mb-10px">{{ dataBoard.online.percent }}%</p>
        <p>在线设备：{{ dataBoard.online.onlineEq }}台 / 总设备：{{ dataBoard.online.totalEq }}台</p>
      </ul>
      <ul class="flex-col border-e6 radius-8 items-center">
        <p>发布成功率</p>
        <p class="p-bold mt-10px mb-10px">{{ dataBoard.success.percent }}%</p>
        <p>成功次数：{{ dataBoard.success.success }}台 / 总次数：{{ dataBoard.success.total }}台</p>
      </ul>
    </div>
    <div class="border-e6 radius-8 p-10px mt-10px mb-10px">
      <a-form :model="formState" name="basic" ref="formRef" layout="vertical" :wrapperCol="{ style: { flex: 'auto' } }" autocomplete="off">
        <a-row :gutter="16">
          <a-col :span="6">
            <a-form-item label="所属区域" name="f1">
              <a-select v-model:value="formState.f1" placeholder="请选择所属区域">
                <a-select-option v-for="item in areaOptions" :key="item.id" :value="item.id">{{ item.fullName }}</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
          <a-col :span="6">
            <a-form-item label="时间范围" name="f2">
              <a-select v-model:value="formState.f2" placeholder="请选择时间范围">
                <a-select-option v-for="item in dateOptions" :key="item.id" :value="item.id">{{ item.fullName }}</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
          <a-col :span="6">
            <a-form-item label="设备编号" name="f3">
              <a-input v-model:value="formState.f1" placeholder="请输入设备编号" />
            </a-form-item>
          </a-col>
          <a-col :span="6">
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
        <li class="title">情报板在线率趋势</li>
      </div>
      <div class="border-e6 radius-8 flex-col">
        <li class="title">发布成功率趋势</li>
      </div>
    </div>
    <BasicTable @register="registerTable" :data-source="dataList">
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'A3'">
          <template v-if="record.A3 == '1'">
            <a-tag :bordered="false" color="success">在线</a-tag>
          </template>
          <template v-else>
            <a-tag :bordered="false" color="error">离线</a-tag>
          </template>
        </template>
        <template v-if="column.key === 'A4'">
          <template v-if="record.A4 == '1'">
            <a-tag :bordered="false" color="success">正常</a-tag>
          </template>
          <template v-else>
            <a-tag :bordered="false" color="warning">故障</a-tag>
          </template>
        </template>
        <template v-if="column.key === 'action'">
          <a-button type="primary" success ghost size="small" v-if="record.A4 == '2'" class="mr-5px">故障详情</a-button>
        </template>
      </template>
    </BasicTable>
  </div>
</template>
<script lang="ts" setup>
  import { reactive, ref, UnwrapRef } from 'vue';
  import { SearchOutlined } from '@ant-design/icons-vue';
  import { BasicTable, useTable, TableAction, BasicColumn, ActionItem } from '@/components/Table';

  const dataBoard = ref({
    online: {
      percent: 78,
      onlineEq: 4,
      totalEq: 6,
    },
    success: {
      percent: 78,
      success: 4,
      total: 6,
    },
  });
  interface FormState {
    f1: any;
    f2: any;
    f3: any;
  }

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
  const formState: UnwrapRef<FormState> = reactive({
    f1: '',
    f2: '1',
    f3: undefined,
  });
  // 表格
  /* 设备控制 表格 */
  const stateOptions = { '1': '开启', '2': '关闭' };
  const onLineOptions = { '1': '在线', '2': '离线' };
  const columns: BasicColumn[] = [
    { title: '设备编号', dataIndex: 'A1', width: 150 },
    { title: '所属区域', dataIndex: 'A2', ellipsis: true },
    { title: '在线状态', dataIndex: 'A3', width: 100 },
    { title: '运行状态', dataIndex: 'A4', width: 100 },
    { title: '故障类型', dataIndex: 'A5', ellipsis: true },
    { title: '最后上报时间', dataIndex: 'A6', width: 160 },
  ];
  const dataList = [
    { A1: 'IB001', A2: '绕城高速-东段', A3: '1', A4: '2', A5: 'aaaaa', A6: '2026-01-01 12:12:12' },
    { A1: 'IB001', A2: '绕城高速-东段', A3: '1', A4: '1', A5: 'aaaaa', A6: '2026-01-01 12:12:12' },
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
  .condition-monitoring {
    padding: 20px;
    .top-board {
      ul {
        padding: 20px;
        width: calc(50% - 10px);
        p:nth-child(1) {
          color: #777d8a;
        }
        p:nth-child(2) {
          font-size: 26px;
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

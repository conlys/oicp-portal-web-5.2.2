<template>
  <div class="jnpf-content-wrapper">
    <div class="jnpf-content-wrapper-center">
      <div class="jnpf-content-wrapper-content">
        <BasicTable @register="registerTable" :data-source="tableData">
          <template #searchTabs>
            <div class="tabs">
              <a-tabs v-model:activeKey="activeKey" @change="reload">
                <a-tab-pane v-for="item in stateOptions" :key="item.id" :tab="item.fullName" />
              </a-tabs>
            </div>
          </template>
          <template #bodyCell="{ column, record }">
            <template v-if="column.key === 'A3'">
              {{ typeOptions.find(item => item.id == record.A3)?.fullName }}
            </template>
            <template v-if="column.key === 'A6'">
              <p :style="`color: ${record.A3 == 1 ? '#D9001B' : '#f9be7b'}`">{{ record.A3 == 1 ? '紧急' : '一般' }}</p>
            </template>
            <template v-if="column.key === 'A7'">
              <span class="level" :style="`background-color: ${levelOptions.find(item => item.id == record.A7)?.color}`">
                <svg
                  t="1768461444485"
                  style="margin-right: 5px"
                  viewBox="0 0 1024 1024"
                  version="1.1"
                  xmlns="http://www.w3.org/2000/svg"
                  p-id="6783"
                  width="12"
                  height="12">
                  <path
                    d="M512 4.12672c280.49408 0 507.87328 227.3792 507.87328 507.87328 0 280.49408-227.3792 507.87328-507.87328 507.87328C231.50592 1019.87328 4.12672 792.49408 4.12672 512 4.12672 231.50592 231.50592 4.12672 512 4.12672zM512 685.96736c-42.47552 0-76.91264 34.42688-76.91264 76.91264 0 42.47552 34.43712 76.91264 76.91264 76.91264 42.47552 0 76.91264-34.43712 76.91264-76.91264C588.91264 720.39424 554.47552 685.96736 512 685.96736zM509.78816 625.83808c36.58752 0 66.24256-29.66528 66.24256-66.24256l0-309.1456c0-36.58752-29.65504-66.24256-66.24256-66.24256-36.58752 0-66.24256 29.66528-66.24256 66.24256l0 309.1456C443.5456 596.18304 473.20064 625.83808 509.78816 625.83808z"
                    fill="#ffffff"
                    p-id="6784"></path>
                </svg>
                {{ levelOptions.find(item => item.id == record.A7)?.fullName }}
              </span>
            </template>
            <template v-if="column.key === 'A11'">
              <span class="state level" :style="`background-color: ${stateOptions.find(item => item.id == record.A11)?.bg || '#fee2e3'}`">
                <svg
                  v-if="record.A11 == 2 || record.A7 == 3"
                  t="1768462400606"
                  style="margin-right: 5px"
                  viewBox="0 0 1024 1024"
                  version="1.1"
                  xmlns="http://www.w3.org/2000/svg"
                  p-id="10352"
                  width="12"
                  height="12">
                  <path
                    d="M512 0.805l15.872 0.292A511.78 511.78 0 0 1 1023.049 512l-0.292 15.945a511.78 511.78 0 0 1-510.684 495.104l-16.018-0.292A511.78 511.78 0 0 1 0.73 512l0.22-15.945A511.78 511.78 0 0 1 512 0.878z m-23.113 214.747A42.642 42.642 0 0 0 448 256.366v298.276c0 15.726 19.602 28.965 32.402 36.28 3.511 5.339 13.166 10.166 19.164 13.53L675.255 710.95c20.48 11.702 42.423 4.754 54.199-15.58 11.703-20.334 0.731-46.372-19.603-58.148L533.211 535.04V256.366a42.642 42.642 0 0 0-44.397-40.814h0.073z"
                    p-id="10353"
                    :fill="stateOptions.find(item => item.id == record.A7)?.color || '#f64a45'"></path>
                </svg>
                <svg
                  v-if="record.A11 == 4"
                  t="1768462614039"
                  style="margin-right: 5px"
                  viewBox="0 0 1024 1024"
                  version="1.1"
                  xmlns="http://www.w3.org/2000/svg"
                  p-id="14582"
                  width="14"
                  height="14">
                  <path
                    d="M512.54272 72.54016c-242.0736 0-438.30272 196.89984-438.30272 439.79776s196.22912 439.79776 438.30272 439.79776c242.06336 0 438.30272-196.89984 438.30272-439.79776S754.6112 72.54016 512.54272 72.54016zM706.65216 433.42336l-208.61952 209.85344 0-0.02048c-6.30784 6.3488-14.98624 10.25024-24.6272 10.25024-9.6 0-18.31424-3.9424-24.60672-10.25024L310.1952 503.66976c-6.28736-6.2976-10.16832-15.0016-10.16832-24.62208 0-19.3024 15.5904-34.91328 34.76992-34.91328 9.62048 0 18.31936 3.92192 24.6272 10.25024l113.98144 114.81088 184.01792-185.088c6.29248-6.3232 15.0272-10.21952 24.62208-10.21952 19.18464 0 34.75456 15.616 34.75456 34.87232C716.8 418.39616 712.91904 427.11552 706.65216 433.42336z"
                    fill="#2fa122"
                    p-id="14583"></path>
                </svg>
                <svg
                  v-if="record.A11 == 5"
                  t="1768462504384"
                  style="margin-right: 5px"
                  viewBox="0 0 1024 1024"
                  version="1.1"
                  xmlns="http://www.w3.org/2000/svg"
                  p-id="13548"
                  width="14"
                  height="14">
                  <path
                    d="M512 85.333C276.48 85.333 85.333 276.48 85.333 512S276.48 938.667 512 938.667 938.667 747.52 938.667 512 747.52 85.333 512 85.333z m213.333 469.334H298.667v-85.334h426.666v85.334z"
                    fill="#f64a45"
                    p-id="13549"></path>
                </svg>
                <p :style="`color: ${stateOptions.find(item => item.id == record.A11)?.color || '#f64a45'}`">{{
                  stateOptions.find(item => item.id == record.A11)?.fullName || '已超时'
                }}</p>
              </span>
            </template>
            <template v-if="column.key === 'action'">
              <TableAction :actions="getTableActions(record)" />
            </template>
          </template>
        </BasicTable>
      </div>
    </div>
  </div>
</template>
<script lang="ts" setup>
  import { ref, onMounted } from 'vue';
  import { BasicTable, useTable, TableAction, BasicColumn, ActionItem } from '@/components/Table';
  import { getBillRuleList } from '@/api/system/billRule';
  import { useModal } from '@/components/Modal';
  import { useI18n } from '@/hooks/web/useI18n';
  import { useMessage } from '@/hooks/web/useMessage';
  import { useBaseStore } from '@/store/modules/base';
  import { tableData } from './data';

  defineOptions({ name: 'system-task' });

  const { t } = useI18n();
  const baseStore = useBaseStore();
  const { createMessage } = useMessage();
  /* 状态列表 */
  const activeKey = ref('1');
  const stateOptions = ref([
    { id: '1', fullName: '全部' },
    { id: '2', fullName: '待办', color: '#d96c02', bg: '#ffe2a8' },
    { id: '3', fullName: '进行中', color: '#3254ff', bg: '#dfe9ff' },
    { id: '4', fullName: '已完成', color: '#2fa122', bg: '#daf5d7' },
    // { id: '5', fullName: '已超时', color: '#f64a45', bg: '#fee2e3' },
  ]);
  /* 时间等级 */
  const levelOptions = ref([
    { id: 1, fullName: '特大', color: '#ff362a' },
    { id: 2, fullName: '重大', color: '#ff9503' },
    { id: 3, fullName: '较大', color: '#ffcc02' },
    { id: 4, fullName: '一般', color: '#007aff' },
  ]);
  /* 任务类型 */
  const typeOptions = ref([
    { fullName: '设施维修', id: 1 },
    { fullName: '事件处置', id: 2 },
    { fullName: '数据统计', id: 3 },
  ]);
  const categoryList = ref<any[]>([]);
  const columns: BasicColumn[] = [
    { title: '任务编号', dataIndex: 'A1', width: 200, ellipsis: true },
    { title: '任务名称', dataIndex: 'A2', ellipsis: true },
    { title: '任务类型', dataIndex: 'A3', width: 150 },
    { title: '派发部门', dataIndex: 'A4', ellipsis: true },
    { title: '创建时间', dataIndex: 'A5', width: 150, format: 'date|YYYY-MM-DD HH:mm:ss' },
    { title: '紧急程度', dataIndex: 'A6', width: 100 },
    { title: '事件等级', dataIndex: 'A7', width: 80, align: 'center' },
    { title: '处置人', dataIndex: 'A8', width: 150 },
    { title: '预计完成时间', dataIndex: 'A9', width: 150, format: 'date|YYYY-MM-DD HH:mm:ss' },
    { title: '实际完成时间', dataIndex: 'A10', width: 150, format: 'date|YYYY-MM-DD HH:mm:ss' },
    { title: '任务状态', dataIndex: 'A11', width: 80, align: 'center' },
  ];
  const [registerForm, { openModal: openFormModal }] = useModal();
  const [registerTable, { reload, getForm }] = useTable({
    // api: getBillRuleList,
    columns,
    beforeFetch: data => {
      return {
        ...data,
        state: activeKey.value,
      };
    },
    useSearchForm: true,
    formConfig: {
      schemas: [
        {
          field: 'keyword',
          label: t('common.keyword'),
          component: 'Input',
          componentProps: {
            placeholder: t('common.enterKeyword'),
            submitOnPressEnter: true,
          },
        },
        {
          field: 'categoryId',
          label: '任务类型',
          component: 'Select',
          componentProps: {
            placeholder: '请选择',
            options: typeOptions,
          },
        },
        {
          field: 'enabledMark',
          label: '紧急程度',
          component: 'Select',
          componentProps: {
            placeholder: '请选择',
            options: [
              { fullName: '紧急', id: 1 },
              { fullName: '一般', id: 2 },
            ],
          },
        },
      ],
    },
    actionColumn: {
      width: 100,
      title: '操作',
      dataIndex: 'action',
    },
  });

  function getTableActions(record): ActionItem[] {
    return [
      {
        label: t('common.detailText'),
        onClick: handelDetail.bind(null, record.id),
      },
    ];
  }
  function handelDetail(id = '') {
    // openFormModal(true, { id, categoryList: categoryList.value });
  }
  /* 获取任务类型 */
  async function getOptions() {
    // categoryList.value = (await baseStore.getDictionaryData('businessType')) as any[];
    // getForm().updateSchema({ field: 'categoryId', componentProps: { options: categoryList.value } });
  }

  onMounted(() => {
    // getOptions();
  });
</script>
<style lang="less" scoped>
  .tabs {
    padding: 10px;
    :deep(.ant-tabs-nav) {
      margin: 0;
    }
  }
  .level {
    display: flex;
    align-items: center;
    padding: 2px 6px;
    border-radius: 4px;
    color: #fff;
    font-size: 12px;
    width: fit-content;
  }
  .state {
    width: 65px;
  }
</style>

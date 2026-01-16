<template>
  <!-- 页面内容包裹 -->
  <div class="jnpf-content-wrapper">
    <div class="jnpf-content-wrapper-center">
      <div class="jnpf-content-wrapper-content">
        <!-- 主表格组件 -->
        <BasicTable @register="registerTable" :data-source="dataList">
          <!-- <template #tableTitle>
            <a-button type="primary" preIcon="icon-ym icon-ym-btn-search">查询</a-button>
            <a-button type="primary"><i
                class="icon-ym icon-ym-btn-sync button-preIcon"></i>重置</a-button>
            <a-button type="primary"><i class="icon-ym button-preIcon"></i>高级筛选</a-button>
          </template> -->
          <template #bodyCell="{ column, record }">
            <template v-if="column.key === 'type'">
              <a-tag :color="typeOptions.find(item => item.fullName == record.type)?.color || 'default'" :bordered="false">{{
                typeOptions.find(item => item.fullName == record.type)?.fullName
              }}</a-tag>
            </template>

            <template v-if="column.key === 'status'">
              <a-tag :color="stateOptions.find(item => item.fullName == record.status)?.color || 'default'" :bordered="false">{{
                stateOptions.find(item => item.fullName == record.status)?.fullName
              }}</a-tag>
            </template>
            <!-- 查看详情/编辑/提交审核/发布/下架/历史版本/操作日志/申请信息发布自定义按钮，仅非管理员显示 -->
            <template v-if="column.key === 'action' && !record.isAdministrator">
              <TableAction :actions="getTableActions(record)" />
            </template>
          </template>
        </BasicTable>
      </div>
    </div>
    <!-- 弹窗与子组件注册 -->
    <Form @register="registerForm" @reload="reload" />
    <DetailPopup @register="registerDetail" />
    <ImportModal @register="registerImportModal" @reload="reload" />
    <LogPopup @register="registerLog" @reload="reload" />
    <HistoryPopup @register="registerHistory" @reload="reload" />
    <EditPopup @register="registerEdit" @reload="reload" />
  </div>
</template>
<script lang="ts" setup>
import { ref, onMounted } from 'vue';
import { BasicTable, useTable, TableAction, BasicColumn, FormProps, ActionItem } from '@/components/Table';
import { useMessage } from '@/hooks/web/useMessage';
import { useModal } from '@/components/Modal';
import { usePopup } from '@/components/Popup';
import Form from './Form.vue';
import DetailPopup from './DetailPopup.vue';
import LogPopup from './LogPopup.vue';
import HistoryPopup from './HistoryPopup.vue';
import EditPopup from './EditPopup.vue';
import ImportModal from '@/views/permission/common/components/ImportModal.vue';
import { useRouter } from 'vue-router';
import { useBaseStore } from '@/store/modules/base';
import dayjs from 'dayjs';
import { infoReleaseMockList } from './mock';

// 组件定义
defineOptions({ name: 'permission-user' });

const { createMessage } = useMessage(); //操作对话框
const baseStore = useBaseStore();
const router = useRouter();

// 弹窗和表单弹出注册
const [registerImportModal, { openModal: openImportModal }] = useModal();
const [registerForm, { openPopup: openFormPopup }] = usePopup();
const [registerDetail, { openPopup: openDetailPopup }] = usePopup();
const [registerLog, { openPopup: openLogPopup }] = usePopup();
const [registerHistory, { openPopup: openHistoryPopup }] = usePopup();
const [registerEdit, { openPopup: openEditPopup }] = usePopup();

// 表格列配置
const columns: BasicColumn[] = [
  { title: '发布信息编号', dataIndex: 'number', align: 'center' },
  { title: '信息标题', dataIndex: 'title', align: 'center' },
  { title: '设备类型', dataIndex: 'type', align: 'center' },
  { title: '发布渠道', dataIndex: 'channel', align: 'center' },
  { title: '发布时间', dataIndex: 'creatorTime', align: 'center' },
  { title: '发布时长', dataIndex: 'time', align: 'center' },
  { title: '发布状态', dataIndex: 'status', align: 'center' },
  { title: '创建者', dataIndex: 'creater', align: 'center' },
];
// 列表演示数据（后续可替换为接口）
const dataList = ref(infoReleaseMockList);
// 表格主数据与配置注册
const [registerTable, { reload, getForm }] = useTable({
  beforeFetch: data => {
    return data;
  },
  columns,
  useSearchForm: true, //新增页面权限控制
  formConfig: getFormConfig(),
  actionColumn: {
    width: 380, // 修改宽度，适配多按钮
    title: '操作',
    dataIndex: 'action',
  },
});

// 获取表单schema配置
function getFormConfig(): Partial<FormProps> {
  return {
    baseColProps: { span: 6 },
    alwaysShowLines: 1,
    schemas: [
      {
        field: 'type', // 设备类型 
        label: '设备类型',
        component: 'Select',
        colProps: { span: 4 },
        componentProps: {
          placeholder: '请选择',
          options: [
            { fullName: '全部', id: '' },
            { fullName: 'F屏情报板', id: 'F屏情报板' },
            { fullName: '双立柱情报板', id: '双立柱情报板' },
            { fullName: '司机之家信息屏', id: '司机之家信息屏' },
            { fullName: '场内触控查询屏', id: '场内触控查询屏' },
            { fullName: '母婴室触控查询屏', id: '母婴室触控查询屏' },
            { fullName: '司机之家触控查询屏', id: '司机之家触控查询屏' },
          ],
        },
      },
      {
        field: 'creatorTime', // 发布时间
        label: '发布时间',
        component: 'DateRange',
        colProps: { span: 5 },
        componentProps: {
          format: 'YYYY-MM-DD HH:mm:ss',
          showTime: { defaultValue: [dayjs('00:00:00', 'HH:mm:ss'), dayjs('23:59:59', 'HH:mm:ss')] },
          placeholder: ['开始时间', '结束时间'],
        },
      },
      {
        field: 'status', // 发布状态
        label: '发布状态',
        component: 'Select',
        colProps: { span: 3 },
        componentProps: {
          placeholder: '请选择',
          options: [
            { fullName: '全部', id: '' },
            { fullName: '待审核', id: '待审核' },
            { fullName: '审核中', id: '审核中' },
            { fullName: '已发布', id: '已发布' },
            { fullName: '已下架', id: '已下架' },
          ],
        },
      },
      {
        field: 'title', // 信息标题
        label: '信息标题',
        component: 'Input',
        colProps: { span: 5 },
        componentProps: {
          placeholder: '请输入',
          submitOnPressEnter: true,
        },
      },
    ],
  };
}

/* 配置状态 */
const stateOptions = ref([
  { id: '1', fullName: '已发布', color: 'green' },
  { id: '2', fullName: '待发布', color: 'orange' },
  { id: '3', fullName: '已下架', color: 'default' },
]);

const typeOptions = ref([
    { id: '1', fullName: '大屏', color: 'green' },
    { id: '2', fullName: '情报板', color: 'orange' },
    { id: '3', fullName: '移动端', color: 'default' },
  ]);
// 操作列-根据【发布状态status】动态控制按钮展示逻辑
function getTableActions(record): ActionItem[] {
  const { status, id } = record;
  const actions: ActionItem[] = [];
  // 所有状态都显示
  actions.push({ label: '查看详情', onClick: () => openDetailPopup(true, { id }) });
  actions.push({ label: '编辑', color: 'success', onClick: () => openEditPopup(id) });
  actions.push({ label: '操作日志', onClick: () => openLogPopup(true, { id }) });

  // 待审核：编辑 + 提交审核
  if (status === '待审核') {
    actions.push({ label: '提交审核', color: 'success', onClick: () => submitReviewHandle(id) });
  }
  // 审核中：发布
  if (status === '待发布') {
    actions.push({ label: '发布', color: 'success', onClick: () => publishHandle(id) });
    actions.push({ label: '提交审核', color: 'success', onClick: () => submitReviewHandle(id) });
  }
  // 已发布：下架
  if (status === '已发布') {
    actions.push({ label: '下架', color: 'warning', onClick: () => takeDownHandle(id) });
    actions.push({ label: '历史版本', onClick: () => openHistoryPopup(true, { id }) });
  }
  // 已下架：编辑 + 申请信息发布
  if (status === '已下架') {
    actions.push({ label: '申请信息发布', color: 'success', onClick: () => openEditPopup(id) });
    actions.push({ label: '历史版本', onClick: () => openHistoryPopup(true, { id }) });
  }
  return actions;
}

// 编辑
function addOrUpdateHandle(id = '') {
  createMessage.success('编辑成功');
  // const values = getForm().getFieldsValue();
  // const organizeIdTree = values.organizeTree || [];
  // openFormPopup(true, { id, organizeIdTree });
}
// 提交审核
function submitReviewHandle(id = '') {
  createMessage.success('提交审核成功');
}

// 发布
function publishHandle(id = '') {
  createMessage.success('发布成功');
}

// 下架
function takeDownHandle(id = '') {
  createMessage.success('下架成功');
}
// 申请信息发布
function applyPublishHandle(id) {
  createMessage.success('申请信息发布成功');
  // reload();
}

// 导入处理
function handleImport() {
  // openImportModal(true, {});
}

// 初始化下拉配置项
async function initOptions() {
  const sexRes = await baseStore.getDictionaryData('sex');
  getForm().updateSchema({ field: 'gender', componentProps: { options: sexRes } });
}

// 页面挂载完成后初始化下拉项
onMounted(() => {
  initOptions();
});
</script>

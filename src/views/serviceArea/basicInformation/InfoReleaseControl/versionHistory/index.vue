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
import { useI18n } from '@/hooks/web/useI18n';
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

const { createMessage, createConfirm  } = useMessage(); //操作对话框
const baseStore = useBaseStore();
const router = useRouter();
const { t } = useI18n();
// 弹窗和表单弹出注册
const [registerImportModal, { openModal: openImportModal }] = useModal();
const [registerForm, { openPopup: openFormPopup }] = usePopup();
const [registerDetail, { openPopup: openDetailPopup }] = usePopup();
const [registerLog, { openPopup: openLogPopup }] = usePopup();
const [registerHistory, { openPopup: openHistoryPopup }] = usePopup();
const [registerEdit, { openPopup: openEditPopup }] = usePopup();

// 表格列配置
const columns: BasicColumn[] = [
  { title: '发布信息版本号', dataIndex: 'number', align: 'center' },
  { title: '变更修改人', dataIndex: 'creater', align: 'center' },
  { title: '变更修改时间', dataIndex: 'creatorTime', align: 'center' },
  { title: '版本状态', dataIndex: 'status', align: 'center' },
  { title: '实际使用时长', dataIndex: 'timeData', align: 'center' },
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
        field: 'status', // 版本状态
        label: '版本状态',
        component: 'Select',
        colProps: { span: 3 },
        componentProps: {
          placeholder: '请选择',
          options: [
            { fullName: '全部', id: '' },
            { fullName: '待审核', id: '待审核' },
            { fullName: '已审核', id: '已审核' },
            { fullName: '已失效', id: '已失效' },
          ],
        },
      },
      {
        field: 'creatorTime', // 变更修改时间
        label: '变更修改时间',
        component: 'DateRange',
        colProps: { span: 5 },
        componentProps: {
          format: 'YYYY-MM-DD HH:mm:ss',
          showTime: { defaultValue: [dayjs('00:00:00', 'HH:mm:ss'), dayjs('23:59:59', 'HH:mm:ss')] },
          placeholder: ['开始时间', '结束时间'],
        },
      },
    ],
  };
}

/* 配置状态 */
const stateOptions = ref([
  { id: '1', fullName: '已审核', color: 'green' },
  { id: '2', fullName: '待审核', color: 'orange' },
  { id: '3', fullName: '已失效', color: 'default' },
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
  actions.push({ label: '版本回滚', color: 'success', onClick: () => rollbackHandle(id) });
  return actions;
}

function rollbackHandle(id = '') {
  createConfirm({
      iconType: 'warning',
      title: t('common.tipTitle'),
      content: '回滚后将覆盖当前版本，是否确认？',
      onOk: () => {
         createMessage.success('版本回滚成功');
        // delAllCache().then(res => {
        //   createMessage.success(res.msg);
        //   reload();
        // });
      },
    });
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

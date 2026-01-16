<template>
  <!-- 页面内容包裹 -->
  <div class="jnpf-content-wrapper">
    <div class="jnpf-content-wrapper-center">
      <div class="jnpf-content-wrapper-content">
        <!-- 主表格组件 -->
        <BasicTable @register="registerTable" :data-source="dataList" :showIndexColumn="false" showSorterTooltip>
          <template #tableTitle>
            <!-- 新建按钮 -->
            <a-button type="primary" preIcon="icon-ym icon-ym-btn-add" @click="addOrUpdateHandle()">新建</a-button>
            <!-- 导入按钮 -->
            <a-button type="primary" @click="handleImport"><i class="icon-ym icon-ym-btn-upload button-preIcon"></i>导入</a-button>
          </template>
          <template #bodyCell="{ column, record }">
            <!-- 指标状态列自定义展示 -->
            <template v-if="column.key === 'enabledMark'">
              <a-tag :color="record.enabledMark == 1 ? 'success' : record.enabledMark == 2 ? 'warning' : 'error'">
                {{ record.enabledMark == 1 ? '启用' : record.enabledMark == 2 ? '锁定' : '禁用' }}
              </a-tag>
            </template>
            <!-- 关联角色数列自定义展示，高运部/工贸/服务区 -->
            <template v-if="column.key === 'related'">
              <a-tooltip placement="top">
                <template #title>
                  {{ getRecord(record.related) }}
                </template>
                {{ record.related }}
              </a-tooltip>
            </template>
            <!-- 操作列自定义按钮，仅非管理员显示 -->
            <template v-if="column.key === 'action' && !record.isAdministrator">
              <TableAction :actions="getTableActions(record)" />
              <!-- <TableAction :dropDownActions="getDropDownActions(record)" />  如果在操作中使用下拉菜单 使用dropDownActions-->
            </template>
          </template>
        </BasicTable>
      </div>
    </div>
    <!-- 弹窗与子组件注册 -->
    <Form @register="registerForm" @reload="reload" />
    <ImportModal @register="registerImportModal" @reload="reload" />
  </div>
</template>
<script lang="ts" setup>
  import { onMounted, ref } from 'vue';
  // import { getUserList, unlockUser, delUser } from '@/api/permission/user';
  import { BasicTable, useTable, TableAction, BasicColumn, FormProps, ActionItem } from '@/components/Table';
  import { useMessage } from '@/hooks/web/useMessage';
  import { useModal } from '@/components/Modal';
  import { usePopup } from '@/components/Popup';
  import Form from './Form.vue';
  import ImportModal from '@/views/permission/common/components/ImportModal.vue';
  import { useRouter } from 'vue-router';
  import { useBaseStore } from '@/store/modules/base';
  import { data } from './mock';

  // 组件定义
  defineOptions({ name: 'permission-user' });

  const { createMessage } = useMessage(); //操作对话框
  const baseStore = useBaseStore();
  const router = useRouter();

  // 弹窗和表单弹出注册
  const [registerImportModal, { openModal: openImportModal }] = useModal();
  const [registerForm, { openPopup: openFormPopup }] = usePopup();

  // 表格列配置
  const columns: BasicColumn[] = [
    { title: '指标编号', dataIndex: 'account', width: 80 },
    { title: '指标名称', dataIndex: 'realName', width: 150 },
    { title: '指标类型', dataIndex: 'gender', width: 90, align: 'center' },
    { title: '指标状态', dataIndex: 'mobilePhone', width: 120 },
    { title: '指标数据项', dataIndex: 'organize', width: 350 },
    {
      title: '关联角色数',
      dataIndex: 'related',
      width: 90,
      key: 'related',
      // 自定义渲染逻辑移至bodyCell模板
    },
    { title: '创建时间', dataIndex: 'sortCode', width: 120, align: 'center' },
  ];

  const dataList = ref(data);

  // 表格主数据与配置注册
  const [registerTable, { reload, getForm }] = useTable({
    // api: getUserList,// 放置接口
    beforeFetch: data => {
      // 这里可以写逻辑
      return data;
    },
    columns,
    useSearchForm: true, //新增页面权限控制
    formConfig: getFormConfig(),
    actionColumn: {
      width: 150,
      title: '操作',
      dataIndex: 'action',
    },
  });

  // 获取表单schema配置
  function getFormConfig(): Partial<FormProps> {
    return {
      schemas: [
        {
          field: 'keyword', // 关键字字段
          label: '指标名称',
          component: 'Input',
          componentProps: {
            placeholder: '请输入',
            submitOnPressEnter: true,
          },
        },
        {
          field: 'organizeTree', // 组织树字段，用于筛选
          label: '指标类型',
          component: 'OrganizeSelect',
          componentProps: {
            placeholder: '请选择',
            auth: true,
          },
        },
        {
          field: 'enabledMark', // 启用/禁用/锁定 状态
          label: '指标状态',
          component: 'Select',
          componentProps: {
            placeholder: '请选择',
            options: [
              { fullName: '启用', id: 1 },
              { fullName: '禁用', id: 0 },
              { fullName: '锁定', id: 2 },
            ],
          },
        },
        {
          field: 'related', // 关联角色数（自定义显示）
          label: '关联角色数',
          component: 'Select',
          componentProps: {
            placeholder: '请选择',
            options: [
              { label: '高运部', value: 1 },
              { label: '工贸', value: 2 },
              { label: '服务区', value: 3 },
            ],
          },
        },
      ],
    };
  }

  // 操作列-基础操作按钮配置
  function getTableActions(record): ActionItem[] {
    return [
      {
        label: '编辑',
        onClick: addOrUpdateHandle.bind(null, record.id),
      },
      {
        label: '废止',
        color: 'error',
        modelConfirm: {
          onOk: handleDelete.bind(null, record.id),
        },
      },
      {
        label: '查看详情',
        onClick: addOrUpdateHandle.bind(null, record.id),
      },
    ];
  }

  // 操作列-下拉菜单操作配置（暂时注释）
  // function getDropDownActions(record): ActionItem[] {
  //   return [
  //     {
  //       label: '我是下拉菜单',
  //       onClick: handleResetPwd.bind(null, record.id, record.account),
  //     },
  //   ];
  // }

  const getRecord = code => {
    if (code == 1) return '高运部';
    if (code == 2) return '高运部/工贸';
    if (code == 3) return '高运部/工贸/服务区';
    return '';
  };

  // 新增或编辑指标处理
  function addOrUpdateHandle(id = '') {
    const values = getForm().getFieldsValue();
    const organizeIdTree = values.organizeTree || [];
    openFormPopup(true, { id, organizeIdTree });
  }

  // 删除指标处理
  function handleDelete(id) {
    // delUser(id).then(res => {
    //   createMessage.success(res.msg);
    //   reload();
    // });
  }

  // 导入处理
  function handleImport() {
    openImportModal(true, {});
  }

  // 初始化下拉配置项，例如性别等
  async function initOptions() {
    const sexRes = await baseStore.getDictionaryData('sex');
    getForm().updateSchema({ field: 'gender', componentProps: { options: sexRes } });
    // 关联角色数（related）下拉自定义初始化（可选，实际已静态写死）
  }

  // 页面挂载完成后初始化下拉项
  onMounted(() => {
    initOptions();
  });
</script>

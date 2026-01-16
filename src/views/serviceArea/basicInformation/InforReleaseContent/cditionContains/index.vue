<template>
  <!-- 页面内容包裹 -->
  <div class="jnpf-content-wrapper">
    <div class="jnpf-content-wrapper-center">
      <div class="jnpf-content-wrapper-content">
        <!-- 主表格组件 -->
        <BasicTable @register="registerTable" :data-source="dataList">
          <template #tableTitle>
            <!-- 新建按钮 -->
            <a-button type="primary" preIcon="icon-ym icon-ym-btn-add" @click="addOrUpdateHandle()">新建</a-button>
            <!-- 导入按钮 -->
            <a-button type="primary" @click="handleImport"><i class="icon-ym icon-ym-btn-upload button-preIcon"></i>导入</a-button>
          </template>
          <template #bodyCell="{ column, record }">
            <!-- 指标状态列自定义展示 -->
            <template v-if="column.key === 'status'">
              <a-tag :color="record.status == 1 ? 'success' : record.status == 2 ? 'warning' : 'error'">
                {{ record.status == 1 ? '启用' : record.status == 2 ? '锁定' : '禁用' }}
              </a-tag>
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
  import { useModal } from '@/components/Modal';
  import { usePopup } from '@/components/Popup';
  import Form from './Form.vue';
  import ImportModal from '@/views/permission/common/components/ImportModal.vue';
  import { useBaseStore } from '@/store/modules/base';

  // 组件定义
  defineOptions({ name: 'permission-user' });

  const baseStore = useBaseStore();

  // 弹窗和表单弹出注册
  const [registerImportModal, { openModal: openImportModal }] = useModal();
  const [registerForm, { openPopup: openFormPopup }] = usePopup();

  // 表格列配置
  const columns: BasicColumn[] = [
    { title: '内容标题', dataIndex: 'title', width: 100 },
    { title: '正文', dataIndex: 'content', width: 100 },
    { title: '状态', dataIndex: 'status', width: 100 },
    { title: '创建时间', dataIndex: 'createTime', width: 70, align: 'center' },
  ];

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
          label: '标题',
          component: 'Input',
          componentProps: {
            placeholder: '请输入',
            submitOnPressEnter: true,
          },
        },
        {
          field: 'enabledMark', // 启用/禁用/锁定 状态
          label: '状态',
          component: 'Select',
          componentProps: {
            placeholder: '请选择',
            options: [
              { fullName: '已发布', id: 1 },
              { fullName: '待发布', id: 0 },
              { fullName: '已下架', id: 2 },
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
        label: '预览',
        onClick: addOrUpdateHandle.bind(null, record.id),
      },
    ];
  }
  const dataList = ref([
    {
      id: 1,
      title: '2026国庆服务区餐饮优惠活动',
      content: `
      <h3 style="text-align: center;">2026国庆服务区餐饮优惠活动</h3>
    <p style="text-indent: 2em; line-height: 1.8;">尊敬的车主朋友：</p>
    <p style="text-indent: 2em; line-height: 1.8;">为迎接2026年国庆节，提升服务区服务体验，本服务区特推出餐饮消费优惠活动，具体如下：</p>
    <p style="line-height: 1.8;"><strong>一、活动时间</strong></p>
    <p style="line-height: 1.8;">2026年10月1日 - 2026年10月7日（全天）</p>
    <p style="line-height: 1.8;"><strong>二、优惠内容</strong></p>
    <ul style="line-height: 1.8;">
      <li>消费满50元减10元</li>
      <li>消费满100元减30元</li>
      <li>消费满200元减80元</li>
    </ul>
    <p style="line-height: 1.8;"><strong>三、参与商户</strong></p>
    <p style="line-height: 1.8;">服务区内所有餐饮门店（含快餐、特色小吃、咖啡饮品等）</p>
    <p style="line-height: 1.8;"><strong>四、注意事项</strong></p>
    <ol style="line-height: 1.8;">
      <li>优惠活动不与其他活动叠加使用</li>
      <li>单次消费仅可使用一张优惠券</li>
      <li>本活动最终解释权归服务区运营方所有</li>
    </ol>
      `,
      status: 1,
      createTime: '2026-1-13',
    },
  ]);

  // 操作列-下拉菜单操作配置（暂时注释）
  // function getDropDownActions(record): ActionItem[] {
  //   return [
  //     {
  //       label: '我是下拉菜单',
  //       onClick: handleResetPwd.bind(null, record.id, record.account),
  //     },
  //   ];
  // }

  // 新增或编辑指标处理
  function addOrUpdateHandle(id = '') {
    // 根据id从dataList找到当前数据（类型统一为 number 再比较）
    const record = dataList.value.find(item => item.id === Number(id));
    console.log(record, 'record');
    // 可以将record数据直接传递到表单
    openFormPopup(true, { ...record });
  }

  // 导入处理
  function handleImport() {
    openImportModal(true, {});
  }

  // 初始化下拉配置项，例如性别等
  async function initOptions() {
    const sexRes = await baseStore.getDictionaryData('sex');
    getForm().updateSchema({ field: 'gender', componentProps: { options: sexRes } });
  }

  // 页面挂载完成后初始化下拉项
  onMounted(() => {
    initOptions();
  });
</script>

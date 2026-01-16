<template>
  <div class="jnpf-content-wrapper">
    <div class="jnpf-content-wrapper-center">
      <div class="jnpf-content-wrapper-content">
        <BasicTable @register="registerTable" :data-source="dataList">
          <template #tableTitle>
            <a-button type="primary" preIcon="icon-ym icon-ym-btn-add" @click="addOrUpdateHandle('', false)">{{ t('common.addText') }}</a-button>
          </template>
          <template #bodyCell="{ column, record }">
            <template v-if="column.key === 'state'">
              <a-tag :color="record.state == 1 ? 'success' : ''">{{ record.state == 1 ? '已发布' : '未发布' }}</a-tag>
            </template>
            <template v-if="column.key === 'action'">
              <TableAction :actions="getTableActions(record)" />
            </template>
          </template>
        </BasicTable>
      </div>
    </div>
    <FormPopup @register="registerFormPopup" @reload="reload" />
  </div>
</template>
<script lang="ts" setup>
  import { ref, onMounted } from 'vue';
  import { BasicTable, useTable, TableAction, BasicColumn, ActionItem } from '@/components/Table';
  import { useI18n } from '@/hooks/web/useI18n';
  import { useMessage } from '@/hooks/web/useMessage';
  import { usePopup } from '@/components/Popup';
  import FormPopup from './Form.vue';

  defineOptions({ name: 'onlineDev-printDev' });

  const { t } = useI18n();
  const { createConfirm } = useMessage();
  const columns: BasicColumn[] = [
    { title: '图表编号', dataIndex: 'fullName' },
    { title: '图表类型', dataIndex: 'enCode' },
    { title: '图表样式', dataIndex: 'category' },
    { title: '指标名称', dataIndex: 'creatorUser' },
    { title: '指标类型', dataIndex: 'creatorTime' },
    { title: '最新创建时间', dataIndex: 'lastModifyTime', width: 180, format: 'date|YYYY-MM-DD HH:mm:ss' },
  ];
  const dataList = ref([
    { fullName: 'FWTB0001', enCode: '折线图', category: '单折线图', creatorUser: '车位转化率', creatorTime: '运营指标', lastModifyTime: '2025-12-30 12:12:12' },
  ]);
  const [registerTable, { reload, getForm }] = useTable({
    // api: getPrintDevList,
    columns,
    useSearchForm: true,
    formConfig: {
      schemas: [
        {
          field: 'category',
          label: '图表类型',
          component: 'Select',
          componentProps: {
            placeholder: '请选择',
            options: [
              { fullName: '类型1', id: 0 },
              { fullName: '类型2', id: 1 },
            ],
          },
        },
        {
          field: 'state',
          label: '图表样式',
          component: 'Select',
          componentProps: {
            placeholder: '请选择',
            options: [
              { fullName: '样式1', id: 0 },
              { fullName: '样式2', id: 1 },
            ],
          },
        },
      ],
    },
    actionColumn: {
      width: 170,
      title: '操作',
      dataIndex: 'action',
    },
  });
  const [registerFormPopup, { openPopup: openFormPopup }] = usePopup();

  function getTableActions(record): ActionItem[] {
    return [
      {
        label: t('common.editText'),
        onClick: addOrUpdateHandle.bind(null, record.id, false),
      },
      {
        label: '废止',
        color: 'error',
        onClick: handleDelete.bind(null, record.id),
      },
      {
        label: '查看详情',
        onClick: addOrUpdateHandle.bind(null, record.id, true),
      },
    ];
  }
  function addOrUpdateHandle(id = '', isPreview = false) {
    openFormPopup(true, { id, fullName: id ? '编辑图表' : '新建图表', isPreview: isPreview });
  }
  function handleDelete(id) {
    createConfirm({
      iconType: 'warning',
      title: t('common.tipTitle'),
      content: `是否确认废止该数据?`,
      onOk: () => {
        reload();
      },
    });
  }
  // async function getOptions() {
  //   categoryList.value = (await baseStore.getDictionaryData('businessType')) as any[];
  //   getForm().updateSchema({ field: 'category', componentProps: { options: categoryList.value } });
  // }

  onMounted(() => {
    // getOptions();
  });
</script>

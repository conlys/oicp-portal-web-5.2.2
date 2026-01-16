<template>
  <div class="jnpf-content-wrapper">
    <div class="jnpf-content-wrapper-center">
      <div class="jnpf-content-wrapper-content">
        <BasicTable @register="registerTable" :data-source="dataList">
          <template #tableTitle>
            <a-button type="primary" preIcon="icon-ym icon-ym-btn-add" @click="addOrUpdateHandle('', false)">{{ t('common.addText') }}</a-button>
          </template>
          <template #bodyCell="{ column, record }">
            <template v-if="column.key === 'A1'">
              {{ channelOptions.find(item => item.id == record.A1)?.fullName }}
            </template>
            <template v-if="column.key === 'A3'">
              <a-tag :color="stateOptions.find(item => item.id == record.A3)?.color || 'default'" :bordered="false">{{
                stateOptions.find(item => item.id == record.A3)?.fullName
              }}</a-tag>
            </template>
            <template v-if="column.key === 'action'">
              <TableAction :actions="getTableActions(record)" />
            </template>
          </template>
        </BasicTable>
      </div>
    </div>
    <MiniProgramPopup @register="registerMiniModal" />
    <InformationBoard @register="registerInfoModal" />
    <serviceCounter @register="registerServiceModal" />
    <typeModal @register="registerModal" @check="checkType" />
  </div>
</template>
<script lang="ts" setup>
  import { ref, onMounted } from 'vue';
  import { BasicTable, useTable, TableAction, BasicColumn, ActionItem } from '@/components/Table';
  import { useI18n } from '@/hooks/web/useI18n';
  import { useMessage } from '@/hooks/web/useMessage';
  import { usePopup } from '@/components/Popup';
  import typeModal from './components/typeModal.vue';
  import { useModal } from '@/components/Modal';
  import MiniProgramPopup from './miniProgram/index.vue';
  import InformationBoard from './InformationBoard/index.vue';
  import serviceCounter from './serviceCounter/index.vue';
  import Item from '@/views/common/dynamicModel/list/detail/Item.vue';

  defineOptions({ name: 'informationRelease.channelConfiguration' });

  const { t } = useI18n();
  const { createConfirm } = useMessage();
  const [registerModal, { openModal }] = useModal();
  const [registerMiniModal, { openPopup: openFormMiniPopup }] = usePopup();
  const [registerInfoModal, { openPopup: openFormInfoPopup }] = usePopup();
  const [registerServiceModal, { openPopup: openFormServicePopup }] = usePopup();
  const columns: BasicColumn[] = [
    { title: '渠道类型', dataIndex: 'A1', width: 200 },
    { title: '支持类型内容', dataIndex: 'A2', ellipsis: true },
    { title: '配置状态', dataIndex: 'A3', width: 100 },
    { title: '最后更新人', dataIndex: 'A4', width: 150 },
    { title: '最后更新时间', dataIndex: 'A5', width: 200, format: 'date|YYYY-MM-DD HH:mm:ss' },
  ];
  /* 渠道类型 */
  const channelOptions = ref([
    { id: '1', fullName: '小程序' },
    { id: '2', fullName: '情报板' },
    { id: '3', fullName: '大屏' },
    { id: '4', fullName: '移动端' },
  ]);
  /* 配置状态 */
  const stateOptions = ref([
    { id: '1', fullName: '已配置', color: 'green' },
    { id: '2', fullName: '需更新', color: 'orange' },
    { id: '3', fullName: '未配置', color: 'default' },
  ]);
  const dataList = ref([{ A1: '1', A2: '折线图', A3: '1', A4: '车位转化率', A5: '2025-12-30 12:12:12' }]);
  const [registerTable, { reload, getForm }] = useTable({
    // api: getPrintDevList,
    columns,
    useSearchForm: true,
    formConfig: {
      schemas: [
        {
          field: 'A1',
          label: '渠道类型',
          component: 'Select',
          componentProps: {
            placeholder: '请选择',
            options: channelOptions.value,
          },
        },
        {
          field: 'keyword',
          label: '关键字',
          component: 'Input',
          componentProps: { placeholder: '请输入关键字' },
        },
      ],
    },
    actionColumn: {
      width: 170,
      title: '操作',
      dataIndex: 'action',
    },
  });

  function getTableActions(record): ActionItem[] {
    return [
      {
        label: t('common.editText'),
        // onClick: addOrUpdateHandle.bind(null, record.id, false),
      },
      {
        label: '查看详情',
        // onClick: addOrUpdateHandle.bind(null, record.id, true),
      },
    ];
  }
  function addOrUpdateHandle(id = '', isPreview = false) {
    openModal(true, { id, isPreview });
  }

  onMounted(() => {
    // getOptions();
  });

  function checkType(type) {
    switch (type) {
      case 'miniProgram':
        openFormMiniPopup(true, {});
        break;
      case 'InformationBoard':
        openFormInfoPopup(true, {});
        break;
      case 'serviceCounter':
        openFormServicePopup(true, {});
        break;
    }
  }
</script>

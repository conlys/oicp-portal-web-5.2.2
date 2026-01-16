<template>
  <TitleRightArrow title="近期投诉记录" />
  <div class="complaint-record">
    <a-table
      :dataSource="dataSource"
      :columns="columns"
      :pagination="false"
      :rowClassName="rowClassName"
      :customHeaderRow="customHeaderRow"
      :customRow="customRow">
      <template #bodyCell="{ column, text, record }">
        <template v-if="column.dataIndex == 'question'"> {{ record.question }}分钟 </template>
        <template v-if="column.dataIndex == 'status'">
          <p :style="`color:${record.status == 0 ? 'rgb(217, 0, 27)' : 'rgb(251, 124, 1)'}`">{{ record.status == 0 ? '待处理' : '处理中' }}</p>
        </template>
        <template v-if="column.dataIndex == 'action'">
          <a-button type="link" style="color: rgb(185 231 255); font-size: clamp(12px, 0.7vw, 15px)">{{ record.status == 0 ? '处理' : '查看' }}</a-button>
        </template>
      </template>
    </a-table>
  </div>
</template>
<script setup lang="ts">
  import { ref } from 'vue';
  import TitleRightArrow from '../components/TitleRightArrow.vue';
  defineProps({
    prop: {
      type: Object,
      default: () => {},
    },
  });
  const dataSource = ref([
    { type: '商品质量', company: '悦香园餐厅', question: '食物变质', status: 0 },
    { type: '服务态度', company: '易捷便利店', question: '服务态度差', status: 1 },
    { type: '服务态度', company: '悦香园餐厅', question: '食物变质', status: 2 },
    { type: '商品质量', company: '易捷便利店', question: '服务态度差', status: 2 },
  ]);

  const columns = ref([
    { title: '投诉类型', dataIndex: 'type', key: 'type', align: 'center' },
    { title: '商户', dataIndex: 'company', key: 'company', align: 'center', ellipsis: true },
    { title: '问题', dataIndex: 'question', key: 'question', align: 'center', ellipsis: true },
    { title: '处理状态', dataIndex: 'status', key: 'status', align: 'center' },
    { title: '操作', dataIndex: 'action', key: 'action', width: 50, align: 'center' },
  ]);

  function rowClassName(record, index) {
    return index % 2 === 0 ? 'even-row' : 'odd-row';
  }
  function customHeaderRow(column, index) {
    return { class: 'header-row' };
  }
  function customRow(record, index) {
    return {
      style: { cursor: 'pointer' },
      on: {
        click: () => console.log('Row clicked:', record),
      },
    };
  }
</script>

<style scoped lang="less">
  @import '@/design/serviceArea/public.less';
  .complaint-record {
    width: 100%;
  }
</style>
<style lang="less">
  .complaint-record {
    .ant-table-cell {
      background: transparent !important;
      padding: 6px 12px !important;
      color: #fff !important;
      border: none !important;
      padding-left: 0 !important;
      padding-right: 0 !important;
      font-size: clamp(12px, 0.7vw, 15px);
    }
    .ant-table-cell::before {
      width: 0 !important;
    }
  }
  .header-row {
    background: rgb(65, 155, 252);
    color: #fff;
    line-height: 2;
  }
  .even-row {
    background: rgb(13 19 52);
    .ant-table-cell {
      color: rgb(185 231 255) !important;
    }
  }
  .odd-row {
    border: 1px solid rgb(33 95 155);
    background: linear-gradient(to bottom, rgb(14 62 119) 0%, rgb(11 31 77) 50%, rgb(14 62 119) 100%);
    .ant-table-cell {
      color: rgb(185 231 255) !important;
    }
  }
</style>

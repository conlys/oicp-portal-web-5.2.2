<template>
  <TitleHexagon title="违停信息监测" />
  <div class="parking-violation">
    <a-table
      :dataSource="dataSource"
      :columns="columns"
      :pagination="false"
      :rowClassName="rowClassName"
      :customHeaderRow="customHeaderRow"
      :customRow="customRow">
      <template #bodyCell="{ column, text, record }">
        <template v-if="column.dataIndex == 'timeRange'"> {{ record.timeRange }}分钟 </template>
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
  import TitleHexagon from '../components/TitleHexagon.vue';
  defineProps({
    prop: {
      type: Object,
      default: () => {},
    },
  });
  const dataSource = ref([
    { address: '入口通道A区', number: '京A.00001', timeRange: 15, status: 0 },
    { address: '入口通道B区', number: '京A.00002', timeRange: 15, status: 1 },
    { address: '入口通道C区', number: '京A.00003', timeRange: 15, status: 2 },
    { address: '入口通道C区', number: '京A.00003', timeRange: 15, status: 2 },
  ]);

  const columns = ref([
    { title: '区域位置', dataIndex: 'address', key: 'address', width: 150, align: 'center' },
    { title: '车牌号', dataIndex: 'number', key: 'number', width: 100, align: 'center' },
    { title: '违停时长', dataIndex: 'timeRange', key: 'timeRange', width: 100, align: 'center' },
    { title: '处理状态', dataIndex: 'status', key: 'status', width: 100, align: 'center' },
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
  .parking-violation {
  }
</style>
<style lang="less">
  .parking-violation {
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

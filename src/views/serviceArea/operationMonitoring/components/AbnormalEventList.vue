<template>
  <div class="abnormal-event-list">
    <!-- 标题栏 -->
    <div class="abnormal-event-list__header">
      <ExclamationCircleOutlined class="abnormal-event-list__icon" />
      <span class="abnormal-event-list__title">异常事件列表</span>
    </div>

    <!-- 内容区域 -->
    <div class="abnormal-event-list__content">
      <!-- 日期筛选 -->
      <div class="abnormal-event-list__filters">
        <a-radio-group v-model:value="dateFilter" @change="handleDateFilterChange" size="small">
          <a-radio-button value="today">今日</a-radio-button>
          <a-radio-button value="week">本周</a-radio-button>
          <a-radio-button value="month">本月</a-radio-button>
          <a-radio-button value="year">全年</a-radio-button>
        </a-radio-group>
        <a-range-picker
          v-model:value="dateRange"
          format="YYYY-MM-DD"
          size="small"
          style="margin-left: 8px;"
          @change="handleDateRangeChange"
        />
      </div>

      <!-- 表格 -->
      <div class="abnormal-event-list__table">
        <a-table
          :columns="columns"
          :data-source="tableData"
          :pagination="pagination"
          :scroll="{ y: 300 }"
          size="small"
          @change="handleTableChange"
        >
          <template #bodyCell="{ column, record }">
            <template v-if="column.key === 'eventPhoto'">
              <a-button type="link" size="small" @click="handleViewPhoto(record)">查看</a-button>
            </template>
            <template v-else-if="column.key === 'eventStatus'">
              <a-tag :color="getStatusColor(record.eventStatus)">
                {{ record.eventStatus }}
              </a-tag>
            </template>
            <template v-else-if="column.key === 'eventLevel'">
              <a-tag :color="getLevelColor(record.eventLevel)">
                {{ record.eventLevel }}
              </a-tag>
            </template>
            <template v-else-if="column.key === 'handlingTime' || column.key === 'reportTime'">
              {{ record[column.key] || '—' }}
            </template>
            <template v-else-if="column.key === 'handlingDuration'">
              {{ record.handlingDuration || '—' }}
            </template>
          </template>
        </a-table>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref, computed } from 'vue';
  import { ExclamationCircleOutlined } from '@ant-design/icons-vue';
  import dayjs, { Dayjs } from 'dayjs';

  interface AbnormalEventRecord {
    key: string;
    eventType: string;
    eventLevel: string;
    eventStatus: string;
    reportTime: string;
    handlingTime: string;
    handlingDuration: string;
    serviceArea: string;
    eventPhoto?: string;
  }

  const dateFilter = ref<string>('today');
  const dateRange = ref<[Dayjs, Dayjs] | null>([
    dayjs('2025-12-20'),
    dayjs('2025-12-20'),
  ]);

  const columns = [
    {
      title: '事件类型',
      dataIndex: 'eventType',
      key: 'eventType',
      width: 100,
    },
    {
      title: '事件等级',
      dataIndex: 'eventLevel',
      key: 'eventLevel',
      width: 100,
    },
    {
      title: '事件状态',
      dataIndex: 'eventStatus',
      key: 'eventStatus',
      width: 100,
    },
    {
      title: '事件上报时间',
      dataIndex: 'reportTime',
      key: 'reportTime',
      width: 160,
    },
    {
      title: '事件处置时间',
      dataIndex: 'handlingTime',
      key: 'handlingTime',
      width: 160,
    },
    {
      title: '事件处置时长',
      dataIndex: 'handlingDuration',
      key: 'handlingDuration',
      width: 120,
    },
    {
      title: '所属服务区',
      dataIndex: 'serviceArea',
      key: 'serviceArea',
      width: 120,
    },
    {
      title: '事件特写',
      key: 'eventPhoto',
      width: 80,
    },
  ];

  const tableData = ref<AbnormalEventRecord[]>([
    {
      key: '1',
      eventType: '交通事件',
      eventLevel: '一般',
      eventStatus: '待处置',
      reportTime: '2025-12-20 08:59:08',
      handlingTime: '—',
      handlingDuration: '—',
      serviceArea: '百葛服务区',
    },
    {
      key: '2',
      eventType: '排队事件',
      eventLevel: '较重大',
      eventStatus: '已处置',
      reportTime: '2025-12-20 08:55:08',
      handlingTime: '2025-12-20 10:15:08',
      handlingDuration: '70分钟',
      serviceArea: '百葛服务区',
    },
    {
      key: '3',
      eventType: '人员事件',
      eventLevel: '重大',
      eventStatus: '已处置',
      reportTime: '2025-12-20 08:50:08',
      handlingTime: '2025-12-20 09:40:08',
      handlingDuration: '50分钟',
      serviceArea: '百葛服务区',
    },
    {
      key: '4',
      eventType: '交通事件',
      eventLevel: '特重大',
      eventStatus: '已处置',
      reportTime: '2025-12-20 08:45:08',
      handlingTime: '2025-12-20 09:25:08',
      handlingDuration: '40分钟',
      serviceArea: '百葛服务区',
    },
    {
      key: '5',
      eventType: '交通事件',
      eventLevel: '一般',
      eventStatus: '已处置',
      reportTime: '2025-12-20 08:40:08',
      handlingTime: '2025-12-20 09:10:08',
      handlingDuration: '30分钟',
      serviceArea: '百葛服务区',
    },
  ]);

  const pagination = computed(() => ({
    current: 1,
    pageSize: 5,
    total: 33,
    showSizeChanger: true,
    showQuickJumper: true,
    pageSizeOptions: ['5', '10', '20', '50'],
    showTotal: (total: number) => `共${total}条记录 第${1}/${Math.ceil(total / 5)}页`,
  }));

  const getStatusColor = (status: string) => {
    const colorMap: Record<string, string> = {
      待处置: 'orange',
      已处置: 'green',
      处置中: 'blue',
    };
    return colorMap[status] || 'default';
  };

  const getLevelColor = (level: string) => {
    const colorMap: Record<string, string> = {
      一般: 'blue',
      较重大: 'orange',
      重大: 'red',
      特重大: 'purple',
    };
    return colorMap[level] || 'default';
  };

  const handleDateFilterChange = () => {
    console.log('Date filter changed:', dateFilter.value);
  };

  const handleDateRangeChange = () => {
    console.log('Date range changed:', dateRange.value);
  };

  const handleTableChange = (pag: any) => {
    console.log('Table changed:', pag);
  };

  const handleViewPhoto = (record: AbnormalEventRecord) => {
    console.log('View photo:', record);
  };
</script>

<style lang="less" scoped>
  .abnormal-event-list {
    background: #fff;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
    overflow: hidden;
    display: flex;
    flex-direction: column;
    height: 100%;

    &__header {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 12px 20px;
      color: #000;
    }

    &__icon {
      font-size: 18px;
    }

    &__title {
      font-size: 16px;
      font-weight: 600;
    }

    &__content {
      flex: 1;
      padding: 16px;
      display: flex;
      flex-direction: column;
      min-height: 0;
    }

    &__filters {
      display: flex;
      align-items: center;
      margin-bottom: 16px;
      flex-wrap: wrap;
      gap: 8px;
    }

    &__table {
      flex: 1;
      min-height: 0;
    }
  }

  :deep(.ant-table) {
    font-size: 12px;
  }

  :deep(.ant-table-thead > tr > th) {
    background: #fafafa;
    font-weight: 600;
    padding: 8px;
  }

  :deep(.ant-table-tbody > tr > td) {
    padding: 8px;
  }
</style>


<template>
  <div class="vehicle-flow-list">
    <!-- 标题栏 -->
    <div class="vehicle-flow-list__header">
      <CarOutlined class="vehicle-flow-list__icon" />
      <span class="vehicle-flow-list__title">实时车流列表</span>
    </div>

    <!-- 内容区域 -->
    <div class="vehicle-flow-list__content">
      <!-- 日期筛选 -->
      <div class="vehicle-flow-list__filters">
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
      <div class="vehicle-flow-list__table">
        <a-table
          :columns="columns"
          :data-source="tableData"
          :pagination="pagination"
          :scroll="{ y: 300 }"
          size="small"
          @change="handleTableChange"
        >
          <template #bodyCell="{ column, record }">
            <template v-if="column.key === 'licensePlatePhoto'">
              <a-button type="link" size="small" @click="handleViewPhoto(record)">查看</a-button>
            </template>
            <template v-else-if="column.key === 'entryTime' || column.key === 'exitTime'">
              {{ record[column.key] || '—' }}
            </template>
            <template v-else-if="column.key === 'stayDuration'">
              {{ record.stayDuration || '—' }}
            </template>
          </template>
        </a-table>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref, computed } from 'vue';
  import { CarOutlined } from '@ant-design/icons-vue';
  import dayjs, { Dayjs } from 'dayjs';

  interface VehicleFlowRecord {
    key: string;
    licensePlate: string;
    vehicleType: string;
    licensePlateColor: string;
    bodyColor: string;
    entryTime: string;
    exitTime: string;
    stayDuration: string;
    serviceArea: string;
    licensePlatePhoto?: string;
  }

  const dateFilter = ref<string>('today');
  const dateRange = ref<[Dayjs, Dayjs] | null>([
    dayjs('2025-12-20'),
    dayjs('2025-12-20'),
  ]);

  const columns = [
    {
      title: '车牌号码',
      dataIndex: 'licensePlate',
      key: 'licensePlate',
      width: 120,
    },
    {
      title: '车辆类型',
      dataIndex: 'vehicleType',
      key: 'vehicleType',
      width: 100,
    },
    {
      title: '车牌颜色',
      dataIndex: 'licensePlateColor',
      key: 'licensePlateColor',
      width: 90,
    },
    {
      title: '车身颜色',
      dataIndex: 'bodyColor',
      key: 'bodyColor',
      width: 90,
    },
    {
      title: '驶入匝道口时间',
      dataIndex: 'entryTime',
      key: 'entryTime',
      width: 160,
    },
    {
      title: '驶出匝道口时间',
      dataIndex: 'exitTime',
      key: 'exitTime',
      width: 160,
    },
    {
      title: '停留时长',
      dataIndex: 'stayDuration',
      key: 'stayDuration',
      width: 100,
    },
    {
      title: '所属服务区',
      dataIndex: 'serviceArea',
      key: 'serviceArea',
      width: 120,
    },
    {
      title: '车牌特写',
      key: 'licensePlatePhoto',
      width: 80,
    },
  ];

  const tableData = ref<VehicleFlowRecord[]>([
    {
      key: '1',
      licensePlate: '京A123456',
      vehicleType: '小型客车',
      licensePlateColor: '蓝色车牌',
      bodyColor: '蓝色车身',
      entryTime: '2025-12-20 08:59:08',
      exitTime: '—',
      stayDuration: '—',
      serviceArea: '百葛服务区',
    },
    {
      key: '2',
      licensePlate: '京B123456',
      vehicleType: '小型客车',
      licensePlateColor: '蓝色车牌',
      bodyColor: '白色车身',
      entryTime: '2025-12-20 08:55:08',
      exitTime: '2025-12-20 10:15:08',
      stayDuration: '70分钟',
      serviceArea: '百葛服务区',
    },
    {
      key: '3',
      licensePlate: '京C123456',
      vehicleType: '大型客车',
      licensePlateColor: '黄色车牌',
      bodyColor: '灰色车身',
      entryTime: '2025-12-20 08:50:08',
      exitTime: '2025-12-20 09:40:08',
      stayDuration: '50分钟',
      serviceArea: '百葛服务区',
    },
    {
      key: '4',
      licensePlate: '京D123456',
      vehicleType: '大型客车',
      licensePlateColor: '黄色车牌',
      bodyColor: '黑色车身',
      entryTime: '2025-12-20 08:45:08',
      exitTime: '2025-12-20 09:25:08',
      stayDuration: '40分钟',
      serviceArea: '百葛服务区',
    },
    {
      key: '5',
      licensePlate: '京AF23456',
      vehicleType: '新能源车',
      licensePlateColor: '绿色车牌',
      bodyColor: '红色车身',
      entryTime: '2025-12-20 08:40:08',
      exitTime: '2025-12-20 09:10:08',
      stayDuration: '30分钟',
      serviceArea: '百葛服务区',
    },
  ]);

  const pagination = computed(() => ({
    current: 1,
    pageSize: 5,
    total: 643,
    showSizeChanger: true,
    showQuickJumper: true,
    pageSizeOptions: ['5', '10', '20', '50'],
    showTotal: (total: number) => `共${total}条记录 第${1}/${Math.ceil(total / 5)}页`,
  }));

  const handleDateFilterChange = () => {
    // 处理日期筛选变化
    console.log('Date filter changed:', dateFilter.value);
  };

  const handleDateRangeChange = () => {
    // 处理日期范围变化
    console.log('Date range changed:', dateRange.value);
  };

  const handleTableChange = (pag: any) => {
    console.log('Table changed:', pag);
  };

  const handleViewPhoto = (record: VehicleFlowRecord) => {
    console.log('View photo:', record);
    // 可以打开图片预览弹窗
  };
</script>

<style lang="less" scoped>
  .vehicle-flow-list {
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


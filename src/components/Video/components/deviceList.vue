<template>
  <div class="device-list-wrap" ref="deviceListRef">
    <div class="device-list-header">
      <span>设备列表</span>
    </div>
    <div class="device-list-input">
      <a-input placeholder="名称、桩号搜索" v-model:value="keyword" @keydown.enter="getHkCameraList">
        <template #suffix>
          <SearchOutlined style="cursor: pointer" @click="getHkCameraList" />
        </template>
      </a-input>
      <a-select v-model:value="roadId" allowClear style="width: 100%" placeholder="选择道路"
                :options="roadList" @change="changeRoad" />
    </div>
    <div class="device-list">
      <a-collapse v-model:activeKey="activeKey" accordion destroyInactivePanel>
        <a-collapse-panel
          v-for="(list, index) in deviceList"
          :key="list.roadId"
          :header="`${list.roadShortName}（在线:${list.onlineCameraCount} / ${list.cameraCount}）`">
          <div style="height: 300px">
            <el-auto-resizer>
              <template #default="{ height, width }">
                <el-table-v2
                  v-model:sort-state="sortState"
                  :columns="cameraColumns"
                  :data="list.cameraEntityList"
                  :width="width"
                  :height="height"
                  :header-height="45"
                  :row-height="40"
                  :row-event-handlers="{ onClick: rowClick }"
                  @column-sort="onSort($event, index)">
                  <template #cell="{ column, rowData }">
                    <template v-if="column.key === 'directionId'">
                      {{ directionName(rowData.directionId) }}
                    </template>
                  </template>
                </el-table-v2>
              </template>
            </el-auto-resizer>
          </div>
        </a-collapse-panel>
      </a-collapse>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { onMounted, ref, watch } from "vue";
import { SearchOutlined } from "@ant-design/icons-vue";
import { IHkDeviceList } from "#/video.ts";
import { ElTableV2, ElAutoResizer, TableV2SortOrder } from "element-plus";
import type { SortBy, SortState, Column } from "element-plus";
import { roadListData, videoListData } from "@/assets/mockData/video/data.ts";

const emits = defineEmits(["selectDevice"]);

const deviceListRef = ref();
const deviceList = ref<IHkDeviceList[]>([]);
// 更具名称、桩号搜索
const keyword = ref("");
// 选择道路id
const roadId = ref<string | number | null>(null);
// 道路列表
const roadList = ref([]);
// 折叠面板key
const activeKey = ref([]);
// 当前点击行
const activeRow = ref(-1);
const cameraColumns = [
  {
    title: "类型",
    dataKey: "sceneClassification",
    key: "sceneClassification",
    width: 80,
    align: "center",
    sortable: true
  },
  {
    title: "设备名称",
    dataKey: "deviceName",
    key: "deviceName",
    width: 150,
    ellipsis: true,
    align: "center",
    sortable: true
  },
  {
    title: "设备编号",
    dataKey: "channelCode",
    key: "channelCode",
    width: 110,
    align: "center",
    sortable: true
  },
  {
    title: "设备桩号",
    dataKey: "stakeNum",
    key: "stakeNum",
    width: 110,
    align: "center",
    sortable: true
  },
  {
    title: "设备方向",
    dataKey: "directionId",
    key: "directionId",
    width: 110,
    align: "center",
    sortable: true
  }
] as Column[];

const sortState = ref<SortState>({
  sceneClassification: TableV2SortOrder.ASC,
  deviceName: TableV2SortOrder.ASC,
  channelCode: TableV2SortOrder.ASC,
  stakeNum: TableV2SortOrder.ASC,
  directionId: TableV2SortOrder.ASC
});

// 表格排序
const onSort = ({ key, order }: SortBy, index: number) => {
  sortState.value[key] = order;
  const tableSort = callback => deviceList.value[index].cameraEntityList.sort((a, b) => callback(a, b));
  if (key === "sceneClassification") {
    tableSort((a, b) => (order === TableV2SortOrder.ASC ? -1 : 1) * a.sceneClassification.localeCompare(b.sceneClassification));
  } else if (key === "deviceName") {
    tableSort((a, b) => (order === TableV2SortOrder.ASC ? -1 : 1) * a.deviceName.localeCompare(b.deviceName));
  } else if (key === "channelCode") {
    tableSort((a, b) => (order === TableV2SortOrder.ASC ? -1 : 1) * a.channelCode?.localeCompare(b.channelCode));
  } else if (key === "stakeNum") {
    tableSort((a, b) => (order === TableV2SortOrder.ASC ? -1 : 1) * (a.stakeMeter - b.stakeMeter));
  } else if (key === "directionId") {
    tableSort((a, b) => {
      const aName = directionName(a.directionId);
      const bName = directionName(b.directionId);
      return (order === TableV2SortOrder.ASC ? -1 : 1) * aName.localeCompare(bName);
    });
  }
};

watch(
  () => roadId.value || keyword.value,
  () => {
    getHkCameraList();
  }
);

const directionName = (val: number) => {
  return val === 1 ? "进京" : val === 2 ? "出京" : "双向";
};

// 道路选择
const changeRoad = (val: number) => {
  roadId.value = val;
};

// 获取道路列表
const getRoadList = async () => {
  roadList.value = roadListData.data.map(item => {
    return {
      value: item.roadId,
      label: item.roadShortName
    };
  });
};

// 点击行，获取监控画面
const rowClick = row => {
  activeRow.value = row.rowData.hkDeviceId;
  emits("selectDevice", encodeURIComponent(row.rowData["zsDeviceId"]));
};

// 获取设备列表
const getHkCameraList = async () => {
  let videoData = videoListData.data;
  if (roadId.value) {
    videoData = videoListData.data.filter(item => item.roadId === roadId.value);
  }
  if (keyword.value) {
    videoData = videoData
      .filter(item => item.cameraEntityList.some(item => item.deviceName.includes(keyword.value) || item.stakeNum.includes(keyword.value)))
      .map(item => ({
        ...item,
        cameraEntityList: item.cameraEntityList.filter(item => item.deviceName.includes(keyword.value) || item.stakeNum.includes(keyword.value))
      }));
  }
  deviceList.value = videoData;
};

onMounted(() => {
  getHkCameraList();
  getRoadList();
});
</script>

<style lang="less" scoped>
.device-list-wrap {
  padding: 10px;

  .device-list-header {
    height: 40px;
    display: flex;
    align-items: center;
    font-size: 18px;
    color: #bebebe;
  }

  .anticon-search {
    color: #bebebe;
  }

  .device-list-input {
    display: flex;
    flex-direction: column;
    gap: 5px;
    margin: 10px 0;
  }

  .common-device {
    color: #fff;
    background-color: #000;
    border-radius: 4px;
  }

  .device-list {
    height: calc(87vh - 120px);
    overflow: auto;
    cursor: pointer;

    .device {
      padding: 0 4px;
      line-height: 28px;

      &:hover {
        .common-device();
      }
    }

    .device-active {
      .common-device();
    }
  }
}

:deep(.active-row) {
  background-color: #4d7fff; /* 可根据需求修改背景颜色 */
  color: #fff;
}

:deep(.ant-collapse .ant-collapse-content > .ant-collapse-content-box) {
  padding: 0;
}

:deep(.ant-table-wrapper .ant-table-tbody > tr > td) {
  padding: 10px;
}
</style>

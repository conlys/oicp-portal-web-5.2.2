<template>
  <div class="area-list">
    <a-tabs v-model:activeKey="activeTab" @change="handleTabChange" class="area-list__tabs">
      <a-tab-pane key="domestic" tab="场外" >
        <div class="area-list__content grid-list fixed-scroll">
          <div
            v-for="(area, idx) in domesticAreas"
            :key="area.id"
            class="area-item-card"
            @click="handleAreaClick(area, 'domestic', idx)"
            :class="{ 'selected': activeTab === 'domestic' && selectedAreaId === area.id }"
          >
            <div v-if="area.image" class="area-item-card__image" :style="{ backgroundImage: `url('${area.image}')` }"></div>
            <div v-else class="area-item-card__image area-item-card__placeholder">
              <component :is="getIcon(area.icon)" :style="{ color: area.color, fontSize: '32px' }" />
            </div>
            <div class="area-item-card__bottom">
              <div class="area-item-card__name" :title="area.name">{{ area.name }}</div>
              <div class="area-item-card__status-wrap">
                <div class="area-item-card__status">
                  <a-badge :color="area.statusColor" :text="area.status" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </a-tab-pane>
      <a-tab-pane key="overseas" tab="场内">
        <div class="area-list__content grid-list fixed-scroll">
          <div
            v-for="(area, idx) in overseasAreas"
            :key="area.id"
            class="area-item-card"
            @click="handleAreaClick(area, 'overseas', idx)"
            :class="{ 'selected': activeTab === 'overseas' && selectedAreaId === area.id }"
          >
            <div v-if="area.image" class="area-item-card__image" :style="{ backgroundImage: `url('${area.image}')` }"></div>
            <div v-else class="area-item-card__image area-item-card__placeholder">
              <component :is="getIcon(area.icon)" :style="{ color: area.color, fontSize: '32px' }" />
            </div>
            <div class="area-item-card__bottom">
              <div class="area-item-card__name" :title="area.name">{{ area.name }}</div>
              <div class="area-item-card__status-wrap">
                <div class="area-item-card__status">
                  <a-badge :color="area.statusColor" :text="area.status" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </a-tab-pane>
    </a-tabs>
  </div>
</template>

<script setup lang="ts">
  import { ref, watch, nextTick } from 'vue';
  import { CarOutlined, ShopOutlined, CoffeeOutlined, ToolOutlined, HomeOutlined } from '@ant-design/icons-vue';

  interface Area {
    id: string;
    name: string;
    info: string;
    icon: string;
    color: string;
    status: string;
    statusColor: string;
    image?: string; // 新增图片字段
    // demo：挂载该卡片下的三级设备列表（由父组件传入）
    devices?: any[];
  }

  interface Props {
    domesticAreas?: Area[];
    overseasAreas?: Area[];
  }

  const props = withDefaults(defineProps<Props>(), {
    domesticAreas: () => [],
    overseasAreas: () => [],
  });

  const emit = defineEmits<{
    areaClick: [area: Area];
    tabChange: [key: string];
  }>();

  const activeTab = ref('domestic');

  // 当前选中的区域 id
  const selectedAreaId = ref<string | null>(null);
  // 标志用于防止重复选择第一个
  const isFirstAreaSelected = ref(false);

  // 初始化时选中第一个
  const selectFirstArea = () => {
    nextTick(() => {
      if (activeTab.value === 'domestic' && props.domesticAreas.length > 0) {
        const first = props.domesticAreas[0];
        emit('areaClick', first);
        selectedAreaId.value = first.id;
        isFirstAreaSelected.value = true;
      } else if (activeTab.value === 'overseas' && props.overseasAreas.length > 0) {
        const first = props.overseasAreas[0];
        emit('areaClick', first);
        selectedAreaId.value = first.id;
        isFirstAreaSelected.value = true;
      } else {
        selectedAreaId.value = null;
        isFirstAreaSelected.value = false;
      }
    });
  };

  // 监听初始数据以及 tab 的变化
  watch(
    () => [activeTab.value, props.domesticAreas, props.overseasAreas],
    () => {
      isFirstAreaSelected.value = false;
      selectFirstArea();
    },
    { immediate: true, deep: true }
  );

  const iconMap = {
    car: CarOutlined,
    shop: ShopOutlined,
    coffee: CoffeeOutlined,
    tool: ToolOutlined,
    home: HomeOutlined,
  };

  const getIcon = (iconName: string) => {
    return iconMap[iconName] || HomeOutlined;
  };

  // area点击
  const handleAreaClick = (area: Area, tabKey?: string, idx?: number) => {
    emit('areaClick', area);
    selectedAreaId.value = area.id;
    isFirstAreaSelected.value = false; // 用户点击后取消默认高亮
  };

  const handleTabChange = (key: string) => {
    emit('tabChange', key);
    isFirstAreaSelected.value = false;
    // selectFirstArea will run by watcher
  };
</script>

<style lang="less" scoped>
  .area-list {
    background: #fff;
    border-radius: 10px;
    padding: 10px;
    height: 600px;
    overflow: auto;

    // 设置 antd tabs 内容高度 100%
    ::v-deep(.ant-tabs-content),
    ::v-deep(.ant-tabs-content-holder),
    ::v-deep(.ant-tabs-tabpane) {
      height: 100% !important;
      min-height: 0;
    }

    &__tabs {
      height: 100%;
    }

    &__content {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      grid-gap: 16px;
      padding: 8px 0;
      overflow-y: auto;
    }

    .area-item-card {
      background: #fff;
      border-radius: 8px;
      border: 1px solid #e8e8e8;
      overflow: hidden;
      cursor: pointer;
      transition: box-shadow 0.18s;
      display: flex;
      flex-direction: column;
      &:hover {
        box-shadow: 0 6px 20px rgba(24, 144, 255, 0.13);
        border-color: #1890ff;
      }

      &__image {
        background: #f4f6fa;
        min-height: 106px;
        display: flex;
        align-items: center;
        justify-content: center;
        background-size: cover;
        background-position: center;
      }
      &__placeholder {
        color: #cccccc;
      }
      &__bottom {
        padding: 10px;
        display: flex;
        flex-direction: column;
        flex: 1;
      }
      &__name {
        font-size: 16px;
        font-weight: blod;
        color: #333;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      &__status-wrap {
        display: flex;
        align-items: center;
        gap: 8px;
      }
      &__status {
        font-size: 14px;
      }
    }

    .area-item-card.selected {
      border-color: #1677ff;
      box-shadow: 0 0 0 2px #1677ff22;
    }

    .fixed-scroll {
      overflow-y: auto;
      scrollbar-width: thin;
      /* firefox */
      scrollbar-color: #d1d5db #f4f6fa;

      &::-webkit-scrollbar {
        width: 8px;
      }
      &::-webkit-scrollbar-thumb {
        background: #ececec;
        border-radius: 4px;
      }
      &::-webkit-scrollbar-track {
        background: #f4f6fa;
        border-radius: 4px;
      }
    }
  }
</style>

<template>
  <div class="facility-overview">
    <div class="facility-overview__content">
      <a-row :gutter="[24, 16]">
        <a-col :span="8"
               v-for="(facilityArr,index) in facilities"
               :key="index"
        >
          <a-card>
            <div class="card-container" v-for="facility in facilityArr " :key="facility.id">
              <div class="facility-card">
                <div class="facility-card__icon" :style="{ color: facility.iconColor }">
                  <component :is="getIcon(facility.icon)" />
                </div>
                <div class="facility-card__content">
                  <div class="facility-card__name">{{ facility.name }}</div>
                  <div class="facility-card__value">
                    {{ facility.value }}
                    <span class="facility-card__unit">{{ facility.unit }}</span>
                  </div>
                  <div class="facility-card__status">
                    <a-progress
                      :percent="facility.percent"
                      :stroke-color="getProgressColor(facility.percent)"
                      :show-info="false"
                      size="small"
                    />
                    <span class="facility-card__percent"
                          :style="{ color: getProgressColor(facility.percent) }">
                    {{ facility.percent }}%
                  </span>
                  </div>
                </div>
              </div>
            </div>
          </a-card>
        </a-col>
      </a-row>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import {
  EnvironmentOutlined,
  ReloadOutlined,
  DownloadOutlined,
  CarOutlined,
  HomeOutlined,
  ToolOutlined,
  ThunderboltOutlined,
  FireOutlined,
  ShopOutlined
} from "@ant-design/icons-vue";

interface Facility {
  id: string;
  name: string;
  value: string | number;
  unit?: string;
  percent: number;
  icon: string;
  iconColor: string;
}

interface Props {
  facilities?: Facility[][];
}

const props = withDefaults(defineProps<Props>(), {
  facilities: () => []
});

const iconMap = {
  car: CarOutlined,
  home: HomeOutlined,
  tool: ToolOutlined,
  thunder: ThunderboltOutlined,
  fire: FireOutlined,
  shop: ShopOutlined
};

const getIcon = (iconName: string) => {
  return iconMap[iconName] || HomeOutlined;
};

const getProgressColor = (percent: number) => {
  if (percent >= 90) return "#52c41a";
  if (percent >= 60) return "#faad14";
  return "#ff4d4f";
};
</script>

<style lang="less" scoped>
.facility-overview {
  background: #ffffff;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  overflow: hidden;

  &__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16px 20px;
    border-bottom: 1px solid #f0f0f0;
  }

  &__title {
    font-size: 16px;
    font-weight: 600;
    color: #333;
    display: flex;
    align-items: center;
  }

  &__content {
    padding: 20px;
  }
}

.card-container {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.facility-card {
  width: 100%;
  display: flex;
  align-items: center;
  padding: 16px;
  background: #fafafa;
  border-radius: 8px;
  transition: all 0.3s;
  height: 100%;
  margin-bottom: 10px;

  &:hover {
    background: #f0f0f0;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  }

  &__icon {
    font-size: 32px;
    margin-right: 12px;
    flex-shrink: 0;
  }

  &__content {
    flex: 1;
    min-width: 0;
  }

  &__name {
    font-size: 13px;
    color: #666;
    margin-bottom: 6px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  &__value {
    font-size: 20px;
    font-weight: 600;
    color: #333;
    margin-bottom: 8px;
    line-height: 1;
  }

  &__unit {
    font-size: 12px;
    font-weight: 400;
    color: #999;
    margin-left: 4px;
  }

  &__status {
    display: flex;
    align-items: center;
    gap: 8px;

    :deep(.ant-progress) {
      flex: 1;
      margin: 0;
    }
  }

  &__percent {
    font-size: 12px;
    font-weight: 500;
    flex-shrink: 0;
  }
}
</style>


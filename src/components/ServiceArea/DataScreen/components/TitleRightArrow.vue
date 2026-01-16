<template>
  <div class="service-area-info-card">
    <div class="card-header">
      <div class="icon-wrapper">
        <img src="@/assets/images/serviceArea/title-icon-01.png" alt="title图标" />
      </div>
      <div class="header-content">
        <div class="name">{{ title }}</div>
        <div class="tab-buttons" v-if="btnStatus">
          <div
            :class="['tab-button', item.active ? 'active' : '']"
            v-for="(item, index) in btnArr" :key="index"
            @click="handldClick(item,index)"
          >{{item.name}}</div>
        </div>
        <slot></slot>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
const props : Record<string, any> = defineProps<{
  title: String;
  btnStatus?: Boolean ;
}>();

interface btnItem {
  name: string;
  type: string;
  active: boolean;
}
const btnArr = ref<btnItem[]>([
  { name: '当天', type: 'day', active: true },
  { name: '本周', type: 'week', active: false },
  { name: '近30天', type: 'month', active: false },
  { name: '今年', type: 'year', active: false  },
]);
const handldClick = (item: btnItem, index: number) => {
  btnArr.value.forEach((item) => {
    item.active = false;
  });
  item.active = true;
};
</script>

<style scoped lang="scss">
.service-area-info-card {
  background: rgba($color: #0D1334, $alpha: .4);
  padding: 10px 16px;
  color: white;
  font-family: 'Microsoft YaHei', sans-serif;
  border-radius: 4px;
  margin: 5px 0;

  .card-header {
    display: flex;
    align-items: center;
    .icon-wrapper {
      width: 24px;
      height: 24px;
      margin-right: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      img {
        width: 24px;
        height: 24px;
      }
    }

    .header-content {
      flex: 1;
      display: flex;
      justify-content: space-between;
      align-items: center;
      .name {
        font-size: 13px;
        font-weight: 600;
      }
      .tab-buttons {
        display: flex;
        gap: 12px;
        .tab-button {
          padding: 2px 10px;
          background: linear-gradient(to bottom, #0D163B, #0F3678);
          color: white;
          border: 1px solid #1859A0;
          font-size: 10px;
          cursor: pointer;
          transition: all 0.2s ease;
          text-shadow: 0 0 5px rgba(0, 122, 255, 0.6); // 发光效果
          opacity: 0.6;
          &:hover {
            opacity: 1;
          }
        }
        .tab-button.active {
          opacity: 1;
        }
      }
    }

    .status-badge {
      width: 60px;
      height: 24px;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 12px;
      font-weight: 500;

      &.online {
        background-color: #007bff;
        color: white;
      }
    }
  }
}
</style>

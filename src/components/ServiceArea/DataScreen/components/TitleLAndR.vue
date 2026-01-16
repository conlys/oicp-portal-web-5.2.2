<template>
  <div class="service-area-info-card">
    <div class="card-header">
      <div class="icon-wrapper">
        <img src="@/assets/images/serviceArea/data-screen-header_title.png" alt="title图标" />
      </div>
      <div class="header-content">
        <div class="name">{{ title }}</div>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
const props = defineProps<{
  title: String;
}>();
</script>

<style scoped lang="scss">
.service-area-info-card {
  background: linear-gradient(to right, #0a305c, #0d2248, #0d1435);
  padding: 10px 16px;
  color: white;
  font-family: 'Microsoft YaHei', sans-serif;
  /* 向内发光效果 */
  box-shadow: inset 5px 0 10px -5px #0393e1;

  .card-header {
    display: flex;
    align-items: center;
    .icon-wrapper {
      width: 24px;
      height: 24px;
      margin-right: 12px;
      border-radius: 50%;
      background-color: rgba(255, 255, 255, 0.1);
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

      .id-number {
        font-size: 16px;
        font-weight: bold;
        margin-bottom: 4px;
      }

      .name {
        font-size: 15px;
        font-weight: 600;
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

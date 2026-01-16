<template>
  <div class="service-area-info-card">
    <div class="card-header">
      <div class="icon-wrapper">
        <img src="../../../../assets/images/serviceArea/data-screen-location.png" alt="位置图标" />
      </div>
      <div class="header-content">
        <div class="id-number">{{ serviceArea.id }}</div>
        <div class="name">{{ serviceArea.name }}</div>
      </div>
      <a-switch v-model:checked="checked" checked-children="在线" un-checked-children="离线" />
    </div>

    <div class="card-body">
      <div class="info-item">
        <span class="label">所属路线：</span>
        <span class="value">{{ serviceArea.route }}</span>
      </div>

      <div class="info-item">
        <span class="label">产权单位：</span>
        <span class="value">{{ serviceArea.owner }}</span>
      </div>

      <div class="info-item">
        <span class="label">运营单位：</span>
        <span class="value">{{ serviceArea.operator }}</span>
      </div>

      <div class="info-item">
        <span class="label">联系电话：</span>
        <span class="value">{{ serviceArea.phone }}</span>
      </div>

      <div class="info-item">
        <span class="label">最近变更的时间/操作人：</span>
        <span class="value">{{ serviceArea.lastModified }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";

interface ServiceArea {
  id: string;
  name: string;
  route: string;
  owner: string;
  operator: string;
  phone: string;
  lastModified: string;
}

const serviceArea: ServiceArea = {
  id: 'G512-11000-210-00002',
  name: '田家府服务区',
  route: 'G512高速',
  owner: '首发集团',
  operator: 'XXX高速公路运营有限公司',
  phone: '138XXX1234',
  lastModified: '2025-11-08 1:723:09 管理员'
};
const checked = ref<boolean>(true);
</script>

<style scoped lang="scss">
.service-area-info-card {
  background: linear-gradient(to right, #0a305c, #0d2248, #0d1435);
  padding: 16px;
  color: white;
  font-family: 'Microsoft YaHei', sans-serif;
  /* 普通边框 */
  border: 1px solid #0393e1;
  /* 向内发光效果 */
  box-shadow: inset 5px 0 10px -5px #0393e1;
  border-right: none;

  .card-header {
    display: flex;
    align-items: center;
    margin-bottom: 16px;

    .icon-wrapper {
      width: 40px;
      height: 40px;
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
        font-size: 18px;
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

  .card-body {
    .info-item {
      display: flex;
      margin-bottom: 12px;

      .label {
        min-width: 100px;
        font-size: 14px;
        opacity: 0.8;
      }

      .value {
        font-size: 14px;
        font-weight: 500;
      }
    }
  }
}
</style>

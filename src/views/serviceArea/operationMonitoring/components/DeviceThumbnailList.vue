<template>
  <div class="device-thumbnail-list">
    <div
      v-for="device in devices"
      :key="device.deviceId"
      class="device-thumbnail-card"
      @click="onDeviceClick(device)"
    >
      <div class="device-thumbnail-card__image">
        <div class="device-thumbnail-card__image-inner">
          <iframe
            :src="`http://172.21.25.11:8083/index.html#/?id=${device.deviceId}&type=live`"
            width="100%"
            height="100%"
            frameborder="0"
            allowfullscreen
            allow="fullscreen"
            style="border-radius: 5px; background: #000;"
          ></iframe>
        </div>
      </div>
      <div class="device-thumbnail-card__bottom">
        <div class="device-thumbnail-card__title" :title="device.deviceName">
          {{ device.deviceName }}
        </div>
        <div class="device-thumbnail-card__meta">
          <span v-if="device.directionName">{{ device.directionName }}</span>
          <span v-if="device.stakeNum">{{ device.stakeNum }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { defineProps, defineEmits } from 'vue';

const props = defineProps<{
  devices: Array<{
    deviceId: string | number;
    deviceName: string;
    type?: string;
    directionName?: string;
    stakeNum?: string | number;
  }>;
}>();

const emits = defineEmits<{
  (e: 'device-click', device: any): void;
}>();

function onDeviceClick(device: any) {
  emits('device-click', device);
}
</script>

<style lang="less" scoped>
.device-thumbnail-list {
  margin-top: 16px;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-gap: 16px;

  @media (max-width: 1200px) {
    grid-template-columns: repeat(3, 1fr);
  }

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
}

.device-thumbnail-card {
  background: #fff;
  border-radius: 10px;
  overflow: hidden;
  border: 1px solid #e0e0e0;
  cursor: pointer;
  transition: all 0.2s;
  display: flex;
  flex-direction: column;
  height: 210px;
  box-shadow: 0 2px 8px rgba(33, 33, 33, 0.06);

  &:hover {
    border-color: #1890ff;
    box-shadow: 0 4px 16px rgba(45, 140, 240, 0.11);
    transform: translateY(-3px) scale(1.01);
  }

  &__image {
    flex: 1 1 0;
    min-height: 140px;
    max-height: 140px;
    background: #000;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
  }

  &__image-inner {
    width: 100%;
    height: 100%;
    padding: 0;
    background: rgba(0, 0, 0, 0.35);
    border-bottom: 1px solid #e0e0e0;
    border-radius: 10px 10px 0 0;
    overflow: hidden;
  }

  &__bottom {
    padding: 12px 15px 12px;
    border-radius: 0 0 10px 10px;
    background: #fff;
    box-shadow: 0 -2px 10px rgba(0,0,0,0.03);
  }

  &__title {
    font-size: 15px;
    font-weight: bold;
    color: #222;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    margin-bottom: 6px;
    line-height: 1.15;
  }

  &__meta {
    font-size: 13px;
    color: #666;
    display: flex;
    justify-content: space-between;
    align-items: center;
    min-height: 21px;
  }
}
</style>

<template>
  <div class="area-distribution">
    <div class="area-distribution__header">
      <div class="area-distribution__title">
        <template v-if="props.currentDeviceName">
           {{ props.currentDeviceName }}
        </template>
        <template v-else>
          服务区区域
        </template>
      </div>
      <div class="area-distribution__actions"></div>
    </div>
    <div class="area-distribution__content">
      <div class="area-distribution__image">
        <MonitoringVideo ref="monitoringVideoRef" :deviceIdArr="deviceIdArr" v-model:selectedDeviceData="selectedDeviceData" @close="closeMonitoringVideo" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { effect, Ref, ref } from 'vue';
  import MonitoringVideo from '@/components/Video/components/monitoringVideo.vue'; // 正确导入
  interface Marker {
    id: string;
    name: string;
    x: number;
    y: number;
  }

  interface Props {
    zsDeviceId?: string;
    markers?: Marker[];
    currentDeviceName?: string;
  }

  const props = withDefaults(defineProps<Props>(), {
    markers: () => [],
    currentDeviceName: '',
  });
  console.log(props,'props');
  

  const emit = defineEmits<{
    markerClick: [marker: Marker];
  }>();

  // 视频监控相关
  const deviceIdArr = ref<string[]>(['jcsanqi%401%4000053200000563']);
  const selectedDeviceData = ref<string>('jcsanqi%401%4000053200000563');
  const monitoringVideoRef = ref(null);
  const closeMonitoringVideo = (index: number) => {
    deviceIdArr.value.splice(index, 1);
  };

  effect(() => {
    if (props.zsDeviceId) {
      deviceIdArr.value = [props.zsDeviceId];
      selectedDeviceData.value = props.zsDeviceId;
    }
  });
  const handleMarkerClick = (marker: Marker) => {
    emit('markerClick', marker);
  };
</script>

<style lang="less" scoped>
  .area-distribution {
    background: #fff;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
    overflow: hidden;
    display: flex;
    flex-direction: column;
    height: 600px;

    &__header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 16px 20px;
      border-bottom: 1px solid #f0f0f0;
    }

    &__title {
      font-size: 18px;
      font-weight: 600;
      color: #333;
    }

    &__content {
      flex: 1;
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: center;
      overflow: hidden;
      box-sizing: border-box;
    }

    &__image {
      position: relative;
      width: 100%;
      height: 100%;
      border-radius: 4px;
      overflow: hidden;
      background: #f7f9fb;

      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
    }
  }

  /* 保持area-marker样式便于后续区域标记扩展 */
  .area-marker {
    position: absolute;
    transform: translate(-50%, -50%);
    cursor: pointer;
    z-index: 10;

    &__dot {
      width: 12px;
      height: 12px;
      background: #1890ff;
      border: 2px solid #fff;
      border-radius: 50%;
      box-shadow: 0 2px 8px rgba(24, 144, 255, 0.5);
      animation: pulse 2s infinite;
    }

    &__label {
      position: absolute;
      top: 20px;
      left: 50%;
      transform: translateX(-50%);
      white-space: nowrap;
      padding: 4px 8px;
      background: rgba(0, 0, 0, 0.75);
      color: #fff;
      font-size: 12px;
      border-radius: 4px;
      opacity: 0;
      transition: opacity 0.3s;
      pointer-events: none;
    }

    &:hover &__label {
      opacity: 1;
    }
  }

  @keyframes pulse {
    0% {
      box-shadow: 0 0 0 0 rgba(24, 144, 255, 0.7);
    }
    70% {
      box-shadow: 0 0 0 10px rgba(24, 144, 255, 0);
    }
    100% {
      box-shadow: 0 0 0 0 rgba(24, 144, 255, 0);
    }
  }
</style>

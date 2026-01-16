<template>
  <div class="monitor-wrap">
    <div class="deviceList">
      <deviceList @select-device="selectDevice" />
    </div>
    <div class="monitoring-video">
      <monitoringVideo ref="monitoringVideoRef" :deviceIdArr="deviceIdArr" v-model:selectedDeviceData="selectedDeviceData" @close="closeMonitoringVideo" />
    </div>
  </div>
</template>

<script lang="ts" setup>
  import { ref, watch } from 'vue';
  import monitoringVideo from '@/components/Video/components/monitoringVideo.vue';
  import deviceList from '@/components/Video/components/deviceList.vue';

  const monitoringVideoRef = ref<InstanceType<typeof monitoringVideo>>();
  const deviceIdArr = ref<string[]>([]);
  const selectedDeviceData = ref<string>('');
  // 背景色
  const bgColor = ref<string>('rgba(255,255,255,.4');
  const selectDevice = (deviceId: any) => {
    if (deviceIdArr.value.length === 6) {
      const index = deviceIdArr.value.findIndex(item => item === selectedDeviceData.value);
      deviceIdArr.value[index] = deviceId;
      selectedDeviceData.value = deviceId;
      return;
    }
    deviceIdArr.value.push(deviceId);
    selectedDeviceData.value = deviceId;
    deviceIdArr.value = JSON.parse(JSON.stringify(deviceIdArr.value));
  };
  const closeMonitoringVideo = (index: number) => {
    deviceIdArr.value.splice(index, 1);
  };
</script>

<style lang="less" scoped>
  .monitor-wrap {
    height: 87vh;
    display: flex;
    background-color: v-bind('bgColor');
  }

  .deviceList {
    width: 500px;
    border-right: 1px solid #ccc;
    margin-right: 10px;
  }

  .monitoring-video {
    flex: 1;
  }
</style>

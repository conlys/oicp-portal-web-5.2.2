<template>
  <div class="monitoring-vdeo">
    <div class="monitoring-vdeo-main">
      <div class="monitoring-vdeo-container-1" ref="monitoringVdeoContainerRef">
        <div
          class="monitoring-vdeo-item"
          :class="item === selectedDeviceData && 'monitoring-vdeo-item-active'"
          v-for="(item, index) in deviceIdArr"
          :key="item">
          <div class="mask-layer" @click="updateSelectedDeviceData(item)"></div>
          <div class="close-video" @click.stop="close(index)"><CloseOutlined /></div>
          <iframe :src="`${url_1}?id=${item}&type=live`" width="100%" height="100%" frameBorder="0" allowfullscreen allow="fullscreen"></iframe>
        </div>
        <div class="placeholder" v-for="item in monitoringVdeoPlaceholderList" :key="item.id">{{ item.content }}</div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
  import { computed, onMounted, ref, watch } from 'vue';
  import Sortable from 'sortablejs';
  import { CloseOutlined } from '@ant-design/icons-vue';

  const url_1 = 'http://172.21.25.11:8083/index.html#/';
  interface Iprops {
    deviceIdArr: string[];
    selectedDeviceData: string;
  }
  const props = withDefaults(defineProps<Iprops>(), {});
  const emits = defineEmits(['update:selectedDeviceData', 'close']);

  const monitoringVdeoContainerRef = ref();
  // 暂未播放color
  const placeholderColor = ref('');

  const initSortable = () => {
    new Sortable(monitoringVdeoContainerRef.value, {
      animation: 150,
      handle: '.monitoring-vdeo-item',
    });
  };
  const updateSelectedDeviceData = (id: string) => {
    emits('update:selectedDeviceData', id);
  };
  const close = (index: number) => {
    emits('close', index);
  };
  const monitoringVdeoPlaceholderList = computed(() => {
    return padArray(props.deviceIdArr);
  });
  const padArray = (array, length = 1, placeholder = { type: 'placeholder', content: '暂未播放' }) => {
    if (array.length >= length) {
      return [];
    }
    const result: any = [];
    const padCount = length - array.length;
    for (let i = 0; i < padCount; i++) {
      result.push({ ...placeholder, id: i });
    }
    return result;
  };

  onMounted(() => {
    initSortable();
  });
</script>

<style lang="less" scoped>
  .monitoring-vdeo {
    height: 100%;
    padding: 10px;
  }
  .monitoring-vdeo-main {
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;

    .monitoring-vdeo-container {
      width: 95%;
      height: 90%;
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      grid-auto-rows: 1fr 1fr;
      gap: 5px;

      .monitoring-vdeo-item {
        position: relative;
        border: 1px solid #292929;
        // aspect-ratio: 3 / 2.3;
        width: 100%;
        height: 100%;
      }

      .monitoring-vdeo-item-active {
        border: 1px solid #00bfff !important;
      }

      .mask-layer {
        width: 100%;
        height: 20%;
        position: absolute;
        top: 0;
        left: 0;
        cursor: move;
      }

      .close-video {
        position: absolute;
        top: 0;
        right: 5px;
        padding: 5px;
        font-size: 18px;
        color: #f00;
        cursor: pointer;
      }

      .placeholder {
        height: 100%;
        border: 1px solid red;
        font-size: 20px;
        color: v-bind('placeholderColor');
        display: flex;
        align-items: center;
        justify-content: center;
      }
    }
    .monitoring-vdeo-container-1 {
      width: 100%;
      height: 100%;

      .monitoring-vdeo-item {
        position: relative;
        border: 1px solid #292929;
        // aspect-ratio: 3 / 2.3;
        width: 100%;
        height: 100%;
      }

      .monitoring-vdeo-item-active {
        border: 1px solid #00bfff !important;
      }

      .mask-layer {
        width: 100%;
        height: 20%;
        position: absolute;
        top: 0;
        left: 0;
        cursor: move;
      }

      .close-video {
        position: absolute;
        top: 0;
        right: 5px;
        padding: 5px;
        font-size: 18px;
        color: #f00;
        cursor: pointer;
      }

      .placeholder {
        height: 100%;
        border: 1px solid red;
        font-size: 20px;
        color: v-bind('placeholderColor');
        display: flex;
        align-items: center;
        justify-content: center;
      }
    }
  }
</style>

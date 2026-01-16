<template>
  <TitleHexagon title="最近告警信息" style="margin-bottom: 0" />
  <div ref="scrollContentRef" class="warning-info">
    <!-- 动态渲染的数据 -->
    <template v-for="(item, index) in listData" :key="index">
      <div class="scroll-item mt-10px mb-10px">
        <div class="default-item flex">
          <svg t="1766820207308" class="warn-icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="5590" width="30" height="22">
            <path
              d="M845.3 978.7c-8.7-8.7-19.9-14.9-32.4-17.4-7.5-1.5-12.9-7.9-12.9-15.5V578.2c0-159-130.1-290.8-289.1-290.2-158.5 0.6-286.9 129.3-286.9 288v369.8c0 7.6-5.4 14-12.9 15.5-29.2 6-51.1 31.8-51.1 62.7h704c0-17.7-7.2-33.7-18.7-45.3zM567.3 464l-19.4 173.3H624L456.8 880l19.4-173.3H400L567.3 464zM512 208c-17.7 0-32-14.3-32-32V32c0-17.7 14.3-32 32-32s32 14.3 32 32v144c0 17.7-14.3 32-32 32zM280 296.1c-15.3 8.8-34.9 3.6-43.7-11.7l-72-124.7c-8.8-15.3-3.6-34.9 11.7-43.7 15.3-8.8 34.9-3.6 43.7 11.7l72 124.7c8.8 15.3 3.6 34.8-11.7 43.7zM744 296.1c15.3 8.8 34.9 3.6 43.7-11.7l72-124.7c8.8-15.3 3.6-34.9-11.7-43.7-15.3-8.8-34.9-3.6-43.7 11.7l-72 124.7c-8.8 15.3-3.6 34.8 11.7 43.7zM202.5 444.9c-4.6 17.1-22.1 27.2-39.2 22.6L24.2 430.3C7.1 425.7-3 408.2 1.5 391.1c4.6-17.1 22.1-27.2 39.2-22.6l139.1 37.3c17.1 4.5 27.2 22 22.7 39.1zM821.5 444.9c4.6 17.1 22.1 27.2 39.2 22.6l139.1-37.3c17.1-4.6 27.2-22.1 22.6-39.2-4.6-17.1-22.1-27.2-39.2-22.6l-139.1 37.3c-17 4.6-27.1 22.1-22.6 39.2z"
              p-id="5591"
              fill="#f64a45"></path>
          </svg>
          <p class="item-content flex-1">{{ item.content }}</p>
          <span class="close" @click="removeItem(item, index)">
            <CloseOutlined />
          </span>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
  import { ref, onMounted, onUnmounted, computed, watch } from 'vue';
  import { CloseOutlined } from '@ant-design/icons-vue';
  import TitleHexagon from '../components/TitleHexagon.vue';
  interface ItemArr {
    id: String;
    content: String;
  }
  const props = defineProps({
    value: {
      type: Array as () => ItemArr[],
      default: () => [
        { id: '1', content: '0#柴油库存晋升20%，建议及时补货' },
        { id: '2', content: '3号加油机压力波动超出正常范围' },
        { id: '3', content: '加油站入口排队车辆超过5辆，请安排人员引导' },
      ],
    },
  });
  const listData = ref<ItemArr[]>([]);
  onMounted(() => {
    listData.value = props.value;
  });
  watch(props.value, newData => {
    listData.value = [...newData];
  });

  const removeItem = (item, index) => {
    listData.value.splice(index, 1);
  };
</script>

<style scoped lang="less">
  @import '@/design/serviceArea/public.less';
  .warning-info {
    width: 100%;
    max-height: 400px;
    min-height: 200px;
    overflow-y: auto;
  }
  .scroll-item {
    display: flex;
    align-items: center;
    padding: 0 12px;
    border-bottom: 1px solid;
    border-top: 1px solid;
    border-image: linear-gradient(45deg, #2a1b38 0%, #792731 25%, #fcd0cf 50%, #792731 75%, #2a1b38 100%) 1;
    box-sizing: border-box;
    transition: background-color 0.3s;
    background-color: #2a1b38;
    .default-item {
      width: 100%;

      .warn-icon {
        margin-right: 10px;
      }

      .item-content {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        color: #fff;
        font-size: clamp(14px, 1.1vw, 18px);
        line-height: 50px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .close {
        color: #f54b45;
        cursor: pointer;
      }
    }
  }
</style>

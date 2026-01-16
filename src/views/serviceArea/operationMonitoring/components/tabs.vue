<template>
  <div class="custom-service-btns">
    <a-button
      v-for="item in buttonList"
      :key="item.value"
      class="custom-service-btn"
      :class="{ 'custom-service-btn--active': isActive(item.value) }"
      @click="handleClick(item.value)">
      <i class="icon-ym icon-ym-btn-add text-14px mr-4px"></i>
      <span class="custom-service-btn__text">{{ item.label }}</span>
    </a-button>
  </div>
</template>

<script setup lang="ts">
  import { ref } from 'vue';

  const emit = defineEmits<{
    (e: 'change', value: string): void;
  }>();

  // 按钮数据
  const buttonList = [
    { label: '百葛服务区', value: 'baige' },
    { label: '太师屯服务区', value: 'taishitun' },
    // 可以继续添加更多button
  ];

  // 当前选中的按钮value
  const activeValue = ref<string | null>('baige');

  function isActive(val: string) {
    return activeValue.value === val;
  }

  function handleClick(val: string) {
    activeValue.value = val;
    emit('change', val);
  }
</script>

<style lang="less" scoped>
  .custom-service-btns {
    display: flex;
    gap: 8px;
  }
  .custom-service-btn {
    height: 50px;
    background: #fff;
    border: 1px solid #e0e0e0;
    transition: background 0.2s, color 0.2s;
    border-radius: 16px;

    &__text {
      font-weight: bold;
    }
  }
  .custom-service-btn--active {
    background: #1890ff !important;
    color: #fff !important;
    border-color: #1890ff !important;
  }
</style>

<template>
  <div class="hexagon">{{ title }}</div>
</template>
<script lang="ts" setup>
  defineProps({
    title: {
      type: String,
      default: '',
    },
  });
</script>
<style lang="less" scoped>
  .hexagon {
    width: 100%;
    height: 42px;
    margin-bottom: 10px;
    background-image: url('@/assets/images/serviceArea/stall/hexagon.png');
    background-size: auto 100%;
    background-position: 0 0;
    padding-left: 50px;
    font-size: clamp(14px, 1.1vw, 18px);
    line-height: 42px;
    font-weight: 600;
    color: #fff;
  }
</style>

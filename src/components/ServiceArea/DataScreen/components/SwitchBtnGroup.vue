<template>
  <!-- 标签页切换 -->
  <div class="tabs">
    <button class="tab-button active" @click="activeTab = 'construction'">施工</button>
    <button class="tab-button" @click="activeTab = 'weather'">天气</button>
  </div>
</template>
<script setup lang="ts">

</script>
<style scoped lang="less">
.tabs {
  display: flex;
  align-items: center;
  gap: 10px;
  background-color: #0d1334;
  padding:10px 0;
}

.tab-button {
  font-size: 12px;
  padding: 8px 16px;
  color: #aaa;
  cursor: pointer;
  border-radius: 4px;
  transition: background-color 0.3s;
  border: 1px solid #0393e1;
  box-shadow: inset 0 0 8px rgba(3, 147, 225, 0.6);
  background: rgba(13, 20, 53, 0.8);
  opacity: 0.7;
  font-weight: bold;
  &:hover {
    opacity: 1;
  }
}

.tab-button.active {
  color: #fff;
}

</style>

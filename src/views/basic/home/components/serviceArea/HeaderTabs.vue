<template>
  <div class="header-tabs">
    <ul
      v-for="item in tabs"
      :key="item.id"
      :class="{ ['active-tab' + item.id]: item.id == avtiveTab }"
      @click="handleChecked(item.id)"
      class="p-10px mr-10px flex">
      {{
        item.fullName
      }}
      <span v-if="item.value" class="radius-cir">{{ item.value }}</span>
    </ul>
    <ul class="refresh">
      <a-button type="link" size="small">刷新一下</a-button>
    </ul>
  </div>
</template>
<script setup lang="ts">
  import { computed, ref } from 'vue';

  const props = defineProps({
    value: {
      type: Array,
      default: () => [],
    },
  });
  const tabs = computed(() => {
    return [
      { fullName: '待办', id: '0', value: props.value[0] || 0 },
      { fullName: '进行中', id: '1', value: props.value[1] || 0 },
      { fullName: '已完成', id: '2', value: props.value[2] || 0 },
    ];
  });
  const avtiveTab = ref('0');
  const handleChecked = data => {
    avtiveTab.value = data;
  };
</script>
<style lang="less" scoped>
  .header-tabs {
    display: flex;
    align-items: center;
    border-bottom: 1px solid #e9e9e9;
    ul {
      border-bottom: 2px solid transparent;
      cursor: pointer;
      line-height: 1;
      span {
        display: block;
        width: 16px;
        text-align: center;
        line-height: 16px;
        border-radius: 50%;
        font-size: 12px;
        margin-left: 8px;
      }
    }
    ul:nth-child(1) {
      color: #d9001c;
      span {
        background-color: #d9001c;
        color: #fff;
      }
    }
    ul:nth-child(2) {
      color: #f9c805;
      span {
        background-color: #f9c805;
        color: #fff;
      }
    }
    ul:nth-child(3) {
      color: #a9a9a9;
      span {
        background-color: #a9a9a9;
        color: #000;
      }
    }
    .active-tab0 {
      border-color: #d9001c;
    }
    .active-tab1 {
      border-color: #f9c805;
    }
    .active-tab2 {
      border-color: #a9a9a9;
    }
    .refresh {
      flex-grow: 1;
      display: flex;
      justify-content: flex-end;
    }
  }
  .ant-btn-sm {
    font-size: 12px;
  }
</style>

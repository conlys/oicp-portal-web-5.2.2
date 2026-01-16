<template>
  <component :is="mapComponent[currentSystem] || OldHome" />
</template>
<script lang="ts" setup>
  /*import serviceArea from './serviceArea/index.vue';*/
  import dragIndex from './serviceArea/dragIndex.vue';
  import OldHome from './OldHome.vue';
  import { useUserStore } from '@/store/modules/user';
  import { computed, ref } from 'vue';
  const userStore = useUserStore();
  const currentSystem = computed(() => {
    return userStore.getUserInfo.systemIds.find(item => item.currentSystem)!.id;
  });
  const mapComponent = ref({
    '759690016636997': dragIndex,
  });
</script>

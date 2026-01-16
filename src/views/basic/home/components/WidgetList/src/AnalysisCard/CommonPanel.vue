<template>
  <div class="flex flex-col items-center justify-center gap-y-2 cursor-pointer" @click="cardPath">
    <div class="text-5xl font-bold leading-18" :style="{ color: color }">
      <span>{{ count }}</span>
      <span v-if="unit" class="text-xl ml-1">{{ unit }}</span>
    </div>
    <div class="flex items-center justify-center gap-x-2">
      <img :src="icon" />
      <span class="text-base font-bold">{{ title }}</span>
    </div>
    <div class="h-6 mt-2">
      <template v-if="children && children.length">
        (
        <span v-for="(child, index) in children" :key="index" :class="{ 'mr-2': index !== children.length - 1 }">
          <span>{{ child.label }}: </span>
          <span :style="{ color }" class="font-bold">{{ child.value }}</span>
          <span v-if="child.unit" :style="{ color }">{{ child.unit }}</span>
        </span>
        )
      </template>
    </div>
  </div>
</template>

<script lang="ts" setup>
  import { useBaseStore } from '@/store/modules/base';
  import { useRouter } from 'vue-router';

  defineOptions({ name: 'CommonPanel' });

  const router = useRouter();
  const props = defineProps({
    title: {
      type: String,
      default: '',
    },
    count: {
      type: [Number, String],
      default: 0,
    },
    unit: {
      type: String,
      default: '',
    },
    color: {
      type: String,
      default: '',
    },
    icon: {
      type: String,
      default: '',
    },
    path: {
      type: String,
      default: '',
    },
    isEdit: {
      type: Boolean,
      default: false,
    },
    children: {
      type: Array<Record<string, any>>,
      default: () => [],
    },
    year: {
      type: String,
      default: '',
    },
  });

  const cardPath = () => {
    if (props.isEdit) return;
    // useBaseStore().setDefaultSearch({ commonPannel: { year: props.year } });
    router.push({ path: props.path });
  };
</script>
<style scoped></style>

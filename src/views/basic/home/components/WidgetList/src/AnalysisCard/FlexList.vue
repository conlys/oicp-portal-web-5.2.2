<template>
  <div class="pt-2 pb-5 px-4 space-y-2.5">
    <div v-for="(category, cateIndex) in dataList" :key="cateIndex" class="flex flex-wrap gap-y-2.5">
      <h3 class="flex-shrink-0 w-full font-bold text-base">{{ category.title }}</h3>
      <div v-for="(item, index) in category.list" :key="index" class="w-full md:w-1/2 2xl:w-1/4 px-3">
        <div
          class="flex items-center justify-between py-1.5 px-3 gap-x-5 rounded-md relative overflow-hidden cursor-pointer company-item"
          :title="item.orgName"
          :style="{ '--color': getColor(index) }"
          @click="handleView(item)">
          <span class="flex-1 truncate text-black relative company-item-left">{{ item.orgName }}</span>
          <span class="flex-shrink-0 relative" :style="{ color: getColor(index) }">{{ item.personCount }}人</span>
        </div>
      </div>
      <div v-if="cateIndex !== dataList.length - 1" style="border-top: 1px solid #e9e9e9" class="flex-shrink-0 w-full"></div>
    </div>
  </div>
</template>

<script lang="ts" setup>
  import { onMounted, ref } from 'vue';
  // import reqFns from './config/api';
  import { useRouter } from 'vue-router';
  import { useBaseStore } from '@/store/modules/base';

  defineOptions({
    name: 'FlexList',
    inheritAttrs: false,
  });

  const props = defineProps({
    fun: { type: String, default: '' },
  });

  type ListItem = {
    orgName: string;
    personCount: number;
  };

  const dataList = ref<{ title: string; list: ListItem[] }[]>([
    { title: '集团', list: [] },
    { title: '分公司', list: [] },
    { title: '子公司', list: [] },
    { title: '三级单位', list: [] },
  ]);

  const categoryList = [
    ['B0100002'],
    ['B0100006', 'B0100005', 'B0100004', 'B0100007'],
    ['B0100018', 'B0100058', 'B0100148', 'B0100129', 'B0100092', 'B0100127', 'B0100153', 'B0100156', 'B0100149', 'B0100150', 'B0100164', 'B0107393'],
  ];

  const colorList = [
    'rgba(75, 133, 250, 1)',
    'rgba(137, 121, 255, 1)',
    'rgba(60, 198, 130, 1)',
    'rgba(142, 198, 85, 1)',
    'rgba(255, 196, 27, 1)',
    'rgba(252, 109, 113, 1)',
  ];
  const getColor = (index: number) => {
    return colorList[index % colorList.length];
  };

  onMounted(async () => {
    // const data = await reqFns[props.fun]();
    // categoryList.forEach((category, index) => {
    //   category.forEach(item => {
    //     const targetIndex = data.findIndex(d => d.orgEncode === item);
    //     if (targetIndex !== -1) {
    //       const target = data.splice(targetIndex, 1)[0];
    //       dataList.value[index].list.push(target);
    //     }
    //   });
    // });
    // dataList.value[3].list = [...data];
    // dataList.value = dataList.value.filter(item => item.list.length);
  });

  const router = useRouter();
  const handleView = (item: Recordable) => {
    // useBaseStore().setDefaultSearch({ member: { sysOrgName: item.orgName } });
    // router.push({ path: '/biz/informationManagement/memberManage' });
  };
</script>

<style lang="less" scoped>
  .company-item {
    &::before {
      content: '';
      position: absolute;
      inset: 0;
      background-color: var(--color);
      opacity: 0.05;
    }
  }

  .company-item-left {
    line-height: 24px;

    &::before {
      content: '';
      display: inline-block;
      width: 8px;
      height: 8px;
      margin-right: 8px;
      border-radius: 50%;
      background-color: var(--color);
    }
  }
</style>

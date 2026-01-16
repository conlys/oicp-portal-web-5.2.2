<template>
  <div class="white-bg flex-col p-10px radius-8 quick-access">
    <div class="flex flex-1 justify-between quick-access-list" :style="`height: ${listHeight}`">
      <div @click="handleClick(item)" v-for="(item, index) in quickAccess" :key="item.id" :style="`width: calc(${itemWidth} - 10px)`">
        <ul class="flex-col items-center">
          <li class="tadius-6 mb-10px flex justify-center"><img :src="`/src/assets/images/serviceArea/home/speed_${index}.png`" alt="" /></li>
          <p>{{ item.label }}</p>
        </ul>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
  import { ref } from 'vue';
  import { useRouter } from 'vue-router';
  const router = useRouter();
  defineProps({
    listHeight: {
      type: String,
      default: '137px',
    },
    itemWidth: {
      type: String,
      default: '16%',
    },
  });
  /* 快捷入口 */
  const quickAccess = ref([  //1 _blank  2 _self
    { label: '专题图', id: '1', path: '/dataScreen',jumpType: 1 },
    { label: '运营监测', id: '2', path: '',jumpType: 2 },
    { label: '商户管理', id: '3', path: '' ,jumpType: 2},
    { label: '统计分析', id: '4', path: '',jumpType: 2 },
    { label: '任务管理', id: '5', path: '' ,jumpType: 2},
    { label: '更多快捷', id: '6', path: '',jumpType: 2},
  ]);
  const handleClick = (item) => {
    if (item.jumpType == 1) {
      window.open(item.path);
    } else {
      router.push(item.path);
    }

  };
</script>
<style lang="less" scoped>
  @import '@/design/serviceArea/public.less';
  // 快捷入口
  .quick-access {
    height: 100%;
    &-list {
      width: 100%;
      flex-wrap: wrap;
      ul {
        width: 100%;
        height: 100%;
        justify-content: space-around;
        li {
          background-color: #f4faff;
          width: 50%;
          min-width: 65px;
          aspect-ratio: 1 / 1;
          max-height: 80px;
          img {
            width: 50%;
            aspect-ratio: 1 / 1;
          }
        }
        p {
          width: 100%;
          text-align: center;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
      }
    }
  }
</style>

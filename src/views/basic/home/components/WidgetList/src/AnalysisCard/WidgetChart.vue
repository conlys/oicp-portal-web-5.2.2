<template>
  <div class="jnpf-content-wrapper">
    <div ref="element" class="jnpf-content-wrapper-center bg-white p-10px">
      <Chart class="chartCon" :options="eOptions" height="100%" @clickParams="clickParams" />
    </div>
  </div>
</template>
<script lang="ts" setup>
  import { onMounted, ref } from 'vue';
  import { cloneDeep } from 'lodash-es';
  import { Chart } from '@/components/Chart';
  // import reqFns from './config/api';
  import ChartOptions from './config/options';

  defineOptions({ inheritAttrs: false });
  const emit = defineEmits(['chartClick']);
  const props = defineProps({
    eType: {
      type: String,
      default: '',
    },
    aType: {
      type: String,
      default: '',
    },
    fun: {
      type: String,
      default: '',
    },
  });
  const element = ref(null);
  const eOptions = ref();

  const clickParams = e => {
    emit('chartClick', e);
  };

  onMounted(async () => {
    const defaultOption = ChartOptions[props.eType];
    // const data = await reqFns[props.fun](cloneDeep(defaultOption));
    // eOptions.value = data;
    // if ((props.eType === 'Pie' || props.eType === 'Cycle') && data.series.length) {
    //   let conf = {};
    //   eOptions.value['series'][0]['labelLayout'] = function (params) {
    //     let wChartWidth = (element.value && (element.value as HTMLElement).offsetWidth) || 100;
    //     // 左侧引导线、标签文字左对齐，右侧引导线、标签文字右对齐
    //     const isLeft = params.labelRect.x < wChartWidth / 2;
    //     const points = params.labelLinePoints;
    //     // Update the end point.
    //     if (points) {
    //       points[2][0] = isLeft ? params.labelRect.x : params.labelRect.x + params.labelRect.width;
    //     }

    //     let str = params.text;
    //     conf[str.substring(3, str.indexOf('}'))] = isLeft;

    //     return {
    //       // 更新引导线点
    //       labelLinePoints: points,
    //     };
    //   };
    // }
  });
</script>
<style lang="less" scoped>
  .chartCon {
    height: 100%;
  }
</style>

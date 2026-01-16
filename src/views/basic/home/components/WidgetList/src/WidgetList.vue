<template>
  <grid-layout
    :layout.sync="layout"
    :col-num="12"
    :row-height="layoutHeight"
    :is-draggable="draggable"
    :is-resizable="resizable"
    :responsive="responsive"
    :vertical-compact="true"
    :use-css-transforms="true">
    <grid-item v-for="item in layout" :static="item.static" :x="item.x" :y="item.y" :w="item.w" :h="item.h" :i="item.i" :key="item.i">
      <a-card :class="{ withNoTitle: !item.title }" class="w-card" :bordered="false" style="width: 100%; height: 100%">
        <!-- <template #title>
          <div class="flex items-center justify-between">
            <h3>{{ getCardTitle(item) }}</h3>
          </div>
        </template> -->
        <a-switch
          v-if="isEdit && item.type"
          v-model:checked="item.isShow"
          :checkedValue="1"
          :unCheckedValue="0"
          @change="handleChangeShowStatus($event, item)"></a-switch>
        <p v-if="item.title" class="box-title">{{ item.title }}</p>
        <div :style="item.title ? 'height: calc(100% - 42px)' : 'height: 100%'">
          <component style="height: 100%" v-bind="getBind(item)" :is="AnalysisCardComps[item.name]" @chartClick="chartClick">{{ item.name }}</component>
        </div>
      </a-card>
    </grid-item>
  </grid-layout>
</template>

<script lang="ts" setup>
  import { type PropType } from 'vue';
  import { WidgetProps } from './typing';
  import CommonPanel from './AnalysisCard/CommonPanel.vue';
  import FlexList from './AnalysisCard/FlexList.vue';
  import DataShareExchangePlatform from './AnalysisCard/DataShareExchangePlatform.vue';
  import WidgetChart from './AnalysisCard/WidgetChart.vue';
  import NumberCardDrag from '../../serviceArea/NumberCardDrag.vue';
  import QuickAccess from '../../serviceArea/QuickAccess.vue';
  import TaskOverview from '../../serviceArea/TaskOverview.vue';
  import TaskEfficiency from '../../serviceArea/TaskEfficiency.vue';
  import TaskMessage from '../../serviceArea/TaskMessage.vue';
  import OvertimeChart from '../../serviceArea/OvertimeChart.vue';
  import FinishChart from '../../serviceArea/FinishChart.vue';
  import EfficiencyIndicator from '../../serviceArea/EfficiencyIndicator.vue';
  import VisitSource from '../../VisitSource.vue';
  import VisitRadar from '../../VisitRadar.vue';
  import SalesProductPie from '../../SalesProductPie.vue';
  import { useBaseStore } from '@/store/modules/base';
  import { useRouter } from 'vue-router';
  // import { saveLayoutIsShow } from '@/api/biz/home';
  import { message } from 'ant-design-vue';

  const router = useRouter();
  const props = defineProps({
    layout: {
      type: Array as PropType<WidgetProps[]>,
      default: [],
    },
    draggable: {
      type: Boolean,
      default: false,
    },
    resizable: {
      type: Boolean,
      default: false,
    },
    responsive: {
      type: Boolean,
      default: false,
    },
    isEdit: {
      type: Boolean,
      default: false,
    },
    index: {
      type: Number,
      default: 0,
    },
    layoutHeight: {
      type: Number,
      default: 0,
    },
  });
  const emits = defineEmits(['updateIsShow']);
  const getBind = (item: WidgetProps) => {
    return {
      ...item.props,
      title: item.props!.title,
      isEdit: props.isEdit,
      path: item.path,
    };
  };
  const getCardTitle = (item: WidgetProps) => {
    return item.title?.replace(/[^\D]/g, '');
  };

  const AnalysisCardComps = {
    CommonPanel,
    FlexList,
    WidgetChart,
    NumberCardDrag,
    QuickAccess,
    TaskOverview,
    TaskEfficiency,
    TaskMessage,
    OvertimeChart,
    FinishChart,
    EfficiencyIndicator,
    DataShareExchangePlatform,
    VisitSource,
    VisitRadar,
    SalesProductPie,
  };

  const chartClick = item => {
    if (props.isEdit) return;
    if (!item.data) return;
    const { params, path } = item.data;
    if (!path) return;
    // useBaseStore().setDefaultSearch(params);
    router.push({ path });
  };

  // 组件显示状态
  const handleChangeShowStatus = (isShow: number, item: WidgetProps) => {
    // saveLayoutIsShow({ type: item.type!, isShow }).then(() => {
    //   message.success('保存成功');
    //   emits('updateIsShow', item.i, isShow);
    // });
  };
</script>

<style lang="less">
  .w-card {
    display: flex;
    flex-direction: column;
    position: relative;

    .ant-card-head {
      border-bottom: none;
      min-height: unset;
      padding-top: 16px;
      padding-bottom: 6px;
    }

    .box-title {
      padding: 10px;
    }

    .ant-switch {
      position: absolute;
      top: 10px;
      right: 10px;
    }

    .ant-card-body {
      padding: 0;
      flex: 1;
      overflow-y: auto;
    }

    .ant-card-head-title {
      position: relative;
      padding-left: 8px;
      font-family: 'Microsoft YaHei UI';
      font-weight: bold;
      font-size: 14px;
      color: #1c1c1c;
      line-height: 20px;
      text-align: left;
      font-style: normal;
      text-transform: none;

      &::before {
        position: absolute;
        content: '';
        left: 0;
        top: 6px;
        width: 3px;
        height: 9px;
        background: #4b85fa;
        border-radius: 5px;
      }
    }

    &.withNoTitle {
      .ant-card-body {
        height: 100%;
      }
    }
  }

  .vue-grid-layout {
    background: transparent;
  }

  .vue-grid-item:not(.vue-grid-placeholder) {
    background: transparent;
    border: none;
  }

  .vue-grid-item .resizing {
    opacity: 0.9;
  }

  .vue-grid-item .static {
    background: transparent;
  }

  .vue-grid-item .text {
    font-size: 24px;
    text-align: center;
    position: absolute;
    inset: 0;
    margin: auto;
    height: 100%;
    width: 100%;
  }

  .vue-grid-item .no-drag {
    height: 100%;
    width: 100%;
  }

  .vue-grid-item .minMax {
    font-size: 12px;
  }

  .vue-grid-item .add {
    cursor: pointer;
  }

  .vue-draggable-handle {
    position: absolute;
    width: 20px;
    height: 20px;
    top: 0;
    left: 0;
    background: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='10' height='10'><circle cx='5' cy='5' r='5' fill='#999999'/></svg>")
      no-repeat;
    background-position: bottom right;
    padding: 0 8px 8px 0;
    background-repeat: no-repeat;
    background-origin: content-box;
    box-sizing: border-box;
    cursor: pointer;
  }

  .layoutJSON {
    background: #ddd;
    border: 1px solid black;
    margin-top: 10px;
    padding: 10px;
  }

  .columns {
    columns: 120px;
  }
</style>

<template>
  <BasicPopup
    v-bind="$attrs"
    @register="registerPopup"
    :showFooter="true"
    :showHeader="false"
    :show-back-icon="false"
    :show-cancel-btn="false"
    :title="config.TitleName">
    <div class="p-10px" style="height: calc(100vh - 220px)">
      <a-tabs v-model:activeKey="activeKey" type="card">
        <a-tab-pane key="1" tab="内容适配配置"></a-tab-pane>
        <a-tab-pane key="2" tab="发布规则配置"></a-tab-pane>
        <a-tab-pane key="3" tab="工单联动配置"></a-tab-pane>
        <a-tab-pane key="4" tab="效果分析"></a-tab-pane>
        <a-tab-pane key="5" tab="监测中心"></a-tab-pane>
        <a-tab-pane key="6" tab="权限管理"></a-tab-pane>
      </a-tabs>
      <div class="contain">
        <ContentAdaptation v-show="activeKey == '1'" />
        <PublicationRules v-show="activeKey == '2'" />
        <OrderLinkage v-show="activeKey == '3'" />
        <EffectAnalysis v-show="activeKey == '4'" />
        <MonitoringCenter v-show="activeKey == '5'" />
      </div>
    </div>
    <template #footer>
      <div class="popup-footer flex justify-center">
        <a-button class="mr-10px" @click="closePopup">返回列表</a-button>
        <a-button class="mr-10px">重置</a-button>
        <a-button class="mr-10px">预览规则</a-button>
        <a-button>保存配置</a-button>
      </div>
    </template>
  </BasicPopup>
</template>
<script lang="ts" setup>
  import { reactive, toRefs, nextTick, ref, computed, UnwrapRef } from 'vue';
  import { BasicPopup, usePopupInner } from '@/components/Popup';
  import ContentAdaptation from './ContentAdaptation.vue';
  import PublicationRules from './PublicationRules.vue';
  import OrderLinkage from './OrderLinkage.vue';
  import EffectAnalysis from './EffectAnalysis.vue';
  import MonitoringCenter from './MonitoringCenter.vue';
  // import AuthorityManagement from './AuthorityManagement.vue';

  defineEmits(['register']);

  interface State {
    config: any;
  }
  const state = reactive<State>({
    config: {
      TitleName: '配置渠道',
    },
  });
  const { config } = toRefs(state);
  const activeKey = ref('1');
  const [registerPopup, { changeLoading, closePopup }] = usePopupInner(init);
  function init(data) {}
</script>
<style lang="less" scoped>
  @import '@/design/serviceArea/public.less';
  .contain {
    height: calc(100% - 37px);
    overflow-y: auto;
  }
</style>
<style lang="less">
  .service-box-title {
    p {
      font-size: 16px;
      margin-left: 10px;
    }
  }
</style>

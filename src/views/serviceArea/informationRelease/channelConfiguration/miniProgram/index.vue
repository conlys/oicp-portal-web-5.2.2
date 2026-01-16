<template>
  <BasicPopup
    v-bind="$attrs"
    @register="registerPopup"
    :showFooter="true"
    :showHeader="false"
    :show-back-icon="false"
    :show-cancel-btn="false"
    :title="config.TitleName">
    <div class="p-10px">
      <a-form
        :model="formState"
        :rules="rules"
        name="basic"
        ref="formRef"
        layout="vertical"
        :wrapperCol="{ style: { flex: 'auto' } }"
        autocomplete="off"
        :disabled="config.isPreview">
        <div class="base-info common-box radius-10">
          <li class="title flex mb-15px">
            <svg t="1768290094354" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="5228" width="20" height="20">
              <path
                d="M919.6 405.6l-57.2-8c-12.7-1.8-23-10.4-28-22.1-11.3-26.7-25.7-51.7-42.9-74.5-7.7-10.2-10-23.5-5.2-35.3l21.7-53.5c6.7-16.4 0.2-35.3-15.2-44.1L669.1 96.6c-15.4-8.9-34.9-5.1-45.8 8.9l-35.4 45.3c-7.9 10.2-20.7 14.9-33.5 13.3-14-1.8-28.3-2.8-42.8-2.8-14.5 0-28.8 1-42.8 2.8-12.8 1.6-25.6-3.1-33.5-13.3l-35.4-45.3c-10.9-14-30.4-17.8-45.8-8.9L230.4 168c-15.4 8.9-21.8 27.7-15.2 44.1l21.7 53.5c4.8 11.9 2.5 25.1-5.2 35.3-17.2 22.8-31.7 47.8-42.9 74.5-5 11.8-15.3 20.4-28 22.1l-57.2 8C86 408 72.9 423 72.9 440.8v142.9c0 17.7 13.1 32.7 30.6 35.2l57.2 8c12.7 1.8 23 10.4 28 22.1 11.3 26.7 25.7 51.7 42.9 74.5 7.7 10.2 10 23.5 5.2 35.3l-21.7 53.5c-6.7 16.4-0.2 35.3 15.2 44.1L354 927.8c15.4 8.9 34.9 5.1 45.8-8.9l35.4-45.3c7.9-10.2 20.7-14.9 33.5-13.3 14 1.8 28.3 2.8 42.8 2.8 14.5 0 28.8-1 42.8-2.8 12.8-1.6 25.6 3.1 33.5 13.3l35.4 45.3c10.9 14 30.4 17.8 45.8 8.9l123.7-71.4c15.4-8.9 21.8-27.7 15.2-44.1l-21.7-53.5c-4.8-11.8-2.5-25.1 5.2-35.3 17.2-22.8 31.7-47.8 42.9-74.5 5-11.8 15.3-20.4 28-22.1l57.2-8c17.6-2.5 30.6-17.5 30.6-35.2V440.8c0.2-17.8-12.9-32.8-30.5-35.2z m-408 245.5c-76.7 0-138.9-62.2-138.9-138.9s62.2-138.9 138.9-138.9 138.9 62.2 138.9 138.9-62.2 138.9-138.9 138.9z"
                fill="#2563eb"
                p-id="5229"></path>
            </svg>
            <p>基础配置</p>
          </li>
          <a-row :gutter="16">
            <a-col :xs="24" :lg="12" :xxl="8">
              <a-form-item label="渠道名称" name="f1" required>
                <a-input v-model:value="formState.f1" placeholder="请输入渠道名称" />
              </a-form-item>
            </a-col>
            <a-col :span="24">
              <a-form-item label="图片数量限制" name="f2" required>
                <a-checkbox-group v-model:value="formState.f2">
                  <a-checkbox v-for="item in contentOptions" :key="item.id" :value="item.id">{{ item.fullName }}</a-checkbox>
                </a-checkbox-group>
              </a-form-item>
            </a-col>
            <a-col :xs="24" :lg="12" :xxl="8">
              <a-form-item label="文本字数限制" name="f3" required>
                <a-input-number v-model:value="formState.f3" placeholder="请输入文本字数限制">
                  <template #addonAfter> 字 </template>
                </a-input-number>
              </a-form-item>
            </a-col>
            <a-col :xs="24" :lg="12" :xxl="8">
              <a-form-item label="图片数量限制" name="f4" required>
                <a-input-number v-model:value="formState.f4" placeholder="请输入图片数量限制">
                  <template #addonAfter> 张 </template>
                </a-input-number>
              </a-form-item>
            </a-col>
          </a-row>
        </div>
        <div class="base-info common-box radius-10 mt-15px">
          <li class="title flex mb-15px">
            <svg t="1768290806788" class="icon" viewBox="0 0 1088 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="8164" width="20" height="20">
              <path
                d="M428.608 561.024h102.4v265.472h-102.4zM620.608 655.488h102.4v171.008h-102.4zM236.608 242.432h102.4v584.064h-102.4zM812.608 461.76h102.4v364.736h-102.4z"
                fill="#2563eb"
                p-id="8165"></path>
              <path d="M156.032 96h-59.456v793.6a38.4 38.4 0 0 0 38.4 38.4h793.6v-59.456H156.032V96z" fill="#2563eb" p-id="8166"></path>
            </svg>
            <p>效果分析配置</p>
          </li>
          <a-row :gutter="16">
            <a-col :span="24">
              <a-form-item label="纬度统计" name="f5">
                <a-checkbox-group v-model:value="formState.f5">
                  <a-checkbox v-for="item in wdOptions" :key="item.id" :value="item.id">{{ item.fullName }}</a-checkbox>
                </a-checkbox-group>
              </a-form-item>
            </a-col>
            <a-col :xs="24" :lg="12" :xxl="8">
              <a-form-item label="报表生成周期" name="f6" required>
                <a-select v-model:value="formState.f6" placeholder="请选择报表生成周期">
                  <a-select-option v-for="item in dateOptions" :key="item.id" :value="item.id">{{ item.fullName }}</a-select-option>
                </a-select>
              </a-form-item>
            </a-col>
            <a-col :xs="24" :lg="12" :xxl="8">
              <a-form-item label="推送效果阈值（点击率）" name="f7" required>
                <a-input-number v-model:value="formState.f7" placeholder="请输入推送效果阈值">
                  <template #addonAfter> % </template>
                </a-input-number>
              </a-form-item>
            </a-col>
          </a-row>
        </div>
      </a-form>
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
  import { useMessage } from '@/hooks/web/useMessage';
  import { useI18n } from '@/hooks/web/useI18n';
  import { useUserStore } from '@/store/modules/user';
  import dayjs from 'dayjs';
  import { getDateTimeUnit } from '@/utils/jnpf';
  import { Form } from 'ant-design-vue';
  import { Rule } from 'ant-design-vue/es/form';
  const useForm = Form.useForm;

  interface State {
    formConf: any;
    config: any;
    loading: boolean;
    btnLoading: boolean;
    key: number;
  }
  // const options = computed(() => {
  //   const data = getLineChart({});
  //   return data;
  // });
  const options = ref();

  defineEmits(['register']);
  const { createMessage } = useMessage();
  const { t } = useI18n();
  const userStore = useUserStore();
  const [registerPopup, { changeLoading, closePopup }] = usePopupInner(init);
  const parserRef = ref<any>(null);
  const state = reactive<State>({
    formConf: {},
    config: {
      TitleName: '配置渠道',
    },
    loading: false,
    btnLoading: false,
    key: +new Date(),
  });
  const { formConf, key, loading, config, btnLoading } = toRefs(state);
  interface FormState {
    id: string | undefined;
    f1: string;
    f2: any;
    f3: any;
    f4: any;
    f5: any;
    f6: any;
    f7: any;
  }
  const formRef = ref();
  const formState: UnwrapRef<FormState> = reactive({
    id: undefined,
    f1: 'FWTB000001', // 图表编号
    f2: [], // 图表类型
    f3: undefined, // 图表样式
    f4: undefined, // 指标类型
    f5: undefined, // 指标名称
    f6: undefined, // 报表生成周期
    f7: undefined, // 推送效果阈值（点击率）
  });
  const rules: Record<string, Rule[]> = {
    f1: [{ required: true, message: '请输入图表编号', trigger: 'change' }],
    f2: [{ required: true, message: '请选择图表类型', trigger: 'change' }],
    f3: [{ required: true, message: '请选择图表样式', trigger: 'change' }],
    f4: [{ required: true, message: '请选择指标类型', trigger: 'change' }],
    f5: [{ required: true, message: '请选择指标名称', trigger: 'change' }],
  };
  const chartId = ref(new Date().getTime());
  /* 图表类型 */
  const chartConfig = ref({
    type: 'bar',
    data: [],
    xLabel: [],
  });
  const chartTypes = ref([
    { id: 'bar', fullName: '柱状图' },
    { id: 'line', fullName: '折线图' },
    { id: 'pie', fullName: '饼状图' },
  ]);
  /* 支持内容类型 */
  const contentOptions = ref([
    { id: 1, fullName: '空闲车位' },
    { id: 2, fullName: '商业优惠' },
    { id: 3, fullName: '路网拥堵' },
    { id: 4, fullName: '天气预报' },
    { id: 5, fullName: '活动通知' },
  ]);
  /* 纬度统计 */
  const wdOptions = ref([
    { id: 1, fullName: '调取量' },
    { id: 2, fullName: '点击量' },
    { id: 3, fullName: '转化率' },
  ]);
  /* 报表生成周期 */
  const dateOptions = ref([
    { id: 1, fullName: '日' },
    { id: 2, fullName: '周' },
    { id: 3, fullName: '月' },
  ]);
  const getOkText = computed(() => {
    const text = state.formConf.confirmButtonTextI18nCode
      ? t(state.formConf.confirmButtonTextI18nCode, state.formConf.confirmButtonText)
      : state.formConf.confirmButtonText;
    return text || t('common.okText');
  });
  function fillFormData(form, data) {
    const userInfo = userStore.getUserInfo;
    const currDate = new Date();
    const loop = list => {
      for (let i = 0; i < list.length; i++) {
        let item = list[i];
        if (item.__config__ && item.__config__.children && Array.isArray(item.__config__.children)) {
          loop(item.__config__.children);
        }
      }
    };
    form.fields ? loop(form.fields) : undefined;
    form.formData = data;
  }
  /* 初始化 */
  function init(data) {
    changeLoading(true);
    state.loading = true;
    // state.config = data;
    state.formConf = data.formData ? JSON.parse(data.formData) : {};
    fillFormData(state.formConf, {});
    nextTick(() => {
      changeLoading(false);
      state.loading = false;
      state.key = +new Date();
    });
  }
  /* 提交 */
  function submitForm(data, callback) {
    formRef.value
      .validate()
      .then(() => {
        console.log(formState);
      })
      .catch(err => {
        console.log('error', err);
      });
    // if (!data) return;
    // state.btnLoading = true;
    // const dataForm = { data: JSON.stringify(data) };
    // createModel(state.config.modelId, dataForm)
    //   .then(res => {
    //     createMessage.success(res.msg);
    //     if (callback && typeof callback === 'function') callback();
    //     state.btnLoading = false;
    //     handleReset();
    //   })
    //   .catch(() => {
    //     state.btnLoading = false;
    //   });
  }
  /* 重置 */
  function handleReset() {
    fillFormData(state.formConf, {});
    nextTick(() => {
      handleReset();
    });
  }
  /* 返回列表 */
  function handleBack() {
    closePopup();
  }
</script>
<style lang="less" scoped>
  @import '@/design/serviceArea/public.less';
  //   .chart-box {
  //     width: calc(100% - 100px);
  //     height: 500px;
  //     border: 1px solid #f0f0f0;
  //     border-radius: 8px;
  //   }
  .title {
    font-size: 16px;
    font-weight: bold;
    p {
      margin-left: 5px;
    }
  }
  .top-title {
    padding: 20px 15px;
    p:nth-child(1) {
      font-size: 24px;
    }
    p:nth-child(2) {
      font-size: 16px;
      font-weight: 300;
    }
  }
  .common-box {
    border: 1px solid #f0f0f0;
    padding: 15px 10px 5px;
  }
  .popup-footer {
  }
</style>

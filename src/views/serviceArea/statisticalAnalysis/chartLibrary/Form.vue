<template>
  <BasicPopup v-bind="$attrs" @register="registerPopup" :show-back-icon="false" :show-cancel-btn="false" :title="config.fullName">
    <template #insertToolbar>
      <a-button type="primary" @click="submitForm" :loading="btnLoading">{{ getOkText }}</a-button>
      <a-button type="warning" class="ml-10px" @click="handleReset">{{ t('common.resetText') }}</a-button>
      <a-button type="warning" class="ml-10px" @click="handleBack">返回列表</a-button>
    </template>
    <div class="p-10px" :style="{ margin: '0 auto', width: formConf.fullScreenWidth || '100%' }">
      <a-form
        :model="formState"
        :rules="rules"
        name="basic"
        ref="formRef"
        :labelCol="{ style: { width: '100px' } }"
        :wrapperCol="{ style: { flex: 'auto' } }"
        autocomplete="off"
        :disabled="config.isPreview">
        <a-row :gutter="16">
          <a-col :span="8">
            <a-form-item label="图表编号" name="f1" extra="编码规则：FWTB+6位数字，系统自动生成且不可重复" required>
              <a-input v-model:value="formState.f1" />
            </a-form-item>
          </a-col>
          <a-col :span="8">
            <a-form-item label="图表类型" name="f2" required>
              <a-select v-model:value="formState.f2" placeholder="请选择图表类型" @change="chartChange">
                <a-select-option v-for="item in chartTypes" :key="item.id" :value="item.id">{{ item.fullName }}</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
          <a-col :span="8">
            <a-form-item label="图表样式" name="f3" required>
              <a-select v-model:value="formState.f3" placeholder="请选择图表样式">
                <a-select-option value="shanghai">样式一</a-select-option>
                <a-select-option value="beijing">样式二</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
          <a-col :span="8">
            <a-form-item label="指标类型" name="f4" required>
              <a-select v-model:value="formState.f4" placeholder="请选择指标类型">
                <a-select-option value="shanghai">类型一</a-select-option>
                <a-select-option value="beijing">类型二</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
          <a-col :span="8">
            <a-form-item label="指标名称" name="f5" required>
              <a-select v-model:value="formState.f5" placeholder="请选择指标名称">
                <a-select-option value="shanghai">样式一</a-select-option>
                <a-select-option value="beijing">样式二</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item label="图表示例">
              <div class="chart-box p-10px" v-if="options">
                <Chart :key="chartId" :options="options" class="mt-10px" height="100%" style="height: 100%" />
              </div>
            </a-form-item>
          </a-col>
        </a-row>
      </a-form>
    </div>
  </BasicPopup>
</template>
<script lang="ts" setup>
  import { createModel } from '@/api/onlineDev/visualDev';
  import { reactive, toRefs, nextTick, ref, unref, computed, UnwrapRef } from 'vue';
  import { createAsyncComponent } from '@/utils/factory/createAsyncComponent';
  import { BasicPopup, usePopupInner } from '@/components/Popup';
  import { useMessage } from '@/hooks/web/useMessage';
  import { useI18n } from '@/hooks/web/useI18n';
  import { useUserStore } from '@/store/modules/user';
  import dayjs from 'dayjs';
  import { getDateTimeUnit } from '@/utils/jnpf';
  import { Form } from 'ant-design-vue';
  import { Chart } from '@/components/Chart';
  import { getLineChart, getPieChart } from './utils/chart';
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
    config: {},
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
  }
  const formRef = ref();
  const formState: UnwrapRef<FormState> = reactive({
    id: undefined,
    f1: 'FWTB000001', // 图表编号
    f2: undefined, // 图表类型
    f3: undefined, // 图表样式
    f4: undefined, // 指标类型
    f5: undefined, // 指标名称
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
  /* 图表样式 */
  /* 指标类型 */
  /* 指标名称 */
  function chartChange(e) {
    console.log(getLineChart(chartConfig.value));
    chartConfig.value.type = e;
    if (e == 'pie') {
      options.value = getPieChart(chartConfig.value);
    } else {
      options.value = getLineChart(chartConfig.value);
    }
  }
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
        if (item.__vModel__) {
          if (item.__config__.defaultCurrent) {
            if (item.__config__.jnpfKey === 'datePicker') {
              item.__config__.defaultValue = dayjs(currDate).startOf(getDateTimeUnit(item.format)).valueOf();
            }
            if (item.__config__.jnpfKey === 'timePicker') {
              item.__config__.defaultValue = dayjs(currDate).format(item.format || 'HH:mm:ss');
            }
            if (item.__config__.jnpfKey === 'organizeSelect' && userInfo.organizeIdList?.length) {
              item.__config__.defaultValue = item.multiple ? [userInfo.organizeIdList] : userInfo.organizeIdList;
            }
            if (item.__config__.jnpfKey === 'depSelect' && userInfo.departmentId) {
              item.__config__.defaultValue = item.multiple ? [userInfo.departmentId] : userInfo.departmentId;
            }
            if (item.__config__.jnpfKey === 'userSelect' && userInfo.userId) {
              item.__config__.defaultValue = item.multiple ? [userInfo.userId] : userInfo.userId;
            }
            if (item.__config__.jnpfKey === 'usersSelect' && userInfo.userId) {
              item.__config__.defaultValue = item.multiple ? [userInfo.userId + '--user'] : userInfo.userId + '--user';
            }
            if (item.__config__.jnpfKey === 'posSelect' && userInfo.positionIds?.length) {
              item.__config__.defaultValue = item.multiple ? userInfo.positionIds.map(o => o.id) : userInfo.positionIds[0].id;
            }
            if (item.__config__.jnpfKey === 'roleSelect' && userInfo.roleIds?.length) {
              item.__config__.defaultValue = item.multiple ? userInfo.roleIds : userInfo.roleIds[0];
            }
            if (item.__config__.jnpfKey === 'groupSelect' && userInfo.groupIds?.length) {
              item.__config__.defaultValue = item.multiple ? userInfo.groupIds : userInfo.groupIds[0];
            }
            if (item.__config__.jnpfKey === 'sign' && userInfo.signImg) {
              item.__config__.defaultValue = userInfo.signImg;
            }
          }
        }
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
    state.config = data;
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
  .chart-box {
    width: calc(100% - 100px);
    height: 500px;
    border: 1px solid #f0f0f0;
    border-radius: 8px;
  }
</style>

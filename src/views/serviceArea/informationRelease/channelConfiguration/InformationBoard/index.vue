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
        <a-tab-pane key="1" tab="内容类型配置"></a-tab-pane>
        <a-tab-pane key="2" tab="设备控制"></a-tab-pane>
        <a-tab-pane key="3" tab="状态监测"></a-tab-pane>
      </a-tabs>
      <a-form
        :model="formState"
        :rules="rules"
        name="basic"
        ref="formRef"
        layout="vertical"
        :wrapperCol="{ style: { flex: 'auto' } }"
        style="height: calc(100% - 37px); overflow-y: auto"
        autocomplete="off"
        :disabled="config.isPreview">
        <template v-if="activeKey == '1'">
          <div class="base-info common-box radius-10">
            <li class="title flex mb-15px">
              <svg t="1768290094354" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="5228" width="20" height="20">
                <path
                  d="M919.6 405.6l-57.2-8c-12.7-1.8-23-10.4-28-22.1-11.3-26.7-25.7-51.7-42.9-74.5-7.7-10.2-10-23.5-5.2-35.3l21.7-53.5c6.7-16.4 0.2-35.3-15.2-44.1L669.1 96.6c-15.4-8.9-34.9-5.1-45.8 8.9l-35.4 45.3c-7.9 10.2-20.7 14.9-33.5 13.3-14-1.8-28.3-2.8-42.8-2.8-14.5 0-28.8 1-42.8 2.8-12.8 1.6-25.6-3.1-33.5-13.3l-35.4-45.3c-10.9-14-30.4-17.8-45.8-8.9L230.4 168c-15.4 8.9-21.8 27.7-15.2 44.1l21.7 53.5c4.8 11.9 2.5 25.1-5.2 35.3-17.2 22.8-31.7 47.8-42.9 74.5-5 11.8-15.3 20.4-28 22.1l-57.2 8C86 408 72.9 423 72.9 440.8v142.9c0 17.7 13.1 32.7 30.6 35.2l57.2 8c12.7 1.8 23 10.4 28 22.1 11.3 26.7 25.7 51.7 42.9 74.5 7.7 10.2 10 23.5 5.2 35.3l-21.7 53.5c-6.7 16.4-0.2 35.3 15.2 44.1L354 927.8c15.4 8.9 34.9 5.1 45.8-8.9l35.4-45.3c7.9-10.2 20.7-14.9 33.5-13.3 14 1.8 28.3 2.8 42.8 2.8 14.5 0 28.8-1 42.8-2.8 12.8-1.6 25.6 3.1 33.5 13.3l35.4 45.3c10.9 14 30.4 17.8 45.8 8.9l123.7-71.4c15.4-8.9 21.8-27.7 15.2-44.1l-21.7-53.5c-4.8-11.8-2.5-25.1 5.2-35.3 17.2-22.8 31.7-47.8 42.9-74.5 5-11.8 15.3-20.4 28-22.1l57.2-8c17.6-2.5 30.6-17.5 30.6-35.2V440.8c0.2-17.8-12.9-32.8-30.5-35.2z m-408 245.5c-76.7 0-138.9-62.2-138.9-138.9s62.2-138.9 138.9-138.9 138.9 62.2 138.9 138.9-62.2 138.9-138.9 138.9z"
                  fill="#2563eb"
                  p-id="5229"></path>
              </svg>
              <p>内容分类配置</p>
            </li>
            <a-row :gutter="16">
              <a-col :span="24">
                <a-form-item label="支持发布的内容类型" name="f1" required>
                  <a-checkbox-group v-model:value="formState.f1">
                    <a-checkbox v-for="item in contentOptions" :key="item.id" :value="item.id">{{ item.fullName }}</a-checkbox>
                  </a-checkbox-group>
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
              <p>显示参数配置</p>
            </li>
            <a-row :gutter="16">
              <a-col :xs="24" :lg="8" :xxl="6">
                <a-form-item label="滚动频率" name="f2">
                  <a-input-number v-model:value="formState.f3" placeholder="请输入滚动频率">
                    <template #addonAfter> 秒/条 </template>
                  </a-input-number>
                </a-form-item>
              </a-col>
              <a-col :xs="24" :lg="8" :xxl="6">
                <a-form-item label="显示时长" name="f3" required>
                  <a-input-number v-model:value="formState.f3" placeholder="请输入显示时长">
                    <template #addonAfter> 秒/条 </template>
                  </a-input-number>
                </a-form-item>
              </a-col>
              <a-col :xs="24" :lg="8" :xxl="6">
                <a-form-item label="字体大小" name="f4" required>
                  <a-input-number v-model:value="formState.f4" placeholder="请输入字体大小">
                    <template #addonAfter> px </template>
                  </a-input-number>
                </a-form-item>
              </a-col>
              <a-col :xs="24" :lg="8" :xxl="6">
                <a-form-item label="显示颜色" name="f5" required>
                  <JnpfColorPicker v-model:value="formState.f5" :allowClear="false" class="custom-item_picker">
                    <template #addonAfter>
                      <p class="default-color">默认红色</p>
                    </template>
                  </JnpfColorPicker>
                </a-form-item>
              </a-col>
              <a-col :xs="24" :lg="8" :xxl="6">
                <a-form-item label="文本对齐方式" name="f6" required>
                  <a-select v-model:value="formState.f6" placeholder="请选择文本对齐方式">
                    <a-select-option v-for="item in alignOptions" :key="item.id" :value="item.id">{{ item.fullName }}</a-select-option>
                  </a-select>
                </a-form-item>
              </a-col>
              <a-col :xs="24" :lg="8" :xxl="6">
                <a-form-item label="内容刷新间隔" name="f7" required extra="默认10分钟刷新一次内容">
                  <a-input-number v-model:value="formState.f7" placeholder="请输入内容刷新间隔">
                    <template #addonAfter> 秒 </template>
                  </a-input-number>
                </a-form-item>
              </a-col>
            </a-row>
          </div>
        </template>
        <template v-if="activeKey == '2'">
          <div class="base-info common-box radius-10">
            <a-row :gutter="16">
              <a-col :xs="24" :lg="6" :xxl="6">
                <a-form-item label="所属区域" name="f8" required>
                  <a-select v-model:value="formState.f8" placeholder="请选择所属区域">
                    <a-select-option v-for="item in areaOptions" :key="item.id" :value="item.id">{{ item.fullName }}</a-select-option>
                  </a-select>
                </a-form-item>
              </a-col>
              <a-col :xs="24" :lg="6" :xxl="6">
                <a-form-item label="设备编号" name="f9">
                  <a-input v-model:value="formState.f9" placeholder="请输入设备编号" />
                </a-form-item>
              </a-col>
              <a-col :xs="24" :lg="6" :xxl="6">
                <a-form-item label="">
                  <a-button type="primary" class="harf-btn mr-10px" style="margin-top: 28px">
                    <template #icon>
                      <SearchOutlined />
                    </template>
                    查询
                  </a-button>
                  <a-button class="harf-btn" style="margin-top: 28px">
                    <template #icon>
                      <SyncOutlined />
                    </template>
                    重置
                  </a-button>
                </a-form-item>
              </a-col>
            </a-row>
          </div>
          <div class="base-info common-box radius-10 mt-15px mb-15px">
            <li class="title flex mb-15px">
              <p>批量操作</p>
            </li>
            <a-row :gutter="16">
              <a-col :span="6">
                <a-form-item label="批量控制开关">
                  <a-button type="primary" style="background-color: #198754" class="harf-btn mr-10px">
                    <template #icon>
                      <PoweroffOutlined />
                    </template>
                    开启
                  </a-button>
                  <a-button type="primary" danger class="harf-btn">
                    <template #icon>
                      <PoweroffOutlined />
                    </template>
                    关闭
                  </a-button>
                </a-form-item>
              </a-col>
              <a-col :span="6">
                <a-form-item label="批量亮度调节" name="f10">
                  <a-input-number v-model:value="formState.f10" placeholder="请输入显示时长">
                    <template #addonAfter> % </template>
                  </a-input-number>
                </a-form-item>
              </a-col>
              <a-col :span="12">
                <a-form-item label="自动亮度配置" name="f11">
                  <div class="flex-col">
                    <ul v-for="(item, index) in formState.f11" class="flex justify-between mb-5px">
                      <TimePicker v-model:value="item.d1" format="HH:mm" placeholder="请选择" />
                      <p class="mr-5px ml-5px">-</p>
                      <TimePicker v-model:value="item.d2" format="HH:mm" placeholder="请选择" class="mr-10px" />
                      <a-input-number v-model:value="item.d3" placeholder="请输入显示时长" style="width: 300px !important">
                        <template #addonAfter> % </template>
                      </a-input-number>
                    </ul>
                    <a-button type="primary" ghost style="width: calc(50% - 65px)">
                      <template #icon>
                        <SaveOutlined />
                      </template>
                      保存自动亮度规则
                    </a-button>
                  </div>
                </a-form-item>
              </a-col>
              <a-col :span="12">
                <a-button type="primary" style="margin-bottom: 15px">执行批量操作</a-button>
              </a-col>
            </a-row>
          </div>
          <BasicTable @register="registerTable" :data-source="dataList">
            <template #bodyCell="{ column, record }">
              <template v-if="column.key === 'A3'">
                <template v-if="record.A3 == '1'">
                  <a-tag :bordered="false" color="success">开启</a-tag>
                </template>
                <template v-else>
                  <a-tag :bordered="false" color="error">关闭</a-tag>
                </template>
              </template>
              <template v-if="column.key === 'A5'">
                <template v-if="record.A5 == '1'">
                  <a-tag :bordered="false" color="success">在线</a-tag>
                </template>
                <template v-else>
                  <a-tag :bordered="false" color="error">离线</a-tag>
                </template>
              </template>
              <template v-if="column.key === 'A6'"> {{ record.A6 }}% </template>
              <template v-if="column.key === 'action'">
                <!-- <TableAction :actions="getTableActions(record)" /> -->
                <a-button type="primary" success ghost size="small" class="mr-5px">开启</a-button>
                <a-button type="primary" danger ghost size="small" class="mr-5px">关闭</a-button>
                <a-button type="primary" ghost size="small" class="mr-5px">调亮度</a-button>
              </template>
            </template>
          </BasicTable>
        </template>
        <template v-if="activeKey == '3'">
          <conditionMonitoring />
        </template>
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
  import { JnpfColorPicker } from '@/components/Jnpf';
  import conditionMonitoring from '../components/conditionMonitoring.vue';
  import { useMessage } from '@/hooks/web/useMessage';
  import { useI18n } from '@/hooks/web/useI18n';
  import { useUserStore } from '@/store/modules/user';
  import dayjs from 'dayjs';
  import { getDateTimeUnit } from '@/utils/jnpf';
  import { Form, TimePicker } from 'ant-design-vue';
  import { SyncOutlined, SearchOutlined, PoweroffOutlined, SaveOutlined } from '@ant-design/icons-vue';
  import { Rule } from 'ant-design-vue/es/form';
  import { BasicTable, useTable, TableAction, BasicColumn, ActionItem } from '@/components/Table';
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
    f1: any;
    f2: any;
    f3: any;
    f4: any;
    f5: any;
    f6: any;
    f7: any;
    f8: any;
    f9: any;
    f10: any;
    f11: any;
  }
  const formRef = ref();
  const formState: UnwrapRef<FormState> = reactive({
    id: undefined,
    f1: [], // 支持发布的内容类型
    f2: undefined, // 滚动频率
    f3: undefined, // 显示时长
    f4: undefined, // 字体大小
    f5: '#FF3C00', // 显示颜色
    f6: 1, // 文本对齐方式
    f7: undefined, // 推送效果阈值（点击率）
    f8: '', // 所属区域
    f9: undefined, // 设备编号
    f10: 80, // 批量亮度调节
    f11: [
      { d1: dayjs('06:00', 'HH:mm'), d2: dayjs('18:00', 'HH:mm'), d3: 30 },
      { d1: dayjs('18:00', 'HH:mm'), d2: dayjs('06:00', 'HH:mm'), d3: 80 },
    ], //自动亮度配置
  });
  const rules: Record<string, Rule[]> = {
    f1: [{ required: true, message: '请输入图表编号', trigger: 'change' }],
    f2: [{ required: true, message: '请选择图表类型', trigger: 'change' }],
    f3: [{ required: true, message: '请选择图表样式', trigger: 'change' }],
    f4: [{ required: true, message: '请选择指标类型', trigger: 'change' }],
    f5: [{ required: true, message: '请选择指标名称', trigger: 'change' }],
  };
  const activeKey = ref('1'); //类型
  /* 支持内容类型 */
  const contentOptions = ref([
    { id: 1, fullName: '空闲车位' },
    { id: 2, fullName: '商业优惠' },
    { id: 3, fullName: '路网拥堵' },
    { id: 4, fullName: '天气预报' },
    { id: 5, fullName: '活动通知' },
  ]);
  /* 文本对齐方式 */
  const alignOptions = ref([
    { id: 1, fullName: '居中' },
    { id: 2, fullName: '左对齐' },
    { id: 3, fullName: '右对齐' },
  ]);
  // 所属区域
  const areaOptions = ref([
    { id: '', fullName: '全部区域' },
    { id: '1', fullName: '区域1' },
    { id: '2', fullName: '区域2' },
    { id: '3', fullName: '区域3' },
  ]);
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
  /* 设备控制 表格 */
  const stateOptions = { '1': '开启', '2': '关闭' };
  const onLoneOptions = { '1': '在线', '2': '离线' };
  const columns: BasicColumn[] = [
    { title: '设备编号', dataIndex: 'A1', width: 150 },
    { title: '所属区域', dataIndex: 'A2', ellipsis: true },
    { title: '开关状态', dataIndex: 'A3', width: 100 },
    { title: '当前亮度', dataIndex: 'A4', width: 100 },
    { title: '自动亮度配置', dataIndex: 'A6', ellipsis: true },
    { title: '在线状态', dataIndex: 'A5', width: 100 },
  ];
  const dataList = [{ A1: 'IB001', A2: '绕城高速-东段', A3: '1', A4: '80', A5: '2', A6: '06:00-18:00(80%)、18:00-06:00(30%)' }];
  const [registerTable, { reload, getForm }] = useTable({
    // api: getPrintDevList,
    columns,
    bordered: true,
    showTableSetting: false,
    useSearchForm: false,
    pagination: false,
    actionColumn: {
      width: 200,
      title: '操作',
      dataIndex: 'action',
    },
  });
  function getTableActions(record): ActionItem[] {
    return [
      {
        label: '开启',
        // onClick: addOrUpdateHandle.bind(null, record.id, false),
      },
      {
        label: '关闭',
        // onClick: addOrUpdateHandle.bind(null, record.id, true),
      },
      {
        label: '调亮度',
        // onClick: addOrUpdateHandle.bind(null, record.id, true),
      },
    ];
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
  .common-box {
    border: 1px solid #f0f0f0;
    padding: 15px 10px 5px;
  }
  .default-color {
    padding: 0 15px;
    color: #000;
    height: calc(100% + 8px);
    position: relative;
    width: max-content;
    line-height: 32px;
    top: -4px;
    bottom: -4px;
    right: -4px;
    font-size: 12px;
    background-color: #fbfbfb;
    border-left: 1px solid #d9d9d9;
  }
  .harf-btn {
    width: calc(50% - 16px);
  }
</style>

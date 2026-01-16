<template>
  <a-form :model="formState" :rules="rules" name="basic" ref="formRef" layout="vertical" :wrapperCol="{ style: { flex: 'auto' } }" autocomplete="off">
    <div class="common-box radius-10 border-e6 p-15px">
      <li class="service-box-title flex mb-15px">
        <svg t="1768290094354" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="5228" width="20" height="20">
          <path
            d="M919.6 405.6l-57.2-8c-12.7-1.8-23-10.4-28-22.1-11.3-26.7-25.7-51.7-42.9-74.5-7.7-10.2-10-23.5-5.2-35.3l21.7-53.5c6.7-16.4 0.2-35.3-15.2-44.1L669.1 96.6c-15.4-8.9-34.9-5.1-45.8 8.9l-35.4 45.3c-7.9 10.2-20.7 14.9-33.5 13.3-14-1.8-28.3-2.8-42.8-2.8-14.5 0-28.8 1-42.8 2.8-12.8 1.6-25.6-3.1-33.5-13.3l-35.4-45.3c-10.9-14-30.4-17.8-45.8-8.9L230.4 168c-15.4 8.9-21.8 27.7-15.2 44.1l21.7 53.5c4.8 11.9 2.5 25.1-5.2 35.3-17.2 22.8-31.7 47.8-42.9 74.5-5 11.8-15.3 20.4-28 22.1l-57.2 8C86 408 72.9 423 72.9 440.8v142.9c0 17.7 13.1 32.7 30.6 35.2l57.2 8c12.7 1.8 23 10.4 28 22.1 11.3 26.7 25.7 51.7 42.9 74.5 7.7 10.2 10 23.5 5.2 35.3l-21.7 53.5c-6.7 16.4-0.2 35.3 15.2 44.1L354 927.8c15.4 8.9 34.9 5.1 45.8-8.9l35.4-45.3c7.9-10.2 20.7-14.9 33.5-13.3 14 1.8 28.3 2.8 42.8 2.8 14.5 0 28.8-1 42.8-2.8 12.8-1.6 25.6 3.1 33.5 13.3l35.4 45.3c10.9 14 30.4 17.8 45.8 8.9l123.7-71.4c15.4-8.9 21.8-27.7 15.2-44.1l-21.7-53.5c-4.8-11.8-2.5-25.1 5.2-35.3 17.2-22.8 31.7-47.8 42.9-74.5 5-11.8 15.3-20.4 28-22.1l57.2-8c17.6-2.5 30.6-17.5 30.6-35.2V440.8c0.2-17.8-12.9-32.8-30.5-35.2z m-408 245.5c-76.7 0-138.9-62.2-138.9-138.9s62.2-138.9 138.9-138.9 138.9 62.2 138.9 138.9-62.2 138.9-138.9 138.9z"
            fill="#2563eb"
            p-id="5229"></path>
        </svg>
        <p>基础信息配置</p>
      </li>
      <a-row :gutter="16">
        <a-col :xs="24" :lg="8" :xxl="6">
          <a-form-item label="服务台类型" name="f1" required>
            <a-radio-group v-model:value="formState.f1">
              <a-radio v-for="item in serviceCounterOptions" :key="item.id" :value="item.id">{{ item.fullName }}</a-radio>
            </a-radio-group>
          </a-form-item>
        </a-col>
        <a-col :xs="24" :lg="8" :xxl="6">
          <a-form-item label="内容名称" name="f2" required>
            <a-input v-model:value="formState.f2" placeholder="请输入内容名称" />
          </a-form-item>
        </a-col>
        <a-col :xs="24" :lg="8" :xxl="6">
          <a-form-item label="内容类型" name="f3" required>
            <a-select v-model:value="formState.f3" placeholder="请选择内容类型">
              <a-select-option v-for="item in contentTypeOptions" :key="item.id" :value="item.id">{{ item.fullName }}</a-select-option>
            </a-select>
          </a-form-item>
        </a-col>
      </a-row>
    </div>
    <div class="common-box radius-10 border-e6 p-15px mt-10px mb-10px">
      <li class="service-box-title flex mb-15px">
        <svg t="1768290094354" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="5228" width="20" height="20">
          <path
            d="M919.6 405.6l-57.2-8c-12.7-1.8-23-10.4-28-22.1-11.3-26.7-25.7-51.7-42.9-74.5-7.7-10.2-10-23.5-5.2-35.3l21.7-53.5c6.7-16.4 0.2-35.3-15.2-44.1L669.1 96.6c-15.4-8.9-34.9-5.1-45.8 8.9l-35.4 45.3c-7.9 10.2-20.7 14.9-33.5 13.3-14-1.8-28.3-2.8-42.8-2.8-14.5 0-28.8 1-42.8 2.8-12.8 1.6-25.6-3.1-33.5-13.3l-35.4-45.3c-10.9-14-30.4-17.8-45.8-8.9L230.4 168c-15.4 8.9-21.8 27.7-15.2 44.1l21.7 53.5c4.8 11.9 2.5 25.1-5.2 35.3-17.2 22.8-31.7 47.8-42.9 74.5-5 11.8-15.3 20.4-28 22.1l-57.2 8C86 408 72.9 423 72.9 440.8v142.9c0 17.7 13.1 32.7 30.6 35.2l57.2 8c12.7 1.8 23 10.4 28 22.1 11.3 26.7 25.7 51.7 42.9 74.5 7.7 10.2 10 23.5 5.2 35.3l-21.7 53.5c-6.7 16.4-0.2 35.3 15.2 44.1L354 927.8c15.4 8.9 34.9 5.1 45.8-8.9l35.4-45.3c7.9-10.2 20.7-14.9 33.5-13.3 14 1.8 28.3 2.8 42.8 2.8 14.5 0 28.8-1 42.8-2.8 12.8-1.6 25.6 3.1 33.5 13.3l35.4 45.3c10.9 14 30.4 17.8 45.8 8.9l123.7-71.4c15.4-8.9 21.8-27.7 15.2-44.1l-21.7-53.5c-4.8-11.8-2.5-25.1 5.2-35.3 17.2-22.8 31.7-47.8 42.9-74.5 5-11.8 15.3-20.4 28-22.1l57.2-8c17.6-2.5 30.6-17.5 30.6-35.2V440.8c0.2-17.8-12.9-32.8-30.5-35.2z m-408 245.5c-76.7 0-138.9-62.2-138.9-138.9s62.2-138.9 138.9-138.9 138.9 62.2 138.9 138.9-62.2 138.9-138.9 138.9z"
            fill="#2563eb"
            p-id="5229"></path>
        </svg>
        <p>人工坐席话术配置</p>
      </li>
      <a-row :gutter="16">
        <a-col :span="24">
          <a-form-item label="坐席话术内容" name="f4" required :extra="`当前字数：${formState.f4.length} / 200字（建议简洁口语化，便于坐席快速播报）`">
            <a-textarea
              v-model:value="formState.f4"
              type="textarea"
              :rows="4"
              :maxlength="200"
              placeholder="XX服务区当前空余车位85个，车位充足，您可放心前往。服务区内提供餐饮、加油、卫生间等一站式服务，如有其他问题可随时咨询。" />
          </a-form-item>
        </a-col>
        <a-col :xs="24" :lg="8" :xxl="6">
          <!-- <a-form-item label="关联关键词" name="f5" required extra="最多添加3个关键词，便于坐席快速检索">
            <a-input v-model:value="formState.f5" v-show="false" />
            <a-input-group compact>
              <a-input v-model:value="keyword" placeholder="请输入关联关键词" style="width: calc(100% - 100px)" />
              <a-button type="primary" @click="addKey">添加</a-button>
            </a-input-group>

            <li class="tags flex mt-10px">
              <a-tag
                :bordered="false"
                closable
                color="processing"
                v-for="(item, index) in formState.f5.split(',')"
                :key="index"
                @close="deleteKey"
                class="mr-5px"
                >{{ item }}</a-tag
              >
            </li>
          </a-form-item> -->
        </a-col>
        <a-col :xs="24" :lg="8" :xxl="6">
          <a-form-item label="话术优先级" name="f6">
            <a-select v-model:value="formState.f6" placeholder="请选择话术优先级">
              <a-select-option v-for="item in priorityOptions" :key="item.id" :value="item.id">{{ item.fullName }}</a-select-option>
            </a-select>
          </a-form-item>
        </a-col>
      </a-row>
    </div>
    <div class="common-box radius-10 border-e6 p-15px">
      <li class="service-box-title flex mb-15px">
        <svg t="1768290094354" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="5228" width="20" height="20">
          <path
            d="M919.6 405.6l-57.2-8c-12.7-1.8-23-10.4-28-22.1-11.3-26.7-25.7-51.7-42.9-74.5-7.7-10.2-10-23.5-5.2-35.3l21.7-53.5c6.7-16.4 0.2-35.3-15.2-44.1L669.1 96.6c-15.4-8.9-34.9-5.1-45.8 8.9l-35.4 45.3c-7.9 10.2-20.7 14.9-33.5 13.3-14-1.8-28.3-2.8-42.8-2.8-14.5 0-28.8 1-42.8 2.8-12.8 1.6-25.6-3.1-33.5-13.3l-35.4-45.3c-10.9-14-30.4-17.8-45.8-8.9L230.4 168c-15.4 8.9-21.8 27.7-15.2 44.1l21.7 53.5c4.8 11.9 2.5 25.1-5.2 35.3-17.2 22.8-31.7 47.8-42.9 74.5-5 11.8-15.3 20.4-28 22.1l-57.2 8C86 408 72.9 423 72.9 440.8v142.9c0 17.7 13.1 32.7 30.6 35.2l57.2 8c12.7 1.8 23 10.4 28 22.1 11.3 26.7 25.7 51.7 42.9 74.5 7.7 10.2 10 23.5 5.2 35.3l-21.7 53.5c-6.7 16.4-0.2 35.3 15.2 44.1L354 927.8c15.4 8.9 34.9 5.1 45.8-8.9l35.4-45.3c7.9-10.2 20.7-14.9 33.5-13.3 14 1.8 28.3 2.8 42.8 2.8 14.5 0 28.8-1 42.8-2.8 12.8-1.6 25.6 3.1 33.5 13.3l35.4 45.3c10.9 14 30.4 17.8 45.8 8.9l123.7-71.4c15.4-8.9 21.8-27.7 15.2-44.1l-21.7-53.5c-4.8-11.8-2.5-25.1 5.2-35.3 17.2-22.8 31.7-47.8 42.9-74.5 5-11.8 15.3-20.4 28-22.1l57.2-8c17.6-2.5 30.6-17.5 30.6-35.2V440.8c0.2-17.8-12.9-32.8-30.5-35.2z m-408 245.5c-76.7 0-138.9-62.2-138.9-138.9s62.2-138.9 138.9-138.9 138.9 62.2 138.9 138.9-62.2 138.9-138.9 138.9z"
            fill="#2563eb"
            p-id="5229"></path>
        </svg>
        <p>自助语音播报配置</p>
      </li>
      <a-row :gutter="16">
        <a-col :span="24">
          <a-form-item label="语音播报文本" name="f7" required :extra="`当前字数：${formState.f4.length} / 500字（对应语音时长≤3分钟）`">
            <a-textarea
              v-model:value="formState.f7"
              type="textarea"
              :rows="6"
              :maxlength="500"
              placeholder="欢迎查询XX服务区车位信息，当前空余车位85个，车位充足，您可放心前往。服务区内提供餐饮、加油、卫生间等一站式服务，感谢您的来电。" />
          </a-form-item>
        </a-col>
        <a-col :xs="24" :lg="12">
          <a-form-item :label="`语音语速 ${formState.f8}（1-10，5为中等）`" name="f8">
            <li style="padding: 0 15px">
              <a-slider id="test" v-model:value="formState.f8" :max="10" :min="1" :marks="marks" />
            </li>
          </a-form-item>
        </a-col>
        <a-col :xs="24" :lg="8" :xxl="6">
          <a-form-item label="语音预览" extra="语音合成后可预览效果，支持调整语速后重新预览">
            <a-select v-model:value="formState.f6" placeholder="请选择话术优先级">
              <a-select-option v-for="item in priorityOptions" :key="item.id" :value="item.id">{{ item.fullName }}</a-select-option>
            </a-select>
          </a-form-item>
        </a-col>
      </a-row>
    </div>
    <div class="common-box radius-10 border-e6 p-15px mt-10px mb-10px">
      <a-row :gutter="16">
        <li class="service-box-title flex mb-15px">
          <svg t="1768290094354" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="5228" width="20" height="20">
            <path
              d="M919.6 405.6l-57.2-8c-12.7-1.8-23-10.4-28-22.1-11.3-26.7-25.7-51.7-42.9-74.5-7.7-10.2-10-23.5-5.2-35.3l21.7-53.5c6.7-16.4 0.2-35.3-15.2-44.1L669.1 96.6c-15.4-8.9-34.9-5.1-45.8 8.9l-35.4 45.3c-7.9 10.2-20.7 14.9-33.5 13.3-14-1.8-28.3-2.8-42.8-2.8-14.5 0-28.8 1-42.8 2.8-12.8 1.6-25.6-3.1-33.5-13.3l-35.4-45.3c-10.9-14-30.4-17.8-45.8-8.9L230.4 168c-15.4 8.9-21.8 27.7-15.2 44.1l21.7 53.5c4.8 11.9 2.5 25.1-5.2 35.3-17.2 22.8-31.7 47.8-42.9 74.5-5 11.8-15.3 20.4-28 22.1l-57.2 8C86 408 72.9 423 72.9 440.8v142.9c0 17.7 13.1 32.7 30.6 35.2l57.2 8c12.7 1.8 23 10.4 28 22.1 11.3 26.7 25.7 51.7 42.9 74.5 7.7 10.2 10 23.5 5.2 35.3l-21.7 53.5c-6.7 16.4-0.2 35.3 15.2 44.1L354 927.8c15.4 8.9 34.9 5.1 45.8-8.9l35.4-45.3c7.9-10.2 20.7-14.9 33.5-13.3 14 1.8 28.3 2.8 42.8 2.8 14.5 0 28.8-1 42.8-2.8 12.8-1.6 25.6 3.1 33.5 13.3l35.4 45.3c10.9 14 30.4 17.8 45.8 8.9l123.7-71.4c15.4-8.9 21.8-27.7 15.2-44.1l-21.7-53.5c-4.8-11.8-2.5-25.1 5.2-35.3 17.2-22.8 31.7-47.8 42.9-74.5 5-11.8 15.3-20.4 28-22.1l57.2-8c17.6-2.5 30.6-17.5 30.6-35.2V440.8c0.2-17.8-12.9-32.8-30.5-35.2z m-408 245.5c-76.7 0-138.9-62.2-138.9-138.9s62.2-138.9 138.9-138.9 138.9 62.2 138.9 138.9-62.2 138.9-138.9 138.9z"
              fill="#2563eb"
              p-id="5229"></path>
          </svg>
          <p>工单关联标签配置</p>
        </li>
        <a-col :span="24">
          <a-form-item label="工单关联标签" name="f9" required extra="绑定工单类型标签，实现工单与信息的自动匹配">
            <!-- <a-input v-model:value="formState.f9" v-show="false" />
            <a-input-group compact>
              <a-input v-model:value="keywordF9" placeholder="请输入工单关联标签" style="width: calc(100% - 100px)" />
              <a-button type="primary" @click="addKeyF9">添加</a-button>
            </a-input-group>

            <li class="tags flex mt-10px" v-show="formState.f9">
              <a-tag
                :bordered="false"
                closable
                color="processing"
                v-for="(item, index) in formState.f9.split(',')"
                :key="index"
                @close="deleteKeyF9(index)"
                class="mr-5px"
                >{{ item }}</a-tag
              >
            </li> -->
          </a-form-item>
        </a-col>
      </a-row>
    </div>
  </a-form>
</template>
<script lang="ts" setup>
  import { Rule } from 'ant-design-vue/lib/form';
  import dayjs from 'dayjs';
  import { computed, reactive, ref, UnwrapRef } from 'vue';
  /* 服务台类型 */
  const serviceCounterOptions = ref([
    { id: '1', fullName: '12345政务服务热线' },
    { id: '2', fullName: '96交通服务热线' },
  ]);
  /* 内容类型 */
  const contentTypeOptions = ref([
    { id: '1', fullName: '基础服务类（空闲车位/服务区状态）' },
    { id: '2', fullName: '交通指引类（路网拥堵/路况预警）' },
    { id: '3', fullName: '咨询答复类（优惠活动/服务设施）' },
    { id: '4', fullName: '紧急通知类（天气预警/临时关闭）' },
  ]);
  /* 关联关键词 */
  const keyword = ref('');
  const keywordF9 = ref('');
  /* 关联系 */
  const keyList = computed(() => {
    console.log('formState.f5', formState.f5);
    if (formState.f5) {
      return formState.f5.split(',');
    } else {
      return [];
    }
  });
  /* 话术优先级 */
  const priorityOptions = ref([
    { id: '1', fullName: '普通（默认）' },
    { id: '2', fullName: '较高' },
    { id: '3', fullName: '最高（紧急通知）' },
  ]);
  /* 语音语速 */
  const marks = ref<Record<number, any>>({
    1: {
      style: {
        marginTop: '20px',
      },
      label: '慢速',
    },
    5: {
      style: {
        marginTop: '20px',
      },
      label: '中等',
    },
    10: {
      style: {
        marginTop: '20px',
      },
      label: '快速',
    },
  });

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
    f1: '1', // 服务台类型
    f2: undefined, //内容名称
    f3: undefined, //内容类型
    f4: '', //坐席话术内容
    f5: '', //关联关键词
    f6: '1', //话术优先级
    f7: '', //语音播报文本
    f8: 5, //
    f9: '', //
    f10: 80, //
    f11: [
      { d1: dayjs('06:00', 'HH:mm'), d2: dayjs('18:00', 'HH:mm'), d3: 30 },
      { d1: dayjs('18:00', 'HH:mm'), d2: dayjs('06:00', 'HH:mm'), d3: 80 },
    ], //自动亮度配置
  });
  const rules: Record<string, Rule[]> = {
    f2: [{ required: true, message: '请输入内容名称', trigger: 'blur' }],
    f3: [{ required: true, message: '请选择内容类型', trigger: 'change' }],
    f4: [{ required: true, message: '请输入坐席话术内容', trigger: 'blur' }],
    f5: [{ required: true, message: '请输入关联关键词', trigger: 'change' }],
    f7: [{ required: true, message: '请输入语音播报文本', trigger: 'change' }],
  };
  /* 添加关键字 */
  function addKey() {
    if (!keyword.value) return;
    if (formState.f5) {
      formState.f5 += ',' + keyword.value;
    } else {
      formState.f5 = keyword.value;
    }
    keyword.value = '';
  }
  function deleteKey(e) {
    console.log('e', e);
    // let arr = formState.f5.split(',')
    // arr.splice(index, 1)
    // formState.f5 = arr.join(',');
  }
  function addKeyF9() {
    if (!keyword.value) return;
    if (formState.f9) {
      formState.f9 += ',' + keyword.value;
    } else {
      formState.f9 = keyword.value;
    }
    keyword.value = '';
  }
  function deleteKeyF9(index) {
    let arr = formState.f9.split(',');
    arr.splice(index, 1);
    formState.f9 = arr.join(',');
  }
</script>
<style lang="less" scoped>
  @import '@/design/serviceArea/public.less';
  .condition-monitoring {
    padding: 20px;
  }
</style>

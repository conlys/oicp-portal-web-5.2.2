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
        <p>工单关联规则配置</p>
      </li>
      <a-row :gutter="16">
        <a-col :xs="24" :lg="12" :xxl="8">
          <a-form-item label="工单类型关联" name="f1" required>
            <!-- <a-select v-model:value="formState.f1" placeholder="请选择服务台类型">
              <a-select-option v-for="item in serviceCounterOptions" :key="item.id" :value="item.id">{{ item.fullName }}</a-select-option>
            </a-select> -->
            <a-checkbox-group v-model:value="formState.f1">
              <a-checkbox v-for="item in connectOptions" :key="item.id" :value="item.id">{{ item.fullName }}</a-checkbox>
            </a-checkbox-group>
          </a-form-item>
        </a-col>
        <a-col :xs="24" :lg="12" :xxl="8">
          <a-form-item label="关联匹配方式" name="f2" required>
            <a-radio-group v-model:value="formState.f2">
              <a-radio v-for="item in matchingOptions" :key="item.id" :value="item.id">{{ item.fullName }}</a-radio>
            </a-radio-group>
          </a-form-item>
        </a-col>
      </a-row>
    </div>
    <div class="common-box radius-10 border-e6 p-15px mt-15px">
      <li class="service-box-title flex mb-15px">
        <svg t="1768290094354" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="5228" width="20" height="20">
          <path
            d="M919.6 405.6l-57.2-8c-12.7-1.8-23-10.4-28-22.1-11.3-26.7-25.7-51.7-42.9-74.5-7.7-10.2-10-23.5-5.2-35.3l21.7-53.5c6.7-16.4 0.2-35.3-15.2-44.1L669.1 96.6c-15.4-8.9-34.9-5.1-45.8 8.9l-35.4 45.3c-7.9 10.2-20.7 14.9-33.5 13.3-14-1.8-28.3-2.8-42.8-2.8-14.5 0-28.8 1-42.8 2.8-12.8 1.6-25.6-3.1-33.5-13.3l-35.4-45.3c-10.9-14-30.4-17.8-45.8-8.9L230.4 168c-15.4 8.9-21.8 27.7-15.2 44.1l21.7 53.5c4.8 11.9 2.5 25.1-5.2 35.3-17.2 22.8-31.7 47.8-42.9 74.5-5 11.8-15.3 20.4-28 22.1l-57.2 8C86 408 72.9 423 72.9 440.8v142.9c0 17.7 13.1 32.7 30.6 35.2l57.2 8c12.7 1.8 23 10.4 28 22.1 11.3 26.7 25.7 51.7 42.9 74.5 7.7 10.2 10 23.5 5.2 35.3l-21.7 53.5c-6.7 16.4-0.2 35.3 15.2 44.1L354 927.8c15.4 8.9 34.9 5.1 45.8-8.9l35.4-45.3c7.9-10.2 20.7-14.9 33.5-13.3 14 1.8 28.3 2.8 42.8 2.8 14.5 0 28.8-1 42.8-2.8 12.8-1.6 25.6 3.1 33.5 13.3l35.4 45.3c10.9 14 30.4 17.8 45.8 8.9l123.7-71.4c15.4-8.9 21.8-27.7 15.2-44.1l-21.7-53.5c-4.8-11.8-2.5-25.1 5.2-35.3 17.2-22.8 31.7-47.8 42.9-74.5 5-11.8 15.3-20.4 28-22.1l57.2-8c17.6-2.5 30.6-17.5 30.6-35.2V440.8c0.2-17.8-12.9-32.8-30.5-35.2z m-408 245.5c-76.7 0-138.9-62.2-138.9-138.9s62.2-138.9 138.9-138.9 138.9 62.2 138.9 138.9-62.2 138.9-138.9 138.9z"
            fill="#2563eb"
            p-id="5229"></path>
        </svg>
        <p>推送时机配置</p>
      </li>
      <a-row :gutter="16">
        <a-col :span="24">
          <a-form-item label="信息推送时机" name="f3" required>
            <a-radio-group v-model:value="formState.f3">
              <a-radio v-for="item in pushDateOptions" :key="item.id" :value="item.id">{{ item.fullName }}</a-radio>
            </a-radio-group>
          </a-form-item>
        </a-col>
      </a-row>
    </div>
    <div class="common-box radius-10 border-e6 p-15px mt-15px">
      <li class="service-box-title flex mb-15px">
        <svg t="1768290094354" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="5228" width="20" height="20">
          <path
            d="M919.6 405.6l-57.2-8c-12.7-1.8-23-10.4-28-22.1-11.3-26.7-25.7-51.7-42.9-74.5-7.7-10.2-10-23.5-5.2-35.3l21.7-53.5c6.7-16.4 0.2-35.3-15.2-44.1L669.1 96.6c-15.4-8.9-34.9-5.1-45.8 8.9l-35.4 45.3c-7.9 10.2-20.7 14.9-33.5 13.3-14-1.8-28.3-2.8-42.8-2.8-14.5 0-28.8 1-42.8 2.8-12.8 1.6-25.6-3.1-33.5-13.3l-35.4-45.3c-10.9-14-30.4-17.8-45.8-8.9L230.4 168c-15.4 8.9-21.8 27.7-15.2 44.1l21.7 53.5c4.8 11.9 2.5 25.1-5.2 35.3-17.2 22.8-31.7 47.8-42.9 74.5-5 11.8-15.3 20.4-28 22.1l-57.2 8C86 408 72.9 423 72.9 440.8v142.9c0 17.7 13.1 32.7 30.6 35.2l57.2 8c12.7 1.8 23 10.4 28 22.1 11.3 26.7 25.7 51.7 42.9 74.5 7.7 10.2 10 23.5 5.2 35.3l-21.7 53.5c-6.7 16.4-0.2 35.3 15.2 44.1L354 927.8c15.4 8.9 34.9 5.1 45.8-8.9l35.4-45.3c7.9-10.2 20.7-14.9 33.5-13.3 14 1.8 28.3 2.8 42.8 2.8 14.5 0 28.8-1 42.8-2.8 12.8-1.6 25.6 3.1 33.5 13.3l35.4 45.3c10.9 14 30.4 17.8 45.8 8.9l123.7-71.4c15.4-8.9 21.8-27.7 15.2-44.1l-21.7-53.5c-4.8-11.8-2.5-25.1 5.2-35.3 17.2-22.8 31.7-47.8 42.9-74.5 5-11.8 15.3-20.4 28-22.1l57.2-8c17.6-2.5 30.6-17.5 30.6-35.2V440.8c0.2-17.8-12.9-32.8-30.5-35.2z m-408 245.5c-76.7 0-138.9-62.2-138.9-138.9s62.2-138.9 138.9-138.9 138.9 62.2 138.9 138.9-62.2 138.9-138.9 138.9z"
            fill="#2563eb"
            p-id="5229"></path>
        </svg>
        <p>推送形式配置</p>
      </li>
      <a-row :gutter="16">
        <a-col :xs="24" :lg="12" :xxl="8">
          <a-form-item label="推送内容形式" name="f4" required>
            <a-checkbox-group v-model:value="formState.f4">
              <a-checkbox v-for="item in pushContentOptions" :key="item.id" :value="item.id">{{ item.fullName }}</a-checkbox>
            </a-checkbox-group>
          </a-form-item>
        </a-col>
        <a-col :xs="24" :lg="12" :xxl="8">
          <a-form-item label="相关链接配置" name="f5">
            <a-input-group compact>
              <a-input v-model:value="formState.f5" placeholder="请输入相关链接配置" style="width: calc(100% - 200px)" />
              <a-button type="primary">测试链接</a-button>
            </a-input-group>
          </a-form-item>
        </a-col>
      </a-row>
    </div>
  </a-form>
</template>
<script lang="ts" setup>
  import { Rule } from 'ant-design-vue/lib/form';
  import dayjs from 'dayjs';
  import { DatePicker } from 'ant-design-vue';
  import { computed, reactive, ref, UnwrapRef } from 'vue';
  /* 工单类型关联 */
  const connectOptions = ref([
    { id: '1', fullName: '咨询-服务区车位' },
    { id: '2', fullName: '咨询-服务区服务' },
    { id: '3', fullName: '投诉-路况拥堵' },
    { id: '4', fullName: '建议-服务区优化' },
  ]);
  /* 关联匹配方式 */
  const matchingOptions = ref([
    { id: '1', fullName: '精准匹配（完全匹配工单类型）' },
    { id: '2', fullName: '模糊匹配（匹配关键词）' },
  ]);
  /* 信息推送时机 */
  const pushDateOptions = ref([
    { id: '1', fullName: '工单创建后立即推送' },
    { id: '2', fullName: '坐席接起工单时推送' },
    { id: '3', fullName: '用户提及相关关键词时推送' },
  ]);
  /* 推送内容形式 */
  const pushContentOptions = ref([
    { id: '1', fullName: '话术文本（坐席工作台展示）' },
    { id: '2', fullName: '语音片段（支持播放）' },
    { id: '3', fullName: '相关链接（小程序/网页链接）' },
  ]);

  interface FormState {
    id: string | undefined;
    f1: any;
    f2: any;
    f3: any;
    f4: any;
    f5: any;
  }
  const formState: UnwrapRef<FormState> = reactive({
    id: undefined,
    f1: ['1'], // 工单类型关联
    f2: '', //关联匹配方式
    f3: '', //信息推送时机
    f4: [], //推送内容形式
    f5: '', //相关链接配置
  });
  const rules: Record<string, Rule[]> = {
    f1: [{ required: true, message: '请选择工单类型关联', trigger: 'change' }],
    f4: [{ required: true, message: '请选择工单类型关联', trigger: 'change' }],
  };
</script>
<style lang="less" scoped>
  @import '@/design/serviceArea/public.less';
  .condition-monitoring {
    padding: 20px;
  }
</style>

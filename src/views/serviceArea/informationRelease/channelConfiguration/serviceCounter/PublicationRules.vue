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
        <p>发布模式配置</p>
      </li>
      <a-row :gutter="16">
        <a-col :xs="24" :lg="8" :xxl="6">
          <a-form-item label="服务台类型" name="f1" required>
            <a-select v-model:value="formState.f1" placeholder="请选择服务台类型">
              <a-select-option v-for="item in serviceCounterOptions" :key="item.id" :value="item.id">{{ item.fullName }}</a-select-option>
            </a-select>
          </a-form-item>
        </a-col>
        <a-col :xs="24" :lg="16" :xxl="18">
          <a-form-item label="发布模式" name="f2" required>
            <a-checkbox-group v-model:value="formState.f2">
              <a-checkbox v-for="item in publicOptions" :key="item.id" :value="item.id">{{ item.fullName }}</a-checkbox>
            </a-checkbox-group>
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
        <p>生效规则配置</p>
      </li>
      <a-row :gutter="16">
        <a-col :xs="24" :lg="8" :xxl="6">
          <a-form-item label="生效时间" name="f3" required>
            <DatePicker v-model:value="formState.f3" format="YYYY-MM-DD HH:mm" placeholder="请选择生效时间" />
          </a-form-item>
        </a-col>
        <a-col :xs="24" :lg="8" :xxl="6">
          <a-form-item label="过期时间" name="f4" required>
            <DatePicker v-model:value="formState.f4" format="YYYY-MM-DD HH:mm" placeholder="请选择生效时间" />
          </a-form-item>
        </a-col>
        <a-col :span="24">
          <a-checkbox v-model:checked="formState.f5">过期后自动续期（默认续期24小时）</a-checkbox>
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
        <p>精准推送配置</p>
      </li>
      <a-row :gutter="16">
        <a-col :xs="24" :lg="8" :xxl="6">
          <a-form-item label="发布区域范围" name="f6" extra="仅向选中区域的来电用户推送/播报">
            <a-select v-model:value="formState.f6" placeholder="请选择发布区域范围">
              <a-select-option v-for="item in publicAreaOptions" :key="item.id" :value="item.id">{{ item.fullName }}</a-select-option>
            </a-select>
          </a-form-item>
        </a-col>
        <a-col :xs="24" :lg="8" :xxl="6">
          <a-form-item label="来电归属地筛选" name="f7" required>
            <a-checkbox v-model:checked="formState.f7">来电归属地筛选</a-checkbox>
          </a-form-item>
        </a-col>
        <a-col :xs="24" :lg="8" :xxl="6">
          <a-form-item label="紧急程度筛选" name="f8" required>
            <a-select v-model:value="formState.f8" placeholder="请选择紧急程度筛选">
              <a-select-option v-for="item in stateOptions" :key="item.id" :value="item.id">{{ item.fullName }}</a-select-option>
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
        <p>限制规则配置</p>
      </li>
      <a-row :gutter="16">
        <a-col :xs="24" :lg="8" :xxl="6">
          <a-form-item label="发布区域范围" name="f9" extra="24小时内最大播报次数（默认500次）">
            <a-input-number v-model:checked="formState.f9" placeholder="请输入语音播报频次限制" />
          </a-form-item>
        </a-col>
        <a-col :xs="24" :lg="8" :xxl="6">
          <a-form-item label="语音时长限制（秒）" name="f10" extra="单条语音最大时长（默认180秒）">
            <a-input-number v-model:checked="formState.f10" placeholder="请输入语音时长限制" />
          </a-form-item>
        </a-col>
        <a-col :xs="24" :lg="8" :xxl="6">
          <a-form-item label="话术调取频次限制" name="f11" extra="24小时内最大调取次数（默认1000次）">
            <a-input-number v-model:checked="formState.f11" placeholder="请输入话术调取频次限制" />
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
  /* 服务台类型 */
  const serviceCounterOptions = ref([
    { id: '1', fullName: '12345政务服务热线' },
    { id: '2', fullName: '96交通服务热线' },
  ]);
  /* 发布模式 */
  const publicOptions = ref([
    { id: '1', fullName: '人工坐席模式（坐席可调取话术）' },
    { id: '2', fullName: '自助语音模式（用户拨打后自动播报）' },
    { id: '3', fullName: '工单联动模式（工单创建时自动匹配）' },
  ]);
  /* 发布区域范围 */
  const publicAreaOptions = ref([
    { id: '1', fullName: 'A' },
    { id: '2', fullName: 'B' },
    { id: '3', fullName: 'C' },
  ]);
  /* 紧急程度筛选 */
  const stateOptions = ref([
    { id: '1', fullName: '全部用户' },
    { id: '2', fullName: '仅紧急咨询用户' },
    { id: '3', fullName: '仅普通咨询用户' },
  ]);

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
    f2: [], //发布模式
    f3: undefined, //生效时间
    f4: undefined, //过期时间
    f5: true, //过期后自动续期（默认续期24小时）
    f6: '1', //发布区域范围
    f7: true, //来电归属地筛选
    f8: '1', //紧急程度筛选
    f9: 500, //发布区域范围
    f10: 180, //语音时长限制（秒）
    f11: 1000, //话术调取频次限制
  });
  const rules: Record<string, Rule[]> = {
    f1: [{ required: true, message: '请选择服务台类型', trigger: 'blur' }],
    f2: [{ required: true, message: '请输入内容名称', trigger: 'blur' }],
    f3: [{ required: true, message: '请选择生效时间', trigger: 'change' }],
    f4: [{ required: true, message: '请选择生效时间', trigger: 'blur' }],
    f7: [{ required: true, message: '请输入语音播报文本', trigger: 'change' }],
  };
</script>
<style lang="less" scoped>
  @import '@/design/serviceArea/public.less';
  .condition-monitoring {
    padding: 20px;
  }
</style>

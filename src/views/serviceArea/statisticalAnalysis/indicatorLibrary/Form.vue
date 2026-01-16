<template>
  <!-- 基础弹窗组件，包含表单和默认密码提示 -->
  <BasicPopup v-bind="$attrs" @register="registerPopup" :title="getTitle" showOkBtn @ok="handleSubmit">
    <!-- 警告提示 -->
    <!-- <a-alert :message="getDefaultPassword" type="warning" showIcon class="!mx-20px" /> -->
    <!-- 主表单区域 -->
    <BasicForm @register="registerForm" class="!px-30px" />
  </BasicPopup>
</template>
<script lang="ts" setup>
  // 引入相关 API 和工具方法
  import { createUser, updateUser, getUserInfo } from '@/api/permission/user';
  import { ref, unref, computed } from 'vue';
  import { BasicPopup, usePopupInner } from '@/components/Popup';
  import { BasicForm, useForm, FormSchema } from '@/components/Form';
  import { useMessage } from '@/hooks/web/useMessage';
  import { useBaseStore } from '@/store/modules/base';
  import formValidate from '@/utils/formValidate';

  // 声明组件自定义事件
  const emit = defineEmits(['register', 'reload']);
  // 消息提示
  const { createMessage } = useMessage();
  // 基础数据字典store
  const baseStore = useBaseStore();

  // 表单结构定义（FormSchema数组）
  const schemas: FormSchema[] = [
    // 分组标题 - 账户信息
    {
      field: 'groupTitleField1',
      label: '',
      component: 'GroupTitle',
      componentProps: { content: '分组标题1' },
      colProps: { sm: 24, span: 24 },
    },
    // 姓名
    {
      field: 'realName',
      label: '姓名',
      component: 'Input',
      componentProps: { placeholder: '请输入', maxlength: 50 },
      rules: [
        { required: true, trigger: 'blur', message: '必填' },
        { validator: formValidate('fullName', '不能含有特殊符号'), trigger: 'blur' },
      ],
    },
    // 性别选择
    {
      field: 'gender',
      label: '性别',
      component: 'Select',
      componentProps: { placeholder: '请选择', fieldNames: { value: 'enCode' }, showSearch: true },
      rules: [{ required: true, trigger: 'blur', message: '必填' }],
    },
    // 邮箱
    {
      field: 'email',
      label: '电子邮箱',
      component: 'Input',
      componentProps: { placeholder: '请输入', maxlength: 50 },
    },
    // 状态：启用/锁定/禁用
    {
      field: 'enabledMark',
      label: '状态',
      defaultValue: 1,
      component: 'Select',
      componentProps: {
        placeholder: '请选择',
        options: [
          { fullName: '启用', id: 1 },
          { fullName: '锁定', id: 2 },
          { fullName: '禁用', id: 0 },
        ],
      },
    },
    // 备注说明 多行文本
    {
      field: 'description',
      label: '说明',
      component: 'Textarea',
      colProps: { sm: 24, span: 24 },
      componentProps: { placeholder: '请输入', maxlength: 300 },
    },
    // 分组标题 - 个人资料
    {
      field: 'groupTitleField2',
      label: '',
      component: 'GroupTitle',
      componentProps: { content: '分组标题2' },
      colProps: { sm: 24, span: 24 },
    },
    // 头像上传
    {
      field: 'headIcon',
      label: '头像',
      component: 'UploadImgSingle',
      componentProps: { tipText: '上传头像', type: 'userAvatar' },
      colProps: { sm: 24, span: 24 },
    },
    // 出生年月-日期选择
    {
      field: 'birthday',
      label: '出生年月',
      component: 'DatePicker',
      componentProps: { placeholder: '请选择' },
    },
  ];

  // 表单操作相关的注册解构
  const [registerForm, { setFieldsValue, resetFields, validate, updateSchema }] = useForm({
    baseColProps: { sm: 12, xs: 24 },
    schemas: schemas,
  });

  // popup弹窗注册和操作
  const [registerPopup, { closePopup, changeLoading, changeOkLoading }] = usePopupInner(init);

  // 用户ID
  const id = ref('');
  // 所属组织树

  // 弹窗标题，新增/编辑
  const getTitle = computed(() => (!unref(id) ? '新增' : '编辑'));

  /**
   * 初始化表单，加载默认值、数据字典、详情
   * @param data 外部传入的参数对象
   */
  function init(data: any) {
    changeLoading(true); // 开启弹窗loading
    resetFields(); // 重置表单
    id.value = data.id; // 设置ID
    // 是否只读账号
    updateSchema({ field: 'account', componentProps: { readonly: !!unref(id) } });
    getOptions(); // 获取数据字典选项

    if (id.value) {
      // 编辑模式，加载详情
      getUserInfo(id.value).then(res => {
        // 转换返回的数据，角色和岗位逗号分隔转数组
        const data = {
          ...res.data,
        };
        // 若有组织，获取相关岗位和角色
        setFieldsValue(data); // 填充表单
        changeLoading(false); // 关闭loading
      });
    } else {
      // 新增模式下初始化一些内容
      changeLoading(false);
    }
  }

  /**
   * 获取并设置所有表单用到的数据字典选项
   */
  async function getOptions() {
    // 性别
    const sexRes = await baseStore.getDictionaryData('sex');
    updateSchema({ field: 'gender', componentProps: { options: sexRes } });
  }

  /**
   * 表单提交处理方法
   * 1. 验证表单，组装参数
   * 2. 调用API（新建/编辑）
   * 3. 成功/失败提示与弹窗状态更新
   */
  async function handleSubmit() {
    const values = await validate(); // 表单校验
    if (!values) return;
    changeOkLoading(true); // "确定"按钮 loading
    // 格式化组织/岗位/角色
    const query = {
      ...values,
    };
    console.log(query, 'query');
    // 根据是否有ID判断新增还是编辑
    const formMethod = id.value ? updateUser : createUser;
    formMethod
    closePopup();//关闭弹窗
  }
</script>

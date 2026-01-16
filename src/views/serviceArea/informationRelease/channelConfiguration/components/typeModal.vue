<template>
  <BasicModal v-bind="$attrs" @register="registerModal" title="选择渠道类型" :width="400" @ok="handleSubmit" class="jnpf-add-modal jnpf-preview-modal">
    <div class="add-main">
      <a-select v-model:value="type" placeholder="请选择渠道类型" style="width: 100%">
        <a-select-option v-for="item in typeOptions" :key="item.id" :value="item.id">{{ item.fullName }}</a-select-option>
      </a-select>
    </div>
  </BasicModal>
</template>
<script lang="ts" setup>
  import { ref, reactive } from 'vue';
  import { BasicModal, useModal, useModalInner } from '@/components/Modal';

  const typeOptions = [
    { id: 'miniProgram', fullName: '小程序' },
    { id: 'InformationBoard', fullName: 'F屏/双立柱情报板渠道配置' },
    { id: 'serviceCounter', fullName: '12345/96服务台渠道配置' },
  ];
  const type = ref('miniProgram');
  const emit = defineEmits(['register', 'check']);
  const [registerModal, { closeModal }] = useModalInner(init);

  function init(data) {}
  function handleSubmit() {
    emit('check', type.value);
    closeModal()
  }
</script>
<style lang="less">
  .jnpf-qrcode-modal {
    .jnpf-qrcode {
      padding: 10px;
    }
    .tip {
      text-align: center;
      font-size: 18px;
      margin-top: 10px;
      padding-bottom: 20px;
      color: @text-color-secondary;
    }
  }
</style>

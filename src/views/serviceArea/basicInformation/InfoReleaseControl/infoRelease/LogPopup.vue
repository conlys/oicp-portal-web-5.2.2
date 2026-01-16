<template>
  <BasicPopup v-bind="$attrs" @register="registerPopup" title="操作日志" :showOkBtn="false">
    <div class="px-20px pb-20px" v-loading="loading">
      <div class="mt-16px bg-white rounded-sm border border-solid border-[#f0f0f0] p-16px">
        <div class="flex justify-between items-center mb-8px">
          <div class="text-14px font-600 mb-10px">操作日志记录</div>
        </div>
        <a-table size="small" :columns="operateColumns" :dataSource="operateLogList" :pagination="false" rowKey="id" />
      </div>
    </div>
  </BasicPopup>
</template>

<script lang="ts" setup>
import { computed, ref } from 'vue';
import { BasicPopup, usePopupInner } from '@/components/Popup';
import { getInfoReleaseById } from './mock';

defineOptions({ name: 'infoRelease-detail-popup' });

const loading = ref(false);
const currentId = ref<string>('');
const detail = computed(() => getInfoReleaseById(currentId.value));

const operateColumns = [
  { title: '批次', dataIndex: 'times', align: 'center' },
  { title: '审核人', dataIndex: 'user', align: 'center' },
  { title: '审核时间', dataIndex: 'time', align: 'center' },
  { title: '审核类型', dataIndex: 'type', align: 'center' },
  { title: '审核结果', dataIndex: 'result', align: 'center' },
  { title: '审核意见', dataIndex: 'comment', align: 'center' },
];
const auditColumns = [
  { title: '时间', dataIndex: 'time', align: 'center' },
  { title: '操作人', dataIndex: 'user', align: 'center' },
  { title: '操作', dataIndex: 'action', align: 'center' },
  { title: '说明', dataIndex: 'remark', align: 'center' },
];

// 演示日志数据（后续可由接口返回）
const operateLogList = ref([
  {
    id: 'a1',
    times: '第一次',
    user: '张三',
    time: '2025-12-30 12:12:12',
    type: '首次审核',
    result: '通过',
    comment: '内容合规，符合发布规范，同意发布。需注意限流时间和车辆上限表述清晰，无歧义。'
  },
  {
    id: 'a1',
    times: '第一次',
    user: '李四',
    time: '2026-01-30 12:12:12',
    type: '修改后审核',
    result: '通过',
    comment: '修改内容仅补充高峰时段说明，未变更核心信息，符合发布规范，同意继续发布。'
  }]);
const auditLogList = ref([{ id: 'o1', time: '2025-12-30 12:12:12', user: '张三', action: '创建', remark: '新建信息发布' }]);

const [registerPopup, { changeLoading }] = usePopupInner(init);

function init(data: any) {
  loading.value = true;
  changeLoading(true);
  currentId.value = data?.id || '';
  // 预留：根据 id 拉取详情/日志
  loading.value = false;
  changeLoading(false);
}
</script>

<style scoped>
.block {
  display: block;
  margin-bottom: 16px;
}

.infoTxt {
  margin-bottom: 15px;
}
</style>
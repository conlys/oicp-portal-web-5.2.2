<template>
  <BasicPopup v-bind="$attrs" @register="registerPopup" title="信息详情" :showOkBtn="false">
    <div class="px-20px pb-20px" v-loading="loading">
      <!-- 上半部分：左侧核心信息 + 右侧辅助信息 -->
      <a-row :gutter="16" border border-solid border-[#f0f0f0]>
        <!-- 辅助信息 -->
        <a-col :span="8">
          <div class="bg-white rounded-sm p-16px h-100%">
            <div class="text-14px font-600 mb-12px infoTxt">核心信息</div>
            <a-descriptions size="small">
              <a-descriptions-item label="发布信息版本号" class="block">
                <span>发布信息版本号：</span>
                {{ detail?.number || '-' }}
              </a-descriptions-item>
            </a-descriptions>

            <a-descriptions size="small">
              <a-descriptions-item label="变更修改人" class="block">
                <span>变更修改人：</span>
                {{ detail?.creater || '-' }}
              </a-descriptions-item>
            </a-descriptions>
          </div>
        </a-col>
        <a-col :span="8">
          <div class="bg-white rounded-sm p-16px h-100%">
            <div class="text-14px font-600 mb-12px infoTxt"></div>
            <a-descriptions size="small">
              <a-descriptions-item label="变更修改时间" class="block">
                <span>变更修改时间：</span>
                {{ detail?.creatorTime || '-' }}
              </a-descriptions-item>
            </a-descriptions>

            <a-descriptions size="small">
              <a-descriptions-item label="发布时长" class="block">
                <span>发布时长：</span>
                {{ detail?.timeData || '-' }}
              </a-descriptions-item>
            </a-descriptions>
          </div>
        </a-col>
        <a-col :span="8">
          <div class="bg-white rounded-sm p-16px h-100%">
            <div class="text-14px font-600 mb-12px infoTxt"></div>
            <a-descriptions size="small">
              <a-descriptions-item label="版本状态" class="block">
                <span>版本状态：</span>
                {{ detail?.status || '-' }}
              </a-descriptions-item>
            </a-descriptions>
          </div>
        </a-col>
      </a-row>

      <!-- 下半部分：变更内容记录 + 审核日志记录 -->
      <div class="mt-16px bg-white rounded-sm border border-solid border-[#f0f0f0] p-16px">
        <div class="flex justify-between items-center mb-18px">
          <div class="text-14px font-600">变更内容记录</div>
        </div>
        <a-table size="small" :columns="operateColumns" :dataSource="operateLogList" :pagination="false" rowKey="id" />

      </div>

      <div class="mt-16px bg-white rounded-sm border border-solid border-[#f0f0f0] p-16px">
        <div class="flex justify-between items-center mb-18px">
          <div class="text-14px font-600">审核日志记录</div>
        </div>
        <a-table size="small" :columns="auditColumns" :dataSource="auditLogList" :pagination="false" rowKey="id" />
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

const auditColumns = [
  { title: '记录', dataIndex: 'times', align: 'center' },
  { title: '审核人', dataIndex: 'user', align: 'center' },
  { title: '审核时间', dataIndex: 'time', align: 'center' },
  { title: '审核类型', dataIndex: 'type', align: 'center' },
  { title: '审核结果', dataIndex: 'result', align: 'center' },
  { title: '审核意见', dataIndex: 'comment', align: 'center' },
];
const operateColumns = [
  { title: '记录', dataIndex: 'id', align: 'center' },
  { title: '时间', dataIndex: 'time', align: 'center' },
  { title: '操作人', dataIndex: 'user', align: 'center' },
  { title: '操作', dataIndex: 'action', align: 'center' },
  { title: '说明', dataIndex: 'remark', align: 'center' },
];

// 演示日志数据（后续可由接口返回）
const auditLogList = ref([{ id: 'a1', times: '第一次', user: '张三', time: '2025-12-30 12:12:12', type: '首次审核', result: '通过', comment: '内容合规，符合发布规范，同意发布。需注意限流时间和车辆上限表述清晰，无歧义。' }, { id: 'a1', times: '第一次', user: '李四', time: '2026-01-30 12:12:12', type: '修改后审核', result: '通过', comment: '修改内容仅补充高峰时段说明，未变更核心信息，符合发布规范，同意继续发布。' }]);
const operateLogList = ref([{ id: 'V2.0', time: '2025-12-30 12:12:12', user: '张三', action: '发布', remark: '新建信息发布' },{ id: 'V1.0', time: '2025-12-30 12:12:12', user: '李四', action: '下架', remark: '内容信息已下架' }]);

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
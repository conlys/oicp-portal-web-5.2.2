<template>
  <BasicPopup v-bind="$attrs" @register="registerPopup" title="信息详情" :showOkBtn="false">
    <div class="px-20px pb-20px" v-loading="loading">
      <!-- 上半部分：左侧核心信息 + 右侧辅助信息 -->
      <a-row :gutter="16">
        <!-- 核心信息 -->
        <a-col :span="16">
          <div class="bg-white rounded-sm border border-solid border-[#f0f0f0] p-16px">
            <div class="text-14px font-600 mb-12px">核心信息</div>
            <div class="mt-12px text-13px text-[#666] mb-4px">信息标题</div>
            <a-descriptions :column="2" size="small">
              <a-descriptions-item label="信息标题" :span="2">
                {{ detail?.title || '-' }}
              </a-descriptions-item>
              <a-descriptions-item label="信息类型">
                {{ detail?.infoType || '-' }}
              </a-descriptions-item>
              <a-descriptions-item label="设备类型">
                {{ detail?.type || '-' }}
              </a-descriptions-item>
              <a-descriptions-item label="发布渠道">
                {{ detail?.channel || '-' }}
              </a-descriptions-item>
              <a-descriptions-item label="发布时间">
                {{ detail?.creatorTime || '-' }}
              </a-descriptions-item>
              <a-descriptions-item label="发布时长">
                {{ detail?.time || '-' }}
              </a-descriptions-item>
              <a-descriptions-item label="发布状态">
                {{ detail?.status || '-' }}
              </a-descriptions-item>
            </a-descriptions>

            <!-- 信息内容大块区域 -->
            <div class="mt-12px text-13px text-[#666] mb-4px">信息内容</div>
            <div
              class="min-h-120px p-12px bg-[#fafafa] border border-dashed border-[#e5e5e5] text-13px leading-relaxed whitespace-pre-wrap">
              {{ detail?.content || '-' }}
            </div>

            <!-- 推送渠道区 -->
            <div class="mt-16px text-13px text-[#666] mb-4px">推送渠道</div>
            <div class="flex flex-wrap gap-x-24px gap-y-4px text-13px">
              <div class="flex items-center gap-4px">
                <span class="inline-block w-6px h-6px rounded-full"
                  :class="detail?.channel === '情报板展示' ? 'bg-[#52c41a]' : 'bg-[#d9d9d9]'" />
                <span>情报板展示</span>
              </div>
              <div class="flex items-center gap-4px">
                <span class="inline-block w-6px h-6px rounded-full"
                  :class="detail?.channel === 'APP推送' ? 'bg-[#52c41a]' : 'bg-[#d9d9d9]'" />
                <span>APP推送</span>
              </div>
              <div class="flex items-center gap-4px">
                <span class="inline-block w-6px h-6px rounded-full"
                  :class="detail?.channel === '短信通知' ? 'bg-[#52c41a]' : 'bg-[#d9d9d9]'" />
                <span>公众号推送</span>
              </div>
              <div class="flex items-center gap-4px">
                <span class="inline-block w-6px h-6px rounded-full"
                  :class="detail?.channel === '短信通知' ? 'bg-[#52c41a]' : 'bg-[#d9d9d9]'" />
                <span>短信通知</span>
              </div>
              <div class="flex items-center gap-4px">
                <span class="inline-block w-6px h-6px rounded-full"
                  :class="detail?.channel === '大屏展示' ? 'bg-[#52c41a]' : 'bg-[#d9d9d9]'" />
                <span>大屏展示</span>
              </div>
            </div>

            <div class="mt-16px text-13px text-[#666]">
              <span>发布时间：</span>
              <span>{{ detail?.creatorTime || '-' }}</span>
              <span class="ml-32px">下架时间：</span>
              <span>{{ detail?.time || '-' }}</span>
              <span class="ml-32px">发布时长：</span>
              <span>{{ detail?.timeData || '-' }}</span>
            </div>
          </div>
        </a-col>

        <!-- 辅助信息 -->
        <a-col :span="8">
          <div class="bg-white rounded-sm border border-solid border-[#f0f0f0] p-16px h-100%">
            <div class="text-14px font-600 mb-12px infoTxt">辅助信息</div>
            <a-descriptions size="small">
              <a-descriptions-item label="信息ID" class="block">
                <span>信息ID：</span>
                {{ detail?.number || '-' }}
              </a-descriptions-item>
            </a-descriptions>

            <a-descriptions size="small">
              <a-descriptions-item label="信息类型" class="block">
                <span>信息类型：</span>
                {{ detail?.infoType || '-' }}
              </a-descriptions-item>
            </a-descriptions>

            <a-descriptions size="small">
              <a-descriptions-item label="发布状态" class="block">
                <span>发布状态：</span>
                {{ detail?.status || '-' }}
              </a-descriptions-item>
            </a-descriptions>

            <a-descriptions size="small">
              <a-descriptions-item label="创建人" class="block">
                <span>创建人：</span>
                {{ detail?.creater || '-' }}
              </a-descriptions-item>
            </a-descriptions>

            <a-descriptions size="small">
              <a-descriptions-item label="创建时间" class="block">
                <span>创建时间：</span>
                {{ detail?.creatorTime || '-' }}
              </a-descriptions-item>
            </a-descriptions>

            <a-descriptions size="small">
              <a-descriptions-item label="最近发布人" class="block">
                <span>最近发布人：</span>
                {{ detail?.creater || '-' }}
              </a-descriptions-item>
            </a-descriptions>

            <a-descriptions size="small">
              <a-descriptions-item label="最近发布时间" class="block">
                <span>最近发布时间：</span>
                {{ detail?.time || '-' }}
              </a-descriptions-item>
            </a-descriptions>
          </div>
        </a-col>
      </a-row>

      <!-- 下半部分：审核记录 + 操作记录 -->
      <div class="mt-16px bg-white rounded-sm border border-solid border-[#f0f0f0] p-16px">
        <div class="flex justify-between items-center mb-8px">
          <div class="text-14px font-600">审核记录</div>
        </div>
        <a-table size="small" :columns="auditColumns" :dataSource="auditLogList" :pagination="false" rowKey="id" />
      </div>

      <!-- <div class="mt-16px bg-white rounded-sm border border-solid border-[#f0f0f0] p-16px">
        <div class="flex justify-between items-center mb-8px">
          <div class="text-14px font-600">操作日志记录</div>
        </div>
        <a-table
          size="small"
          :columns="operateColumns"
          :dataSource="operateLogList"
          :pagination="false"
          rowKey="id" />
      </div> -->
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
  { title: '审核批次', dataIndex: 'times', align: 'center' },
  { title: '审核人', dataIndex: 'user', align: 'center' },
  { title: '审核时间', dataIndex: 'time', align: 'center' },
  { title: '审核类型', dataIndex: 'type', align: 'center' },
  { title: '审核结果', dataIndex: 'result', align: 'center' },
  { title: '审核意见', dataIndex: 'comment', align: 'center' },
];
const operateColumns = [
  { title: '时间', dataIndex: 'time', align: 'center' },
  { title: '操作人', dataIndex: 'user', align: 'center' },
  { title: '操作', dataIndex: 'action', align: 'center' },
  { title: '说明', dataIndex: 'remark', align: 'center' },
];

// 演示日志数据（后续可由接口返回）
const auditLogList = ref([{ id: 'a1', times: '第一次', user: '张三', time: '2025-12-30 12:12:12', type: '首次审核', result: '通过', comment: '内容合规，符合发布规范，同意发布。需注意限流时间和车辆上限表述清晰，无歧义。' }, { id: 'a1', times: '第一次', user: '李四', time: '2026-01-30 12:12:12', type: '修改后审核', result: '通过', comment: '修改内容仅补充高峰时段说明，未变更核心信息，符合发布规范，同意继续发布。' }]);
const operateLogList = ref([{ id: 'o1', time: '2025-12-30 12:12:12', user: '张三', action: '创建', remark: '新建信息发布' }]);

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
.infoTxt{
  margin-bottom: 15px;
}
</style>